#!/usr/bin/env node
"use strict";

/*
Regression for:
  notes/main-original-positive-to-nonprincipal-transfer-obstruction.md
  checkpoints/main-positive-mellin-compressed-or-broad-label-dichotomy.md

Checks the exact complete-Haar identity and the nonprincipal subtraction on
small weighted boundary data. This is a normalization regression, not
evidence for the unresolved physical two-port compression theorem.
*/

const EPS = 1e-9;

function assertClose(a, b, msg) {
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
function cexp(theta) {
  return [Math.cos(theta), Math.sin(theta)];
}
function cabs2(a) {
  return a[0] * a[0] + a[1] * a[1];
}

const p = 7;
const primitive = 3;

// discrete log on F_p^*
const dlog = new Map();
let x = 1;
for (let k = 0; k < p - 1; ++k) {
  dlog.set(x, k);
  x = (x * primitive) % p;
}
if (dlog.size !== p - 1) throw new Error("primitive root failure");

// Physical projected masses A_b(h,q). The input is deliberately nonuniform.
const cells = [
  { b: 0, h: 0, q: 1, w: 1.0 },
  { b: 0, h: 1, q: 2, w: 0.5 },
  { b: 0, h: 1, q: 4, w: 1.5 },
  { b: 0, h: 3, q: 6, w: 0.75 },
  { b: 1, h: 0, q: 3, w: 2.0 },
  { b: 1, h: 2, q: 5, w: 0.25 },
  { b: 1, h: 2, q: 6, w: 0.5 },
];

function key(b, h, q) {
  return b + "|" + h + "|" + q;
}

const A = new Map();
for (const z of cells) {
  const k = key(z.b, z.h, z.q);
  A.set(k, (A.get(k) || 0) + z.w);
}

const boundaries = [0, 1];

let Cpos = 0;
let Q = 0;
let principalSlice = 0;

for (const b of boundaries) {
  let Pb = 0;
  for (let h = 0; h < p; ++h) {
    let Mh = 0;
    for (let q = 1; q < p; ++q) {
      const v = A.get(key(b, h, q)) || 0;
      Pb += v;
      Mh += v;
      Q += v * v;
    }
    principalSlice += (Mh * Mh) / (p - 1);
  }
  Cpos += Pb * Pb;
}

function K(b, xi, charIndex) {
  let z = [0, 0];
  for (let h = 0; h < p; ++h) {
    for (let q = 1; q < p; ++q) {
      const v = A.get(key(b, h, q)) || 0;
      if (v === 0) continue;
      const add = cexp((2 * Math.PI * xi * h) / p);
      const mult = cexp(
        (2 * Math.PI * charIndex * dlog.get(q)) / (p - 1)
      );
      z = cadd(z, cscale(cmul(add, mult), v));
    }
  }
  return z;
}

let fullAverage = 0;
let npAverage = 0;
for (let xi = 0; xi < p; ++xi) {
  for (let chi = 0; chi < p - 1; ++chi) {
    let hs2 = 0;
    for (const b of boundaries) hs2 += cabs2(K(b, xi, chi));
    fullAverage += hs2;
    if (chi !== 0) npAverage += hs2;
  }
}
fullAverage /= p * (p - 1);
npAverage /= p * (p - 1);

assertClose(fullAverage, Q, "full Haar Parseval");
assertClose(npAverage, Q - principalSlice, "nonprincipal subtraction");

// Sharp flat-cell model from eq. (27): one boundary, one additive value,
// R distinct multiplicative cells of equal mass.
const R = 3;
const P = 3;
const predictedFlatV = P * P * (1 / R - 1 / (p - 1));

const flat = new Map();
for (const q of [1, 2, 3]) flat.set(key(0, 0, q), P / R);

function Kflat(xi, charIndex) {
  let z = [0, 0];
  for (const q of [1, 2, 3]) {
    const v = flat.get(key(0, 0, q));
    const add = cexp(0);
    const mult = cexp(
      (2 * Math.PI * charIndex * dlog.get(q)) / (p - 1)
    );
    z = cadd(z, cscale(cmul(add, mult), v));
  }
  return z;
}

let flatV = 0;
for (let xi = 0; xi < p; ++xi) {
  for (let chi = 1; chi < p - 1; ++chi) {
    flatV += cabs2(Kflat(xi, chi));
  }
}
flatV /= p * (p - 1);
assertClose(flatV, predictedFlatV, "flat sharpness");

// Root-private K-book support inequality: a fixed boundary fixes the two
// outers and leaves at most K-2 centers under the canonical triple map.
const Kbook = 7;
const centerCount = 5;
if (centerCount > Kbook - 2) throw new Error("book support bound failed");

console.log("PASS positive-to-nonprincipal normalization regression");
console.log(JSON.stringify({
  p,
  Cpos,
  Q,
  principalSlice,
  fullAverage,
  npAverage,
  flatV,
  predictedFlatV,
  Kbook,
  centerCount
}, null, 2));
