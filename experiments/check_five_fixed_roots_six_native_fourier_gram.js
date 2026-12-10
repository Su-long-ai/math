'use strict';
const assert=require('node:assert/strict');
const sgn=[1,1,-1,-1,1];                 // three original plus, two minus
const F=x=>x*x*x;
const bn=x=>BigInt(x);
const abs=x=>x<0n?-x:x;
const mod=(a,q)=>(a%q+q)%q;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const sum=a=>a.reduce((s,x)=>s+x,0n);
const add=(a,k,w=1n)=>a.set(k,(a.get(k)||0n)+w);
const fac=n=>{
 n=abs(n);assert(n>0n);
 const out=[];
 for(let p=2n;p*p<=n;p+=p===2n?1n:2n)if(n%p===0n){
  out.push(p);while(n%p===0n)n/=p;
 }
 if(n>1n)out.push(n);return out;
};
const rad=(t,D)=>fac(t).reduce((s,p)=>D%p?s*p:s,1n);
const square=x=>x*x;
let state=11712;
const rng=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n;};
const pick=(A,k)=>{
 const s=new Set();
 while(s.size<k)s.add(A[rng(A.length)]);
 return [...s];
};
const makeUV=A=>{
 const uv=new Map();
 for(const u of A)for(const v of A){
  const s=F(u)+F(v);
  if(!uv.has(s))uv.set(s,[]);
  uv.get(s).push([u,v]);
 }
 return uv;
};
const partner=[1,0,3,2],cross=[2,3,1,0];
function bundle(anchors, A, UV){
 assert.equal(new Set(anchors).size,5);
 const v=anchors.map((x,i)=>bn(sgn[i]*F(x))),k=sum(v);
 const quartet=v.slice(0,4).map(x=>k-x),d12=v[0]+v[1],d34=v[2]+v[3];
 const L=quartet.concat([d12,d34]);
 const D=v.slice(0,4).map((a,i)=>(a-v[partner[i]])*(a-v[cross[i]])*(a+v[partner[i]]));
 D.push(d34*(v[2]+v[4])*(v[3]+v[4]),d12*(v[0]+v[4])*(v[1]+v[4]));
 if(L.some(x=>!x)||D.some(x=>!x))return null;
 const qs=L.map((s,i)=>rad(s,D[i]));
 if(qs.some(q=>q<=1n))return null;
 const smaller=qs.map(q=>fac(q)[0]).sort((a,b)=>a<b?-1:1);
 if(smaller[0]*smaller[1]>16000n)return null;
 const Q=qs.reduce((a,b)=>a*b,1n);
 for(let i=0;i<6;i++){
   assert.equal(L[i]%qs[i],0n);
   assert.equal(gcd(qs[i],D[i]),1n);
   for(let j=i+1;j<6;j++)assert.equal(gcd(qs[i],qs[j]),1n);
 }
 const W=new Map(), records=[];
 const properB=new Set();
 for(const b of A)for(const [u,vV] of UV.get(Number(k)+F(b))||[]){
    const s=bn(F(b)),w=s-bn(F(u))-bn(F(vV));
    assert.equal(w,-k);
    const full=[...v,s,-bn(F(u)),-bn(F(vV))];
    assert.equal(sum(full),0n);
    for(let i=0;i<4;i++)assert.equal(v[i]+w,-L[i]);
    assert.equal(sum(full.slice(2)),-d12);
    assert.equal(full[0]+full[1]+sum(full.slice(4)),-d34);
    assert.equal(full[0]+full[1],d12);
    assert.equal(full[2]+full[3],d34);
    const proper=new Set([...anchors,b,u,vV]).size===8;
    if(proper)properB.add(b);
    records.push({b,u,v:vV,s,proper});
    add(W,s);
 }
 if(properB.size<3)return null;
 const ss=[...W.keys()].sort((a,b)=>a<b?-1:1),span=ss[ss.length-1]-ss[0];
 if(Q<=2n*span)return null;
 return {anchors,A,v,k,L,D,qs,Q,W,records,properB,span};
}
const ordinaryA=Array.from({length:54},(_,i)=>i+1),ordinaryUV=makeUV(ordinaryA);
let ordinary=null;
for(let t=0;t<22000&&!ordinary;t++){
 const anchor=pick(ordinaryA,5);
 ordinary=bundle(anchor,ordinaryA,ordinaryUV);
}
assert(ordinary,'no literal many-b ordinary anchor');
const symmetricA=Array.from({length:69},(_,i)=>i-28).filter(x=>x!==0),
      symmetricUV=makeUV(symmetricA),positive=symmetricA.filter(x=>x>0);
let center=null,centerB=null;
for(let t=0;t<17000&&!center;t++){
 const p=pick(positive,4), level=p.reduce((s,x)=>s+F(x),0);
 for(const [u,v] of symmetricUV.get(level)||[]){
  if(u<0||v<0||new Set([...p,u,v]).size!==6)continue;
  const x=bundle([p[0],p[1],u,v,p[2]],symmetricA,symmetricUV);
  if(!x)continue;
  const b0=p[3],s0=bn(F(b0));
  assert.equal(s0,-x.k);
  assert((x.W.get(s0)||0n)>1n);
  center=x;centerB=b0;break;
 }
}
assert(center,'no literal many-b center anchor');

