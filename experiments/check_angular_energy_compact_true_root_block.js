'use strict';
// A real finite nonpure cubic fixture. The compact dictionary is produced
// by literal integer convolution; no finite example is claimed to satisfy
// the asymptotic excess or polynomial-doubling exponents.
const A=require('node:assert/strict');
const f=x=>x*x*x+2*x;
const raw=[-13,-11,-9,-6,-5,-3,-2,1,4,7,8,10,12,15],score=raw.map(f),n=raw.length;
const add=(M,k,v=1)=>M.set(k,(M.get(k)||0)+v);
const sum=x=>x.reduce((a,b)=>a+b,0);
const mod=(a,m)=>(a%m+m)%m;
function near(a,b,e=3e-8){A(Math.abs(a-b)<=e*Math.max(1,Math.abs(a),Math.abs(b)),[a,b].join(' versus '));}
const rootsGrid=4096,centerInts=[230,-230,241,-241,302,-302],centers=centerInts.map(x=>x/rootsGrid);
const lip=2*Math.PI*sum(score.map(Math.abs)),width=n/(400*lip),mu=2*width*centers.length;
function FF(t){
 return Math.hypot(sum(score.map(z=>Math.cos(2*Math.PI*z*t))),sum(score.map(z=>Math.sin(2*Math.PI*z*t))));
}
const V=Math.min(...centers.map(FF))-width*lip,Vhi=Math.max(...centers.map(FF))+width*lip;
A(V>n/2&&Vhi<2*V&&8*width<1/rootsGrid);
const Ccache=new Map();
function c(d){
 if(!Ccache.has(d)){
  const u=2*Math.PI*d*width;
  const z=sum(centers.map(t=>Math.cos(2*Math.PI*t*d)))/centers.length;
  Ccache.set(d,z*(u===0?1:Math.sin(u)/u));
 }
 return Ccache.get(d);
}
function exactAngularA(j){
 // p-fold uniform-arc density at zero by the real Irwin--Hall
 // spline. Nonzero grid-center sums cannot reach the short support.
 const p=2*j;A(p*width<1/rootsGrid);
 const fc=x=>x<2?1:x*fc(x-1);
 let D=new Map([[0,1]]);
 for(let i=0;i<p;i++){
  const E=new Map();
  for(const [x,v] of D)for(const z of centerInts)add(E,mod(x+z,rootsGrid),v);
  D=E;
 }
 let irwin=0;
 for(let i=0;i<=j;i++)irwin+=(-1)**i*fc(p)/fc(i)/fc(p-i)*(j-i)**(p-1);
 return (D.get(0)||0)/centers.length**p*irwin/(2*width*fc(p-1));
}
const A1=exactAngularA(1),A2=exactAngularA(2);
near(A1,1/mu);A(A2>1&&A2<=A1);
const r=new Map(),r4=new Map();
for(const x of score)for(const y of score)add(r,x-y);
for(const [x,u] of r)for(const [y,v] of r)add(r4,x-y,u*v);
const T=sum([...r4.values()].map(x=>x*x)),T4=r4.get(0);
A.equal(T4,sum([...r.values()].map(x=>x*x)));

