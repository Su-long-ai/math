"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function test(N,p){
 const Ng=Array(p).fill(0);for(let s=1;s<=N;s++)Ng[s%p]++;
 const t=p,marginal=Ng.map(n=>n/N);
 let carry=0,max=0,energy=0,total=0;
 const M=new Map();
 for(let s=t+1;s<=N;s++)carry+=1/(N*Ng[s%p]);
 for(let C=0;C<p;C++)for(let Cp=0;Cp<p;Cp++){
   const d=(Cp-C+p)%p;if(!d)continue;
   const w=d*d%p,k=d*p+w,v=marginal[C]*marginal[Cp];
   M.set(k,(M.get(k)||0)+v);
 }
 for(const a of M.values()){max=Math.max(max,a);energy+=a*a;total+=a;}
 check(carry>=1/5,"positive exact heavy carry");
 check(max<=3/N&&energy<=max*total+1e-12,"small nonzero-axis modular energy");
 return {N,p,carry,max,energy};
}
function run(){return [[36,13],[64,29],[100,41],[196,89],[400,197]].map(([n,p])=>test(n,p));}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
