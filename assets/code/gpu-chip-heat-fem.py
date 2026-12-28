"""
Heat in a GPU die: finite element model in plan view (corrected version, December 2026)
=========================================================================================
Mohammadreza Jahanbakhsh, https://mrezajbh.dk/tool-gpu-chip-heat.html

The die is a thin plate of silicon. Heat is released on its face by the circuits and leaves
through the same face to a cooler; the four edges are taken as insulated. Averaged over the
thickness d of the die, the energy balance per square metre of face is

    rho c d  dT/dt  =  d k (d2T/dx2 + d2T/dy2)  +  q(x, y)  -  h (T - Tc)

T      temperature of the die at the place (x, y), K
q      heat released per area of the face, W/m2 (the power map)
h      heat transfer coefficient from the face to the coolant at the temperature Tc, W/(m2 K).
       A cooler with the thermal resistance R (K/W) on a die of the area A has h = 1 / (R A).
k, rho, c   thermal conductivity, density and specific heat of silicon

The equation is solved with linear triangles (Galerkin). The heat capacity and the cooling of a
triangle are placed at its three corners (nodal quadrature), which keeps every temperature
between the coolant and the hottest steady value. Time: theta method, backward Euler by default.

What was corrected against the notebooks of 2024 is listed on the page named above.
Run "python gpu-chip-heat-fem.py" for the opening case and "python gpu-chip-heat-fem.py --check"
for the comparison with exact solutions and with the NAFEMS benchmarks T3 and T4.
Needs numpy and scipy.
"""
import sys
import numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import splu

# ---------------------------------------------------------------------------------------------
# Values and their sources
# ---------------------------------------------------------------------------------------------
DIE_AREA = 826e-6        # m2. NVIDIA, "NVIDIA Ampere Architecture In-Depth" (2020): die size 826 mm2
SM_COLUMNS, SM_ROWS = 12, 9   # 108 streaming multiprocessors (same source). The source does not say where
                         # they lie on the die: 12 x 9 equal blocks is the assumption of the notebook of 2024.
POWER = 400.0            # W. Same source: 400 W for the whole module, so an upper bound for the die.
SM_SHARE = 0.70          # share of the power released in the multiprocessors: value of the notebook, no source.
K_SI = 130.0             # W/(m K). Ioffe Institute, NSM archive, silicon: 1.3 W/(cm K)
RHO_SI = 2329.0          # kg/m3. Same archive: 2.329 g/cm3
C_SI = 700.0             # J/(kg K). Same archive: 0.7 J/(g K)
THICKNESS = 0.5e-3       # m. Die of the test cases of Huang et al., IEEE Trans. Computers 57, 1277 (2008);
                         # no published value was found for the thickness of the A100 die.
RESISTANCE = 0.10        # K/W from the die to the coolant. Lumped resistance between the heat sink and the air
                         # in the same test case; no published value was found for the A100's own cooler.
T_COOLANT = 25.0         # degrees C (ambient of the same paper)


# ---------------------------------------------------------------------------------------------
# Mesh: a rectangle a x b cut into nx x ny cells, every cell into two triangles. The diagonals
# alternate, so the mesh is its own mirror image when nx and ny are even.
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
    return {"a": a, "b": b, "nx": nx, "ny": ny, "nodes": nodes, "tri": tri, "cell": np.repeat(np.arange(nx * ny), 2)}


def assemble(m, kappa, capacity=0.0, sink=0.0, load=0.0):
    """Matrices of  capacity du/dt = div(kappa grad u) - sink u + load  on linear triangles.
    Every coefficient is one number or one value per triangle.
    Returns the stiffness matrix K, and at the nodes the capacity, the sink and the load."""
    p, t = m["nodes"], m["tri"]
    n, nt = len(p), len(t)
    x, y = p[t, 0], p[t, 1]                                   # (nt, 3)
    bx = np.column_stack([y[:, 1] - y[:, 2], y[:, 2] - y[:, 0], y[:, 0] - y[:, 1]])
    cx = np.column_stack([x[:, 2] - x[:, 1], x[:, 0] - x[:, 2], x[:, 1] - x[:, 0]])
    area = 0.5 * (bx[:, 0] * cx[:, 1] - bx[:, 1] * cx[:, 0])
    assert np.all(area > 0)
    full = lambda v: np.broadcast_to(np.asarray(v, dtype=float), (nt,))
    ke = (full(kappa) / (4.0 * area))[:, None, None] * (bx[:, :, None] * bx[:, None, :] + cx[:, :, None] * cx[:, None, :])
    rows, cols = np.repeat(t, 3, axis=1).ravel(), np.tile(t, (1, 3)).ravel()
    K = coo_matrix((ke.ravel(), (rows, cols)), shape=(n, n)).tocsr()
    at_nodes = lambda v: np.bincount(t.ravel(), weights=np.repeat(full(v) * area / 3.0, 3), minlength=n)
    return K, at_nodes(capacity), at_nodes(sink), at_nodes(load)


