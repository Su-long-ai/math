'use strict';
// Finite circle checks only. Labels are actual fixed-cubic score differences;
// the exponent rounding tests do not claim that a finite fixture has excess.
const A=require('node:assert/strict');
const add=(m,k,w=1)=>m.set(k,(m.get(k)||0)+w);
const sum=a=>a.reduce((x,y)=>x+y,0);
const near=(x,y,f=3e-8)=>A(Math.abs(x-y)<=f*Math.max(1,Math.abs(x),Math.abs(y)),[x,y].join(' vs '));
const cubic=x=>x*x*x+2*x;
const roots=[-13,-11,-9,-6,-5,-3,-2,1,4,7,8,10,12,15];
const scores=roots.map(cubic),n=roots.length;
const r=new Map(),r4=new Map();
for(const x of scores)for(const y of scores)add(r,x-y);
for(const [u,a] of r)for(const [v,b] of r)add(r4,u+v,a*b);
A.equal(sum([...r.values()]),n**2);A.equal(sum([...r4.values()]),n**4);
const T=sum([...r4.values()].map(x=>x*x)),T4=r4.get(0);
A.equal(T4,sum([...r.values()].map(x=>x*x)));
const degOf=x=>r.get(x)||0;
for(const [d,k] of r4){A.equal(r4.get(-d),k);A(k<=T4);}
const R4brute=new Map();
for(const x of roots)for(const y of roots)for(const z of roots)for(const w of roots)
 add(R4brute,cubic(x)+cubic(y)-cubic(z)-cubic(w));
A.deepEqual(r4,R4brute);

