"""
CO2 into a layer of ionic liquid: finite element model (corrected version, December 2026)
==========================================================================================
Mohammadreza Jahanbakhsh, https://mrezajbh.dk/tool-co2-ionic-liquid.html

A square piece of liquid in cross-section. The gas lies on its upper side, the three other sides
are walls. CO2 diffuses in the liquid,

    dC/dt  =  D (d2C/dx2 + d2C/dy2)

and enters through the parts of the upper side that are open to the gas. There the rate of
exchange is proportional to the distance from equilibrium (Crank, The Mathematics of Diffusion,
2nd edition, 1975, section 4.3.6, equation 4.49):

    -D dC/dn  =  k (C - Ceq)

C      concentration of CO2 in the liquid at the place (x, y), mol/m3
D      diffusivity of CO2 in the liquid, m2/s
k      mass transfer coefficient at the surface, m/s
Ceq    concentration in the liquid that is in equilibrium with the gas, mol/m3
n      the direction out of the liquid

No CO2 passes the walls and the covered parts of the upper side. At the start the liquid holds
no CO2. The equation is linear, so the code works with c = C / Ceq, the saturation, from 0 to 1.

The equation is solved with linear triangles (Galerkin). The capacity of a cell and the
exchange through the surface are placed at the nodes (trapezoidal rule), which keeps every
value between 0 and 1. Time: backward Euler.

With the whole surface open the field depends on the depth alone, and Crank gives its exact
solution as a series (the same section): with s the height above the bottom, L the thickness,
Bi = k L / D and the positive roots b of  b tan b = Bi,

    c  =  1 - sum  2 sin b / (b + sin b cos b)  cos(b s / L)  exp(-b2 D t / L2)

What was corrected against the notebooks of 2024 is listed on the page named above.
Run "python co2-ionic-liquid-fem.py" for the opening case, "... --check" for the comparison with
the exact solutions and "... --data fields.npz" to store the fields over time.
Needs numpy and scipy.
"""
import sys
import numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import splu

# ---------------------------------------------------------------------------------------------
# Values and their sources
# ---------------------------------------------------------------------------------------------
DIFFUSIVITY = 1.5e-9     # m2/s. Value of the notebook of 2024, which names no source. Measured values for CO2
                         # in four 1-ethyl-3-methylimidazolium liquids at 303 to 333 K lie between 0.6e-10 and
                         # 38e-10 m2/s (Sohaib et al., Fluid Phase Equilibria 563, 113581 (2023), Table 6).
                         # No published value was found for the liquid of the notebook, [EpIm]Br on silica.
TRANSFER = 2.5e-5        # m/s. Mass transfer coefficient at the surface: value of the notebook, no source.
C_EQUILIBRIUM = 0.04     # mol/m3. Concentration in equilibrium with the gas ("c_bulk" of the notebook, no source).
                         # It only scales the field.
