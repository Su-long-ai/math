'use strict';
// Fixed A, one symmetric real two-arc band, no real-angle rotation.
// The tiny non-dominant band is a finite identity probe, not an
// asymptotic example furnishing n^{5+sigma} on such a band.
const A=require('node:assert/strict');
const p=29,q=p*p;
const raw=Array.from({length:28},(_,i)=>i+1),f=x=>x*x*x;
const scores=raw.map(f),n=raw.length;
const mod=(x,m)=>(x%m+m)%m;
const add=(M,k,v=1)=>M.set(k,(M.get(k)||0)+v);
const sum=L=>L.reduce((a,b)=>a+b,0);
function near(x,y,eps=3e-9){
 A(Math.abs(x-y)<=eps*Math.max(1,Math.abs(x),Math.abs(y)),[x,y].join(' versus '));
}
const D=new Map(),r4=new Map();
for(const u of scores)for(const v of scores)add(D,u-v);
for(const [d,r] of D)for(const [e,s] of D)add(r4,d-e,r*s);
const T=sum([...r4.values()].map(x=>x*x));
const T4=sum([...D.values()].map(x=>x*x));
A.equal(r4.get(0),T4);
A.equal(new Set(scores.map(x=>mod(x,p))).size,n);
const oldHalf=.56/28**3,center=.70*oldHalf,halfWidth=oldHalf/100000;
const mu=4*halfWidth,deriv=2*Math.PI*sum(scores);
const fAt=t=>Math.hypot(sum(scores.map(x=>Math.cos(2*Math.PI*x*t))),
                         sum(scores.map(x=>Math.sin(2*Math.PI*x*t))));
