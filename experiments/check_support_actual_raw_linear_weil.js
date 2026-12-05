
'use strict';
const assert=require('node:assert/strict');
const q=197,m=x=>(x%q+q)%q;
function pw(x,e){let y=1;for(;e;e>>=1,x=m(x*x))if(e&1)y=m(y*x);return y;}
const inv=x=>pw(x,q-2);
const stats=[];
for(const [kappa,offset,S,c] of [[0,[15,28,72,85],109,37],[-3,[8,24,38,68],169,61]]){
 const f=x=>m(x*x*x+kappa*x);
 const r=Array.from({length:q},()=>[]);
 for(let x=0;x<q;x++)r[f(x)].push(x);
 const R=Array.from({length:q},(_,x)=>{
  if(offset.some(k=>!m(k*k-x*x)))return 0;
  return offset.reduce((a,k)=>m(a*(k+x)*inv(k-x)),1);
 });
 const C=[];
 for(let x=0;x<q;x++) for(let y=0;y<q;y++){
  const z=m(S-f(x)-f(y)), P=m(R[f(x)]*R[f(y)]*R[z]);
  if(P===c)for(const w of r[z])C.push([x,y,w]);
 }
 assert(C.length>0);
 const peak=[];
 for(const lambda of [[1,0,0],[1,1,1],[1,-1,0],[7,2,-3]]){
  for(const mixed of [false,true]){
   const hist=Array(q).fill(0);
   for(const [x,y,z] of C){
    let w=1;
    if(mixed){const v=pw(m((x-y)*(z+1)),(q-1)/2);w=v===q-1?-1:v;}
    hist[m(lambda[0]*x+lambda[1]*y+lambda[2]*z)]+=w;
   }
   let max=0;
   for(let a=1;a<q;a++){
    let s=0,t=0;for(let b=0;b<q;b++){
      const ang=2*Math.PI*m(a*b)/q;s+=hist[b]*Math.cos(ang);t+=hist[b]*Math.sin(ang);
    }
    max=Math.max(max,Math.hypot(s,t));
   }
   assert(max<C.length);
   peak.push([lambda,mixed,Math.round(max*1000)/1000]);
  }
 }
 stats.push({kappa,S,c,points:C.length,peak});
}
console.log(JSON.stringify(stats));
