'use strict';
// Finite real cubic regression of the three analytic transfers. No
// finite fixture is advertised as a fixed-power-excess asymptotic family.
const A=require('node:assert/strict');
const f=x=>x*x*x+2*x;
const sum=L=>L.reduce((a,b)=>a+b,0);
const add=(M,k,v=1)=>M.set(k,(M.get(k)||0)+v);
const mod=(x,q)=>(x%q+q)%q;
function exactK(scores,k){
 let R=new Map([[0,1]]);
 for(let j=0;j<k;j++){
  const S=new Map();
  for(const [t,w] of R)for(const x of scores)add(S,t+x,w);
  R=S;
 }
 return {k,support:R.size,moment:sum([...R.values()].map(x=>x*x)),mass:sum([...R.values()])};
}
function evaluation(scores,weights,t){
 let re=0,im=0;
 for(let i=0;i<scores.length;i++){
  const a=2*Math.PI*(scores[i]*t%1);re+=weights[i]*Math.cos(a);im+=weights[i]*Math.sin(a);
 }
 return [re,im];
}
const abs=v=>Math.hypot(...v);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
function near(x,y,eps=3e-8){A(Math.abs(x-y)<=eps*Math.max(1,Math.abs(x),Math.abs(y)),[x,y].join(' versus '));}
function actualHigh(){
 const raw=[1,2,3,4,5,6,7,8,9,10],score=raw.map(f),m=raw.length;
 const K=[4,5,6,7].map(k=>exactK(score,k)),E=K[0].moment,k=K.at(-1).k,high=K.at(-1);
 for(const z of K){
  A.equal(z.mass,m**z.k);
  A(z.moment*z.support>=z.mass*z.mass);
 }
 const span=Math.max(...score)-Math.min(...score),grid=65536;
 A(grid>k*span);
 const H=Math.min(.79*m,.8*(high.moment/E)**(1/(2*k-8)));
 const exactMomentFloor=m**(8-2*k)*(high.moment-H**(2*k-8)*E);
 const supportMomentFloor=m**(8-2*k)*(m**(2*k)/high.support-H**(2*k-8)*E);
 A(exactMomentFloor>0);A(exactMomentFloor>=supportMomentFloor);
 const deriv=2*Math.PI*sum(score.map(Math.abs)),err=deriv/(2*grid);
 let rawE=0,rawHigh=0,gridTop=0,topLo=0,topHi=0,topArc=0,gridTopCells=0;
 for(let a=0;a<grid;a++){
  const v=abs(evaluation(score,score.map(()=>1),a/grid));
  rawE+=v**8;
  rawHigh+=v**(2*k);
  if(v>=H){gridTop+=v**8;gridTopCells++;}
  if(v-err>=H){topLo+=(v-err)**8;topArc++;}
  if(v+err>=H)topHi+=(v+err)**8;
 }
 rawE/=grid;rawHigh/=grid;gridTop/=grid;topLo/=grid;topHi/=grid;
 near(rawE,E);near(rawHigh,high.moment);
 A(gridTop+1e-6>=exactMomentFloor);
 A(topLo>0&&topHi>=Math.max(topLo,exactMomentFloor));
 return {raw,scoreSpan:span,exactMoments:K,k,exactE:E,
  targetThreshold:H,exactMomentFloor,supportMomentFloor,realDerivativeTopLower:topLo,
  realDerivativeTopUpper:topHi,topGridMass:gridTop,gridTopCells,certifiedRealIntervals:topArc};
}
function assessThinning(weights,mask,tag){
 const raw=Array.from({length:20},(_,i)=>i+1),score=raw.map(f),n=raw.length,
 m=sum(weights),size=sum(mask),grid=16384;
 const ones=mask.map(()=>1),q=weights.every(p=>p===weights[0])?weights[0]:null;
 const deriv=2*Math.PI*sum(score.map((x,i)=>Math.abs((mask[i]-weights[i])*x)));
 const analyticSup=sum(mask.map((x,i)=>Math.abs(x-weights[i])));
 const H=Math.min(.74*m,.74*size);
 A(H>2*analyticSup);
 let maxError=0,checked=0,aligned=0,topS=0,topP=0,minRelativeTop=Infinity;
 for(let a=0;a<grid;a++){
  const t=a/grid,Z=evaluation(score,mask,t),P=evaluation(score,weights,t),
   err=abs(sub(Z,P)),b=abs(Z),p=abs(P);
  maxError=Math.max(maxError,err);A(err<=analyticSup+1e-10);
  if(b>=H){
   checked++;A(p>=H/2-1e-10);A(b<=2*p+1e-10);topS+=b**8;
   if(q!==null){
    const s=abs(evaluation(score,ones,t));
    near(p,q*s);A(s>=H/(2*q)-1e-10);A(b<=2*q*s+1e-10);
   }
  }
  if(p>=H){A(b>=H-analyticSup-1e-10);aligned++;topP+=p**8;minRelativeTop=Math.min(minRelativeTop,b/p);}
 }
 A(checked>0&&aligned>0);
 const verifiedContinuousSup=Math.min(analyticSup,maxError+deriv/(2*grid));
 A(verifiedContinuousSup<H/2&&minRelativeTop>.70);
 return {tag,raw,weights,actualSubset:raw.filter((_,i)=>mask[i]),m,size,q,grid,H,checked,aligned,
  exactGridTopActual:topS/grid,exactGridTopMean:topP/grid,verifiedContinuousSup,minRelativeTop};
}
function trialB4(raw){
 const m=new Map();
 for(let i=0;i<raw.length;i++)for(let j=i;j<raw.length;j++)for(let k=j;k<raw.length;k++)for(let l=k;l<raw.length;l++){
  const r=[raw[i],raw[j],raw[k],raw[l]],s=sum(r.map(f));
  if(m.has(s))return null;
  m.set(s,r);
 }
 return m;
}
function dynamicGate(){
 let X=[],candidate=0,trials=0;
 while(X.length<13){
  const x=++candidate;A(x<50000);
  if(trialB4([...X,x]))X.push(x);
  trials++;
 }
 const cert=trialB4(X);
 A(cert);A.equal(cert.size,((X.length+3)*(X.length+2)*(X.length+1)*X.length)/24);
 A(exactK(X.map(f),4).moment<=24*X.length**4);
 const selected=[];
 for(const [u,v] of [[0,1],[1,211],[31,157],[61,197],[67,191]]){
  const bins=Array.from({length:4},()=>[]);
  for(const x of X)bins[Math.floor(4*mod(u*f(x),v)/v)].push(x);
  const B=bins.sort((a,b)=>b.length-a.length)[0];
  A(B.length*4>=X.length);A(trialB4(B));
  const h=abs(evaluation(B.map(f),B.map(()=>1),u/v));
  A(h+1e-10>=B.length/Math.sqrt(2));
  const T8=exactK(B.map(f),4).moment;
  A(T8<=24*B.length**4);
  selected.push({theta:[u,v],B,h,T8});
 }
 A(new Set(selected.map(z=>z.B.join(','))).size>=2);
 return {X,trials,unorderedFourSums:cert.size,T8:exactK(X.map(f),4).moment,selected};
}
const n=20,mask=Array.from({length:n},(_,i)=>i===7||i===16?0:1);
const nonuniform=Array.from({length:n},(_,i)=>(i===7||i===16) ? .52 : .94+(i%3)*.02);
console.log(JSON.stringify({
 trueSupportAndHighMass:actualHigh(),
 wholeCircleThinning:[assessThinning(mask.map(()=>.9),mask,'uniform Bernoulli possible outcome'),
  assessThinning(nonuniform,mask,'nonuniform positive actual root means')],
 dynamicPhaseObstacle:dynamicGate()
}));
