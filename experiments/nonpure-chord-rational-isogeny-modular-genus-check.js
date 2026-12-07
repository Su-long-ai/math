#!/usr/bin/env node
// Nonpure chord isogeny diagnostics: exact flex equation, j ramification, cubic resolvent.
"use strict";
const ck=(v,s)=>{if(!v)throw Error(s)};
const pow=(a,n,p)=>{let r=1;a=(a%p+p)%p;while(n){if(n&1)r=r*a%p;a=a*a%p;n>>=1}return r;};
let flex=0,jtest=0,res=0,genera={};
for(let k=-12n;k<=12n;k++)if(k)for(let a=-30n;a<=30n;a++)if(a){
 const D=a*a*(16n*k*k*k+27n*a*a);
 const Nj=-4096n*k**6n;
 ck(27n*(Nj-1728n*D)===-1728n*(27n*a*a+8n*k*k*k)**2n,"two quadratic j=1728 branches");
 jtest++;
 for(let x=-25n;x<=25n;x++){
  const f=x**3n-12n*k*x*x-432n*a*a,fp=3n*x*x-24n*k*x;
  ck(4n*f*(3n*x-12n*k)-fp*fp===3n*(x**3n*(x-16n*k)-1728n*a*a*(x-4n*k)),"actual 3-flex equation");
  flex++;
 }
}
for(let A=-12n;A<=12n;A++)for(let B=-12n;B<=12n;B++)for(let w=-8n;w<=8n;w++){
 const z=3n*w+2n*A,Delta=-16n*(4n*A*A*A+27n*B*B);
 const resolventScaled=z**3n-6n*A*z*z+12n*A*A*z-72n*A**3n-432n*B*B;
 ck(resolventScaled===27n*w**3n+Delta,"quartic 3-line partition resolvent");
 res++;
}
for(const l of [5,7,11,13,17,19,37,43,67,163]){
 const r0=Array.from({length:l},(_,i)=>i).filter(x=>(x*x+x+1)%l===0).length;
 const g2m=3*(l-1)+2*(l+1-r0)/3-2*(l+1);
 ck(Number.isInteger(g2m/2)&&g2m>=4&&r0===(l%3===1?2:0),"pullback genus and projective order-three fixed points");
 genera[l]=1+g2m/2;
}
console.log({flex,jtest,res,genera});