function compactAndStar(){
 // Ordinary integer S need not be a cubic score or a physical four-root
 // label. It is a fixed positive sector selected by actual real c(d).
 const cap=1600,tau=.67,S=[];
 for(let d=-cap;d<=cap;d++)if(d!==0&&c(d)>=tau)S.push(d);
 A(S.length>=60);
 A(S.some(d=>!r4.has(d)));
 const P=new Map(S.map(d=>[d,1/S.length])),P2=new Map();
 for(const [u,a] of P)for(const [v,b] of P)add(P2,u+v,a*b);
 near(sum([...P2.values()]),1);
 const a1=1/S.length,a4=sum([...P2.values()].map(w=>w*w));
 const supremum=Math.max(...P2.values());
 A(supremum<=a1+1e-12);A(a4>=mu*tau**8);
 const bins=new Map();
 for(const [d,v] of P2){
  const b=Math.floor(Math.log2(v));
  if(!bins.has(b))bins.set(b,[]);
  bins.get(b).push(d);
 }
 let winner=null;
 for(const [b,X] of bins){
  const weights=new Map(),plus=new Set();
  for(const x of X)for(const y of X){add(weights,x-y);plus.add(x+y);}
  const EY=sum([...weights.values()].map(x=>x*x)),val=2**(4*b)*EY;
  if(!winner||val>winner.val)winner={X,val,b,EY,doubling:plus.size/X.length};
 }
 const {X,val,b,EY,doubling}=winner,Z=new Set(X),w=2**b;
 A(X.length>=20);A(w*X.length<=1+1e-12);
 A(val*bins.size**4+1e-12>=a4/16);
 const Xmass=sum(X.map(t=>P2.get(t)));
 let best=-1,bestZ=null,identity=0;
 for(const z of S){
  const count=S.filter(t=>Z.has(t+z)).length;
  identity+=count/S.length**2;
  if(count>best){best=count;bestZ=z;}
 }
 near(identity,Xmass);
 A(best/S.length>=Xmass-1e-12);
 const SP=S.filter(t=>Z.has(t+bestZ)),SPrime=new Set(SP),Cprime=sum(SP.map(t=>c(t)**2));
 A(SPrime.size===best&&Cprime>0);
 A(SP.every(t=>Z.has(t+bestZ)));
 let gram=0,R=0;
 for(const x of SP)for(const [d,rho] of r)if(SPrime.has(x+d)){
  gram+=rho*c(x)*c(x+d);R+=rho;
 }
 const schur=mu*V*V*Cprime*Cprime;
 A(gram+1e-9>=schur&&gram<=4*tau*tau*R+1e-9);
 const star=new Map(),realStars=new Map();
 for(const d of SP)for(const x of raw){
  const v=d-f(x);add(star,v);
  if(!realStars.has(v))realStars.set(v,[]);
  realStars.get(v).push(x);
 }
 A.equal(sum([...star.values()]),n*SP.length);
 A.equal(sum([...star.values()].map(x=>x*x)),R);
 const [v,m]=[...star].reduce((a,b)=>a[1]>b[1]?a:b);
 const y=realStars.get(v);
 A.equal(new Set(y).size,m);
 A(y.every(x=>Z.has(f(x)+v+bestZ)));
 A(m>=R/(n*SP.length));
 return {tau,cap,S:S.length,labelsOutsidePhysicalFour:S.filter(d=>!r4.has(d)).length,
  a1,a4,supremum,dyadicLabels:X.length,level:w,EY,doubling,Xmass,convolutionReconstruction:identity,
  z:bestZ,retainedSpectralLabels:SP.length,Cprime,gram,JensenLower:schur,
  physicalChordSum:R,rootShift:v,actualRootBlock:y,averageStarLower:R/(n*SP.length)};
}
function dispersedBounds(){
 // True balanced recut: r4(x)^2 are counts of the full original octets
 // with this physical mixed four-slot score reading, up to relabeling.
 const P=new Map([...r4].map(([d,v])=>[d,v*v/T]));
 near(sum([...P.values()]),1);
 const pair=new Map();
 for(const [u,w] of P)for(const [v,t] of P)add(pair,u-v,w*t);
 near(sum([...pair.values()]),1);
 const bound=T4*T4/T,rawHistSq=sum([...P.values()].map(x=>x*x)),
  pairSq=sum([...pair.values()].map(x=>x*x));
 A(rawHistSq<=bound+1e-12&&pairSq<=rawHistSq+1e-12);
 const thresholds=[.35,.55,.75,.9];
 let Ms=[];let m=0;
 for(const [d,z] of pair)m+=z*c(d)**2;
 for(const h of thresholds){
  let high=0,largePart=0,smallPart=0;
  for(const [d,z] of pair){
   const q=c(d)**2;
   if(Math.abs(c(d))>=h){high+=q;largePart+=z*q;}
   else smallPart+=z*q;
  }
  near(largePart+smallPart,m);
  A(m<=h*h+bound*high+1e-8);
  A(m<=Math.sqrt(bound*A2)+1e-8);
  Ms.push({h,restrictedCmass:high,smallPart,largePart,rhs:h*h+bound*high});
 }
 return {reading:'true signed two-plus two-minus complementary recut',T,T4,rawHistSq,pairSq,
  physicalPairSupport:pair.size,M:m,histogramUpper:bound,CauchyUpper:Math.sqrt(bound*A2),thresholds:Ms};
}

