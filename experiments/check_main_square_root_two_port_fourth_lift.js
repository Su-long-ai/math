#!/usr/bin/env node
"use strict";

/*
Regression for notes/main-square-root-two-port-fourth-lift.md.

Checks on a small finite additive x multiplicative group that

  average_{xi,chi} sum_b |sum_{W in b} sqrt(w_W) psi_{xi,chi}(x_W)|^4
  >= sum_b (sum_{W in b} w_W)^2.

Also checks the flat one-boundary model, where the diagonal contribution has
exactly the K^2 w^2 homogeneity of the positive boundary square.

This is a finite normalization regression only.
*/

const EPS = 1e-9;
const p = 7;
const primitive = 3;

function close(a, b, msg) {
  if (Math.abs(a - b) > EPS * Math.max(1, Math.abs(a), Math.abs(b))) {
    throw new Error(msg + ": " + a + " != " + b);
  }
}

function cadd(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}
function cmul(a, b) {
  return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
}
function cscale(a, s) {
  return [a[0] * s, a[1] * s];
}
function cexp(t) {
  return [Math.cos(t), Math.sin(t)];
}
function cabs2(a) {
  return a[0] * a[0] + a[1] * a[1];
}

const dlog = new Map();
let z = 1;
for (let k = 0; k < p - 1; ++k) {
  dlog.set(z, k);
  z = (z * primitive) % p;
}
if (dlog.size !== p - 1) throw new Error("primitive root failure");

const walks = [
  { b: 0, h: 0, q: 1, w: 0.25 },
  { b: 0, h: 1, q: 2, w: 1.00 },
  { b: 0, h: 3, q: 4, w: 2.25 },
  { b: 1, h: 2, q: 3, w: 0.50 },
  { b: 1, h: 2, q: 5, w: 1.25 },
  { b: 2, h: 4, q: 6, w: 0.75 }
];

const boundaries = [...new Set(walks.map(x => x.b))];

function psi(h, q, xi, chi) {
  const a = cexp((2 * Math.PI * xi * h) / p);
  const m = cexp((2 * Math.PI * chi * dlog.get(q)) / (p - 1));
  return cmul(a, m);
}

function amp(b, xi, chi, data) {
  let out = [0, 0];
  for (const x of data) {
    if (x.b !== b) continue;
    out = cadd(out, cscale(psi(x.h, x.q, xi, chi), Math.sqrt(x.w)));
  }
  return out;
}

let Cpos = 0;
for (const b of boundaries) {
  let P = 0;
  for (const x of walks) if (x.b === b) P += x.w;
  Cpos += P * P;
}

let boundaryFourthAverage = 0;
let hsFourthAverage = 0;

for (let xi = 0; xi < p; ++xi) {
  for (let chi = 0; chi < p - 1; ++chi) {
    let hs2 = 0;
    let entry4 = 0;
    for (const b of boundaries) {
      const a = amp(b, xi, chi, walks);
      const a2 = cabs2(a);
      hs2 += a2;
      entry4 += a2 * a2;
    }
    boundaryFourthAverage += entry4;
    hsFourthAverage += hs2 * hs2;
  }
}

boundaryFourthAverage /= p * (p - 1);
hsFourthAverage /= p * (p - 1);

if (boundaryFourthAverage + EPS < Cpos) {
  throw new Error("lossless boundary fourth lower failed");
}
if (hsFourthAverage + EPS < boundaryFourthAverage) {
  throw new Error("HS fourth dominance failed");
}

// Flat one-boundary model. Distinct labels are used only to avoid a trivial
// all-equal fixture; the lower does not need injectivity.
const K = 4;
const w = 1.5;
const flat = [
  { b: 0, h: 0, q: 1, w },
  { b: 0, h: 1, q: 2, w },
  { b: 0, h: 2, q: 3, w },
  { b: 0, h: 3, q: 4, w }
];
const flatPositive = (K * w) ** 2;

let flatFourth = 0;
for (let xi = 0; xi < p; ++xi) {
  for (let chi = 0; chi < p - 1; ++chi) {
    const a2 = cabs2(amp(0, xi, chi, flat));
    flatFourth += a2 * a2;
  }
}
flatFourth /= p * (p - 1);

if (flatFourth + EPS < flatPositive) {
  throw new Error("flat K^2 w^2 homogeneity failed");
}

// One-label fixture: demonstrates why the theorem is a full-frequency
// lower, not automatically a double-nontrivial lower.
const same = [
  { b: 0, h: 0, q: 1, w: 1 },
  { b: 0, h: 0, q: 1, w: 2 },
  { b: 0, h: 0, q: 1, w: 3 }
];
let nontrivialFourth = 0;
for (let xi = 1; xi < p; ++xi) {
  for (let chi = 1; chi < p - 1; ++chi) {
    const a2 = cabs2(amp(0, xi, chi, same));
    nontrivialFourth += a2 * a2;
  }
}
nontrivialFourth /= p * (p - 1);
// It need not be small in this exact same-label fixture because every
// character has modulus one at a fixed point. The guardrail is merely that
// the proof above uses the full character family and makes no restricted
// frequency claim.

console.log("PASS square-root two-port fourth-moment lift regression");
console.log(JSON.stringify({
  p,
  Cpos,
  boundaryFourthAverage,
  hsFourthAverage,
  flatPositive,
  flatFourth,
  nontrivialFourth
}, null, 2));
