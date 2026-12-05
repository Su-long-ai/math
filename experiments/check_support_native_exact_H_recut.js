"use strict";
function test(){
 let marks=0,zero=0,symmetry=0,exactLists=0;
 for(const kappa of [0,1,5]){
  const C=x=>x*x*x+kappa*x, W=new Map();
  for(let a=1;a<=14;a++)for(let b=1;b<=14;b++)for(let c=1;c<=14;c++)for(let d=1;d<=14;d++){
   if(new Set([a,b,c,d]).size!==4)continue;
   const g=C(a)-C(b),g2=C(c)-C(d),D=g-g2,j=a-b,j2=c-d;
   if(!D||j===j2)continue;
   const S=a+b,S2=c+d,K=j*S*S-j2*S2*S2;
   if(3*K!==4*D-j*j*j+j2*j2*j2-4*kappa*(j-j2))throw Error("exact binary norm reduction");
   if(!K)zero++;
   const r=BigInt(j2),s=BigInt(j-j2),dn=BigInt(D);
   const jR=-j2,jR2=-j,gR=-g2,gR2=-g;const rr=BigInt(jR2),ss=BigInt(jR-jR2);
   if(gR-gR2!==D||rr*s+r*ss+s*ss!==0n)throw Error("true ratio involution");
   symmetry++;
   const key=D;let L=W.get(key);if(!L){L=[];W.set(key,L);}
   L.push([j,j2,D,r,s]);
  }
  const normRat=(n,d)=>{if(d<0n){d=-d;n=-n;}let a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];return [n/a,d/a];};
  for(const [D,L] of W){const R=new Map();
   for(const [j,j2,dd,a,b] of L){
    let [p0,p1]=normRat(a,b);const key=p0+","+p1;
    if(!R.has(key))R.set(key,[]);
    const [x,y]=normRat(BigInt(j),BigInt(j2));
    if(D%(j/Number(x)))throw Error("common gap scale divides exact D");
    if((x-y)*p0!==y*p1)throw Error("joint decoded exact gap ratio");
    R.get(key).push([j,j2]);
   }
   for(const [key,list] of R){
    const [a,b]=key.split(",").map(BigInt);
    for(const [u,v] of list)if(BigInt(u-v)*a!==BigInt(v)*b)throw Error("exact horizontal alpha fibre");
    exactLists++;
   }
   const short=L.slice(0,32);
   for(const [j,jp,dd,pD,pd] of short)for(const [k,kp,Dd,qD,qd] of short){
    // H/D = 1 + j'/(j-j') + k'/(k-k').
    const lhs=BigInt(j*k-jp*kp)*pd*qd,rhs=BigInt((j-jp)*(k-kp))*(pd*qd+pD*qd+qD*pd);
    if(lhs!==rhs||D!==dd||D!==Dd)throw Error("source-free recut horizontal");
    marks++;
   }
  }
 }
 return {marks,zero,symmetry,exactLists};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