def edge(m, side, coefficient, outside=0.0):
    """Exchange with the surroundings through one side of the rectangle:
    -kappa du/dn = coefficient (u - outside). Returns what it adds to the diagonal and to the load."""
    nx, ny, a, b = m["nx"], m["ny"], m["a"], m["b"]
    col, row = np.arange(nx + 1), np.arange(ny + 1)
    ids, length = {"bottom": (col, a / nx), "top": (ny * (nx + 1) + col, a / nx),
                   "left": (row * (nx + 1), b / ny), "right": (row * (nx + 1) + nx, b / ny)}[side]
    w = np.full(len(ids), length)
    w[[0, -1]] = length / 2.0
    d, f = np.zeros(len(m["nodes"])), np.zeros(len(m["nodes"]))
    d[ids], f[ids] = coefficient * w, coefficient * outside * w
    return d, f


def side_nodes(m, side):
    nx, ny = m["nx"], m["ny"]
    col, row = np.arange(nx + 1), np.arange(ny + 1)
    return {"bottom": col, "top": ny * (nx + 1) + col, "left": row * (nx + 1), "right": row * (nx + 1) + nx}[side]


def steady(K, diagonal, load, fixed=None, value=0.0):
    """Solves (K + diagonal) u = load; the nodes in "fixed" are held at "value"."""
    A = (K + diags(diagonal)).tocsc()
    n = A.shape[0]
    u = np.zeros(n)
    free = np.ones(n, dtype=bool)
    if fixed is not None:
        free[fixed] = False
        u[fixed] = value
    rhs = load - A @ u
    u[free] = splu(A[free][:, free].tocsc()).solve(rhs[free])
    return u


def march(K, diagonal, capacity, load, u0, dt, steps, theta=1.0, fixed=None, value=None, keep=None):
    """Theta method for  capacity du/dt + (K + diagonal) u = load.  theta = 1 is backward Euler,
    theta = 0.5 Crank-Nicolson. "value(t)" gives the temperature of the fixed nodes at the time t.
    Returns the times and the states after every step (or what "keep" makes of each state)."""
    A = (K + diags(diagonal)).tocsc()
    n = A.shape[0]
    free = np.ones(n, dtype=bool)
    if fixed is not None:
        free[fixed] = False
    M = diags(capacity / dt).tocsc()
    left = (M + theta * A).tocsc()
    right = (M - (1.0 - theta) * A).tocsc()
    lu = splu(left[free][:, free].tocsc())
    u = np.array(u0, dtype=float)
    keep = keep or (lambda v: v.copy())
    out, times = [keep(u)], [0.0]
    for s in range(1, steps + 1):
        rhs = right @ u + load
        if fixed is not None:
            new = np.zeros(n)
            new[fixed] = value(s * dt)
            rhs = rhs - left @ new
            new[free] = lu.solve(rhs[free])
            u = new
        else:
            u = lu.solve(rhs)
        out.append(keep(u))
        times.append(s * dt)
    return np.array(times), out


