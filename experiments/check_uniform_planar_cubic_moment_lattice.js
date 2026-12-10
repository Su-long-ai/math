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

const asKey=v=>v.join(',');
function momentHist(A,m,project = v=>v) {
  const out=new Map();
  function visit(k,v) {
    if(k===m) {
      const u=project(v),tag=asKey(u);
      if(out.has(tag)) out.get(tag).n++;
      else out.set(tag,{v:u,n:1n});
      return;
    }
    for(const x of A)visit(k+1,plus(v,V(x)));
  }
  visit(0,z);return out;
}
const moment0=h=>[...h.values()].reduce((s,x)=>s+x.n*x.n,0n);
function rFull(h) {
  const out=new Map();
  for(const x of h.values())for(const y of h.values()) {
    const v=minus(x.v,y.v),key=asKey(v);
    if(out.has(key))out.get(key).n+=x.n*y.n;
    else out.set(key,{v,n:x.n*y.n});
  }
  return out;
}
function coeff(h,v) {
  let s=0n;
  for(const x of h.values())s+=x.n*(h.get(asKey(minus(x.v,v)))?.n||0n);
  return s;
}
function axis(A,a,d,x0,fB,fC) {
  A=A.map(BigInt);
  const c1=3n*a*x0*x0+2n*fB*x0+fC,c2=3n*a*x0+fB,
    w=[c1,c2*d,a*d*d],H=A.reduce((h,x)=>abs(x)>h?abs(x):h,1n);
  const xraw=t=>x0+d*t,fold=x=>a*x**3n+fB*x*x+fC*x;
  for(const t of A)assert.equal(fold(xraw(t))-fold(x0),d*dot(w,V(t)));
  const orig=rFull(momentHist(A,4)),
    E6=moment0(momentHist(A,3,v=>[dot(w,v),v[0]])),
    E8=moment0(momentHist(A,4,v=>[dot(w,v),v[0]])),
    E12=moment0(momentHist(A,6,v=>[dot(w,v),v[0]])),
    g=momentHist(A,6),E12full=moment0(g);
  const firstPitch=gcd(w[1],w[2])/w.reduce(gcd,0n),
    secondPitch=abs(w[2])/gcd(w[1],w[2]),lines=new Map();
  let count=0n;
  for(const {v,n} of orig.values())if(dot(w,v)===0n) {
    assert.equal(v[0]%firstPitch,0n);
    lines.set(v[0],(lines.get(v[0])||0n)+n);count+=n;
  }
  assert(BigInt(lines.size)<=1n+16n*H/firstPitch);
  if(d===1n)assert(lines.size>1);
  assert.equal(lines.get(0n),E8);
  for(const v of lines.values()) assert(v<=E8);
  let k=0n, sumAxis12=0n;
  for(let s=-12n*H*H/secondPitch;s<=12n*H*H/secondPitch;s++) {
    const v2=s*secondPitch, v3=-w[1]*v2/w[2];
    assert.equal(w[1]*v2+w[2]*v3,0n);
    if(abs(v3)>12n*H**3n)continue;
    k++;
    sumAxis12+=coeff(g,[0n,v2,v3]);
  }
  assert.equal(sumAxis12,E12);
  assert(E12<=k*E12full);
  assert(E8**3n<=E6**2n*E12);
  const ell3=[...orig.values()].reduce((s,x)=>s+x.n**3n,0n);
  assert(ell3<=E12full**2n);
  let zero=0,c2Checked=0;
  for(const x1 of A)for(const x2 of A)for(const y1 of A) {
    const S=x1+x2,y2=S-y1;
    if(!A.includes(y2))continue;
    const u=x1-y1,v=x2-y1,l=dot(w,minus(plus(V(x1),V(x2)),plus(V(y1),V(y2))));
    assert.equal(l,-(3n*w[2]*S+2n*w[1])*u*v);
    if(l===0n)zero++;
    c2Checked++;
  }
  assert(zero<=3*A.length**2);
  console.log(JSON.stringify({actualEightAxis:true,c1,c2,d,H,firstPitch,secondPitch,
    lines:lines.size,k,E6,E8,E12,E12full,ell3,actualScalar:count,c2Checked},(_,v)=>fmt(v)));
}
axis([-4,-3,-2,-1,0,1,2,3],1n,1n,1n,0n,0n);
axis([-4,-3,-2,-1,0,1,2,3],1n,7n,1n,0n,0n);
axis([-4,-3,-2,-1,0,1,2,3],1n,7n,0n,0n,-1n);
axis([-4,-3,-2,-1,0,1,2,3],1n,7n,7n,0n,-1n);
const orig=[-3n,-2n,-1n,0n,1n,2n,3n,4n],shifts=[0n,1n,-2n,3n];
const recv=[...new Set(orig.flatMap(x=>shifts.map(h=>x+h)))],
  rg=rFull(momentHist(orig,4)), recv8=rFull(momentHist(recv,4));
const plane=[...rg.values()].filter(x=>x.v[2]===0n&&nz(x.v)),
  Ty=(v,h)=>[v[0],v[1]+2n*h*v[0],v[2]+3n*h*v[1]+3n*h*h*v[0]],
  multiplicity=new Map(), received=new Map();
let srcCount=0n;
for(const {v,n} of plane) {
  srcCount+=n;
  for(const h of shifts) {
    const w=Ty(v,h),id=asKey(w);
    assert(!isZero(w));
    assert.deepEqual(Ty(w,-h),v);
    multiplicity.set(id,(multiplicity.get(id)||0)+1);
    received.set(id,(received.get(id)||0n)+n);
  }
}
const maxLift=Math.max(...multiplicity.values());
assert.equal(maxLift,2);
assert(received.size<=plane.length*shifts.length);
let receivedCount=0n;
for(const [key,n] of received) {
  assert(n<=2n*recv8.get(key).n);
  receivedCount+=recv8.get(key).n;
}
assert(srcCount*BigInt(shifts.length)<=2n*receivedCount);
console.log(JSON.stringify({actualMomentShiftUnion:true,original:orig.length,received:recv.length,
  shifts:shifts.length,originalVectors:plane.length,receivedVectors:received.size,maxLift,
  srcCount,receivedCount},(_,v)=>fmt(v)));

console.log(JSON.stringify({coefficientUniformPlanarMomentLattice:'PASS',identities,finiteOnly:true}));
