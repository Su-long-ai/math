// node auxiliary/B04/experiments/b04_mixed_orientation_checks.js
'use strict';
const p = 101;
const mod = x => ((x % p) + p) % p;
const inv = x => {
  x = mod(x);
  for (let y = 1; y < p; y++) if (mod(x * y) === 1) return y;
  throw new Error(\`nonunit \${x}\`);
};
const eq = (condition, message) => { if (!condition) throw new Error(message); };
const P = (x, kappa) => mod(x ** 3 + kappa * x);

function shapeData(alpha, L) {
  const A1 = mod(2 * alpha * L + alpha * alpha - 1);
  const A2 = mod(3 * alpha * L * L + 3 * alpha * alpha * L + alpha ** 3 - 1);
  const C = mod(A1 * A1 - 4 * inv(3) * A2 * (alpha - 1));
  const E = mod(A2 - 3 * A1 + 3 * (alpha - 1));
  return { alpha, L, A1, A2, C, E };
}

function conicResidual(alpha, L, w, z, kappa) {
  const { A1, A2 } = shapeData(alpha, L);
  const W = mod(3 * w);
  const Delta = mod(3 * (z - w));
  const D = mod(3 * kappa);
  return mod(A2 * Delta ** 2 + 3 * A1 * W * Delta + 3 * (alpha - 1) * (W * W + D));
}

function shapeOf(x, y, z, w) {
  const r = mod(z - w);
  eq(r !== 0, 'nonzero transition gap');
  return [mod((x - y) * inv(r)), mod((y - w) * inv(r))];
}

function recordRoots(D, C, alpha, L) {
  const r = mod(C - D);
  const A = mod(D + (L + alpha) * r);
  const B = mod(D + L * r);
  return { A, B, C, D };
}

function mixedShapes(alpha, L) {
  const den = mod(L + alpha - 1);
  eq(L !== 0 && den !== 0 && alpha !== 0, 'generic four-root chart');
  return {
    direct: [alpha, L],
    detour: [
      [mod(den * inv(L)), inv(L)],
      [inv(alpha), mod(-L * inv(alpha))],
      [mod(L * inv(den)), mod(alpha * inv(den))],
    ],
    square: [
      [mod(L * inv(den)), mod(-inv(den))],
      [inv(alpha), mod(den * inv(alpha))],
      [mod(den * inv(L)), mod(-alpha * inv(L))],
    ],
  };
}

function localSlope(alpha, L, w, z, kappa) {
  const { A1, A2 } = shapeData(alpha, L);
  const W = mod(3 * w);
  const Wp = mod(3 * z);
  eq(W !== 0 && Wp !== 0, 'nonzero centered endpoint coordinates');
  const mu = mod(Wp * inv(W));
  const Q = mod(A2 * (mu - 1) ** 2 + 3 * A1 * (mu - 1) + 3 * (alpha - 1));
  const Qp = mod(2 * A2 * (mu - 1) + 3 * A1);
  eq(Qp !== 0, 'unramified formal denominator');
  const D = mod(3 * kappa);
  const theta = mod(-3 * (alpha - 1) * D * inv(Qp));
  const lambdaJet = mod(mu - 2 * Q * inv(Qp));
  const lambdaCorrection = mod(mu - 2 * theta * inv(W * W));
  eq(lambdaJet === lambdaCorrection, 'local derivative / finite-point correction identity');

  const Delta = mod(3 * (z - w));
  const GW = mod(3 * A1 * Delta + 6 * (alpha - 1) * W);
  const GD = mod(2 * A2 * Delta + 3 * A1 * W);
  eq(GD !== 0, 'smooth projection chart');
  const lambdaImplicit = mod(1 - GW * inv(GD));
  eq(lambdaImplicit === lambdaJet, 'implicit derivative identity');
  return { lambda: lambdaJet, theta, mu, Q, Qp };
}

function formalBranches(alpha, L, D) {
  const { A1, A2 } = shapeData(alpha, L);
  const out = [];
  for (let mu = 0; mu < p; mu++) {
    if (mod(A2 * (mu - 1) ** 2 + 3 * A1 * (mu - 1) + 3 * (alpha - 1)) !== 0) continue;
    const Qp = mod(2 * A2 * (mu - 1) + 3 * A1);
    eq(Qp !== 0, 'simple formal branch');
    const nu = mod(-3 * (alpha - 1) * D * inv(Qp));
    const xi = mod(-A2 * nu * nu * inv(Qp));
    out.push({ mu, nu, xi });
  }
  return out;
}

function holonomies(shapes, D) {
  const branches = shapes.map(([alpha, L]) => formalBranches(alpha, L, D));
  eq(branches.every(x => x.length === 2), 'two rational leading branches per edge');
  const out = [];
  for (let mask = 0; mask < (1 << shapes.length); mask++) {
    let M = 1, H = 0, J = 0;
    for (let i = 0; i < shapes.length; i++) {
      const { mu, nu, xi } = branches[i][(mask >> i) & 1];
      const nextJ = mod(mu * J - nu * H * inv(M * M) + xi * inv(M * M * M));
      const nextH = mod(mu * H + nu * inv(M));
      M = mod(mu * M); H = nextH; J = nextJ;
    }
    out.push({ mask, M, H, J });
  }
  return out;
}

function verifyCycle({ name, kappa, shapes, path, expectedRows, expectedPhases, expectedBetas, expectedSlopeProduct, expectIdentityJet }) {
  const records = shapes.map((s, i) => recordRoots(path[i], path[i + 1], s[0], s[1]));
  const allRoots = records.flatMap(r => [r.A, r.B, r.C, r.D]);
  eq(new Set(allRoots).size === 3 * shapes.length, \`\${name}: all physical residues distinct\`);
  const rowColors = records.map(r => mod(P(r.A, kappa) - P(r.B, kappa)));
  const phases = shapes.map(([alpha]) => mod(alpha - inv(alpha)));
  const betas = shapes.map(([alpha, L]) => mod((L + alpha - 1) * inv(L)));
  if (expectedRows) eq(rowColors.join(',') === expectedRows.join(','), \`\${name}: row colours\`);
  if (expectedPhases) eq(phases.join(',') === expectedPhases.join(','), \`\${name}: phases\`);
  if (expectedBetas) eq(betas.join(',') === expectedBetas.join(','), \`\${name}: crossed shapes\`);
  eq(new Set(rowColors).size === shapes.length && rowColors.every(x => x !== 0), \`\${name}: nonzero rainbow row colours\`);
  eq(new Set(phases).size === shapes.length, \`\${name}: rainbow Jacobi phases\`);
  eq(new Set(betas).size === shapes.length, \`\${name}: rainbow crossed ratios\`);

  let cycleSlope = 1;
  const perEdge = [];
  for (let i = 0; i < shapes.length; i++) {
    const [alpha, L] = shapes[i];
    const { A, B, C, D } = records[i];
    const charts = mixedShapes(alpha, L);
    const direct = shapeOf(A, B, C, D);
    eq(direct[0] === alpha && direct[1] === L, \`\${name}: direct chart\`);
    eq(conicResidual(alpha, L, D, C, kappa) === 0, \`\${name}: direct conic\`);

    const detourTuples = [
      [A, C, B, D],
      [C, D, A, B],
      [D, B, C, A],
    ];
    const detourNodes = [[D, B], [B, A], [A, C]];
    let detourSlope = 1;
    for (let j = 0; j < 3; j++) {
      const actual = shapeOf(...detourTuples[j]);
      eq(actual[0] === charts.detour[j][0] && actual[1] === charts.detour[j][1], \`\${name}: detour shape \${j}\`);
      eq(conicResidual(...charts.detour[j], ...detourNodes[j], kappa) === 0, \`\${name}: detour conic \${j}\`);
      detourSlope = mod(detourSlope * localSlope(...charts.detour[j], ...detourNodes[j], kappa).lambda);
    }
    const directSlope = localSlope(alpha, L, D, C, kappa).lambda;
    eq(detourSlope === directSlope, \`\${name}: three-step detour has same tangent map as direct edge\`);

    const squareTuples = [
      [B, D, A, C],
      [D, C, B, A],
      [C, A, D, B],
    ];
    const squareNodes = [[C, A], [A, B], [B, D]];
    let squareSlope = directSlope;
    for (let j = 0; j < 3; j++) {
      const actual = shapeOf(...squareTuples[j]);
      eq(actual[0] === charts.square[j][0] && actual[1] === charts.square[j][1], \`\${name}: square shape \${j}\`);
      eq(conicResidual(...charts.square[j], ...squareNodes[j], kappa) === 0, \`\${name}: square conic \${j}\`);
      squareSlope = mod(squareSlope * localSlope(...charts.square[j], ...squareNodes[j], kappa).lambda);
    }
    eq(squareSlope === 1, \`\${name}: local four-root square has identity tangent holonomy\`);
    cycleSlope = mod(cycleSlope * directSlope);
    perEdge.push({ directSlope, detourSlope, squareSlope });
  }
  if (expectedSlopeProduct !== undefined) eq(cycleSlope === expectedSlopeProduct, \`\${name}: cycle tangent holonomy\`);
  const Dinv = mod(3 * kappa);
  const jets = holonomies(shapes, Dinv);
  const hasIdentityJet = jets.some(h => h.M === 1 && h.H === 0 && h.J === 0);
  eq(hasIdentityJet === expectIdentityJet, \`\${name}: formal identity-jet classification\`);
  return { name, records, rowColors, phases, betas, perEdge, cycleSlope, identityJets: jets.filter(h => h.M === 1 && h.H === 0).map(h => ({ mask: h.mask, J: h.J })) };
}

const pure = verifyCycle({
  name: 'pure-cube', kappa: 0,
  shapes: [[62,73],[26,89],[68,50],[2,96]],
  path: [1,79,78,43,1],
  expectedSlopeProduct: 1, expectIdentityJet: true,
});

const generic = verifyCycle({
  name: 'generic-cubic', kappa: 1,
  shapes: [[61,81],[96,11],[8,47],[25,6]],
  path: [15,4,34,29,15],
  expectedRows: [11,82,28,81],
  expectedPhases: [8,76,71,29],
  expectedBetas: [99,28,100,5],
  expectedSlopeProduct: 43,
  expectIdentityJet: false,
});

console.log(JSON.stringify({ pure, generic }, null, 2));