# ---------------------------------------------------------------------------------------------
# The die
# ---------------------------------------------------------------------------------------------
def power_map(m, power, share, working, columns=SM_COLUMNS, rows=SM_ROWS):
    """Heat released per area, one value per triangle (W/m2). Every working multiprocessor block
    releases share * power / (number of blocks); the rest of the power is spread evenly over the die
    and stays on. "working" is a (rows, columns) array of 0 and 1. The mesh must fit the blocks."""
    nx, ny = m["nx"], m["ny"]
    assert nx % columns == 0 and ny % rows == 0, "the cells must fit the blocks"
    area = m["a"] * m["b"]
    block = area / (columns * rows)
    ci, cj = np.arange(nx * ny) % nx, np.arange(nx * ny) // nx
    on = np.asarray(working, dtype=float)[cj * rows // ny, ci * columns // nx]
    q_cell = (1.0 - share) * power / area + on * share * power / (columns * rows) / block
    return q_cell[m["cell"]]


def pattern(name):
    """Which multiprocessors work: an array (rows, columns) of 0 and 1, the first row at the lower edge."""
    r, c = np.meshgrid(np.arange(SM_ROWS), np.arange(SM_COLUMNS), indexing="ij")
    return {"half": c < SM_COLUMNS // 2, "all": c >= 0, "checker": (r + c) % 2 == 0,
            "centre": (c >= 4) & (c <= 7) & (r >= 3) & (r <= 5), "none": c < 0}[name].astype(float)


def die(power=POWER, share=SM_SHARE, working="half", area=DIE_AREA, thickness=THICKNESS, k=K_SI, rho=RHO_SI, c=C_SI,
        resistance=RESISTANCE, cells=6):
    """The model of the die with "cells" cells across a block. "working" is the name of a pattern or an array.
    Returns the mesh, the matrices and the coefficients. The temperature is counted from the coolant."""
    side = np.sqrt(area)                                   # the die is drawn as a square of the published area
    nx, ny = SM_COLUMNS * cells, SM_ROWS * int(round(cells * SM_COLUMNS / SM_ROWS))
    m = mesh(side, side, nx, ny)
    working = pattern(working) if isinstance(working, str) else np.asarray(working, dtype=float)
    h = 1.0 / (resistance * area)
    q = power_map(m, power, share, working)
    K, cap, sink, load = assemble(m, k * thickness, rho * c * thickness, h, q)
    block_q = (1.0 - share) * power / area + working * share * power / working.size / (area / working.size)
    return {"mesh": m, "K": K, "capacity": cap, "sink": sink, "load": load, "h": h, "q": q, "working": working,
            "block_q": block_q, "resistance": resistance,
            "length": np.sqrt(k * thickness / h), "time": rho * c * thickness / h, "biot": h * thickness / k,
            "power": float(np.sum(load)), "kd": k * thickness, "cd": rho * c * thickness}


def series(d, x, y, terms=400, time=None):
    """Exact solution for a rectangle with insulated edges: a double cosine series. Steady state, or
    the state at the time "time" after the power was switched on with the die at the coolant temperature.
    x and y are 1D arrays; returns the rise above the coolant on the grid (len(y), len(x))."""
    m = d["mesh"]
    a, b = m["a"], m["b"]
    rows, columns = d["working"].shape
    mm = np.arange(terms + 1)

    def integrals(edges, length):                        # integral of cos(m pi s / length) over every block
        s = np.sin(np.outer(mm[1:], edges) * np.pi / length) * (length / (np.pi * mm[1:, None]))
        return np.vstack([np.diff(edges)[None, :], np.diff(s, axis=1)])           # (terms + 1, blocks)

    ix = integrals(np.linspace(0, a, columns + 1), a)
    iy = integrals(np.linspace(0, b, rows + 1), b)
    eps = np.where(mm == 0, 1.0, 2.0)
    Q = (eps[:, None] * eps[None, :]) / (a * b) * (iy @ d["block_q"] @ ix.T)       # (n, m): the y index first
    lam = d["h"] + d["kd"] * np.pi ** 2 * ((mm[None, :] / a) ** 2 + (mm[:, None] / b) ** 2)
    amp = Q / lam
    if time is not None:
        amp = amp * (1.0 - np.exp(-lam * time / d["cd"]))
    return np.cos(np.outer(y, mm) * np.pi / b) @ amp @ np.cos(np.outer(x, mm) * np.pi / a).T


def grid(m, u):
    return np.asarray(u).reshape(m["ny"] + 1, m["nx"] + 1)


def opening_case():
    d = die()
    m = d["mesh"]
    u = grid(m, steady(d["K"], d["sink"], d["load"]))
    x, y = np.linspace(0, m["a"], m["nx"] + 1), np.linspace(0, m["b"], m["ny"] + 1)
    exact = series(d, x, y)
    print("A100 die, opening case of the page: the multiprocessors of the left half work")
    print(f"  side of the die        {1e3 * m['a']:.2f} mm, mesh {m['nx']} x {m['ny']} cells")
    print(f"  heat transfer coeff.   {d['h']:.0f} W/(m2 K)")
    print(f"  spreading length       {1e3 * d['length']:.2f} mm, time constant {d['time']:.4f} s, Biot number {d['biot']:.3f}")
    print(f"  power released         {d['power']:.1f} W")
    print(f"  hottest / mean / coolest  {T_COOLANT + u.max():.2f} / {T_COOLANT + mean(m, u):.2f} / {T_COOLANT + u.min():.2f} degrees C")
    print(f"  largest difference to the exact series  {np.abs(u - exact).max():.2e} K")
    return d, u


def mean(m, u):
    """Mean over the face (trapezoidal rule on the grid, which is exact for the linear triangles)."""
    w = lambda n: np.r_[0.5, np.ones(n - 1), 0.5] / n
    return float(w(m["ny"]) @ grid(m, u) @ w(m["nx"]))


# ---------------------------------------------------------------------------------------------
# Checks
# ---------------------------------------------------------------------------------------------
def nafems_t4(nx=30, ny=50):
    """NAFEMS benchmark T4: steady conduction in a plate 0.6 m x 1.0 m, k = 52 W/(m K); 100 degrees C at the
    bottom, insulated on the left, convection with 750 W/(m2 K) to 0 degrees C on the right and at the top.
    Target: 18.25 degrees C at the point (0.6 m, 0.2 m)."""
    m = mesh(0.6, 1.0, nx, ny)
    K, _, _, load = assemble(m, 52.0)
    d1, f1 = edge(m, "right", 750.0, 0.0)
    d2, f2 = edge(m, "top", 750.0, 0.0)
    u = grid(m, steady(K, d1 + d2, load + f1 + f2, fixed=side_nodes(m, "bottom"), value=100.0))
    assert ny % 5 == 0
    return u[ny // 5, nx]


def nafems_t3(nx=20, dt=0.25, theta=1.0):
    """NAFEMS benchmark T3: a bar of 0.1 m, k = 35.0 W/(m K), c = 440.5 J/(kg K), rho = 7200 kg/m3, at 0 degrees C
    at the start; one end at 0, the other at 100 sin(pi t / 40) degrees C. Target: 36.60 degrees C at 0.08 m after 32 s."""
    m = mesh(0.1, 0.01, nx, 2)
    K, cap, _, load = assemble(m, 35.0, 7200.0 * 440.5)
    left, right = side_nodes(m, "left"), side_nodes(m, "right")
    fixed = np.r_[left, right]
    value = lambda t: np.r_[np.zeros(len(left)), np.full(len(right), 100.0 * np.sin(np.pi * t / 40.0))]
    steps = int(round(32.0 / dt))
    _, out = march(K, np.zeros(len(cap)), cap, load, np.zeros(len(cap)), dt, steps, theta, fixed, value)
    assert (nx * 8) % 10 == 0
    return grid(m, out[-1])[1, nx * 8 // 10]


def t3_exact(x=0.08, t=32.0, terms=2000):
    """The same problem by separation of variables (mathematics, for comparison with the published target)."""
    L, alpha, w = 0.1, 35.0 / (7200.0 * 440.5), np.pi / 40.0
    n = np.arange(1, terms + 1)
    lam = alpha * (n * np.pi / L) ** 2
    cn = 2.0 * (-1.0) ** (n + 1) / (n * np.pi)
    vn = -100.0 * w * cn * (lam * np.cos(w * t) + w * np.sin(w * t) - lam * np.exp(-lam * t)) / (lam ** 2 + w ** 2)
    return 100.0 * x / L * np.sin(w * t) + float(np.sum(vn * np.sin(n * np.pi * x / L)))


def checks():
    ok = True

    def line(name, value, limit, unit=""):
        nonlocal ok
        good = abs(value) <= limit
        ok = ok and good
        print(f"  {'ok ' if good else 'BAD'} {name}: {value:.3e}{unit} (limit {limit:g})")

    print("1 Uniform power: T = Tc + q / h everywhere")
    d = die(working="all")
    u = steady(d["K"], d["sink"], d["load"])
    line("largest difference", np.abs(u - POWER / DIE_AREA / d["h"]).max(), 1e-9, " K")

    print("2 Opening case against the exact cosine series, three meshes")
    errs = []
    for cells in (3, 6, 12):
        d = die(cells=cells)
        m = d["mesh"]
        u = grid(m, steady(d["K"], d["sink"], d["load"]))
        ex = series(d, np.linspace(0, m["a"], m["nx"] + 1), np.linspace(0, m["b"], m["ny"] + 1), terms=960)
        errs.append(np.abs(u - ex).max())
        print(f"     {m['nx']} x {m['ny']} cells: largest difference {errs[-1]:.3e} K of a rise of {ex.max():.2f} K")
    line("largest difference on the mesh of the page", errs[1], 0.05, " K")
    line("order of convergence minus 2", np.log2(errs[1] / errs[2]) - 2.0, 0.4)

    print("3 A hard case: the group of 12 in the middle, die of 0.1 mm, cooler of 0.02 K/W")
    d = die(working="centre", thickness=0.1e-3, resistance=0.02)
    m = d["mesh"]
    u = grid(m, steady(d["K"], d["sink"], d["load"]))
    ex = series(d, np.linspace(0, m["a"], m["nx"] + 1), np.linspace(0, m["b"], m["ny"] + 1), terms=1920)
    print(f"     rise between {ex.min():.2f} and {ex.max():.2f} K, spreading length {1e3 * d['length']:.2f} mm")
    line("largest difference", np.abs(u - ex).max(), 0.5, " K")

    print("4 Energy balance: heat to the coolant = power released")
    line("relative difference", float(d["sink"] @ u.ravel()) / d["power"] - 1.0, 1e-10)

    print("5 Switching on: time steps against the exact series in time")
    d = die()
    m = d["mesh"]
    x, y = np.linspace(0, m["a"], m["nx"] + 1), np.linspace(0, m["b"], m["ny"] + 1)
    tau = d["time"]
    for theta in (1.0, 0.5):
        e = []
        for n in (50, 100):
            _, out = march(d["K"], d["sink"], d["capacity"], d["load"], np.zeros(len(d["load"])), tau / n, n, theta)
            e.append(np.abs(grid(m, out[-1]) - series(d, x, y, time=tau)).max())
        print(f"     theta {theta}: largest difference after one time constant {e[0]:.3e} K with 50 steps, {e[1]:.3e} K with 100")
        if theta == 1.0:
            line("backward Euler, 100 steps", e[1], 0.2, " K")
            line("order minus 1", np.log2(e[0] / e[1]) - 1.0, 0.2)
    _, out = march(d["K"], d["sink"], d["capacity"], d["load"], np.zeros(len(d["load"])), tau / 100, 300, 1.0, keep=lambda v: mean(m, v))
    recurrence = d["power"] * d["resistance"] * (1 - 1.01 ** -np.arange(301.0))      # backward Euler gives the mean exactly this recurrence
    line("mean temperature against its own recurrence", np.abs(np.array(out) - recurrence).max(), 1e-9, " K")

    print("6 NAFEMS T4 (target 18.25 degrees C)")
    for nx, ny in ((15, 25), (30, 50), (60, 100)):
        print(f"     {nx} x {ny} cells: {nafems_t4(nx, ny):.3f}")
    line("difference on 30 x 50 cells", nafems_t4() - 18.25, 0.2, " K")

    print("7 NAFEMS T3 (target 36.60 degrees C; by separation of variables %.3f)" % t3_exact())
    for nx, dt in ((10, 1.0), (20, 0.25), (40, 0.0625)):
        print(f"     {nx} cells, step {dt} s: backward Euler {nafems_t3(nx, dt):.3f}, Crank-Nicolson {nafems_t3(nx, dt, 0.5):.3f}")
    line("difference, 40 cells and 0.0625 s", nafems_t3(40, 0.0625) - 36.60, 0.2, " K")
    print("all checks passed" if ok else "A CHECK FAILED")
    return ok


def reference():
    """Numbers for the test that compares the version in the browser with this code."""
    import json
    d = die()
    m = d["mesh"]
    u = steady(d["K"], d["sink"], d["load"])
    nodes = list(range(0, len(u), 37))
    tau = d["time"]
    _, out = march(d["K"], d["sink"], d["capacity"], d["load"], np.zeros(len(u)), tau / 100, 100, 1.0)
    hard = die(working="centre", thickness=0.1e-3, resistance=0.02)
    uh = steady(hard["K"], hard["sink"], hard["load"])
    return json.dumps({"program": "gpu-chip-heat-fem.py with numpy %s" % np.__version__, "nodes": nodes,
                       "opening": [float(u[i]) for i in nodes], "warm": [float(out[-1][i]) for i in nodes],
                       "hard": [float(uh[i]) for i in nodes],
                       "t4": [[nx, ny, float(nafems_t4(nx, ny))] for nx, ny in ((15, 25), (30, 50), (60, 100))],
                       "t3": [[nx, dt, th, float(nafems_t3(nx, dt, th))] for nx, dt, th in ((10, 1.0, 1.0), (20, 0.25, 1.0), (40, 0.0625, 1.0), (40, 0.0625, 0.5))],
                       "t3_exact": t3_exact()})


if __name__ == "__main__":
    if "--check" in sys.argv:
        sys.exit(0 if checks() else 1)
    elif "--reference" in sys.argv:
        print(reference())
    else:
        opening_case()
