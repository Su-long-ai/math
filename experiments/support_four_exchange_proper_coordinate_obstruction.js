'use strict';
const assert = require('node:assert/strict');

// Exact finite fixture; no asymptotic box-volume or moment-excess assertion.
const p = 251, Q = 5n, h0 = 2;
const mod = (x, p0 = p) => ((x % p0) + p0) % p0;
const bigmod = (x, p0 = BigInt(p)) => Number((x % p0 + p0) % p0);
const C = x => x * x * x;
const corners = [[0,0],[1,1],[0,1],[1,0]];
const alt = a => a[0]+a[1]-a[2]-a[3];
const bAlt = a => a[0]+a[1]-a[2]-a[3];
const upperKey = (u,v) => mod(u*u-v*v)*p + mod(C(h0+u)-C(h0+v));
function gcd(a,b) { while (b) [a,b]=[b,a%b]; return a; }
const table = new Map();
for (let u=1;u<p;u++) for (let v=1;v<p;v++) {
  if (!mod(u*u-v*v)) continue;
  const k=upperKey(u,v);
  if (!table.has(k)) table.set(k,[]);
  table.get(k).push([u,v]);
}
let seed=0x73a89f17;
const randomResidue = () => {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return 1 + ((seed>>>8)%(p-1));
};
let model;
for (let trial=0;trial<10000 && !model;trial++) {
  const us=[randomResidue(),randomResidue()], vs=[randomResidue(),randomResidue()];
  const base=[...us,...vs];
  const used=new Set(base.flatMap(x=>[x,p-x]));
  if (used.size!==8) continue;
  const lists=corners.map(([i,j])=>table.get(upperKey(us[i],vs[j]))??[]);
  function back(i,occupied,chosen) {
    if (i===4) {
      return mod(alt(chosen.map(([u,v])=>u-v))) ? chosen : null;
    }
    for (const [u,v] of lists[i]) {
      if ([u,p-u,v,p-v].some(x=>occupied.has(x))) continue;
      const y=back(i+1,new Set([...occupied,u,p-u,v,p-v]),[...chosen,[u,v]]);
      if (y) return y;
    }
    return null;
  }
  const pairs=back(0,used,[]);
  if (pairs) model={us,vs,pairs,trial};
}
assert(model,'four physical private target residue charts');
const rPrime=[];
for (const [u,v] of model.pairs) {
  let r=BigInt(mod(u-v));
  while (!(r&1n) || rPrime.some(t=>gcd(r,t)>1n)) r+=BigInt(p);
  rPrime.push(r);
}
const common=rPrime.reduce((x,y)=>x*y,1n);
function lift(res,parity) {
  for (let m=1n;m<=2n*BigInt(p);m++) {
    const x=common*m;
    if (bigmod(x)===res && Number(x&1n)===parity) return x;
  }
  assert.fail('CRT lift');
}
const u=model.us.map(x=>lift(x,1)), v=model.vs.map(x=>lift(x,0));
const uv=corners.map(([i,j])=>[u[i],v[j]]);
const UV=uv.map(([a,b],i)=>{
  const d=a*a-b*b,r=rPrime[i];
  assert.equal(d%r,0n);
  const s=d/r;
  assert.equal((s+r)%2n,0n);
  return [(s+r)/2n,(s-r)/2n];
});
for (let i=0;i<UV.length;i++) for (let j=0;j<2;j++) assert.equal(bigmod(UV[i][j]),model.pairs[i][j]);
const src=uv.map(([x,y])=>[x,y,-y,-x].map(t=>Q*t));
const dst=UV.map(([x,y])=>[x,y,-y,-x].map(t=>Q*t));
const abs = x=>x<0n?-x:x;
const R=[...src.flat(),...dst.flat()].reduce((b,x)=>abs(x)>b?abs(x):b,1n);
let center=10000n*(R**3n+BigInt(p)*R*R+1n);
center+=BigInt(mod(Number(Q)*h0 - bigmod(center)));
const source=src.map(row=>row.map(z=>center+z));
const target=dst.map(row=>row.map(z=>center+z));
assert([...source.flat(),...target.flat()].every(x=>x>0n));
const physical=[...source[0],...source[1],...target.flat()];
assert.equal(new Set(physical.map(String)).size,24);
assert.equal(new Set(physical.map(x=>bigmod(C(x)))).size,24);
for (let j=0;j<4;j++) assert.deepEqual([source[0][j],source[1][j]].sort(),[source[2][j],source[3][j]].sort());
const g=t=>C(t[0])-C(t[1]), l=t=>C(t[2])-C(t[3]);
const lag=source.map((s,i)=>{
  assert.equal(g(s)-l(s),g(target[i])-l(target[i]));
  const t=g(s)-g(target[i]);
  assert(t!==0n); assert.equal(t%(BigInt(p)*Q),0n);
  return t;
});
const D=bAlt(target.map(g));
assert(D!==0n); assert.equal(D,bAlt(target.map(l)));
assert.equal(D,-bAlt(lag)); assert.equal(D%(BigInt(p)*Q),0n);

// Apply a bounded triangular change of actual integer coordinates. Even
// every nonzero coefficient vector in [-2,2]^3 has nonzero pairing mod p.
const c1=bAlt(dst.map(t=>t[0]-t[1])), c3=bAlt(dst.map(t=>C(t[0])-C(t[1])));
assert.notEqual(bigmod(c1),0);
let chosen;
for (let a=1;a<p&&!chosen;a++) for(let b=0;b<p&&!chosen;b++) {
  const ca=BigInt(a),cb=BigInt(b);
  const vec=[c1,ca*c1,c3+cb*c1];
  const d1=3n*center*center - 3n*center*ca - cb;
  if (!bigmod(d1)) continue;
  let ok=true;
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
    if((i||j||k)&&!bigmod(BigInt(i)*vec[0]+BigInt(j)*vec[1]+BigInt(k)*vec[2]))ok=false;
  }
  if(ok)chosen={ca,cb,vec,d1};
}
assert(chosen);
const {ca,cb,vec,d1}=chosen, d2=3n*center, d3=1n;
assert([d1,d2,d3].every(t=>bigmod(t)));
const dot=coords=>coords[0]*d1+coords[1]*d2+coords[2]*d3;
const point=z=>[z,z*z+ca*z,z*z*z+cb*z];
const limits=[R,R*R+ca*R,R**3n+cb*R];
assert(d1>64n*(d2*limits[1]+limits[2]));
assert(d2>64n*limits[2]);
for (const x of physical) assert.equal(C(x)-C(center),dot(point(x-center)));
const vecFrom=(j,k)=>[0,1,2].map(i=>bAlt(dst.map(z=>point(z[j])[i]-point(z[k])[i])));
assert.deepEqual(vec,vecFrom(0,1)); assert.deepEqual(vec,vecFrom(2,3));
assert.equal(dot(vec),D);
assert(vec.every(z=>bigmod(z)));
console.log(JSON.stringify({p,Q,source,target,center,lag,vec,steps:[d1,d2,d3],D,
 quotient:D/(BigInt(p)*Q),interval_halfwidths:limits,modular_trial:model.trial},
 (_,x)=>typeof x==='bigint'?x.toString():x));
