'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const eg=(a,b)=>{if(b===0n)return [abs(a),a<0n?-1n:1n,0n];
  const [g,x,y]=eg(b,a%b);return [g,y,x-(a/b)*y];};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n), plus=(a,b)=>a.map((x,i)=>x+b[i]),
  minus=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,k)=>a.map(x=>x*k);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const V=x=>[x,x*x,x*x*x],det3=(a,b,c)=>dot(cross(a,b),c);
const det2=(a,b)=>a[0]*b[1]-a[1]*b[0],isZero=v=>v.every(x=>x===0n);
const nz=v=>v.some(x=>x!==0n),fmt=x=>typeof x==='bigint'?x.toString():x;
const z=[0n,0n,0n];
function checkMoment(a,normal,expectedRank) {
  const A=a.map(BigInt), w=normal.map(BigInt), H=A.reduce((h,x)=>abs(x)>h?abs(x):h,1n);
  const G=A.slice(1).map(x=>minus(V(x),V(A[0])));
  let index=0n,four=0n;
  for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)for(let k=j+1;k<G.length;k++)
    index=gcd(index,det3(G[i],G[j],G[k]));
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++)for(let l=k+1;l<A.length;l++) {
    const d=(A[j]-A[i])*(A[k]-A[i])*(A[l]-A[i])*(A[k]-A[j])*(A[l]-A[j])*(A[l]-A[k]);
    four=gcd(four,d);
  }
  assert(index>0n);assert.equal(index,four);
  const content=w.reduce(gcd,0n), primitive=w.map(x=>x/content);
  const sigma=G.reduce((q,v)=>gcd(q,dot(w,v)),0n);
  assert(sigma>0n&&sigma%content===0n&&index*content%sigma===0n);
  let g=0n,v=z;
  for(const u of G) {
    const q=dot(w,u)/sigma,[next,b,c]=eg(g,q);
    v=plus(scale(v,b),scale(u,c));
    g=next;
  }
  assert.equal(g,1n);assert.equal(dot(w,v),sigma);
  const K=G.map(y=>minus(y,scale(v,dot(w,y)/sigma)));
  for(const y of K) assert.equal(dot(w,y),0n);
  const j=w.findIndex(x=>x!==0n);
  let kernelIndex=0n;
  const scaledNormal=primitive.map((x,i)=>x*(H**BigInt(i+1)));
  for(let i=0;i<K.length;i++)for(let k=i+1;k<K.length;k++) {
    const u=cross(K[i],K[k]);
    assert.equal(u[j]%primitive[j],0n);
    const h=u[j]/primitive[j];
    assert.deepEqual(u,scale(primitive,h));
    assert.deepEqual(u.map((x,i)=>x*H**BigInt(i+1)),scale(scaledNormal,h));
    kernelIndex=gcd(kernelIndex,h);
  }
  assert.equal(kernelIndex,index*content/sigma);
  const planeCovNumeratorSquared=kernelIndex**2n * dot(scaledNormal,scaledNormal);
  assert.equal(planeCovNumeratorSquared*sigma**2n,index**2n*dot(w.map((x,i)=>x*H**BigInt(i+1)),w.map((x,i)=>x*H**BigInt(i+1))));
  const buckets=new Map(),vectors=new Map();let T=0;
  for(const x of A)for(const y of A)for(const s of A)for(const t of A) {
    const v=plus(plus(V(x),V(y)),plus(V(s),V(t))), d=dot(w,v);
    if(!buckets.has(d)) buckets.set(d,[]);
    buckets.get(d).push(v);
  }
  for(const values of buckets.values())for(const u of values)for(const v of values) {
    const D=minus(u,v),tag=D.join(',');
    assert.equal(dot(w,D),0n);
    vectors.set(tag,(vectors.get(tag)||0)+1);
    T++;
  }
  const vec=[...vectors.keys()].map(k=>k.split(',').map(BigInt));
  const nonzero=vec.find(nz);
  const rank=nonzero?(vec.some(v=>nz(cross(v,nonzero)))?2:1):0;
  if(expectedRank!==undefined)assert.equal(rank,expectedRank);
  if(rank===1) {
    assert(nonzero[0]!==0n||nonzero[1]!==0n);
    for(const q of vec) assert.equal(nonzero[1]*q[0]-nonzero[0]*q[1],0n);
  }
  if(a[0]===0&&a[1]===1&&a[2]===37) {
    assert.equal(A.reduce((g,x)=>gcd(g,x-A[0]),0n),1n);
    assert(index%(37n**2n)===0n&&kernelIndex>1n);
  }
  console.log(JSON.stringify({n:A.length,H,normal:w,index,sigma,kernelIndex,
    planeCovNumeratorSquared,T,rank,observedMomentVectors:vec.length},(_,v)=>fmt(v)));
}
checkMoment([-3,-2,-1,0,1,2,3],[0,0,1],2);
checkMoment([-3,-2,-1,0,1,2,3],[100000,0,1],1);
checkMoment([0,1,37,38,74,75,111,112],[-1,0,1]);
checkMoment([101,108,115,122,150,164],[-5,3,2]);
checkMoment([-8,-3,-1,1,4,9,12],[105n,-612n,10304n]);
const charts=[
  [10000000000n,3n,17n],
  [0n,-(10n**32n),1000n],
  [10001n,3n*10000n**2n,1n],
  [-100000n,3n*100000n**2n-99n,1n],
  [120n,0n,2n],
  [-7000n,-321n,20n],
];
let identities=0;
for(const [t0,K,l] of charts)for(const b of [1n,3n,7n])for(const a of [-1n,0n,1n]) {
  const D=3n*t0*t0-K; assert(D);
  const v1=[2n*t0,3n*t0*t0+K],v2=[1n,3n*t0],u=l*a;
  const g=[2n*t0*u*b*b+u*u*b,(3n*t0*t0+K)*u*b*b+3n*t0*u*u*b+u**3n];
  assert.equal(det2(g,v2),D*l*a*b*b-l**3n*a**3n);
  assert.equal(det2(v1,g),D*l*l*a*a*b+2n*t0*l**3n*a**3n);
  const g1=[u*b*b,3n*t0*t0*u*b*b+3n*t0*u*u*b+u**3n];
  if(t0) {
    assert.equal(det2(g1,[0n,3n*t0]),3n*t0*l*a*b*b);
    assert.equal(det2([1n,3n*t0*t0],g1),3n*t0*l*l*a*a*b+l**3n*a**3n);
  }
  identities++;
}
console.log(JSON.stringify({coefficientUniformPlanarMomentLattice:'PASS',identities,finiteOnly:true}));
