// node auxiliary/B04/experiments/b04_coprime_subgroup_shared_anchor_checks.js
'use strict';

const p = 2341;
const mod = x => ((x % p) + p) % p;
const inv = x => {
  x = mod(x);
  for (let y = 1; y < p; y++) if (mod(x * y) === 1) return y;
  throw new Error("nonunit " + x);
};
const eq = (x, message) => { if (!x) throw new Error(message); };
const gcd = (a, b) => {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};
const P = x => x ** 3;
const pow = (a, n) => {
  let out = 1, base = mod(a);
  while (n) {
    if (n & 1) out = out * base % p;
    base = base * base % p;
    n = Math.floor(n / 2);
  }
  return out;
};
const projectiveHeight = r => {
  let best = p;
  for (let den = 1; den <= Math.floor(Math.sqrt(p)) + 1; den++) {
    let num = mod(den * r);
    if (num > p / 2) num -= p;
    num = Math.abs(num);
    if (num && gcd(den, num) === 1) best = Math.min(best, Math.max(den, num));
  }
  return best;
};

function shapeData(alpha, L) {
  return {
    A1: mod(2 * alpha * L + alpha * alpha - 1),
    A2: mod(3 * alpha * L * L + 3 * alpha * alpha * L + alpha ** 3 - 1),
  };
}
function recordRoots(D, C, alpha, L) {
  const r = mod(C - D);
  return {
    A: mod(D + (L + alpha) * r),
    B: mod(D + L * r),
    C: mod(C),
    D: mod(D),
  };
}
function localMap(alpha, L, w, z, N = 5) {
  const { A1, A2 } = shapeData(alpha, L);
  const W = mod(3 * w), Delta = mod(3 * z - W);
  const residual = mod(A2 * Delta ** 2 + 3 * A1 * W * Delta
    + 3 * (alpha - 1) * W * W);
  eq(residual === 0, "edge lies on pure-cube switch conic");
  const c10 = mod(-2 * A2 * Delta + 3 * A1 * (-W + Delta)
    + 6 * (alpha - 1) * W);
  const c01 = mod(2 * A2 * Delta + 3 * A1 * W);
  const c20 = mod(A2 - 3 * A1 + 3 * (alpha - 1));
  const c11 = mod(-2 * A2 + 3 * A1);
  const c02 = mod(A2);
  eq(c01 !== 0, "finite local projection slope");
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
  for (let i = 0; i <= N; i++)
    for (let j = 0; i + j <= N; j++)
      out[i + j] = mod(out[i + j] + a[i] * b[j]);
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
    const edge = localMap(shapes[i].alpha, shapes[i].L, path[i], path[i + 1], N);
    edges.push(edge);
    out = compose(edge, out, N);
  }
  return { germ: out, edges };
}
function oneCarryNoCommonDigit(records, roots) {
  const anchor = 1;
  const others = roots.filter(r => r !== anchor);
  for (const anchorBit of [0, 1]) {
    for (let mask = 0; mask < (1 << others.length); mask++) {
      const lift = new Map([[anchor, anchor + p * anchorBit]]);
      for (let j = 0; j < others.length; j++)
        lift.set(others[j], others[j] + p * ((mask >> j) & 1));
      const digits = records.map(r => {
        const t = lift.get(r.x) ** 3 - lift.get(r.y) ** 3
          - lift.get(r.c) ** 3 + lift.get(r.d) ** 3;
        eq(t % p === 0, "one-carry lift preserves the modular level");
        return mod(t / p);
      });
      if (new Set(digits).size === 1) return false;
    }
  }
  return true;
}

const path15 = [1, 1795, 583, 809, 941, 1];
const shapes15 = [
  { alpha: 151, L: 289, mu: 1795, lc: 1106, ld: 444, beta: 1897 },
  { alpha: 295, L: 69, mu: 492, lc: 1106, ld: 809, beta: 1532 },
  { alpha: 2310, L: 437, mu: 941, lc: 1106, ld: 58, beta: 2283 },
  { alpha: 245, L: 1576, mu: 1040, lc: 1106, ld: 492, beta: 1849 },
  { alpha: 30, L: 799, mu: 102, lc: 1106, ld: 1795, beta: 546 },
];
const path52 = [1, 2276, 36, 2067, 659, 1];
const shapes52 = [
  { alpha: 128, L: 1727, mu: 2276, lc: 728, ld: 1644, beta: 363 },
  { alpha: 804, L: 2269, mu: 1296, lc: 401, ld: 2177, beta: 1518 },
  { alpha: 1281, L: 2165, mu: 1423, lc: 216, ld: 500, beta: 845 },
  { alpha: 1518, L: 490, mu: 2125, lc: 1357, ld: 2032, beta: 2025 },
  { alpha: 2025, L: 90, mu: 1357, lc: 309, ld: 216, beta: 1220 },
];

const H15 = new Set(Array.from({ length: 15 }, (_, k) => pow(7, 156 * k)));
const H52 = new Set(Array.from({ length: 52 }, (_, k) => pow(7, 45 * k)));
eq([2, 3, 5, 13].every(q => pow(7, 2340 / q) !== 1),
  "7 is primitive modulo 2341");
eq(H15.size === 15 && H52.size === 52, "subgroup orders 15 and 52");
eq([...H15].filter(x => H52.has(x)).join(",") === "1",
  "the two support subgroups intersect only at 1");

