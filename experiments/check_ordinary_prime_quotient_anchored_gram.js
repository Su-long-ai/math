'use strict';
const assert=require('node:assert/strict');
const mod=(x,q)=>((x%q)+q)%q;
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const norm2=m=>[...m.values()].reduce((s,v)=>s+v*v,0);
const prime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const N=72,m=19,kappa=-1,M=m*N,f=x=>x**3+kappa*x;
const low=range(9,18),high=range(54,72),bank=range(367,443).filter(prime);
const rD=new Map(),split=new Map(),full=[],highEffective=new Map(),anchor=new Map(),byP=[];
const seenFixed=new Map();
for (const x of low) for (const y of low) for (const z of high) for (const w of high) {
  const D1=x+y-z-w,D3=x**3+y**3-z**3-w**3,D=f(m*x)+f(m*y)-f(m*z)-f(m*w);
  assert(D<0&&D1<0);
  assert.equal(D,m*(m*m*D3+kappa*D1));
  const key=[D1,D3].join(',');
  if (split.has(D)) assert.equal(split.get(D),key); else split.set(D,key);
  add(rD,D);
  const s0=z+w-y;
  assert.equal(y**3-z**3-w**3+s0**3,3*(z+w)*(z-s0)*(w-s0));
  assert((z-s0)*(w-s0)!==0);
  add(seenFixed,[x,D].join(','));
  full.push({x,y,z,w,D,c:f(m*w)-f(m*y),d:f(m*x)-f(m*z)});
}
let exact=0,deep=0,repeated=0,proper=0;
for (const p of bank) {
  const lower=new Map(),upper=new Map();
  for (const x of low) for (const y of low) add(lower,mod(f(m*x)+f(m*y),p));
  for (const z of high) for (const w of high) add(upper,mod(f(m*z)+f(m*w),p));
  let records=0,local=0,localDeep=0,localRepeated=0;
  for (const {x,y,z,w,D,c,d} of full) {
    if (D%p) continue;
    ++records;
    const label=D/p;
    assert.equal(d-c,p*label);
    assert.equal(mod(label,m),0);
    assert(Math.abs(label)>M*M);
    assert.equal(mod(f(m*z)-f(m*x)+c,Math.abs(label)),0);
    if (label%p===0) {++localDeep;continue;}
    if (x===y||z===w) {++localRepeated;continue;}
    ++local;
    add(highEffective,label);
    add(anchor,[c,label].join(','));
  }
  const parseval=[...lower].reduce((s,[r,v])=>s+v*(upper.get(r)||0),0);
  assert.equal(records,parseval);
  exact+=records;deep+=localDeep;repeated+=localRepeated;proper+=local;
  byP.push([p,records,localDeep,localRepeated,local]);
}
assert(proper>0&&deep>0&&repeated>0);
assert.equal(exact,proper+deep+repeated);
assert(norm2(highEffective)>=norm2(anchor));
const roots=[];
for (const p of [2,3,5,7]) for (let e=1;e<=6;e++) {
  const q=p**e,R=p**Math.ceil(e/2),g=new Map();
  for (let x=0;x<q;x++) {
    const h=mod(f(x),q);
    if (!g.has(h)) g.set(h,new Set());
    g.get(h).add(x%R);
  }
  const maximum=Math.max(...[...g.values()].map(x=>x.size));
  if (p>3) assert(maximum<=3);
  roots.push({p,e,maximum});
}
console.log(JSON.stringify({ordinaryPrimeQuotient:'PASS',finiteOnly:true,N,m,M,kappa,bank,rawQuartets:full.length,exact,proper,deep,repeated,byP,scoreRows:rD.size,maxScoreMultiplicity:Math.max(...rD.values()),maxFixedRealRootMultiplicity:Math.max(...seenFixed.values()),pooledLabels:highEffective.size,pooledGram:norm2(highEffective),anchoredGram:norm2(anchor),primePowerRootChecks:roots}));
