'use strict';
const assert = require('node:assert/strict');
function key(a) { return a.join(','); }
function fromKey(a) { return a.split(',').map(Number); }
function dot(a, b) { return a.reduce((s, x, i) => s + x * b[i], 0); }
function cross(a, b) {
  return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
}
function gcd(a, b) { return b === 0 ? Math.abs(a) : gcd(b, a % b); }
function gcds(a) { return a.reduce((s, x) => gcd(s, x), 0); }
function mod(a, m) { return ((a % m) + m) % m; }
function bump(map, k, weight) { map.set(k, (map.get(k) || 0) + weight); }
function group(records, f) {
  const out = new Map();
  for (const [v, count] of records) bump(out, key(f(v)), count);
  return out;
}
function total(records) { return records.reduce((s, [v, count]) => s + count, 0); }
function moments(a) {
  const four = new Map();
  for (const x of a) for (const y of a) for (const z of a) for (const w of a) {
    bump(four, key([1, 2, 3].map(j => x**j + y**j + z**j + w**j)), 1);
  }
  const tuples = Array.from(four, ([k, m]) => [fromKey(k), m]);
  const defects = new Map();
  for (const [u, c] of tuples) for (const [v, d] of tuples) {
    bump(defects, key(u.map((x, i) => x - v[i])), c * d);
  }
  assert.equal(Array.from(defects.values()).reduce((s, m) => s + m, 0), a.length**8);
  return Array.from(defects, ([k, m]) => [fromKey(k), m]);
}
function modImageFullRank(a, u, v, p) {
  const plane = [], image = new Set();
  for (let x=0; x<p; x++) for (let y=0; y<p; y++) for (let z=0; z<p; z++) {
    const h = [x,y,z];
    if (mod(dot(a,h),p)) continue;
    plane.push(h);
    image.add(key([mod(dot(u,h),p), mod(dot(v,h),p)]));
  }
  const det = dot(a, cross(u,v));
  assert.equal(plane.length, p*p);
  if (mod(det,p)) assert.equal(image.size,p*p);
  else assert.ok(image.size<=p);
  return image.size;
}
function main() {
  const A = [1,2,3,4,5,6,7,8], records = moments(A);
  const cartan = group(records, h => h);
  const zero = cartan.get('0,0,0');
  assert.equal(zero, 66712);
  assert.equal(Math.max(...cartan.values()), zero);
  // Ambient affine line not required to pass through any given scalar plane.
  const v = [2,3,1], u = [1,0,-2], w = [0,1,-3];
  assert.equal(dot(v,u),0); assert.equal(dot(v,w),0);
  assert.equal(gcds(cross(u,w)),1);
  const ambientLines = group(records, h => [dot(u,h),dot(w,h)]);
  const ambientOrigin = ambientLines.get('0,0');
  const ambientShiftPeak = Math.max(...Array.from(ambientLines, ([tag,c]) => tag==='0,0' ? 0 : c));
  assert.ok(ambientShiftPeak > 0);
  assert.ok(ambientShiftPeak <= ambientOrigin);
  const a = [-1,0,1], b = [0,0,1];
  const plane = records.filter(([h]) => dot(a,h)===0);
  const other = records.filter(([h]) => dot(b,h)===0);
  const intersection = plane.filter(([h]) => dot(b,h)===0);
  assert.equal(total(plane),115804);
  assert.equal(total(other),70728);
  assert.ok(intersection.every(([h]) => h[0]===0 && h[2]===0));
  assert.equal(total(intersection),total(plane.filter(([h]) => h[0]===0)));
  const s = [1,0,0], t = [0,1,0], dependent = [1,0,1];
  for (const p of [3,5,7]) {
    assert.equal(modImageFullRank(a,s,t,p), p*p);
    assert.equal(modImageFullRank(a,s,dependent,p), p);
  }
  const crt = group(plane, h => [mod(h[0],5),mod(h[1],7)]);
  const selected = plane.filter(([h]) => mod(h[0],5)===3 && mod(h[1],7)===1);
  assert.equal(crt.get('3,1'),total(selected));
  assert.equal(total(selected),6012);
  assert.ok(selected.every(([h]) => h.some(x=>x!==0)));
  assert.ok(total(selected)<total(plane));
  console.log(JSON.stringify({n:A.length,zero,ambientOrigin,ambientShiftPeak,
    scalar:total(plane),cube:total(other),intersection:total(intersection),
    crtIndex:35,crtActualRecords:selected.length,crtMass:total(selected)}));
}
main();
