'use strict';
const assert = require('node:assert/strict');
const mod = (a,p) => ((a%p)+p)%p;
const key = (h,k,p) => h*p+k;
function test(p) {
  const cube = Array.from({length:p},(_,x)=>mod(x**3,p));
  const pairs = Array.from({length:p},()=>[]);
  for (let a=0; a<p; a++) for (let b=0; b<p; b++) {
    if (a!==b) pairs[mod(cube[a]+cube[b],p)].push([a,b]);
  }
  const pools = Array.from({length:p},()=>new Map());
  let scoreFiberMax = 0;
  for (const bin of pairs) for (const [a,b] of bin) for (const [c,d] of bin) {
    if ([a,b,c,d].some((x,i,z)=>z.indexOf(x)!==i)) continue;
    const h = mod(a+b-c-d,p), k = mod(a*a+b*b-c*c-d*d,p);
    if (h===0) continue;
    const R = mod((a-c)*(a-d)*(b-c)*(b-d),p);
    assert.notEqual(R,0);
    assert.equal(mod(h**4+3*k*k-12*R,p),0);
    const g=mod(cube[a]-cube[c],p);
    assert.equal(g,mod(cube[d]-cube[b],p));
    if (g===0) continue;
    const id=key(h,k,p);
    if (!pools[R].has(id)) pools[R].set(id,{h,k,records:[],scores:new Map()});
    const label=pools[R].get(id);
    label.records.push([a,b,c,d,g]);
    label.scores.set(g,(label.scores.get(g)||0)+1);
    scoreFiberMax=Math.max(scoreFiberMax,label.scores.get(g));
  }
  const union = new Set();
  let fixedRMin=Infinity, fixedRMax=0, minLabelLifts=Infinity;
  for (let R=1; R<p; R++) {
    const list = Array.from(pools[R].values()), diff = new Set();
    for (let h=1; h<p; h++) for (let k=0; k<p; k++) {
      assert.equal(pools[R].has(key(h,k,p)),mod(h**4+3*k*k-12*R,p)===0);
    }
    for (const one of list) for (const two of list) {
      minLabelLifts=Math.min(minLabelLifts,one.records.length);
      const good = one.records.some(x=>two.records.some(y=>
        x[4]!==y[4] && !x.slice(0,4).some(root=>y.slice(0,4).includes(root))
      ));
      assert.ok(good);
      diff.add(key(mod(one.h-two.h,p),mod(one.k-two.k,p),p));
    }
    const diffList = Array.from(diff).filter(v=>v!==0).map(v=>[Math.floor(v/p),v%p]);
    assert.ok(diffList.some(u=>mod(u[0]*diffList[0][1]-u[1]*diffList[0][0],p)));
    fixedRMin=Math.min(fixedRMin,diff.size);
    fixedRMax=Math.max(fixedRMax,diff.size);
    for (const id of diff) union.add(id);
  }
  assert.equal(union.size,p*p);
  console.log(JSON.stringify({p,scoreFiberMax,minLabelLifts,fixedRMin,fixedRMax,union:union.size}));
}
function switched(p,t,R) {
  const cube = Array.from({length:p},(_,x)=>mod(x**3,p));
  const pairs = Array.from({length:p},()=>[]);
  for (let a=0;a<p;a++) for (let b=0;b<p;b++) {
    if (a!==b) pairs[mod(cube[a]+cube[b],p)].push([a,b]);
  }
  const byScore = Array.from({length:p},()=>[]);
  const gamma = new Set();
  for (let j=0;j<p;j++) {
    for (const [a,b] of pairs[j]) for (const [c,d] of pairs[mod(j-t,p)]) {
      if ([a,b,c,d].some((x,i,z)=>z.indexOf(x)!==i)) continue;
      if (mod((a-c)*(a-d)*(b-c)*(b-d),p)!==R) continue;
      const h=mod(a+b-c-d,p), k=mod(a*a+b*b-c*c-d*d,p);
      if (h===0) continue;
      const g=mod(cube[a]-cube[c],p);
      if (g===0 || g===t) continue;
      assert.equal(mod(g-t,p),mod(cube[d]-cube[b],p));
      assert.equal(mod(h**4+3*k*k-4*h*t-12*R,p),0);
      gamma.add(key(h,k,p));
      byScore[g].push([a,b,c,d,h,k]);
    }
  }
  for (let h=1;h<p;h++) for (let k=0;k<p;k++) {
    assert.equal(gamma.has(key(h,k,p)),mod(h**4+3*k*k-4*h*t-12*R,p)===0);
  }
  const diffs=new Map();
  let switchedPairs=0, moduloBlocks=0;
  for (const bin of byScore) {
    moduloBlocks+=bin.length;
    for (const a of bin) for (const b of bin) {
      if (a.slice(0,4).some(x=>b.slice(0,4).includes(x))) continue;
      switchedPairs++;
      const d=key(mod(a[4]-b[4],p),mod(a[5]-b[5],p),p);
      if (d===0) continue;
      if (!diffs.has(d)) diffs.set(d,new Set());
      diffs.get(d).add(key(a[4],a[5],p));
      assert.ok(diffs.get(d).size<=6);
    }
  }
  assert.ok(switchedPairs > 0 && diffs.size > p*p/10);
  console.log(JSON.stringify({p,t,R,ordinaryLabels:gamma.size,moduloBlocks,switchedPairs,nonzeroDiffs:diffs.size}));
}
for (const p of [59,61,97]) test(p);
for (const [p,t,R] of [[59,1,1],[61,2,3],[97,11,2]]) switched(p,t,R);

