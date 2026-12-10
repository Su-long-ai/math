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
const symmetricA=Array.from({length:81},(_,i)=>i-40).filter(x=>x!==0),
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


// Cross-check the entire physical (u,v,b) population, not the one-root P_b
// marginal, against original-global-common-angle-rank-classification.md.
function actualPoints(y) {
 const found=new Set(),pointRows=[];
 const rawByScore=new Map(y.A.map(x=>[bn(F(x)),x]));
 for(const u of y.A)for(const v of y.A) {
  const x=bn(F(u)),z=bn(F(v)),b=rawByScore.get(x+z-y.k);
  if(b===undefined)continue;
  const k=[b,u,v].join(',');
  assert(!found.has(k));found.add(k);
  pointRows.push({u,v,b,x,z});
 }
 assert.deepEqual(found,new Set(y.records.map(r=>[r.b,r.u,r.v].join(','))));
 return pointRows;
}
const freeGates=r=>[r.u===-r.v,r.u===r.b,r.v===r.b,
 r.u===0||r.v===0||r.b===0];
const allDistinctUpToReflection=(y,r)=>new Set([...y.anchors,r.b,r.u,r.v].map(Math.abs)).size===8;
const ga=(m,k,a)=>m.set(k,cplus(m.get(k)||[0n,0n],a));
const cplus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const conj=a=>[a[0],-a[1]];
const cabs=a=>a[0]*a[0]+a[1]*a[1];
const cenergy=m=>sum([...m.values()].map(cabs));
const key2=(x,y)=>x+','+y;
const max=(a,b)=>a>b?a:b;
const lin=(mat,x,y)=>[mat[0]*x+mat[1]*y,mat[2]*x+mat[3]*y];
function tensorCounts(rows,mat,Q=null) {
 const mp=new Map(),ms=new Map(),md=new Map();
 const key=Q===null?key2:(x,y)=>key2(mod(x,Q),mod(y,Q));
 const a=rows.map(r=>({d:lin(mat,r.x,r.z),w:r.w}));
 for(const {d:[x,z],w} of a){
  ga(mp,key(x,z),w);
  for(const {d:[y,t],w:v} of a) {
   ga(ms,key(x+y,z+t),cmul(w,v));
   ga(md,key(x-y,z-t),cmul(w,conj(v)));
  }
 }
 assert.equal(cenergy(ms),cenergy(md));
 return [cenergy(mp),cenergy(ms)];
}
function tensorDFT(rows,mat,P) {
 const a=rows.map(r=>({d:lin(mat,r.x,r.z).map(x=>Number(mod(x,P))),w:r.w.map(Number)}));
 const p=Number(P);
 const cos=[],sin=[];
 for(let i=0;i<p;i++){
  cos.push(Math.cos(2*Math.PI*i/p));sin.push(Math.sin(2*Math.PI*i/p));
 }
 let second=0,fourth=0;
 for(let i=0;i<p;i++)for(let j=0;j<p;j++){
  let real=0,imag=0;
  for(const {d:[x,z],w:[u,v]} of a){
   const d=(i*x+j*z)%p,c=cos[d],s=sin[d];
   real+=u*c-v*s;imag+=u*s+v*c;
  }
  const m=real*real+imag*imag;second+=m;fourth+=m*m;
 }
 return [second/p/p,fourth/p/p];
}
function closelist(a,b){
 for(let i=0;i<a.length;i++)assert(Math.abs(a[i]-Number(b[i]))<1e-7*Math.max(1,Number(b[i])));
}
function checkTensor(y,raw,small,wTag) {
 const unit=[1n,0n], units=[unit,[-1n,0n],[0n,1n],[0n,-1n],[0n,0n]];
 const rows=raw.map((r,i)=>({...r,w:wTag===0?unit:units[(i+Math.abs(r.b+2*r.u-3*r.v))%5]}));
 assert(rows.length>6);
 const N=sum(rows.map(r=>cabs(r.w)));
 assert(N>6n);
 const I=[1n,0n,0n,1n],T=[2n,1n,3n,5n],S=[2n,-3n,4n,2n];
 const exact=tensorCounts(rows,I);
 assert.equal(exact[0],N);
 assert.deepEqual(tensorCounts(rows,T),exact); // det=7
 assert.deepEqual(tensorCounts(rows,S),exact); // det=16
 let aperture=0n;
 for(const r of rows)for(const m of [I,T,S])
  for(const x of lin(m,r.x,r.z))aperture=max(aperture,abs(x));
 assert(y.Q>4n*aperture);
 for(const m of [I,T,S])assert.deepEqual(tensorCounts(rows,m,y.Q),exact);
 const direct=tensorDFT(rows,I,small),smallExact=tensorCounts(rows,I,small);
 closelist(direct,smallExact);
 assert.equal(gcd(7n,small),1n);
 assert.deepEqual(tensorCounts(rows,T,small),smallExact);
 closelist(tensorDFT(rows,T,small),smallExact);
 assert(gcd(16n,small)>1n);
 const alias=tensorCounts(rows,S,small);
 closelist(tensorDFT(rows,S,small),alias);
 // Tensor weighted Lambda(4) control via the actual one-dimensional
 // difference multiplicity. This finite check is not an asymptotic proof.
 const D=new Map();
 for(const s of y.A)for(const t of y.A)if(s!==t)add(D,bn(F(s)-F(t)));
 const mu=[...D.values()].reduce(max,0n);
 assert(exact[1]<=(1n+mu)**2n*N*N);
 return {rows:rows.length,weightLabel:wTag===0?'unit':'gaussian-unit-or-zero',
  weightedSquareMass:N,exactSecond:exact[0],exactFourth:exact[1],cubicDifferenceMaximum:mu,
  smallCharModulus:small,smallGridExact:smallExact,direct2D:direct,smallSingularMatrixExact:alias};
}
function normalize(a,b) {
 const g=gcd(a,b);assert(g>0n);
 const s=a<0n||(a===0n&&b<0n)?-g:g;
 return [a/s,b/s];
}
function rankOne(y,all,retained){
 const bank=new Map();
 const mark=(a,b)=>{const d=normalize(a,b);bank.set(d.join(','),d);};
 for(let a=-10n;a<=10n;a++)for(let b=-10n;b<=10n;b++)if(a||b)mark(a,b);
 for(const {x,z} of retained)mark(z,-x); // every actual non-axis centered-zero direction
 let maxFibre=0n,maxZero=0n,zeroDirs=0,levels=0,activeDirections=0,zeroExample=null,largestSecond=0n;
 for(const [a,b] of bank.values()){
  const L=new Map();let ray=null;
  for(const r of retained){
   const t=a*r.x+b*r.z;
   add(L,t);
   assert.equal(r.x+r.z-bn(F(r.b)),y.k);
   if(t!==0n)continue;
   assert(a&&b);
   assert.notEqual(a,b); // a=b would be the physical u=-v gate
   const [p,q]=normalize(bn(r.u),bn(r.v)), z=bn(r.u)/p;
   assert.equal(bn(r.u),p*z);assert.equal(bn(r.v),q*z);
   assert.equal(a*p**3n+b*q**3n,0n);
   assert(p**3n+q**3n);
   assert.equal(bn(F(r.b))-(p**3n+q**3n)*z**3n,-y.k);
   const rr=[p,q].join(',');
   if(ray!==null)assert.equal(ray,rr);
   ray=rr;
   if(zeroExample===null)zeroExample={direction:[a,b],root:[r.u,r.v,r.b],ray:[p,q],z};
  }
  let E2=sum([...L.values()].map(square));
  const div=[...L.values()].reduce(max,0n);
  assert(E2<=div*bn(retained.length));
  // Rank-one matrix on the same two angles: the character uses
  // (aX+bY)*(2alpha-3beta), with exact integer second moment.
  const lifted=new Map();
  for(const r of retained){const t=a*r.x+b*r.z;add(lifted,key2(2n*t,-3n*t));}
  assert.equal(sum([...lifted.values()].map(square)),E2);
  const zero=L.get(0n)||0n;
  if(zero>0n){zeroDirs++;maxZero=max(zero,maxZero);}
  maxFibre=max(maxFibre,div);largestSecond=max(largestSecond,E2);levels+=L.size;
  const [i,j]=[a,b].map(Number);
  if(Math.abs(i)<=10&&Math.abs(j)<=10)activeDirections++;
 }
 assert(zeroDirs>0);assert(zeroExample);
 const before=all.filter(r=>r.u===-r.v).length,
  afterward=retained.filter(r=>r.u===-r.v).length;
 assert.equal(afterward,0);
 return {directions:bank.size,smallPrimitiveDirections:activeDirections,totalLevels:levels,
  largestFibre:maxFibre,largestSecond,maxZero,zeroDirs,zeroExample,centeredReflectionBefore:before,
  centeredReflectionAfter:afterward};
}
function reflectDiagnostics(y,all,retained){
 const c=all.find(r=>r.u===r.b)?.v;
 const d=all.find(r=>r.v===r.b)?.u;
 assert(Number.isInteger(c)&&Number.isInteger(d));assert.equal(c,d);
 const centre=all.filter(r=>r.u===-r.v).length,
  left=all.filter(r=>r.u===r.b).length,right=all.filter(r=>r.v===r.b).length;
 assert(centre>6&&left>6&&right>6);
 const axisRaw=all.filter(r=>r.u===c).length;
 const axisLive=retained.filter(r=>r.u===c).length;
 assert(axisRaw>6);assert.equal(axisLive,0); // true u=-29, while v=b.
 assert.equal(retained.filter(r=>r.u===-r.v).length,0);
 return {rawRows:all.length,ordinaryBinaryCenterRows:centre,rawLeftDifferenceCenterRows:left,
  rawRightDifferenceCenterRows:right,axisCenterRoot:c,axisRaw,axisLive,
  removedUnion:all.length-retained.length,live:retained.length};
}
function roleCheck(y,r){
 const e=[1n,1n,-1n,-1n,1n,1n,-1n,-1n], a=[...y.anchors,r.b,r.u,r.v].map(x=>bn(F(x)));
 assert.equal(sum(a.map((x,i)=>x*e[i])),0n);
 const B=[0n,0n],f=b=>b.map(bn);
 const redundant=Array.from({length:8},()=>f([1,-2]));
 const line=redundant.map(z=>[...z]);line[0]=f([3,-6]);
 const oneShore=Array.from({length:8},()=>[...B]);
 oneShore[0]=f([1,0]);oneShore[1]=f([2,0]);oneShore[4]=f([0,1]);
 const split=redundant.map(z=>[...z]);split[2]=f([1,-1]);split[4]=f([2,0]);
 const labels=[redundant,line,oneShore,split];
 const sdiff=(x,y)=>x.map((v,i)=>v-y[i]);
 const determinant=(x,y)=>x[0]*y[1]-x[1]*y[0];
 const nonzero=x=>x.some(a=>a!==0n);
 const frequencies=[2n,3n];
 return labels.map((p,l)=>{
  const c=p.map((z,i)=>z.map(v=>v*e[i]));
  let roles=0,full=0,rankOne=0;
  for(let u=0;u<8;u++)for(let v=u+1;v<8;v++)if(e[u]===e[v]){
   for(let b=0;b<8;b++)if(e[b]===-e[u]){
    const A=[...a.keys()].filter(i=>i!==u&&i!==v&&i!==b);
    const k=-e[u]*sum(A.map(i=>a[i]*e[i]));
    assert.equal(a[u]+a[v]-a[b],k);
    const d=c[u].map((x,j)=>x+c[b][j]),g=c[v].map((x,j)=>x+c[b][j]);
    assert.deepEqual(d,sdiff(p[u],p[b]).map(x=>x*e[u]));
    assert.deepEqual(g,sdiff(p[v],p[b]).map(x=>x*e[u]));
    const calc=j=>sum(A.map(i=>c[i][j]*a[i]))-c[b][j]*k+d[j]*a[u]+g[j]*a[v];
    const original=j=>sum(a.map((s,i)=>s*c[i][j]));
    assert.deepEqual([calc(0),calc(1)],[original(0),original(1)]);
    assert.equal(sum(frequencies.map((x,j)=>x*calc(j))),sum(frequencies.map((x,j)=>x*original(j))));
    roles++;
    if(determinant(d,g)!==0n)full++;
    else if(nonzero(d)||nonzero(g))rankOne++;
   }
  }
  assert.equal(roles,48);
  if(l===0){assert.equal(full+rankOne,0);}
  if(l===1){assert.equal(full,0);assert(rankOne>0);}
  if(l>=2)assert(full>0);
  return {roles,full,rankOne};
 });
}
// The positive-arm fixtures' >=3 proper choices of b yield >=18
// distinct triples by permuting the three signed nonzero roots, on the
// same anchors, same k and same six original lags, now in a real ± alphabet.
const tensorA=Array.from({length:109},(_,i)=>i-54).filter(x=>x!==0);
const tensorY=bundle(ordinary.anchors,tensorA,makeUV(tensorA));
assert(tensorY);assert.deepEqual(tensorY.qs,ordinary.qs);
const tensorAll=actualPoints(tensorY);
const tensorRetained=tensorAll.filter(r=>!freeGates(r).some(Boolean));
const tensorStrict=tensorRetained.filter(r=>allDistinctUpToReflection(tensorY,r));
assert(tensorStrict.length>=18);
assert(tensorStrict.some(r=>[r.b,r.u,r.v].some(x=>x<0)));
assert(tensorStrict.some(r=>[r.b,r.u,r.v].some(x=>x>0)));
const centerAll=actualPoints(center),centerRetained=centerAll.filter(r=>!freeGates(r).some(Boolean));
const rank1=rankOne(tensorY,tensorAll,tensorRetained);
const centerDiag=reflectDiagnostics(center,centerAll,centerRetained);
console.log(JSON.stringify({
 completePhysicalTensor:{anchors:tensorY.anchors,k:tensorY.k,originalModuli:tensorY.qs,
  n:tensorA.length,all:tensorAll.length,retained:tensorRetained.length,strict:tensorStrict.length,
  fullPopulation:checkTensor(tensorY,tensorAll,110n,0),
  strictlyPrivateWeighted:checkTensor(tensorY,tensorStrict,110n,1)},
 pureRankOne:rank1,physicalExclusion:centerDiag,
 roleGate:roleCheck(tensorY,tensorStrict[0])
},(_,v)=>typeof v==='bigint'?v.toString():v));

