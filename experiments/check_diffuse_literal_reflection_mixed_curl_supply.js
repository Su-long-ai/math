"use strict";
// Exact finite-field reflection tables for the actual H' on old matched score planes.
const rad=(x,p)=>((x%p)+p)%p;
function rows(p,K,a,d){
 const f=x=>rad(x*x*x+K*x,p),U=[],V=[];
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   if(x===y||!rad(x+y,p)||!x||!y)continue;
   if(rad(f(x)-f(y),p)===a)U.push([x,y]);
   if(rad(f(x)-f(y),p)===d)V.push([x,y]);
 }
 return U.flatMap(x=>V.map(y=>x.concat(y))).filter(z=>
   new Set(z.map(t=>Math.min(t,p-t))).size===4&&rad(z[0]-z[1]-z[2]+z[3],p));
}
function orient(z,i,p){let [x,y,X,Y]=z;if(i&1)[x,y]=[rad(-y,p),rad(-x,p)];
 if(i&2)[X,Y]=[rad(-Y,p),rad(-X,p)];return [x,y,X,Y];}
function val(E,F,p,K){
 const f=x=>rad(x*x*x+K*x,p);
 let [x,y,X,Y]=E,[u,v,U,V]=F;
 const g=x-u,h=y-v,c=X-U,d=Y-V,D=rad((g-c)*(h-d),p);
 if(!D)return null;let t=rad((f(x)-f(X)-f(u)+f(U))*(g*h-c*d),p);
 for(let i=0;i<p;i++)if(i*D%p===t)return i;
 throw Error("no rational evaluation");
}
function mixing(A,p){
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let b=0;b<4;b++)for(let c=b+1;c<4;c++){
  if([A[i][b],A[i][c],A[j][b],A[j][c]].some(x=>x===null))continue;
  if(rad(A[i][b]-A[i][c]-A[j][b]+A[j][c],p))return [i,j,b,c];
 }
 return null;
}
let edges=0,allLive=0,partial=0,partialMix=0,fail=0,failureRowCap=0,physicalSquare=0,numCurl=0;
let exceptionalSource=[];let seed=81;
for(const [p,K,a,d] of [[23,0,3,5],[29,-2,4,7],[31,1,5,8],[37,-3,6,10],[43,0,7,12],[47,2,9,14]]){
 const R=rows(p,K,a,d),C=rad(a-d,p),r=(z)=>[rad(z[0]-z[1],p),rad(z[2]-z[3],p)];
 for(let e=0;e<R.length;e++){
  const E=R[e],[j,rE]=r(E);let bad=0;
  for(const F of R){
    if(new Set(E.concat(F).map(t=>Math.min(t,p-t))).size!==8)continue;
    const [k,s]=r(F);if(!rad(C*(j-rE)*k*s*(k-s)*(j*k-rE*s),p))continue;
    const A=Array.from({length:4},(_,i)=>Array.from({length:4},(_,q)=>val(orient(E,i,p),orient(F,q,p),p,K)));
    edges++;let hole=A.some(x=>x.includes(null));if(hole)partial++;else allLive++;
    const w=mixing(A,p);
    if(!w){fail++;bad++;continue;}
    if(hole)partialMix++;
    seed=(seed*1664525+1013904223)>>>0;
    if(seed%97===0){
      const [i,j,b,c]=w,Es=[orient(E,i,p),orient(E,j,p)],Fs=[orient(F,b,p),orient(F,c,p)];
      const test=s=>R.find(z=>new Set(z.concat(E,F).map(t=>Math.min(t,p-t))).size===12&&
             Array.from({length:4},(_,u)=>u).some(h=>s(orient(z,h,p))));
      const Z=test(z=>Fs.every(F=>val(z,F,p,K)!==null));if(!Z)continue;
      const z=Array.from({length:4},(_,u)=>orient(Z,u,p)).find(zz=>Fs.every(F=>val(zz,F,p,K)!==null));
      const T=R.find(U=>new Set(U.concat(E,F,Z).map(t=>Math.min(t,p-t))).size===16&&
              Array.from({length:4},(_,i)=>orient(U,i,p)).some(t=>Es.concat([z]).every(E=>val(E,t,p,K)!==null)));
      if(!T)continue;
      const t=Array.from({length:4},(_,u)=>orient(T,u,p)).find(t=>Es.concat([z]).every(E=>val(E,t,p,K)!==null));
      physicalSquare++;
      const curves=Es.flatMap(y=>Fs.map(f=>rad(val(y,f,p,K)-val(y,t,p,K)-val(z,f,p,K)+val(z,t,p,K),p)));
      if(!curves.some(Boolean))throw Error("nonzero mixed reflection did not extend to a true live square");
      numCurl++;
    }
  }
  if(bad>failureRowCap){failureRowCap=bad;exceptionalSource=[p,K,a,d,E];}
 }
}
if(!edges||!allLive||!partialMix||!numCurl)throw Error("missing finite reflection sectors");
console.log(JSON.stringify({edges,allLive,partial,partialMix,fail,failureRowCap,exampleWorstFieldSource:exceptionalSource,
 physicallyPrivateSquares:physicalSquare,provedNumericalCurl:numCurl,
 note:"Field regression; pole proof, not observed small counts, gives the uniform degree bound."}));
