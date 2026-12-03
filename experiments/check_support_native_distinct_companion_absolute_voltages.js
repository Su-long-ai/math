"use strict";
const assert=(v,m)=>{if(!v)throw Error(m);};
function run(){
 const output=[];
 for(const q of [17,23,29,41,47,53])for(const kappa of [0,1,7]){
  const m=t=>(t%q+q)%q,P=t=>(t=m(t),m(t*t*t+kappa*t));
  const iv=Array(q).fill(0);iv[1]=1;for(let r=2;r<q;r++)iv[r]=m(-Math.floor(q/r)*iv[q%r]);
  const x=1,y=[2,3],j=y.map(t=>m(x-t)),G=y.map(t=>m(P(x)-P(t)));
  if(G.some(v=>!v))continue;
  const hist=new Map();let checks=0,max=0,zeros=0;
  for(let a=0;a<q;a++)for(let v=0;v<q;v++)for(let w=0;w<q;w++){
   if(v===w)continue;
   const target=[v,w],r=target.map(t=>m(a-t)),D=target.map(t=>m(P(a)-P(t)));
   if(r.some((t,i)=>!t||t===j[i]))continue;
   const z=r.map((t,i)=>m(t*(G[i]-D[i])*iv[m(j[i]-t)])),C=m(P(v)+P(w));
   for(let t=0;t<2;t++)assert(m(r[t]*(D[t]-G[t]-z[t])+j[t]*z[t])===0,"actual voltage numerator");
   const key=(C*q+z[0])*q+z[1],value=(hist.get(key)||0)+1;hist.set(key,value);
   checks++;if(z.some(x=>!x))zeros++;
   max=Math.max(max,value);
  }
  assert(max<=48,"uniform nonempty-field completion bound");
  output.push({q,kappa,checks,max,zeros});
 }
 return output;
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
