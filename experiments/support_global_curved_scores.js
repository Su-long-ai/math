// node experiments/support_global_curved_scores.js
"use strict";
function testChart(){
const q=5n,Q=25n,M=Q**2n,L=Q**3n, P=x=>2n*x**3n+3n*x*x+5n*x+7n,da=x=>6n*x*x+6n*x+5n,dd=x=>6n*x+3n, mod=(x,m)=>(x%m+m)%m;
const assert=(b,s)=>{if(!b)throw Error(s)};
let a=1n,b=6n,score=mod(P(a)+P(b)+Q*13n,L),A=da(a),B=da(b),C=(score-P(a)-P(b))/Q,inv=1n;
while(mod(inv*B,M)!==1n)inv++;
let alpha=mod(-A*inv,M),beta=mod(C*inv,M),cur=mod(-(dd(a)+dd(b)*alpha*alpha)*inv,Q);
assert(cur%q!==0n,"curvature");
const chart=u=>{const v0=alpha*u+beta;return mod(v0-Q*inv*(dd(a)*u*u+dd(b)*v0*v0),M);};
let buckets=new Map,checked=0,unit=0;
for(let u=0n;u<M;u++){let v=chart(u);
assert(mod(P(a+Q*u)+P(b+Q*v)-score,L)===0n,"true lift");
let alt=mod(v+Q,M);assert(mod(P(a+Q*u)+P(b+Q*alt)-score,L)!==0n,"uniqueness");checked++;}
for(let d=1n;d<M;d++)for(let u=0n;u<M;u++){
let h=mod(chart(u+d)-chart(u),M),key=String(d)+":"+String(h);
if(!buckets.has(key)){buckets.set(key,u);continue;}
let old=buckets.get(key);assert(mod(d*(old-u),Q)===0n,"parallelogram constraint");if(d%q!==0n){assert(mod(u-old,Q)===0n,"starting digit locked");unit++;}}
return {chart_size:checked,q:Number(q),absolute_curvature:Number(cur),difference_buckets:buckets.size,duplicate_unit_chords_checked:unit};
}if(typeof module!=="undefined"&&require.main===module)console.log(testChart());