function amplitude(theta) {
 let re=0,im=0;
 for(const x of scores){const t=2*Math.PI*x*theta;re+=Math.cos(t);im+=Math.sin(t);}
 return Math.hypot(re,im);
}
const G=4096, derivative=2*Math.PI*sum(scores.map(Math.abs)), halfwidth=Math.min(1/(8*G),n/(400*derivative));
const MIDs=[];
for(let i=7;i<G/2-6;i++){
 const a=amplitude(i/G);
 if(a>.58*n&&a<.76*n&&MIDs.every(j=>Math.abs(j-i)>4))MIDs.push(i);
 if(MIDs.length===3)break;
}
A.equal(MIDs.length,3);
const fixtures=[
 {label:'top actual centered arc',centers:[0]},
 {label:'mid actual symmetric arc union',centers:MIDs.flatMap(i=>[i/G,-i/G])}
];
const mmax=Math.max(...scores)-Math.min(...scores);
function testBand({label,centers}){
 const k=centers.length,mu=2*k*halfwidth;
 const amp=centers.map(amplitude),V=Math.min(...amp)-derivative*halfwidth;
 const W=Math.max(...amp)+derivative*halfwidth;
 A(V>0);
 for(const t of centers)for(const u of [-halfwidth,-halfwidth/2,0,halfwidth/2,halfwidth]){
  A(amplitude(t+u)>=V-1e-8);
  A(amplitude(t+u)<=W+1e-8);
 }
 const sinc=x=>x===0?1:Math.sin(x)/x;
 const C=d=>sinc(2*Math.PI*d*halfwidth)*
   sum(centers.map(t=>Math.cos(2*Math.PI*d*t)))/k;
 const Ccomplex=d=>sinc(2*Math.PI*d*halfwidth)*
   sum(centers.map(t=>Math.sin(2*Math.PI*d*t)))/k;
 A.equal(C(0),1);
 for(const d of r.keys())near(Ccomplex(d),0);
 const K=mu*V**4;
 const c1=sum([...r.entries()].filter(([d])=>d!==0).map(([d,r])=>r*C(d)));
 A(c1>=V**2-r.get(0)-1e-7);
 const signed1=sum([...r4.entries()].map(([d,r])=>r*C(d)));
 A(signed1>=V**4-1e-7);
 // Compare exact Fourier integral of original F^4 against direct quadrant
 // quadrature, independent of the symmetric coefficient partition below.
 let direct1=0;
 for(const t of centers)for(let i=0;i<192;i++)
  direct1+=amplitude(t+halfwidth*(2*(i+.5)/192-1))**4/(192*k);
 near(signed1,direct1,2e-7);

 // Exact real-circle A_j from the density at 0 of the 2j-fold
 // convolution. Grid center sums either hit 0 mod 1 exactly or
 // miss the short spline support completely (no sampling limit).
 const fac=x=>x<2?1:x*fac(x-1);
 const allA=[null];
 for(let j=1;j<=4;j++){
  const p=2*j;
  A(p*halfwidth<1/G);
  const coords=centers.map(t=>(Math.round(t*G)+G)%G);
  let M=new Map([[0,1]]);
  for(let i=0;i<p;i++){
   const Z=new Map();
   for(const [d,a] of M)for(const e of coords)add(Z,(d+e)%G,a);
   M=Z;
  }
  let pdf=0;
  for(let z=0;z<=j;z++)pdf+=(-1)**z*(fac(p)/fac(z)/fac(p-z))*(j-z)**(p-1);
  pdf/=2*halfwidth*fac(p-1);
  allA.push((M.get(0)||0)*pdf/k**p);
 }
 near(allA[1],1/mu);
 for(let j=2;j<=4;j++)A(allA[j]<=allA[j-1]+1e-8);
 const active=[];
 let someNegative=false,certifiedPhysical=false;
 for(let j=2;j<=4;j++){
  const p=2*j-1;
  const chordMoment=sum([...r.entries()].filter(([d])=>d!==0).map(([d,r])=>r*Math.abs(C(d))**(2*j)));
  A(chordMoment+1e-7>=Math.max(0,c1)**(2*j)/(n**2-r.get(0))**(2*j-1));
  const rawChordMoment=sum([...r.keys()].filter(d=>d!==0).map(d=>Math.abs(C(d))**(2*j)));
  A(rawChordMoment* Math.max(...[...r.entries()].filter(([d])=>d!==0).map(([,r])=>r))
    +1e-7>=chordMoment);
  A(allA[j]+1e-7>=rawChordMoment);
  const whole=sum([...r4.entries()].map(([d,r])=>r*C(d)**p));
  // The derivative guard is a rigorous same-band V lower bound.
  A(whole+1e-6>=K*(allA[j]),[label,j,whole,K*(allA[j])].join(' '));
  const D=2,rho=.43;
  let lightR=0,lightC=0,heavySigned=0,positive=0,negative=0;
  const good=[];
  for(const [d,w] of r4)if(d!==0){
   const c=C(d),z=w*c**p;
   if(w<=D)lightR+=Math.abs(z);
   if(Math.abs(c)<=rho)lightC+=Math.abs(z);
   if(w>D&&Math.abs(c)>rho){
    heavySigned+=z;
    if(c>0){positive+=z;good.push(d);}
    else{negative+=z;someNegative=true;}
   }
  }
  near(heavySigned,positive+negative);
  const [Aj,Am]=[allA[j],allA[j-1]];
  A(lightR<=D*Math.sqrt(Aj*Am)+1e-6);
  A(lightC<=Math.sqrt(T)*rho**(j-1)*Math.sqrt(Aj)+1e-6);
  A(T4+lightR+lightC+heavySigned+1e-6>=whole);
  // On a nonzero genuine score lag, actually inspect tuples and fit
  // one witness avoiding specified true roots (no invented score rows).
  const forbidden=new Set([roots[0],roots.at(-1)]);
  let example=null;
  outer:for(const d of good)for(const x of roots)for(const y of roots)for(const z of roots)for(const w of roots){
   const a=[x,y,z,w];
   if(new Set(a.map(Math.abs)).size!==4||a.some(z=>forbidden.has(z)))continue;
   if(cubic(x)+cubic(y)-cubic(z)-cubic(w)===d){
    example={d,c:C(d),actualR4:r4.get(d),actualRoots:a,forbidden:[...forbidden]};
    certifiedPhysical=true;break outer;
   }
  }
  active.push({j,exactConvolutionA:Aj,whole,KAjUpper:K*Aj,positive,negative,heavySigned,
   goodNames:good.length,exactCauchyLight:[lightR,lightC],example});
 }
 A(certifiedPhysical);
 if(label.startsWith('mid'))A(someNegative);
 return {label,centers,halfwidth,mu,V,W,K,T,T4,chordPositiveLower:c1,fourthIntegrated:signed1,
  minCoefficient:Math.min(...[...r4.keys()].map(C)),active};
}
function roundTest(){
 let cases=0,minFloor=1e9,minTail=1e9,maxM=0,topCases=0;
 for(const delta of [.015,.05,.2,.47,.8,.95]){
  for(let t=1;t<=181;t++){
   const b=t/181*(1-delta)/4,l=Math.round((1-2*b)/(4*b)),s=4*b*l,
    eps=delta/(4*l),zeta=4*b-eps,m=l+1;
   A(l>=1&&s>=1-4*b-1e-14&&s<=1+1e-14);
   A(zeta>0&&zeta<4*b);
   const lower=2-4*m*b,floor=1-delta-4*b,last=3-delta-8*b-2*zeta*l;
   A(lower-floor>=delta-1e-12);
   A(lower-last>=delta/2-1e-12);
   near(lower-floor,1+delta-s);
   near(lower-last,s-(1-delta-4*b)-2*eps*l);
   minFloor=Math.min(minFloor,lower-floor);
   minTail=Math.min(minTail,lower-last);maxM=Math.max(maxM,m);cases++;
  }
 }
 for(const zeta of [.001,.02,.1,.25])for(const b of [0,zeta/32,zeta/16,zeta/8]){
  A(2*b-zeta/2<=-zeta/4+1e-14);
  A(4*b-zeta<=-zeta/2+1e-14);
  topCases++;
 }
 return {cases,minFloor,minTail,maxM,topCases};
}
console.log(JSON.stringify({raw:roots,scoreSpan:mmax,actualChordFibres:r.size,actualFourFibres:r4.size,
 actualBands:fixtures.map(testBand),fixedExponentRounding:roundTest()}));
