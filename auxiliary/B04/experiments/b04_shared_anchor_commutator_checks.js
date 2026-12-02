// node auxiliary/B04/experiments/b04_shared_anchor_commutator_checks.js
'use strict';
const p = 101;
const mod = x => ((x % p) + p) % p;
const inv = x => {
  x = mod(x);
  for (let y = 1; y < p; y++) if (mod(x * y) === 1) return y;
  throw new Error(\`nonunit \${x}\`);
};
const eq = (x, m) => { if (!x) throw new Error(m); };
const P = x => x ** 3 + x;

function shapeData(alpha, L) {
  return {
    A1: mod(2 * alpha * L + alpha * alpha - 1),
    A2: mod(3 * alpha * L * L + 3 * alpha * alpha * L + alpha ** 3 - 1),
  };
}
function recordRoots(D, C, alpha, L) {
  const r = mod(C - D);
  return { A: mod(D + (L + alpha) * r), B: mod(D + L * r), C, D };
}
function localMap(alpha, L, w, z, N = 5) {
  const { A1, A2 } = shapeData(alpha, L);
  const W = mod(3 * w), Wp = mod(3 * z), Delta = mod(Wp - W), Dp = 3;
  const residual = mod(A2 * Delta ** 2 + 3 * A1 * W * Delta + 3 * (alpha - 1) * (W * W + Dp));
  eq(residual === 0, 'edge lies on its switch conic');
  const c10 = mod(-2 * A2 * Delta + 3 * A1 * (-W + Delta) + 6 * (alpha - 1) * W);
  const c01 = mod(2 * A2 * Delta + 3 * A1 * W);
  const c20 = mod(A2 - 3 * A1 + 3 * (alpha - 1));
  const c11 = mod(-2 * A2 + 3 * A1);
  const c02 = mod(A2);
  eq(c01 !== 0, 'finite local projection slope');
  const a = Array(N + 1).fill(0);
  a[1] = mod(-c10 * inv(c01));
  for (let n = 2; n <= N; n++) {
    let y2 = mod(2 * a[1] * a[n - 1]);
    for (let i = 2; i < n - 1; i++) y2 = mod(y2 + a[i] * a[n - i]);
    const rhs = n === 2
      ? mod(c20 + c11 * a[1] + c02 * a[1] * a[1])
      : mod(c11 * a[n - 1] + c02 * y2);
    a[n] = mod(-rhs * inv(c01));
  }
  return a;
}
function psMul(a, b, N) {
  const out = Array(N + 1).fill(0);
  for (let i = 0; i <= N; i++) for (let j = 0; j + i <= N; j++) out[i + j] = mod(out[i + j] + (a[i] || 0) * (b[j] || 0));
  return out;
}
function compose(g, f, N) {
  const out = Array(N + 1).fill(0);
  let power = [1, ...Array(N).fill(0)];
  for (let k = 0; k <= N; k++) {
    for (let i = 0; i <= N; i++) out[i] = mod(out[i] + (g[k] || 0) * power[i]);
    power = psMul(power, f, N);
  }
  return out;
}
function inverseSeries(f, N) {
  eq(f[1] !== 0, 'invertible return germ');
  const g = Array(N + 1).fill(0);
  g[1] = inv(f[1]);
  for (let n = 2; n <= N; n++) {
    const temp = compose(f, g, N);
    g[n] = mod(-temp[n] * inv(f[1]));
  }
  return g;
}
function cycleGerm(shapes, path, N = 5) {
  let out = [0, 1, ...Array(N - 1).fill(0)];
  const edges = [];
  for (let i = 0; i < shapes.length; i++) {
    const edge = localMap(...shapes[i], path[i], path[i + 1], N);
    edges.push(edge);
    out = compose(edge, out, N);
  }
  return { germ: out, edges };
}
function inspectCycle(shapes, path) {
  const records = shapes.map((s, i) => recordRoots(path[i], path[i + 1], ...s));
  const roots = records.flatMap(r => [r.A, r.B, r.C, r.D]);
  eq(new Set(roots).size === 12, 'each cycle has twelve distinct physical root residues');
  const rowColors = records.map(r => mod(P(r.A) - P(r.B)));
  const phases = shapes.map(([alpha]) => mod(alpha - inv(alpha)));
  const betas = shapes.map(([alpha, L]) => mod((L + alpha - 1) * inv(L)));
  const tangents = shapes.map(([alpha, L], i) => localMap(alpha, L, path[i], path[i + 1], 2)[1]);
  eq(rowColors.every(x => x !== 0) && new Set(rowColors).size === 4, 'row colors are nonzero and rainbow');
  eq(new Set(phases).size === 4 && new Set(betas).size === 4 && new Set(tangents).size === 4, 'phase, crossed ratio, and tangent are rainbow');
  const modularLevels = records.map(r => mod(P(r.A) - P(r.B) - P(r.C) + P(r.D)));
  eq(modularLevels.every(x => x === 0), 'all edges have the same modular level zero');
  const integerLevels = records.map(r => P(r.A) - P(r.B) - P(r.C) + P(r.D));
  eq(integerLevels.every(x => x % p === 0), 'integer levels are divisible by p');
  return { records, roots, rowColors, phases, betas, tangents, modularLevels, integerLevels };
}

const shapes1 = [[61,81],[96,11],[8,47],[25,6]];
const path1 = [15,4,34,29,15];
const shapes2 = [[26,92],[32,28],[10,58],[55,99]];
const path2 = [15,7,49,35,15];
const c1 = inspectCycle(shapes1, path1);
const c2 = inspectCycle(shapes2, path2);
const rootSet1 = new Set(c1.roots), rootSet2 = new Set(c2.roots);
eq([...rootSet1].filter(x => rootSet2.has(x)).join(',') === '15', 'the two cycles share only their base anchor');
for (const key of ['rowColors','phases','betas','tangents']) {
  eq(c1[key].every(x => !c2[key].includes(x)), \`the two cycles have disjoint \${key}\`);
}

const N = 5;
const F = cycleGerm(shapes1, path1, N).germ;
const G = cycleGerm(shapes2, path2, N).germ;
const Finv = inverseSeries(F, N);
const Ginv = inverseSeries(G, N);
const commutator = compose(Finv, compose(Ginv, compose(F, G, N), N), N);
const lambdaF = F[1], aF = F[2], lambdaG = G[1], aG = G[2];
const predictedQuadratic = mod(aG * (1 - lambdaF) * inv(lambdaG) + aF * (lambdaG - 1) * inv(lambdaF));
eq(commutator[1] === 1, 'commutator has derivative one');
eq(commutator[2] === predictedQuadratic, 'second commutator jet formula');
eq(commutator[2] !== 0, 'the two return germs do not commute to second order');
eq(F.join(',') === '0,43,89,76,25,53', 'first return germ regression');
eq(G.join(',') === '0,47,50,71,43,27', 'second return germ regression');
eq(commutator.join(',') === '0,1,7,85,46,59', 'commutator regression');

console.log(JSON.stringify({
  p, polynomial: 'X^3+X',
  cycle1: { shapes: shapes1, path: path1, ...c1, returnGerm: F },
  cycle2: { shapes: shapes2, path: path2, ...c2, returnGerm: G },
  commonRootIntersection: [15],
  commutator,
  predictedQuadratic,
  exactLevelsDividedByP: [...c1.integerLevels, ...c2.integerLevels].map(x => x / p),
  warning: 'finite-field witness only; exact common integer (p,t,T) is not satisfied'
}, null, 2));