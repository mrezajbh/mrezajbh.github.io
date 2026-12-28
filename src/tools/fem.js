// Finite elements on a rectangle, for the two transport tools of the site (heat in a chip, a gas into a liquid layer):
//
//   capacity ∂u/∂t = ∇·(κ ∇u) − sink · u + load        on 0 … a times 0 … b
//
// with linear triangles (Galerkin). The rectangle is cut into nx × ny cells and every cell into two triangles; the diagonals
// alternate, so the mesh is its own mirror image when nx and ny are even. The capacity, the sink and the exchange through the
// sides are placed at the corners of the triangles (nodal quadrature). On these right-angled triangles the matrix of a step is
// then an M-matrix: no value can leave the range of the values around it.
// A side is insulated unless it exchanges with the surroundings (exchange) or its nodes are held (the list "fixed").
// The matrices are symmetric with a narrow band and are stored by rows: A[i (w + 1) + d] is the entry (i, i − d), d = 0 … w.

export const mesh = (a, b, nx, ny) => ({a, b, nx, ny, n: (nx + 1) * (ny + 1), w: nx + 2, hx: a / nx, hy: b / ny});

// the corners of the two triangles of the cell (i, j), counter-clockwise
export function corners(m, i, j) {
  const n00 = j * (m.nx + 1) + i, n10 = n00 + 1, n01 = n00 + m.nx + 1, n11 = n01 + 1;
  return (i + j) % 2 === 0 ? [[n00, n10, n11], [n00, n11, n01]] : [[n00, n10, n01], [n10, n11, n01]];
}
const each = (v, e) => (typeof v === "number" ? v : v[e]);            // a coefficient is one number or one value per cell

