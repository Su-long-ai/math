"use strict";
const assert=(ok,word)=>{if(!ok)throw Error(word);};
const F=(x,c)=>x*x*x+c*x;
const G=(z,j,c)=>F(z,c)-F(z-j,c);
function data(){
 let rows=0, headViews=0, commonCurveMates=0, nonzeroGraphSeparation=0,maxDif=0;
 for(const c of [0,3]){
  const A=Array.from({length:17},(_,i)=>i+1),signed=A.concat(A.map(v=>-v)),B=new Map();
  for(const x of signed)for(const y of signed)if(x!==y){const h=F(x,c)-F(y,c);B.set(h,(B.get(h)||0)+1);}
  for(const x of A)for(const y of A)if(x!==y)for(const u of A)if(u!==x&&u!==y)for(const v of A)if(v!==x&&v!==y&&v!==u){
   const j=x-y,k=u-v,g=F(x,c)-F(y,c),t=g-F(u,c)+F(v,c);if(!t)continue;
   const Z=[x,-y],W=[u,-v];
   for(const z of Z){assert(G(z,j,c)===g,"both actual signed upper handles");headViews++;}
   for(const w of W){assert(G(w,k,c)===g-t,"both actual signed lower handles");headViews++;}
   for(const [L,J] of [[Z,j],[W,k]]){
    const [z,z1]=L,r=J===-1?J+2:J+1;
    assert(G(z,r,c)-G(z1,r,c)===3*r*(z-z1)*(z+z1-r)&&G(z,r,c)!==G(z1,r,c),"typed head curves not identical on nonconstant gap");
    nonzeroGraphSeparation++;
   }
   for(const z of Z)for(const w of W){
    const d=F(z,c)-F(w,c)-t;
    assert(d!==0&&F(z-j,c)-F(w-k,c)===d&&signed.includes(z-j)&&signed.includes(w-k)&&B.has(d),"exact mixed coincident curve readout from two actual signed heads");
    maxDif=Math.max(maxDif,B.get(d));commonCurveMates++;
   }
   rows++;
  }
 }
 return {physicalRows:rows,headViews,commonCurveMates,nonzeroGraphSeparation,maxOrientedMateCount:maxDif};
}
function genuineExample(){
 const [x,y,u,v]=[8,19,29,12],j=x-y,k=u-v,g=F(x,0)-F(y,0),t=g-F(u,0)+F(v,0),c=769135;
 const H=(J,K,G)=>G*(G-t)-J*K*(c+J+K);
 assert(t===-29008&&H(j,k,g)===0,"actual original row on irreducible four-web example");
 for(let z=-15;z<=15;z++)assert(H(0,z,0)===0&&H(z,0,t)===0,"both entire boundary lines");
 const hasRoot=h=>Array.from({length:103},(_,i)=>i-51).some(x=>x*x*x===h);
 const h0=[F(x,0)-t,F(-y,0)-t,F(u,0)+t,F(-v,0)+t];
 for(const h of h0)assert(Math.abs(h)<51**3&&!hasRoot(h),"all four local monic cubic shifts have no rational root");
 for(const z of [x,-y])assert((G(z,j,0)/j)*(G(z,j,0)-t)-k*k-(c+j)*k===0,"genuine degree-five upper slice");
 for(const z of [u,-v])assert((G(z,k,0)/k)*(G(z,k,0)+t)-j*j-(c+k)*j===0,"genuine degree-five lower slice");
 const orders=[1,0,0],P=[0,1],ties=P.map(theta=>{const weights=orders.map((m,k)=>m+k*theta),a=Math.min(...weights);return weights.filter(x=>x===a).length;});
 assert(ties[0]===2&&ties[1]===2,"both endpoint slopes in all four typed projected curves");
 return {physicalRow:[x,y,u,v],t,parameter:c,localIrreducibleCubics:h0,planeSliceDegree:5,slopes:P};
}
function test(){return {data:data(),genuineExample:genuineExample()};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
