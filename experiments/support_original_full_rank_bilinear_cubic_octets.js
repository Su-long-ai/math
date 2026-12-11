'use strict';
const assert=require('node:assert/strict');
const add=(x,y)=>x.map((v,i)=>v+y[i]);
const scale=(a,x)=>x.map(v=>a*v);
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n);
function det(A) {
  if(A.length===1)return A[0][0];
  return A[0].reduce((s,c,j)=>s+(j%2?-1n:1n)*c*
    det(A.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n);
}
const C=[5n,3n,1n,-3n], D=[1n,-1n,2n,-2n],
      E=[0n,0n,1n,0n], G=[0n,0n,0n,1n];
const S=C.map((v,i)=>[v,D[i],E[i],G[i]]), delta=det(S);
assert.equal(delta,-8n);
const encode=x=>C.map((_,i)=>det(S.map((row,k)=>row.map((v,j)=>j===i?x[k]:v))));
const beta=(x,y)=> {
  const u=encode(x), v=encode(y);
  return u[0]*v[0]+u[1]*v[2]+u[2]*v[1]+u[3]*v[3];
};
const basis=C.map((_,i)=>C.map((__,j)=>i===j?1n:0n));
const B=basis.map(x=>basis.map(y=>beta(x,y)));
assert.equal(det(B),-(delta**6n));
const f=(x,k=2n)=>x*x*x+k*x, F=(a,k=2n)=>a.reduce((z,x)=>z+f(x,k),0n);
const regular=x=>new Set(x.map(v=>v*v)).size===4;
const direction=(u,d,k=2n)=> [F(d,0n),dot(u,d.map(v=>v*v)),
    dot(d,u.map(v=>3n*v*v+k))].every(x=>x===0n);
const src=Array.from({length:4},(_,i)=>add(C,scale(BigInt(i+6),D)));
const dst=Array.from({length:4},(_,i)=>add(C,scale(BigInt(i+30),D)));
const A=[...new Set([...src.flat(),...dst.flat()])], s=F(C);
assert.equal(s,138n);
assert.notEqual(s,F([0n,0n,0n,0n]));
const c0=delta*delta;
let old=0,directionGate=0;
for(const u of src) for(const v of dst) {
  assert(regular(u)&&regular(v));
  assert.equal(F(u),s); assert.equal(F(v),s);
  assert(u.some(x=>x<0n)&&u.some(x=>x>0n));
  assert(v.some(x=>x<0n)&&v.some(x=>x>0n));
  assert(direction(u,D)&&direction(v,D));
  assert(!direction(u,add(D,E)));
  // K4,4 is present on the actual mixed roots, but every edge is removed
  // by a literal level-contained line in its old hyperplane.
  if(beta(u,v)===c0) old++;
  if(beta(D,v)===0n&&beta(u,D)===0n)directionGate++;
  const Nu=basis.map(e=>beta(u,e)), Nd=basis.map(e=>beta(D,e));
  assert(Nu.some((a,i)=>Nu.some((b,j)=>a*Nd[j]!==b*Nd[i])));
}
assert.equal(old,16);
assert.equal(directionGate,16);
// Genuine target points in the intersection of the two independent planes.
const classical=[];
for(const a of A) for(const b of A) for(const c of A) for(const d of A) {
  const v=[a,b,c,d];
  if(!regular(v)||F(v)!==s) continue;
  if(beta(src[0],v)===c0&&beta(D,v)===0n) classical.push(v);
}
assert(classical.length>=4&&classical.length<=3*A.length);
for(const v of classical)for(const u of src)assert.equal(beta(u,v),c0);

// Centered zero reading with a true projective line and both signed levels.
const P=[1n,2n,3n,4n], Q=[4n,3n,2n,1n], Bz=[1n,1n,1n,-4n];
assert.equal(F(P),F(Q));
assert.equal(dot(P,Q.map((v,i)=>Bz[i]*v)),0n);
function cross(u,v) {
  return u.every((x,i)=>u.every((y,j)=>x*v[j]===y*v[i]));
}
assert(cross(P,scale(-13n,P)));
assert.equal(dot(P,scale(-13n,Q).map((v,i)=>Bz[i]*v)),0n);
const zeroA=[-4n,-3n,-2n,-1n,0n,1n,2n,3n,4n], thru=[];
for(const a of zeroA) for(const b of zeroA) for(const c of zeroA) for(const d of zeroA) {
  const v=[a,b,c,d];
  if(!regular(v)||F(v)!==F(P)) continue;
  const all=c=>det(c.map(i=>[P[i],Q[i],v[i]]))===0n;
  if(all([0,1,2])&&all([0,1,3])&&all([0,2,3])&&all([1,2,3]))thru.push(v);
}
assert(thru.length>=2&&thru.length<=3*zeroA.length);
const apexD=[1n,12n,-9n,-10n];
assert(regular(apexD));
for(let t=1n;t<=5n;t++){
  assert.equal(F(scale(t,apexD),0n),0n);
  assert(cross(apexD,scale(t,apexD)));
}
// Exact injectivity of the projected level chart after splitting monotonic branches.
const chart=new Set();
for(const a of zeroA) for(const b of zeroA) for(const c of zeroA) for(const d of zeroA) {
  const branch=d<=-1n?0:d<=1n?1:2;
  const key=[a,b,c,branch,F([a,b,c,d],-3n)].join(',');
  assert(!chart.has(key)); chart.add(key);
}
console.log(JSON.stringify({actualAlphabet:A.length,mixedCubicLevel:String(s),
  originalK44:old,lineGate:directionGate,actualTwoFlatTargets:classical.length,
  zeroCenterProjectiveLine:thru.length,payableApexMultiplicity:5,
  exactMonotoneChartKeys:chart.size}));