SIDE = 0.7e-3            # m. The square of liquid of the notebook, 0.7 mm x 0.7 mm
TIME = 60.0              # s. End of the run of the notebook
PARTS = 12               # equal parts of the upper side, each open to the gas or covered
STEPS = 600              # time steps of the page for the time shown
PATTERNS = {             # which parts of the upper side are open, from left to right
    "middle": [4 <= p <= 7 for p in range(PARTS)],
    "all": [True] * PARTS,
    "left": [p < PARTS // 2 for p in range(PARTS)],
    "every-second": [p % 2 == 0 for p in range(PARTS)],
    "one": [p == 5 for p in range(PARTS)],
}


# ---------------------------------------------------------------------------------------------
# Finite elements on a rectangle: nx x ny cells, two triangles in each, diagonals alternating
# ---------------------------------------------------------------------------------------------
def mesh(a, b, nx, ny):
    x, y = np.meshgrid(np.linspace(0.0, a, nx + 1), np.linspace(0.0, b, ny + 1))
    nodes = np.column_stack([x.ravel(), y.ravel()])
    i, j = np.meshgrid(np.arange(nx), np.arange(ny))
    i, j = i.ravel(), j.ravel()
    n00 = j * (nx + 1) + i
    n10, n01, n11 = n00 + 1, n00 + nx + 1, n00 + nx + 2
    even = (i + j) % 2 == 0
    t1 = np.where(even[:, None], np.column_stack([n00, n10, n11]), np.column_stack([n00, n10, n01]))
    t2 = np.where(even[:, None], np.column_stack([n00, n11, n01]), np.column_stack([n10, n11, n01]))
    tri = np.empty((2 * nx * ny, 3), dtype=np.int64)
    tri[0::2], tri[1::2] = t1, t2
    return {"a": a, "b": b, "nx": nx, "ny": ny, "nodes": nodes, "tri": tri}


def assemble(m, kappa, capacity=1.0):
    """Matrices of  capacity du/dt = div(kappa grad u)  on linear triangles.
    Returns the stiffness matrix K and the capacity at the nodes: a quarter of every cell at each of its
    four corners (the trapezoidal rule on the cell), so that every inner node has the same share."""
    p, t = m["nodes"], m["tri"]
    n, nt = len(p), len(t)
    x, y = p[t, 0], p[t, 1]
    bx = np.column_stack([y[:, 1] - y[:, 2], y[:, 2] - y[:, 0], y[:, 0] - y[:, 1]])
    cx = np.column_stack([x[:, 2] - x[:, 1], x[:, 0] - x[:, 2], x[:, 1] - x[:, 0]])
    area = 0.5 * (bx[:, 0] * cx[:, 1] - bx[:, 1] * cx[:, 0])
    assert np.all(area > 0)
    ke = (kappa / (4.0 * area))[:, None, None] * (bx[:, :, None] * bx[:, None, :] + cx[:, :, None] * cx[:, None, :])
    rows, cols = np.repeat(t, 3, axis=1).ravel(), np.tile(t, (1, 3)).ravel()
    K = coo_matrix((ke.ravel(), (rows, cols)), shape=(n, n)).tocsr()
    nx, ny = m["nx"], m["ny"]
    w = lambda k: np.r_[0.5, np.ones(k - 1), 0.5]                    # half a cell at the two ends of a line of nodes
    return K, capacity * (m["a"] / nx) * (m["b"] / ny) * np.outer(w(ny), w(nx)).ravel()


def edge(m, side, coefficient, outside=1.0, open_parts=None):
    """Exchange through one side of the rectangle, or through some of its equal parts:
    -kappa du/dn = coefficient (u - outside). "open_parts" lists for every part whether it is open.
    Returns what the exchange adds to the diagonal and to the load."""
    nx, ny, a, b = m["nx"], m["ny"], m["a"], m["b"]
    col, row = np.arange(nx + 1), np.arange(ny + 1)
    ids, length = {"bottom": (col, a / nx), "top": (ny * (nx + 1) + col, a / nx),
                   "left": (row * (nx + 1), b / ny), "right": (row * (nx + 1) + nx, b / ny)}[side]
    cells = len(ids) - 1
    is_open = np.ones(cells, dtype=bool)
    if open_parts is not None:
        assert cells % len(open_parts) == 0, "every part must hold the same number of cells"
        is_open = np.repeat(np.asarray(open_parts, dtype=bool), cells // len(open_parts))
    d, f = np.zeros(len(m["nodes"])), np.zeros(len(m["nodes"]))
    for e in np.flatnonzero(is_open):                          # half of every open cell goes to each of its two nodes
        for k in (ids[e], ids[e + 1]):
            d[k] += coefficient * length / 2.0
            f[k] += coefficient * outside * length / 2.0
    return d, f


def march(K, diagonal, capacity, load, u0, dt, steps, keep=None):
    """Backward Euler for  capacity du/dt + (K + diagonal) u = load.
    Returns the times and the states after every step (or what "keep" makes of each state)."""
    lu = splu((diags(capacity / dt) + K + diags(diagonal)).tocsc())
    u = np.array(u0, dtype=float)
    keep = keep or (lambda v: v.copy())
    out, times = [keep(u)], [0.0]
    for s in range(1, steps + 1):
        u = lu.solve(capacity / dt * u + load)
        out.append(keep(u))
        times.append(s * dt)
    return np.array(times), out


def grid(m, u):
    return np.asarray(u).reshape(m["ny"] + 1, m["nx"] + 1)


def mean(m, u):
    """Mean over the rectangle (trapezoidal rule on the grid, which is exact for the linear triangles)."""
    w = lambda n: np.r_[0.5, np.ones(n - 1), 0.5] / n
    return float(w(m["ny"]) @ grid(m, u) @ w(m["nx"]))


# ---------------------------------------------------------------------------------------------
# The layer of liquid
# ---------------------------------------------------------------------------------------------
def layer(surface="middle", side=SIDE, diffusivity=DIFFUSIVITY, transfer=TRANSFER, cells=6, right=0.0):
    """The square of liquid with its matrices. "surface": a name from PATTERNS or a list of PARTS booleans.
    "right" is a mass transfer coefficient at the right wall; it is used by one check only."""
    open_parts = PATTERNS[surface] if isinstance(surface, str) else list(surface)
    m = mesh(side, side, PARTS * cells, PARTS * cells)
    K, capacity = assemble(m, diffusivity)
    d, f = edge(m, "top", transfer, 1.0, open_parts)
    if right:
        d2, f2 = edge(m, "right", right, 1.0)
        d, f = d + d2, f + f2
    return {"mesh": m, "K": K, "capacity": capacity, "exchange": d, "load": f, "open": open_parts, "side": side,
            "D": diffusivity, "k": transfer, "biot": transfer * side / diffusivity, "time": side ** 2 / diffusivity}


def run(lay, time=TIME, steps=STEPS, keep=None):
    """The saturation c = C / Ceq at every node, from a liquid without CO2 to the time "time"."""
    return march(lay["K"], lay["exchange"], lay["capacity"], lay["load"], np.zeros(len(lay["load"])), time / steps, steps, keep)


# ---------------------------------------------------------------------------------------------
# Exact solutions for a surface that is open everywhere (Crank 1975, section 4.3.6)
# ---------------------------------------------------------------------------------------------
def roots(biot, count):
    """The first positive roots of  b tan b = Bi.  The n-th root lies between (n - 1) pi and (n - 1/2) pi."""
    out = np.empty(count)
    f = lambda b: b * np.sin(b) - biot * np.cos(b)
    for n in range(count):
        lo, hi = n * np.pi, n * np.pi + np.pi / 2
        flo = f(lo)
        for _ in range(200):
            mid = 0.5 * (lo + hi)
            if mid == lo or mid == hi:
                break
            if (f(mid) > 0) == (flo > 0):
                lo = mid
            else:
                hi = mid
        out[n] = 0.5 * (lo + hi)
    return out


def sheet(biot, fourier, s, terms=400):
    """Saturation at the height s (as a share of the thickness, 0 at the wall, 1 at the surface) after the
    time Fo = D t / L2, for a layer whose whole surface is open."""
    s = np.asarray(s, dtype=float)
    if fourier <= 0:
        return np.zeros_like(s)
    b = roots(biot, terms)
    a = 2 * np.sin(b) / (b + np.sin(b) * np.cos(b))
    return 1.0 - (a * np.exp(-b * b * fourier)) @ np.cos(np.outer(b, s))


def uptake(biot, fourier, terms=400):
    """Mean saturation of the layer after the time Fo = D t / L2 (the uptake as a share of the final uptake)."""
    if fourier <= 0:
        return 0.0
    b = roots(biot, terms)
    a = 2 * np.sin(b) ** 2 / (b * (b + np.sin(b) * np.cos(b)))
    return float(1.0 - a @ np.exp(-b * b * fourier))


def uptake_no_resistance(fourier, terms=400):
    """Mean saturation without a resistance at the surface: the surface is at equilibrium from the start
    (Crank 1975, section 4.3.2: a plane sheet with constant concentration at the surface)."""
    n = np.arange(terms)
    return float(1.0 - 8 / np.pi ** 2 * np.sum(np.exp(-(2 * n + 1) ** 2 * np.pi ** 2 * fourier / 4) / (2 * n + 1) ** 2))


# ---------------------------------------------------------------------------------------------
# The opening case of the page
# ---------------------------------------------------------------------------------------------
def opening_case():
    lay = layer()
    m = lay["mesh"]
    times, means = run(lay, keep=lambda v: mean(m, v))
    _, out = run(lay)
    u = grid(m, out[-1])
    fo = DIFFUSIVITY * TIME / SIDE ** 2
    print("CO2 into a square of ionic liquid, opening case of the page: the middle third of the surface is open")
    print(f"  side of the square     {1e3 * SIDE:.2f} mm, mesh {m['nx']} x {m['ny']} cells")
    print(f"  Biot number k L / D    {lay['biot']:.2f}")
    print(f"  diffusion time L2 / D  {lay['time']:.0f} s")
    print(f"  after {TIME:.0f} s           mean saturation {100 * means[-1]:.1f} %, highest {100 * u.max():.1f} %, lowest {100 * u.min():.2f} %")
    print(f"  with Ceq = {C_EQUILIBRIUM} mol/m3   mean concentration {C_EQUILIBRIUM * means[-1]:.4f} mol/m3")
    print(f"  whole surface open     mean saturation {100 * uptake(lay['biot'], fo):.1f} % (exact series)")
    return lay, times, means, u


# ---------------------------------------------------------------------------------------------
# Checks
# ---------------------------------------------------------------------------------------------
def product_case(cells=6, steps=STEPS, time=TIME):
    """Surface and right wall both open: the exact field is 1 - (1 - c of the depth) (1 - c of the width)."""
    lay = layer("all", cells=cells, right=TRANSFER / 4)
    m = lay["mesh"]
    _, out = run(lay, time, steps)
    s = np.linspace(0, 1, m["nx"] + 1)
    fo = DIFFUSIVITY * time / SIDE ** 2
    exact = 1 - np.outer(1 - sheet(lay["biot"], fo, s), 1 - sheet(lay["biot"] / 4, fo, s))
    return float(np.abs(grid(m, out[-1]) - exact).max())


def checks():
    ok = True

    def line(name, value, limit, unit=""):
        nonlocal ok
        good = abs(value) <= limit
        ok = ok and good
        print(f"  {'ok ' if good else 'BAD'} {name}: {value:.3e}{unit} (limit {limit:g})")

    bi, fo_end = TRANSFER * SIDE / DIFFUSIVITY, DIFFUSIVITY * TIME / SIDE ** 2
    print("1 The roots of b tan b = Bi and the series")
    worst = 0.0
    for b_ in (0.01, 0.1, 1.0, bi, 100.0, 1e4):
        r = roots(b_, 400)
        worst = max(worst, (np.abs(r * np.sin(r) - b_ * np.cos(r)) / np.hypot(r, b_)).max())   # the error of a root as an angle
    line("largest error of the first 400 roots", worst, 1e-12, " rad")
    r = roots(bi, 20000)
    line("sum of the coefficients of the uptake minus 1", float(np.sum(2 * np.sin(r) ** 2 / (r * (r + np.sin(r) * np.cos(r))))) - 1.0, 1e-8)
    line("large Biot number against the sheet without surface resistance", uptake(1e9, 0.2) - uptake_no_resistance(0.2), 1e-8)

    print("2 Whole surface open: finite elements against the exact series, at all nodes")
    lay = layer("all")
    m = lay["mesh"]
    s = np.linspace(0, 1, m["ny"] + 1)
    errs = {}
    for steps in (300, 600, 1200):
        times, out = run(lay, steps=steps)
        e = []
        for share in (0.1, 0.25, 0.5, 1.0):
            k = round(share * steps)
            exact = sheet(bi, DIFFUSIVITY * times[k] / SIDE ** 2, s)
            e.append(np.abs(grid(m, out[k]) - exact[:, None]).max())
        errs[steps] = e
        print(f"     {steps} steps: largest difference after 6, 15, 30 and 60 s: " + ", ".join(f"{100 * x:.3f}" for x in e) + " % of Ceq")
    line("largest difference with the 600 steps of the page", max(errs[600]), 0.005)
    line("order in time minus 1", np.log2(errs[300][3] / errs[600][3]) - 1.0, 0.25)
    times, means = run(lay, keep=lambda v: mean(m, v))
    line("mean saturation after 60 s against the exact uptake", means[-1] - uptake(bi, fo_end), 0.003)

    print("3 Surface and right wall open: finite elements against the product of two series")
    for cells in (3, 6):
        print(f"     {PARTS * cells} x {PARTS * cells} cells: largest difference {100 * product_case(cells):.3f} % of Ceq")
    line("largest difference on the mesh of the page", product_case(), 0.005)

    print("4 Balance and range, random cases")
    rnd = np.random.default_rng(7)
    balance, low, high, fall = 0.0, 0.0, 0.0, 0.0
    for _ in range(40):
        lay = layer(list(rnd.random(PARTS) < 0.5), side=10 ** rnd.uniform(-4, -2.7), diffusivity=10 ** rnd.uniform(-10.3, -8.4),
                    transfer=10 ** rnd.uniform(-7, -3), cells=3)
        m = lay["mesh"]
        steps, time = 60, lay["time"] * 10 ** rnd.uniform(-2, 0.5)
        _, out = run(lay, time, steps)
        dt = time / steps
        entered = sum(dt * float(lay["load"].sum() - lay["exchange"] @ u) for u in out[1:])   # what crossed the surface
        held = float(lay["capacity"] @ out[-1])                                                # what the liquid holds
        if held > 0:
            balance = max(balance, abs(entered / held - 1.0))
        low, high = min(low, min(u.min() for u in out)), max(high, max(u.max() for u in out) - 1.0)
        fall = min(fall, min((b - a).min() for a, b in zip(out[:-1], out[1:])))
    line("CO2 that crossed the surface against CO2 in the liquid", balance, 1e-9)
    line("lowest saturation below 0", -low, 1e-12)
    line("highest saturation above 1", high, 1e-12)
    line("largest fall of a value from one step to the next", -fall, 1e-12)

    print("5 Mirror image: the left half open against the right half open")
    left, right = layer("left"), layer([p >= PARTS // 2 for p in range(PARTS)])
    _, a = run(left, steps=120)
    _, b = run(right, steps=120)
    line("largest difference", np.abs(grid(left["mesh"], a[-1]) - grid(right["mesh"], b[-1])[:, ::-1]).max(), 1e-12)
    print("all checks passed" if ok else "A CHECK FAILED")
    return ok


def reference():
    """Numbers for the test that compares the version in the browser with this code."""
    import json
    lay = layer()
    m = lay["mesh"]
    _, out = run(lay)
    nodes = list(range(0, len(out[-1]), 37))
    full = layer("all")
    _, out_all = run(full)
    times, means = run(lay, keep=lambda v: mean(m, v))
    bi = lay["biot"]
    return json.dumps({"program": "co2-ionic-liquid-fem.py with numpy %s" % np.__version__, "nodes": nodes,
                       "opening": [float(out[-1][i]) for i in nodes], "half": [float(out[STEPS // 2][i]) for i in nodes],
                       "all": [float(out_all[-1][i]) for i in nodes],
                       "means": [float(means[k]) for k in range(0, STEPS + 1, 60)],
                       "roots": [float(x) for x in roots(bi, 8)],
                       "uptake": [[fo, uptake(bi, fo)] for fo in (0.01, 0.05, 0.2, 1.0)],
                       "product": product_case()})


if __name__ == "__main__":
    if "--check" in sys.argv:
        sys.exit(0 if checks() else 1)
    elif "--reference" in sys.argv:
        print(reference())
    elif "--data" in sys.argv:
        name = sys.argv[sys.argv.index("--data") + 1]
        lay = layer()
        m = lay["mesh"]
        times, out = run(lay)
        every = 10
        np.savez_compressed(name, time=times[::every], x=np.linspace(0, SIDE, m["nx"] + 1), y=np.linspace(0, SIDE, m["ny"] + 1),
                            c=np.array([grid(m, u) for u in out[::every]]), open=np.array(lay["open"]))
        print(f"written {name}: {len(times[::every])} fields of {m['ny'] + 1} x {m['nx'] + 1} values, saturation C / Ceq")
    else:
        opening_case()
