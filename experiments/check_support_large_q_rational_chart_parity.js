
'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
function val(x,p){assert.notEqual(x,0n);let n=0;while(x%p===0n){n++;x/=p;}return n;}
let normCases=0;
for(const q of [5n,11n,17n,23n,29n,41n,47n])for(let x=-50n;x<=50n;x++)for(let y=-50n;y<=50n;y++){
 if(x===0n&&y===0n)continue;
 const a=[x,y].filter(z=>z!==0n).map(z=>val(z,q));
 assert.equal(val(x*x+x*y+y*y,q),2*Math.min(...a));
 normCases++;
}
let z=172951;
function rand(N){z=(1664525*z+1013904223)>>>0;return z%N;}
let polyCases=0;
for(const [p,k]of [[2,5],[3,4],[5,3],[7,2],[11,2]])for(let d=1;d<=7;d++)for(let it=0;it<120;it++){
 const B=p**k, a=Array.from({length:d+1},()=>rand(4*B)-2*B);
 a[d]=a[d]||1;
 const is=Array.from({length:B},(_,x)=>a.reduceRight((n,c)=>mod(n*x+c,B),0)===0);
 function maximal(e,r){
   if(e===k)return is[r]?1:0;
   const pow=p**e, all=Array.from({length:B/pow},(_,i)=>is[r+pow*i]).every(Boolean);
   if(all)return 1;
   let count=0;for(let d=0;d<p;d++)count+=maximal(e+1,r+d*pow);
   return count;
 }
 assert(maximal(0,0)<=d);
 polyCases++;
}
const f=x=>x*x*x;
for(let s=3n;s<100n;s++){
 const X=2n*s,W=X**3n+2n*X,x=(W-84n)/2n,y=(W+84n)/2n,u=X*X-4n,v=4n*X*X+5n;
 assert(x>0n&&u>0n);
 assert.equal(f(u)-f(v),-63n*W*W-189n);
 assert.equal(f(x)-f(y)-f(u)+f(v),-147987n);
}
console.log('inert norm parity '+normCases+', q-adic progression-cover '+polyCases+', true degree-three exact-gap static chart');