function commonNativeRepresentatives(columns){
 const angles=[[7n,23n],[9n,31n]];
 const c=[[2,1],[3,5],[0,1],[-1,2],[3,-1],[-3,2],[4,-3],[1,-2]];
 return columns.map((y,iy)=>{
  const round=([a,d])=>{
   const floor=a*y.Q/d;
   for(let j=0n;j<1000n;j++)for(const z of j===0n?[floor]:[floor+j,floor-j]){
    if(gcd(z,y.Q)!==1n)continue;
    assert(y.qs.every(q=>gcd(z,q)===1n));return [z,abs(d*z-a*y.Q)];
   }
   assert.fail('no full-order representative');
  };
  const rep=angles.map(round);
  const den=angles[0][1]*angles[1][1];
  let largestNumError=0n,bound=0n;
  const R=actualPoints(y);
  for(const {u,v,b} of R){
   const a=[...y.anchors,b,u,v].map(z=>bn(F(z)));
   const h=[0,1].map(j=>sum(a.map((z,i)=>z*bn(c[i][j]))));
   const hero=sum(rep.map(([z],j)=>h[j]*(z*angles[j][1]-y.Q*angles[j][0])*(den/angles[j][1])));
   const error=sum(rep.map(([,eb],j)=>abs(h[j])*eb*(den/angles[j][1])));
   assert(abs(hero)<=error);
   largestNumError=max(largestNumError,abs(hero));bound=max(bound,error);
  }
  assert(largestNumError*100000n<den*y.Q);
  return {column:iy+1,anchors:y.anchors,Q:y.Q,commonAngles:angles,
   numerator:rep.map(x=>x[0]),CRTFullOrder:y.qs,rawRows:R.length,
   largestNormalizedError:[largestNumError,den*y.Q],upperNormalizedError:[bound,den*y.Q]};
 });
}
console.log(JSON.stringify({commonNativeAngles:commonNativeRepresentatives([tensorY,center])},(_,v)=>typeof v==='bigint'?v.toString():v));