function literalChordBounds(){
 const r6=new Map();
 for(const [x,w] of r)for(const [y,z] of r4)add(r6,x+y,w*z);
 const T6=r6.get(0);
 A(T6*T6<=T4*T);
 const dmax=Math.max(...[...r].filter(([d])=>d!==0).map(([,v])=>v));
 const single=new Map();
 for(const [d,w] of r)single.set(d,w*(r6.get(-d)||0));
 A.equal(sum([...single.values()]),T);
 const centerMass=single.get(0)/T;
 A(centerMass===n*T6/T);
 const qstar=dmax*T6/T;
 A([...single].every(([d,w])=>d===0||w/T<=qstar+1e-12));
 let Tpair=0,jMax=0,deletedJoint=0;
 for(const [d,u] of r)for(const [e,v] of r){
  const w=u*v*(r4.get(-d-e)||0);
  Tpair+=w;
  if(d===0||e===0)deletedJoint+=w;
  else jMax=Math.max(jMax,w/T);
 }
 A.equal(Tpair,T);A(deletedJoint/T<=2*centerMass+1e-12);
 A(jMax<=dmax*dmax*T4/T+1e-12);
 let M=0,Mkept=0,W=0;
 const threshold=.72,Ctof=new Set();
 for(const [a,u] of single)for(const [b,v] of single){
  const w=u*v/T**2,coef=c(a-b)**2;
  M+=w*coef;
  if(a!==0&&b!==0){Mkept+=w*coef;W+=w;if(Math.abs(c(a-b))>=threshold)Ctof.add(a-b);}
 }
 near(W,(1-centerMass)**2);
 const cutC=sum([...Ctof].map(d=>c(d)**2));
 A(M<=2*centerMass+Mkept+1e-12);
 A(Mkept<=threshold**2+qstar*cutC+1e-12);
 A(Mkept<=Math.sqrt(qstar*A2)+1e-12);
 for(const d of [.12,.15,.5,.9]){
  const b=5+d,edge=(5.5*b-6)/26;
  near(edge,(43+11*d)/52,1e-12);
  A((edge>b/6)===(d>1/7));
 }
 return {T6,centerMass,qstar,jointObserved:jMax,jointBound:dmax*dmax*T4/T,
  bothCenterDeletion:deletedJoint/T,M,Mkept,threshold,physicalLargeCoefficients:cutC};
}

function exponentGrid(){
 let tested=0,checkedExtWhen=0;
 for(const sigma of [.01,.3,.63,.8,1]){
  for(let k=0;k<=30;k++){
   const b=(1-sigma)*k/120,a=1-b,g0=sigma*sigma/1e7,beta=5+sigma,
    nRoot=2*a-1-3*g0,nSize=8*a-beta+4*g0,nDoub=32*g0;
   A(nRoot>=.49&&3*nRoot-nSize>sigma/2-1e-14);
   A(nDoub/nRoot<(sigma/2)**2/1e4);
   A(Math.abs((3*nRoot-nSize)-(sigma+2*b-13*g0))<1e-12);
   tested++;
  }
  const beta=5+sigma,edge=(7*beta-15)/26;
  near(edge,(3+sigma)/4+(1+sigma)/52,1e-12);
  if(sigma>5/8){A(edge>beta/6);checkedExtWhen++;}
  const a=(edge+(beta-2)/4)/2,b=1-a,
   low=8*a-2*beta+4,high=(sigma+2*b)/3,g=(low+high)/2;
  A(low<g&&g<high&&26*a<7*beta-15);
 }
 return {tested,checkedExtWhen};
}
console.log(JSON.stringify({
 actualBand:{raw,score,T,T4,V,Vhi,mu,centerInts,rootsGrid,width,A1,A2,muA2:mu*A2},
 compactAndStar:compactAndStar(),dispersedBounds:dispersedBounds(),
 exponentGrid:exponentGrid(),literalChordBounds:literalChordBounds()
}));
