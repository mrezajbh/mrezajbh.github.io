"""
Melting of a phase change material heated by the sun: enthalpy method (completed version, December 2026)
=========================================================================================================
Mohammadreza Jahanbakhsh, https://mrezajbh.dk/tool-pcm-solar-melting.html

A square block of paraffin wax in cross-section. Its upper side takes up sunlight where it is lit
and loses heat to the surroundings everywhere; the three other sides are insulated:

    dH/dt  =  d/dx (k dT/dx) + d/dz (k dT/dz)                   in the block
    k dT/dn  =  q - h (T - Ta)                                  at a lit part of the upper side
    k dT/dn  =    - h (T - Ta)                                  at a shaded part of the upper side

T      temperature at the place (x, z), K
H      heat held by a volume of the material, counted from the solid at the melting temperature
       (the enthalpy), J/m3
k      thermal conductivity, W/(m K)
q      sunlight that a lit part of the surface takes up, W/m2
h      heat loss coefficient of the upper side, W/(m2 K)
Ta     temperature of the surroundings and of the block at the start, K
n      the direction out of the block

The enthalpy ties the temperature to the heat of melting L (rho: density, c: specific heat, Tm:
melting temperature):

    T = Tm + H / (rho c)              for H <= 0             solid
    T = Tm                            for 0 <= H <= rho L    melting
    T = Tm + (H - rho L) / (rho c)    for H >= rho L         liquid

This is the enthalpy method (A. B. Crowley, Numerical solution of Stefan problems, Int. J. Heat Mass
Transfer 21, 215-219 (1978); the report of 1976, Brunel University TR/69, has the same relation as
its equation 2.7 and the balance as equation 2.8). The melting front is not followed: it lies where
H passes rho L / 2.

The block is cut into square cells with a node at every corner. A node exchanges heat with its four
neighbours; nodes on a side of the block hold half a cell, nodes in a corner a quarter. These are
the equations of linear triangles with the capacity of every cell placed in quarters at its corners,
as on the page "CO2 into an ionic liquid" of the same site. The time steps are explicit:

    H(new)  =  H + dt * (heat that flows to the node) / (volume of the node)

A step is stable while dt <= rho c (cell)^2 / (4 k), a little less at the upper side; the code uses
nine tenths of the largest stable step.

Checked against Neumann's exact solution for a deep layer whose face is held at a temperature (see
neumann below), against the exact series of the conduction before the melting begins (J. Crank, The
Mathematics of Diffusion, 2nd edition, 1975, section 4.3.6) and by the balance of the heat.

The case is that of my notebook "pcm solar". The notebook stops before the melting is in it; what was
missing and what was corrected is listed on the page named above.
Run "python pcm-solar-melting.py" for the opening case, "... --check" for the comparison with the
exact solutions and "... --data fields.npz" to store the fields over time.
Needs numpy and scipy.
"""
import math
import sys
import numpy as np
from scipy.special import erf, erfc

# ---------------------------------------------------------------------------------------------
# Values and their sources
# ---------------------------------------------------------------------------------------------
CONDUCTIVITY = 0.25      # W/(m K)   | the values of the notebook "pcm solar" for paraffin wax, which names no source for
DENSITY = 900.0          # kg/m3     | them. Values measured or given for paraffins in the literature are listed on the
HEAT_CAPACITY = 2100.0   # J/(kg K)  | page, section "Where the sliders start". The model uses one value for the solid and
MELTING = 320.0          # K         | the melt.
LATENT = 180.0e3         # J/kg      |
SURROUNDINGS = 300.0     # K. Surroundings and start: value of the notebook
LOSS = 25.0              # W/(m2 K). Heat loss coefficient of the upper side: value of the notebook, no source
SIDE = 0.02              # m. The block of the notebook, 2 cm x 2 cm
SUN = 1000.0             # W/m2. Sunlight taken up by a lit part: the irradiance of the standard test conditions of
                         # solar modules (source 7 of the page). The notebook names 1,000 W for the whole block.