const V=fAt(center)-deriv*halfWidth,Vmax=fAt(center)+deriv*halfWidth;
A(V>n/2&&Vmax<2*V);
const topMassMin=mu*V**8,topMassMax=mu*Vmax**8;
A(topMassMin>0&&topMassMax<T/1000);
const c=d=>d===0?1:Math.cos(2*Math.PI*d*center)*Math.sin(2*Math.PI*d*halfWidth)/(2*Math.PI*d*halfWidth);
const rawRows=[[1,4,16,10],[3,18,9,15],[21,2,26,20],[13,24,22,28]];
const slots=Array.from({length:4},()=>new Set());
for(const E of rawRows)for(let k=0;k<4;k++){A(raw.includes(E[k]));slots[k].add(E[k]);}
A.equal(new Set(rawRows.flat()).size,16);
const rows=rawRows.map((E,i)=>{
 const U=f(E[0])-f(E[1]),R=f(E[2])-f(E[3]),C=U-R;
 A(C!==0&&c(U)>0&&c(R)>0&&c(C)>0);
 return {i,E,U,R,C,u:mod(U,p),b:c(U)*c(R)};
});
const blocks=new Map(),Dprime=new Set();
for(const e of rows){
 const key=[e.C,e.u].join(',');
 if(!blocks.has(key))blocks.set(key,[]);
 blocks.get(key).push(e);Dprime.add(e.U);Dprime.add(e.R);
}
A.equal(blocks.size,2);
const int=new Map(),fold=new Map(),lines=[];
let exactSignedSelf=0,trueMatched=0,positiveCt=0,negativeCt=0;
for(const R of blocks.values())for(const e of R)for(const h of R){
 const t=e.U-h.U;
 A.equal(t,e.R-h.R);A(t%p===0);A.equal(R.length,2);
 const g=t/p,w=c(e.C)*e.b*h.b*c(t);
 trueMatched++;
 if(!t)exactSignedSelf+=w;
 else{
  A.equal(new Set([...e.E,...h.E]).size,8);
  if(c(t)<0)negativeCt++;else positiveCt++;
  lines.push({t,g,c:c(t),row:e.E,mate:h.E,w});
 }
 add(int,t,w);add(fold,mod(g,q),w);
}
A(negativeCt>0&&positiveCt>0);
const alias=lines.filter(z=>z.t>0&&mod(z.g,p)===24);
A.equal(alias.length,2);A(alias.some(z=>z.w<0)&&alias.some(z=>z.w>0));
const totalFull=sum([...r4.entries()].filter(([t])=>t%p===0).map(([,r])=>r*r));
A(totalFull>T4*T4&&totalFull>trueMatched);
const fundamental=2*Math.PI;
function foldedFT(a){
 let real=0,im=0;
 for(const [g,w] of fold){
  const theta=fundamental*mod(a*g,q)/q;
  real+=w*Math.cos(theta);im+=w*Math.sin(theta);
 }
 near(im,0);return real;
}
function gramsAt(a){
 let G=0;
 for(const R of blocks.values()){
  const [e,h]=R,C=e.C,t=e.U-h.U;
  G+=c(C)*(e.b**2+h.b**2+2*e.b*h.b*c(t)*Math.cos(fundamental*mod(a*(t/p),q)/q));
 }
 return G;
}
function quadratureAt(a){
 let G=0;
 for(const centerAngle of [-center,center])for(let i=0;i<64;i++){
  const theta=centerAngle+halfWidth*(2*(i+.5)/64-1)+a/p**3;
  for(const R of blocks.values()){
   let x=0,y=0;
   for(const E of R){
    const v=fundamental*(E.U*theta%1);
    x+=E.b*Math.cos(v);y+=E.b*Math.sin(v);
   }
   G+=c(R[0].C)*(x*x+y*y)/128;
  }
 }
 return G;
}
const spectrum=Array.from({length:q},(_,a)=>foldedFT(a));
for(let a=0;a<q;a++){near(spectrum[a],gramsAt(a));A(spectrum[a]>=-1e-10);}
for(const a of [0,1,6,19,327,593])near(spectrum[a],quadratureAt(a),1e-8);
near(sum(spectrum)/q,exactSignedSelf);
const bestNonprincipal=spectrum.slice(1).reduce((b,x,i)=>x>b.value?{a:i+1,value:x}:b,{a:null,value:-Infinity});
A(bestNonprincipal.value>exactSignedSelf);
function exactStaticSupport(k){
 let S=new Set([0]);
 for(let i=0;i<k;i++)S=new Set([...S].flatMap(t=>[...Dprime].map(s=>s+t)));
 const out=new Set();
 for(const x of S)for(const y of S)if(mod(x-y,p)===0)out.add(mod((x-y)/p,q));
 return out;
}
const convolution=(a,b,m=null)=>{
 const R=new Map();
 for(const [u,x] of a)for(const [v,y] of b)add(R,m===null?u+v:mod(u+v,m),x*y);
 return R;
};
const moments=[];
let Lint=new Map([[0,1]]),Lfold=new Map([[0,1]]);
for(let k=1;k<=3;k++){
 Lint=convolution(Lint,int);Lfold=convolution(Lfold,fold,q);
 const foldedFromInt=new Map();
 for(const [t,w] of Lint){A.equal(t%p===0?0:1,0);add(foldedFromInt,mod(t/p,q),w);}
 A.deepEqual(new Set(foldedFromInt.keys()),new Set(Lfold.keys()));
 for(const [u,w] of Lfold)near(w,foldedFromInt.get(u));
 const S=exactStaticSupport(k);
 for(const g of Lfold.keys())A(S.has(g));
 const moment=sum(spectrum.map(x=>x**(2*k)))/q;
 near(moment,sum([...Lfold.values()].map(x=>x*x)));
 A(moment+1e-9>=spectrum[0]**(2*k)/S.size);
 moments.push({k,H:S.size,exactMoment:moment,principalSelected:spectrum[0]**(2*k)/q,
  fullPrincipalToSelectedSupportLower:(totalFull/trueMatched)**(2*k)*S.size/q});
}
console.log(JSON.stringify({raw,n,p,q,actualT8:T,T4,
 realFrozenNonDominantBand:{center,halfWidth,mu,V,Vmax,topMassMin,topMassMax,topFractionUpper:topMassMax/T},
 actualSignRows:rows,trueMatched,positiveCt,negativeCt,firstDigitOppositeSignAlias:alias,
 exactSignedSelf,fullUnweightedExactSelf:T4*T4,totalFull,bestNonprincipal,moments,
 finiteDoesNotClaimAboveFullSelf:bestNonprincipal.value<T4*T4}));