// the stiffness matrix of ∇·(κ ∇u): for a triangle with the corners (x, y) it is κ (b bᵀ + c cᵀ) / (4 area)
export function stiffness(m, kappa) {
  const {nx, ny, hx, hy, n, w} = m, s = w + 1, K = new Float64Array(n * s), X = k => (k % (nx + 1)) * hx, Y = k => Math.floor(k / (nx + 1)) * hy;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const kap = each(kappa, j * nx + i);
    for (const t of corners(m, i, j)) {
      const x = t.map(X), y = t.map(Y), b = [y[1] - y[2], y[2] - y[0], y[0] - y[1]], c = [x[2] - x[1], x[0] - x[2], x[1] - x[0]];
      const f = kap / (2 * (b[0] * c[1] - b[1] * c[0]));              // the bracket is twice the area
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) if (t[p] >= t[q]) K[t[p] * s + t[p] - t[q]] += f * (b[p] * b[q] + c[p] * c[q]);
    }
  }
  return K;
}
// a coefficient of the cells, integrated to the nodes: a third of every triangle goes to each of its corners
export function nodal(m, value) {
  const out = new Float64Array(m.n), third = m.hx * m.hy / 6;
  for (let j = 0; j < m.ny; j++) for (let i = 0; i < m.nx; i++) {
    const v = each(value, j * m.nx + i) * third;
    if (v) for (const t of corners(m, i, j)) for (const k of t) out[k] += v;
  }
  return out;
}
// The same by cells: a quarter of every cell goes to each of its four corners (the trapezoidal rule on the cell). The thirds of
// the triangles give a node on eight triangles twice the share of a node on four; the quarters give every inner node the same
// share, so a field that does not depend on x stays so at every time step.
export function quarters(m, value) {
  const out = new Float64Array(m.n), quarter = m.hx * m.hy / 4, w = m.nx + 1;
  for (let j = 0; j < m.ny; j++) for (let i = 0; i < m.nx; i++) {
    const v = each(value, j * m.nx + i) * quarter, k = j * w + i;
    if (v) { out[k] += v; out[k + 1] += v; out[k + w] += v; out[k + w + 1] += v; }
  }
  return out;
}
// the nodes of a side, from its start to its end
export function side(m, name) {
  const {nx, ny} = m, along = name === "bottom" || name === "top";
  return Array.from({length: (along ? nx : ny) + 1}, (_, k) => (name === "bottom" ? k : name === "top" ? ny * (nx + 1) + k : name === "left" ? k * (nx + 1) : k * (nx + 1) + nx));
}
// Exchange with the surroundings through a side, or through the part of it between "from" and "to" (as shares of its length):
// −κ ∂u/∂n = coefficient (u − outside). Adds to the diagonal d and to the load f.
export function exchange(m, name, coefficient, outside, d, f, from = 0, to = 1) {
  const nodes = side(m, name), cells = nodes.length - 1, h = name === "bottom" || name === "top" ? m.hx : m.hy;
  for (let e = 0; e < cells; e++) {
    if ((e + 0.5) / cells < from || (e + 0.5) / cells > to) continue;
    for (const k of [nodes[e], nodes[e + 1]]) { d[k] += coefficient * h / 2; f[k] += coefficient * outside * h / 2; }
  }
}
// The solver of (scale · K + diagonal) u = right side, by a Cholesky factorization of the band. The nodes of "fixed" are held:
// solve(right side, values) takes their values from the array "values".
export function solver(m, K, diagonal, fixed = [], scale = 1) {
  const {n, w} = m, s = w + 1, L = new Float64Array(n * s), held = new Uint8Array(n), link = [];
  for (const k of fixed) held[k] = 1;
  for (let i = 0; i < n; i++) for (let d = 0; d <= Math.min(w, i); d++) {
    const j = i - d, a = scale * K[i * s + d] + (d ? 0 : diagonal[i]);
    if (!held[i] && !held[j]) L[i * s + d] = a;
    else if (!d) L[i * s] = 1;
    else if (a && held[i] !== held[j]) link.push(held[i] ? [j, i, a] : [i, j, a]);
  }
  for (let i = 0; i < n; i++) {
    const lo = Math.max(0, i - w), row = i * s + i;
    for (let j = lo; j <= i; j++) {
      const other = j * s + j; let sum = L[row - j];
      for (let k = Math.max(lo, j - w); k < j; k++) sum -= L[row - k] * L[other - k];
      L[row - j] = j === i ? Math.sqrt(sum) : sum / L[j * s];
    }
  }
  return (right, values) => {
    const x = Float64Array.from(right);
    for (const [free, at, a] of link) x[free] -= a * values[at];
    for (const k of fixed) x[k] = values[k];
    for (let i = 0; i < n; i++) { const row = i * s + i; let sum = x[i]; for (let k = Math.max(0, i - w); k < i; k++) sum -= L[row - k] * x[k]; x[i] = sum / L[i * s]; }
    for (let i = n - 1; i >= 0; i--) { let sum = x[i]; for (let k = i + 1, e = Math.min(n - 1, i + w); k <= e; k++) sum -= L[k * s + k - i] * x[k]; x[i] = sum / L[i * s]; }
    return x;
  };
}
// (K + diagonal) u
export function times(m, K, diagonal, u) {
  const {n, w} = m, s = w + 1, out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let sum = (K[i * s] + diagonal[i]) * u[i];
    for (let d = 1, e = Math.min(w, i); d <= e; d++) { const a = K[i * s + d]; if (a) { sum += a * u[i - d]; out[i - d] += a * u[i]; } }
    out[i] += sum;
  }
  return out;
}
// One step of the θ method for capacity ∂u/∂t + (K + diagonal) u = load. θ = 1 is backward Euler, θ = 1/2 Crank–Nicolson.
// step(u, load, values) returns the state one time step later; "values" holds the new values of the fixed nodes.
export function stepper(m, K, diagonal, capacity, dt, theta = 1, fixed = []) {
  const n = m.n, d = new Float64Array(n);
  for (let i = 0; i < n; i++) d[i] = capacity[i] / dt + theta * diagonal[i];
  const solve = solver(m, K, d, fixed, theta);
  return (u, load, values) => {
    const right = new Float64Array(n), rest = theta < 1 ? times(m, K, diagonal, u) : null;
    for (let i = 0; i < n; i++) right[i] = capacity[i] / dt * u[i] + load[i] - (rest ? (1 - theta) * rest[i] : 0);
    return solve(right, values);
  };
}
// the mean of a field over the rectangle (the trapezoidal rule on the mesh, which is exact for the linear triangles)
export function mean(m, u) {
  let sum = 0;
  for (let j = 0; j <= m.ny; j++) for (let i = 0; i <= m.nx; i++) sum += u[j * (m.nx + 1) + i] * (i % m.nx ? 1 : 0.5) * (j % m.ny ? 1 : 0.5);
  return sum / (m.nx * m.ny);
}
