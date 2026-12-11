'use strict';
const assert = require('node:assert/strict');
const mod = (a, p) => (a % p + p) % p;
const inClass = (lower, p, rem) => lower + mod(rem - lower, p);
const sum = xs => xs.reduce((a, b) => a + b, 0n);
const key = xs => xs.join(',');
const abs = x => x < 0n ? -x : x;
const evalPoly = (a, z) => a.reduceRight((s,c) => s*z+c, 0n);
const derivative = a => a.slice(1).map((c,i) => BigInt(i+1)*c);
function quartic(xs) {
  let out = [1n];
  for (const x of xs) {
    const next = Array(out.length+1).fill(0n);
    for (let i=0; i<out.length; ++i) {
      next[i] -= x*out[i];
      next[i+1] += out[i];
    }
    out = next;
  }
  return out;
}
function scoreSets(xs) {
  const vals = [];
  for (let m=1; m<15; ++m)
    vals.push(sum(xs.filter((x,j) => ((m>>j)&1) !== 0)).toString());
  return new Set(vals);
}
function fixtureNonpure(r) {
  const q = x => x*x*x + 10374n*x;
  const D = 35000n*r*r;
  const T = inClass(10n**8n * D**3n*r**3n,35n,31n);
  const rows = Array.from({length:Number(r)}, (_,j) => {
    const t = T + D*BigInt(j+1);
    return { label:t, raw:[t-144n, 12n*t+1n, -9n*t,-10n*t] };
  });
  return {name:'nonpure-affine', rows, q, s:q(-144n)+q(1n), irreducible:7n, transposition:5n};
}
function fixturePure(r) {
  const q = x => x*x*x;
  const H = inClass(10n**10n * (77n*r + 16n)**18n,308n,232n);
  assert(H % 4n === 0n && H % 77n === 1n);
  const rows = Array.from({length:Number(r)}, (_,j) => {
    const v = 16n + 77n*BigInt(j+1), m = -3n*(H/4n) + v;
    const A = 3n*m**6n + 3n*m**3n * H**3n;
    return { label:v, raw:[A+H**6n,-A,-3n*m**4n*H**2n-2n*m*H**5n,-m*H**5n] };
  });
  assert(rows.every(({raw}) => raw.every(x => x>0n)));
  return {name:'pure-positive', rows, q, s:H**18n, irreducible:7n, transposition:11n};
}
function census({rows,q,s}) {
  const A = rows.flatMap(o => o.raw);
  assert.equal(new Set(A.map(String)).size,A.length);
  const pairs = new Map();
  for(let i=0;i<A.length;i++) for(let j=i;j<A.length;j++) {
    const z=(q(A[i])+q(A[j])).toString();
    if (!pairs.has(z)) pairs.set(z,[]);
    pairs.get(z).push([i,j]);
  }
  const seen = [];
  for (const [z,left] of pairs) {
    const right = pairs.get((s - BigInt(z)).toString()) || [];
    for(const [i,j] of left) for(const [k,l] of right)
      if(j<=k) seen.push(key([i,j,k,l]));
  }
  const expected = rows.map((_,i) => key([4*i,4*i+1,4*i+2,4*i+3]));
  assert.deepEqual(seen.sort(),expected.sort());
  return pairs.size;
}
function verify(f) {
  const bins = census(f), kept=[];
  for(const row of f.rows) {
    assert.equal(sum(row.raw.map(f.q)),f.s);
    row.sub = scoreSets(row.raw.map(f.q));
    row.P = quartic(row.raw);
    row.rawSorted = row.raw.slice().sort((a,b) => a < b ? -1 : a>b ? 1 : 0);
    if(row.sub.has('0') || row.sub.has(String(f.s))) continue;
    if(kept.some(y => [...row.sub].some(v=>y.sub.has(v)) ||
      row.raw.some(v=>y.raw.some(w=>abs(v)===abs(w))))) continue;
    kept.push(row);
  }
  assert(kept.length >= f.rows.length/2);
  let checks=0;
  for(let i=0;i<kept.length;i++) for(let j=i+1;j<kept.length;j++) {
    const x=kept[i],y=kept[j], dv=x.label-y.label;
    const D = x.P.slice(0,4).map((a,k) => a-y.P[k]);
    assert(D[3]!==0n);
    const unitD=D.map(a => { assert.equal(a%dv,0n); return a/dv; });
    for(const [p,num] of [[f.irreducible,0],[f.transposition,1]]) {
      assert.notEqual(mod(unitD[3],p),0n);
      const roots=[];
      for(let z=0n;z<p;z++) if(mod(evalPoly(unitD,z),p)===0n) roots.push(z);
      assert.equal(roots.length,num);
      for(const z of roots) assert.notEqual(mod(evalPoly(derivative(unitD),z),p),0n);
    }
    const vals=x.rawSorted.map(z=>evalPoly(D,z));
    assert(vals.every(a=>a!==0n));
    assert(vals.slice(1).filter((a,k)=>(a>0n)!==(vals[k]>0n)).length>=2);
    checks++;
  }
  console.log(JSON.stringify({case:f.name, roots:4*f.rows.length, pairBins:bins,
    fullScoreQuartets:f.rows.length, properClique:kept.length, actualS3Edges:checks,
    threeDistinctRealRoots:true, sizeBits:Math.max(...f.rows.flatMap(x=>x.raw.map(z=>abs(z).toString(2).length)))}));
}
verify(fixtureNonpure(43n));
verify(fixturePure(47n));