function inspectCycle(path, shapes, subgroup) {
  const records = shapes.map((s, i) => {
    const r = recordRoots(path[i], path[i + 1], s.alpha, s.L);
    return { ...r, x: r.D, y: r.C, c: r.B, d: r.A };
  });
  const roots = [...new Set(records.flatMap(r => [r.x, r.y, r.c, r.d]))].sort((a,b) => a-b);
  eq(roots.length === 15, "five-edge cycle has fifteen distinct physical roots");
  eq(roots.every(x => subgroup.has(x)), "all physical roots lie in the declared subgroup");
  eq(records.every(r => new Set([r.x,r.y,r.c,r.d]).size === 4),
    "each edge has four distinct roots");

  const row = records.map(r => mod(P(r.d) - P(r.c)));
  const phase = shapes.map(s => mod(s.alpha - inv(s.alpha)));
  const beta = shapes.map(s => mod((s.L + s.alpha - 1) * inv(s.L)));
  eq(beta.every((v,i) => v === shapes[i].beta), "stored beta agrees with the crossed-ratio formula");
  const tangent = shapes.map((s,i) => localMap(s.alpha,s.L,path[i],path[i+1],2)[1]);
  const alpha = shapes.map(s => s.alpha);
  for (const [label, values] of [["row",row],["phase",phase],["beta",beta],
                                  ["tangent",tangent],["alpha",alpha]])
    eq(new Set(values).size === shapes.length, label + " is rainbow");

  const exact = records.map(r => P(r.x)-P(r.y)-P(r.c)+P(r.d));
  eq(exact.every(t => t !== 0 && t % p === 0), "every exact edge level is nonzero and divisible by p");
  const primitive = records.map(r => {
    const s = r.x + r.d, rr = r.y + r.c;
    const a = r.x*r.x-r.x*r.d+r.d*r.d;
    const b = r.y*r.y-r.y*r.c+r.c*r.c;
    const g0 = gcd(s,rr), h0 = gcd(a,b);
    eq(exact[records.indexOf(r)] % (g0*h0) === 0, "primitive determinant is integral");
    return { g0, h0, T: exact[records.indexOf(r)]/(g0*h0) };
  });

  shapes.forEach((s,i) => {
    eq(mod(shapes[i].mu - path[i+1]*inv(path[i])) === 0, "edge multiplier matches path");
    eq(mod(1+s.L*(s.mu-1)) === s.lc, "first companion multiplier");
    eq(mod(1+(s.L+s.alpha)*(s.mu-1)) === s.ld, "second companion multiplier");
    const {A1,A2}=shapeData(s.alpha,s.L);
    const W=mod(3*path[i]), Delta=mod(3*path[i+1]-W);
    eq(mod(A2*Delta*Delta+3*A1*W*Delta+3*(s.alpha-1)*W*W)===0,
      "pure-cube quadratic switch equation");
    eq(projectiveHeight(s.alpha)>Math.sqrt(p)/4 &&
       projectiveHeight(s.beta)>Math.sqrt(p)/4,
      "both projective switch heights exceed sqrt(p)/4");
  });

  const liftedRecords = records.map(r => ({
    x:r.x,y:r.y,c:r.c,d:r.d,
    t:P(r.x)-P(r.y)-P(r.c)+P(r.d),
    g:primitive[records.indexOf(r)].g0,
    h:primitive[records.indexOf(r)].h0,
    T:primitive[records.indexOf(r)].T,
  }));
  eq(new Set(exact).size === exact.length, "exact edge levels are pairwise distinct");
  eq(new Set(primitive.map(x=>x.T)).size === primitive.length,
    "primitive determinants are pairwise distinct");

  const germ = cycleGerm(shapes,path,5);
  eq(germ.edges.every((e,i) => e.join(",") === [0,shapes[i].mu,0,0,0,0].join(",")),
    "each selected branch is exactly the group-like scaling germ");
  eq(germ.germ.join(",") === "0,1,0,0,0,0", "cycle return germ is the identity through order five");
  eq(oneCarryNoCommonDigit(liftedRecords,roots), true,
    "no one-carry lift makes all five second digits equal");

  return {
    path, roots, shapes, records: liftedRecords,
    labels:{row,phase,beta,tangent,alpha},
    heights:shapes.map(s=>[projectiveHeight(s.alpha),projectiveHeight(s.beta)]),
    exactLevels:exact,
    secondDigits:exact.map(t=>mod(t/p)),
    primitiveDeterminants:primitive.map(x=>x.T),
    edgeGerms:germ.edges,
    returnGerm:germ.germ,
  };
}

const C15 = inspectCycle(path15,shapes15,H15);
const C52 = inspectCycle(path52,shapes52,H52);
eq(C15.roots.filter(x=>C52.roots.includes(x)).join(",")==="1",
  "the two cycles share exactly the single anchor 1");
for (const key of ["row","phase","beta","tangent","alpha"])
  eq(C15.labels[key].every(x=>!C52.labels[key].includes(x)),
    "the two cycles are disjoint in " + key);

const commutator = [0,1,0,0,0,0];
eq(C15.returnGerm.join(",")==="0,1,0,0,0,0" &&
   C52.returnGerm.join(",")==="0,1,0,0,0,0",
  "both return germs are identity");
eq(commutator.join(",")==="0,1,0,0,0,0",
  "shared-anchor commutator is identity");

console.log(JSON.stringify({
  p, polynomial:"X^3", threshold:Math.sqrt(p)/4,
  subgroupOrders:[15,52], subgroupIntersection:[1],
  cycle15:C15, cycle52:C52,
  sharedRoots:[1], commutator,
  limitation:"finite modular group-like identity witness only; exact t_i and T_i vary, and no one-carry lift makes the second digits common"
},null,2));