TIME = 5 * 3600.0        # s. Time shown when the page opens: a choice of the page
PARTS = 12               # equal parts of the upper side, each lit or shaded
CELLS = 36               # cells along a side of the block
FRAMES = 120             # fields that a run keeps after the start
SAFETY = 0.9             # share of the largest stable time step that is used
PATTERNS = {             # which parts of the upper side are lit, from left to right
    "wide": [2 <= p < 10 for p in range(PARTS)],          # the middle two thirds: the opening case of the page
    "all": [True] * PARTS,
    "left": [p < PARTS // 2 for p in range(PARTS)],
    "alternate": [p % 2 == 0 for p in range(PARTS)],
    "middle": [PARTS // 3 <= p < 2 * PARTS // 3 for p in range(PARTS)],
}


# ---------------------------------------------------------------------------------------------
# The model
# ---------------------------------------------------------------------------------------------
def run(lit="wide", sun=SUN, loss=LOSS, side=SIDE, time=TIME, melting=MELTING, latent=LATENT, cells=CELLS, frames=FRAMES,
        wide=None, deep=None, fixed=None, start=SURROUNDINGS, k=CONDUCTIVITY, rho=DENSITY, cp=HEAT_CAPACITY, surroundings=SURROUNDINGS):
    """One run. lit: the name of a pattern, a list with one entry per part, or None for a side that is lit everywhere.
    wide, deep: cells of a block that is not square (the checks use columns of one cell). fixed: a temperature (K) at
    which the upper side is held instead of the sunlight and the loss; the checks against Neumann's solution use it.
    Returns a dict: t (s), temperature (K, fields [row from the bottom][column from the left]), share (heat of melting
    taken up, 0 to 1, same shape), melted (share of the material), stored, latent, lost and taken (J per metre of the
    third direction), first and all (s: when the melting begins and when all is melted, or None), dt and steps."""
    nx = cells if wide is None else wide
    nz = cells if deep is None else deep
    h = side / cells
    rho_c, rho_l = rho * cp, rho * latent
    wx = np.ones(nx + 1); wx[[0, -1]] = 0.5                  # a node on a side holds half a cell
    wz = np.ones(nz + 1); wz[[0, -1]] = 0.5
    volume = h * h * np.outer(wz, wx)                        # m3 per metre of the third direction
    if lit is None:
        cell_lit = np.ones(nx)
    else:
        parts = PATTERNS[lit] if isinstance(lit, str) else list(lit)
        cell_lit = np.array([1.0 if parts[min(PARTS - 1, c * PARTS // nx)] else 0.0 for c in range(nx)])
    sun_w = np.zeros(nx + 1)                                 # half of every edge of a cell goes to each of its two nodes
    sun_w[:-1] += 0.5 * h * sun * cell_lit
    sun_w[1:] += 0.5 * h * sun * cell_lit
    loss_w = loss * h * wx

    def enthalpy(t):
        return rho_l + rho_c * (t - melting) if t > melting else rho_c * (t - melting)

    def above(e):                                            # temperature above the melting temperature
        return np.where(e < 0.0, e, np.where(e > rho_l, e - rho_l, 0.0)) / rho_c

    e0 = enthalpy(start)
    H = np.full((nz + 1, nx + 1), e0)
    if fixed is not None:
        H[nz, :] = enthalpy(fixed)
    most = SAFETY * rho_c * h * h / (4.0 * k) / (1.0 if fixed is not None else 1.0 + loss * h / (2.0 * k))
    per = max(1, math.ceil(time / frames / most))
    steps = per * frames
    dt = time / steps
    kx, kz = k * wz[:, None], k * wx[None, :]                # a link that runs along a side of the block is half as wide
    out = dict(t=[], temperature=[], share=[], melted=[], stored=[], latent=[], lost=[], taken=[], dt=dt, steps=steps, h=h,
               first=None, all=None, power=float(sun_w.sum()))
    lost = 0.0

    def keep(n):
        share = np.clip(H / rho_l, 0.0, 1.0)
        latent_now = float((share * volume).sum() * rho_l)
        out["t"].append(n * dt)
        out["temperature"].append(melting + above(H))
        out["share"].append(share)
        out["melted"].append(float((share * volume).sum() / volume.sum()))
        out["stored"].append(float(((H - e0) * volume).sum()))
        out["latent"].append(latent_now)
        out["lost"].append(lost)
        out["taken"].append(out["power"] * n * dt)

    keep(0)
    for n in range(1, steps + 1):
        T = above(H)
        Q = np.zeros_like(T)                                 # heat that flows to every node, W per metre
        fx = kx * np.diff(T, axis=1)
        Q[:, :-1] += fx
        Q[:, 1:] -= fx
        fz = kz * np.diff(T, axis=0)
        Q[:-1, :] += fz
        Q[1:, :] -= fz
        if fixed is None:
            leaves = loss_w * (T[nz, :] + melting - surroundings)
            Q[nz, :] += sun_w - leaves
            lost += dt * float(leaves.sum())
            H += dt * Q / volume
        else:
            H[:nz, :] += dt * Q[:nz, :] / volume[:nz, :]
        if out["first"] is None and (H > 0.0).any():
            out["first"] = n * dt
        if out["all"] is None and not (H < rho_l).any():
            out["all"] = n * dt
        if n % per == 0:
            keep(n)
    return out


# ---------------------------------------------------------------------------------------------
# Exact solutions
# ---------------------------------------------------------------------------------------------
def neumann(near, far=0.0):
    """Neumann's solution for a deep layer whose face is held at a temperature above the melting temperature from the
    time 0 on (H. S. Carslaw and J. C. Jaeger, Conduction of Heat in Solids, 1959; here in the form of D. A. Tarzia,
    arXiv:1406.0552, equations 10 to 17, turned from freezing to melting and with the same properties in both phases).
    The front lies 2 lam sqrt(alpha t) below the face, and lam is the root of

        near exp(-lam^2) / erf(lam)  -  far exp(-lam^2) / erfc(lam)  =  lam sqrt(pi)

    near = c (T face - Tm) / L for the melt between the face and the front, far = c (Tm - T start) / L for the solid."""
    def g(x):
        return near * math.exp(-x * x) / math.erf(x) - (far * math.exp(-x * x) / math.erfc(x) if far else 0.0) - x * math.sqrt(math.pi)
    lo, hi = 1e-12, 1.0
    while g(hi) > 0.0:                                       # g falls from +infinity to -infinity
        hi *= 2.0
    for _ in range(200):
        mid = 0.5 * (lo + hi)
        if g(mid) > 0.0:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi)


def neumann_temperature(x, t, face, melting, start, alpha, lam):
    """Temperature of Neumann's solution x metres below the face after t seconds."""
    z = np.asarray(x, float) / (2.0 * math.sqrt(alpha * t))
    solid = melting + 0.0 * z if start == melting else start + (melting - start) * erfc(z) / math.erfc(lam)
    return np.where(z < lam, face - (face - melting) * erf(z) / math.erf(lam), solid)


def roots(biot, count=400):
    """The first positive roots of b tan b = Bi: the n-th lies between (n - 1) pi and (n - 1/2) pi (bisection)."""
    out = np.empty(count)
    for n in range(count):
        lo, hi = n * math.pi, n * math.pi + 0.5 * math.pi
        for _ in range(200):
            mid = 0.5 * (lo + hi)
            if mid * math.tan(mid) < biot:                   # b tan b rises from 0 to infinity between these bounds
                lo = mid
            else:
                hi = mid
        out[n] = 0.5 * (lo + hi)
    return out


def conduction(biot, fourier, s, terms=400):
    """Warming of a layer without melting, as a share of the final rise (Crank 1975, section 4.3.6): s is the height
    above the insulated side as a share of the thickness, fourier = alpha t / thickness^2 and biot = h thickness / k:
    1 - sum 2 sin b / (b + sin b cos b) cos(b s) exp(-b^2 fourier) over the roots b of b tan b = biot."""
    b = roots(biot, terms)[:, None]
    return 1.0 - (2.0 * np.sin(b) / (b + np.sin(b) * np.cos(b)) * np.cos(b * np.atleast_1d(s)[None, :]) * np.exp(-b * b * fourier)).sum(axis=0)


def melt_start(sun=SUN, loss=LOSS, side=SIDE, melting=MELTING, k=CONDUCTIVITY, rho=DENSITY, cp=HEAT_CAPACITY, surroundings=SURROUNDINGS):
    """When the melting begins if the whole upper side is lit: the time at which the surface of the exact series reaches
    the melting temperature (s), or None if it cannot. A lit surface gives back all it takes up at Ta + q / h."""
    need = (melting - surroundings) / (sun / loss)
    if need >= 1.0:
        return None
    biot, scale = loss * side / k, side * side * rho * cp / k
    at = lambda fo: float(conduction(biot, fo, 1.0, 2000)[0])
    lo, hi = 0.0, 1e-3
    while at(hi) < need:
        lo, hi = hi, 2.0 * hi
    for _ in range(80):
        mid = 0.5 * (lo + hi)
        if at(mid) < need:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi) * scale


# ---------------------------------------------------------------------------------------------
# The opening case of the page, the checks and the numbers for the test of the version in the browser
# ---------------------------------------------------------------------------------------------
ALPHA = CONDUCTIVITY / (DENSITY * HEAT_CAPACITY)


def neumann_case(start, deep=1, cells=CELLS, face=MELTING + 20.0):
    """A column whose upper side is held 20 K above the melting temperature, until the exact front has crossed nine tenths
    of the side. Returns the largest distance between the front of the code and the exact one (m), the largest difference
    of the temperatures at the end (K) and the coefficient lam."""
    lam = neumann(HEAT_CAPACITY * (face - MELTING) / LATENT, HEAT_CAPACITY * (MELTING - start) / LATENT)
    time = (0.9 * SIDE / (2.0 * lam)) ** 2 / ALPHA
    r = run(None, time=time, cells=cells, wide=1, deep=deep * cells, fixed=face, start=start, frames=90)
    depth = deep * SIDE
    front = np.array(r["melted"]) * depth                    # melted depth of the column
    exact = 2.0 * lam * np.sqrt(ALPHA * np.array(r["t"]))
    below = depth - np.arange(deep * cells + 1) * r["h"]     # depth of every node below the face, from the bottom row up
    field = np.abs(r["temperature"][-1][:, 0] - neumann_temperature(below, time, face, MELTING, start, ALPHA, lam)).max()
    return float(np.abs(front - exact)[9:].max()), float(field), lam   # the first tenth of the time: the front has crossed 10 cells


def checks():
    ok = True

    def line(name, value, limit, unit=""):
        nonlocal ok
        good = abs(value) <= limit
        ok = ok and good
        print(f"  {'ok ' if good else 'BAD'} {name}: {value:.3e}{unit} (limit {limit:g})")

    print("1 Neumann's solution: the root, and the balance of heat at its front")
    worst = 0.0
    for near, far in ((0.05, 0.0), (0.2333, 0.0), (0.2333, 0.2333), (1.0, 0.5), (3.0, 2.0)):
        lam = neumann(near, far)
        # heat that reaches the front through the melt minus heat that leaves into the solid, over what the front takes up
        gain = near * math.exp(-lam * lam) / math.erf(lam) - (far * math.exp(-lam * lam) / math.erfc(lam) if far else 0.0)
        worst = max(worst, abs(gain / (lam * math.sqrt(math.pi)) - 1.0))
    line("largest error of the balance at the front, five pairs of Stefan numbers", worst, 1e-12)

    print("2 A column held 20 K above the melting temperature against Neumann's solution")
    for cells in (18, 36, 72):
        f, t, lam = neumann_case(MELTING, cells=cells)
        print(f"     {cells} cells per side, solid at the melting temperature: front {100 * f / SIDE:.3f} % of the side, temperature {t:.3f} K")
    f1, t1, lam1 = neumann_case(MELTING)
    line(f"front, solid at the melting temperature (lam {lam1:.6f}), share of the side", f1 / SIDE, 0.003)
    f2, t2, lam2 = neumann_case(SURROUNDINGS, deep=12)
    line(f"front, solid 20 K below it (lam {lam2:.6f}), share of the side", f2 / SIDE, 0.003)
    line("temperatures of that case at the end, of the 40 K between face and start", t2 / 40.0, 0.01)

    print("3 Whole side lit, melting temperature out of reach: the code against the exact series of the conduction")
    r = run("all", melting=400.0, time=3600.0)
    s = np.linspace(0.0, 1.0, CELLS + 1)
    biot, worst = LOSS * SIDE / CONDUCTIVITY, 0.0
    for i in (1, 2, 5, 10, 30, 60, 120):
        exact = SURROUNDINGS + SUN / LOSS * conduction(biot, ALPHA * r["t"][i] / SIDE ** 2, s)
        worst = max(worst, np.abs(r["temperature"][i] - exact[:, None]).max() / (SUN / LOSS))
    line("largest difference, share of the final rise", worst, 0.002)
    whole = run(None, wide=1)
    line("start of the melting with the whole side lit against the exact series, s", whole["first"] - melt_start(), 2.0)

    print("4 The opening case: balance of the heat, range of the temperature, mirror image")
    r = run()
    line("sunlight taken up minus heat lost minus heat stored, share of the sunlight", (r["taken"][-1] - r["lost"][-1] - r["stored"][-1]) / r["taken"][-1], 1e-12)
    top = SURROUNDINGS + SUN / LOSS
    line("highest temperature above Ta + q / h, K", max(0.0, max(t.max() for t in r["temperature"]) - top), 1e-9)
    line("lowest temperature below Ta, K", max(0.0, SURROUNDINGS - min(t.min() for t in r["temperature"])), 1e-9)
    line("largest fall of a temperature from one kept field to the next, K", max(0.0, max((a - b).max() for a, b in zip(r["temperature"][:-1], r["temperature"][1:]))), 1e-9)
    a = run("left", time=3600.0)["temperature"][-1]
    b = run([p >= PARTS // 2 for p in range(PARTS)], time=3600.0)["temperature"][-1]
    line("left half lit against the mirror image of the right half lit, K", np.abs(a - b[:, ::-1]).max(), 1e-9)
    print("all checks passed" if ok else "A CHECK FAILED")
    return ok


def reference():
    """Numbers for the test that compares the version in the browser with this code."""
    import json
    r = run()
    nodes = list(range(0, (CELLS + 1) ** 2, 29))
    flat = lambda a: [float(a.ravel()[i]) for i in nodes]
    whole = run(None, wide=1)
    f1, t1, lam1 = neumann_case(MELTING)
    f2, t2, lam2 = neumann_case(SURROUNDINGS, deep=12)
    return json.dumps({"program": "pcm-solar-melting.py with numpy %s" % np.__version__, "nodes": nodes, "steps": r["steps"],
                       "opening": flat(r["temperature"][-1]), "half": flat(r["temperature"][FRAMES // 2]), "share": flat(r["share"][-1]),
                       "melted": [r["melted"][i] for i in range(0, FRAMES + 1, 12)], "stored": r["stored"][-1], "lost": r["lost"][-1],
                       "first": r["first"], "whole": {"melted": whole["melted"][-1], "first": whole["first"], "all": whole["all"]},
                       "start": melt_start(), "lam": [lam1, lam2], "front": [f1, f2], "field": t2,
                       "erf": [[x, math.erf(x), math.erfc(x)] for x in (0.05, 0.3, 1.0, 2.0, 2.9, 3.0, 3.5, 5.0)]})


def opening_case():
    r = run()
    whole = run(None, wide=1)
    per_area = lambda joule: joule / SIDE / 1e6               # J per metre of the third direction -> MJ per m2 of the upper side
    print("Melting of a phase change material heated by the sun: the opening case of the page")
    print(f"  block {1000 * SIDE:.0f} mm x {1000 * SIDE:.0f} mm, {CELLS} x {CELLS} cells, the middle two thirds of the upper side lit")
    print(f"  {r['steps']} time steps of {r['dt']:.3f} s for {TIME / 3600:.0f} h")
    print(f"  melting begins after {r['first'] / 60:.1f} min; with the whole side lit after {whole['first'] / 60:.2f} min (exact series: {melt_start() / 60:.2f} min)")
    print(f"  melted after {TIME / 3600:.0f} h: {100 * r['melted'][-1]:.1f} % of the material; with the whole side lit {100 * whole['melted'][-1]:.1f} %"
          + (f", all melted after {whole['all'] / 3600:.2f} h" if whole["all"] else ""))
    print(f"  hottest place {r['temperature'][-1].max() - 273.15:.1f} C; a lit surface gives back all it takes up at {SURROUNDINGS + SUN / LOSS - 273.15:.2f} C")
    print(f"  sunlight taken up {per_area(r['taken'][-1]):.2f} MJ/m2, given back {per_area(r['lost'][-1]):.2f}, stored {per_area(r['stored'][-1]):.2f}, of it as heat of melting {per_area(r['latent'][-1]):.2f}")


if __name__ == "__main__":
    if "--check" in sys.argv:
        sys.exit(0 if checks() else 1)
    elif "--reference" in sys.argv:
        print(reference())
    elif "--data" in sys.argv:
        name = sys.argv[sys.argv.index("--data") + 1]
        r = run()
        every = 10
        np.savez_compressed(name, time=np.array(r["t"][::every]), x=np.linspace(0, SIDE, CELLS + 1), z=np.linspace(0, SIDE, CELLS + 1),
                            temperature=np.array(r["temperature"][::every]), share=np.array(r["share"][::every]))
        print(f"written {name}: {len(r['t'][::every])} fields of {CELLS + 1} x {CELLS + 1} values, temperature in K and the share of the heat of melting taken up")
    else:
        opening_case()