function grams(y,targetCenter){
 const {W:fullW,qs,Q,span,records}=y;
 const indep=new Map();
 for(const b of y.A)for(const u of y.A)for(const v of y.A)
   if(bn(F(u)+F(v)-F(b))===y.k)add(indep,bn(F(b)));
 assert.equal(indep.size,fullW.size);
 for(const [s,n] of fullW)assert.equal(indep.get(s),n);
 assert.equal(bn(records.length),sum([...fullW.values()]));
 // Only the terminal two-root center k+s=0 is removed from P(b).
 const W=new Map([...fullW].filter(([s])=>s+y.k!==0n));
 const gram2=sum([...W.values()].map(square)),S=sum([...W.values()]);
 const byCRT=new Map(), byIntegerSum=new Map(), byPairResidue=new Map(),
       byTensorResidue=new Map(), byPairTensor=new Map();
 const tuple=x=>qs.map(q=>mod(x,q)).join(',');
 for(const [s,n] of W){
  add(byCRT,mod(s,Q),n);
  add(byTensorResidue,tuple(s),n);
  for(const [t,m] of W){
    add(byIntegerSum,s+t,n*m);
    add(byPairResidue,mod(s+t,Q),n*m);
    add(byPairTensor,tuple(s+t),n*m);
  }
 }
 const gram4=sum([...byIntegerSum.values()].map(square));
 assert(Q>2n*span);
 assert.equal(sum([...byCRT.values()].map(square)),gram2);
 assert.equal(sum([...byTensorResidue.values()].map(square)),gram2);
 assert.equal(sum([...byPairResidue.values()].map(square)),gram4);
 assert.equal(sum([...byPairTensor.values()].map(square)),gram4);
 assert.equal(bn(records.filter(r=>r.s+y.k!==0n).length),S);
 const shifted=new Map();
 for(const [s,n] of W)for(const [t,m] of W)add(shifted,s-t,n*m);
 assert.equal(sum([...shifted.values()].map(square)),gram4);
 assert(gram4>=gram2*gram2);
 // A genuine cubic difference-multiplicity bound applies to the actual
 // coefficient alphabet (even when a centered u,v pair made a weight large).
 const dif=new Map();
 for(const s of W.keys())for(const t of W.keys())if(s!==t)add(dif,s-t);
 const mu=[...dif.values()].reduce((a,b)=>a>b?a:b,0n);
 assert(gram4<=(1n+mu)*gram2*gram2);

 // Restrict characters to a few genuine small prime factors, independently
 // evaluate literal roots of unity, and compare the projected integer counts.
 const primes=qs.map((q,i)=>({axis:i,p:fac(q)[0]})).sort((a,b)=>a.p<b.p?-1:1);
 const small=[];let P=1n;
 for(const z of primes){if(P*z.p<=16000n){small.push(z);P*=z.p;}if(small.length===3)break;}
 assert(small.length>=2);
 const B2=new Map(),B4=new Map();
 for(const [s,w] of W){ add(B2,mod(s,P),w);for(const [t,u] of W)add(B4,mod(s+t,P),w*u); }
 const count2=sum([...B2.values()].map(square));
 const count4=sum([...B4.values()].map(square));
 let direct2=0,direct4=0,tests=0;
 function doAxes(i,L){
  if(i<small.length){const p=small[i].p;for(let a=0n;a<p;a++)doAxes(i+1,L+a*(P/p));return;}
  let re=0,im=0;
  for(const [s,w] of W){
   const ang=2*Math.PI*Number(mod(L*s,P))/Number(P);
   re+=Number(w)*Math.cos(ang);im+=Number(w)*Math.sin(ang);
  }
  const z=re*re+im*im;direct2+=z;direct4+=z*z;tests++;
 }
 doAxes(0,0n);assert.equal(bn(tests),P);
 direct2/=tests;direct4/=tests;
 assert(Math.abs(direct2-Number(count2))<1e-8*Math.max(1,Number(count2)));
 assert(Math.abs(direct4-Number(count4))<1e-8*Math.max(1,Number(count4)));

 // An actual fixed k with a binary center can be kept in the full stock, or
 // deleted and reported explicitly; neither number may be synthesized.
 let centered=null;
 if(targetCenter!==null){
  const s=bn(F(targetCenter));
  assert.equal(s,-y.k);
  const distinct=records.filter(r=>r.b===targetCenter&&r.proper&&r.u===-r.v);
  assert(distinct.length);
  assert(!W.has(s));
  const fourierPairAtCenter=byIntegerSum.get(0n)||0n;
  assert(fourierPairAtCenter>0n);
  centered={b:targetCenter,s,uPlusV:0,trueWeight:fullW.get(s),distinctRows:distinct.length,
            example:distinct[0],noncenteredMass:S,untouchedFourierPairCenter:fourierPairAtCenter};
 }
 return {rawAlphabetSize:y.A.length,physicalAnchors:y.anchors,signedAnchorValues:y.v,k:y.k,
  quartetAndBinaryLags:y.L,strippedBy:y.D,moduli:qs,Q,span,
  allFreeMass:sum([...fullW.values()]),distinctBProper:y.properB.size,
  PfilteredMass:S,fullWsupport:fullW.size,PfilteredSupport:W.size,gram2,gram4,maxPhysicalDifferenceMultiplicity:mu,
  small:{factors:small,P,tested:tests,count2,count4,direct2,direct4},
  threeExamples:records.filter((r,i)=>r.proper&&records.findIndex(z=>z.b===r.b&&z.proper)===i).slice(0,3),
  centered};
}
console.log(JSON.stringify({ordinary:grams(ordinary,null),center:grams(center,centerB)},(_,v)=>typeof v==='bigint'?v.toString():v));
