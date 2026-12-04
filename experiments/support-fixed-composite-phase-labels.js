'use strict';
const assert=(x,m)=>{if(!x)throw Error(m);};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const eg=(a,b)=>{if(!b)return [1n,0n];const [x,y]=eg(b,a%b);return [y,x-a/b*y];};
let kernels=0,injectChecks=0;
for(const primes of [[17,23,29],[101,103,107],[107,109,113],[103,107,109,113]]){
 const orders=primes.map(p=>p-1),R=primes.reduce((u,v)=>u*v,1),L=orders.reduce(lcm,1),N=orders.reduce((u,v)=>u*v,1);
 assert(gcd(R,L)===1,'same-short-bank additive and multiplicative orders coprime');
 const counts=new Uint32Array(L);
 const visit=(i,e)=>{if(i===orders.length){counts[e%L]++;return;}
  for(let j=0;j<orders[i];j++)visit(i+1,e+j*(L/orders[i]));};
 if(N<=2e6){visit(0,0);assert(counts.every(c=>c===N/L),'exact primitive Mellin product fibers have redundancy size');kernels+=N;}
 for(let a=1;a<31;a++)for(let b=0;b<13;b++){
  const exponent=BigInt(a)*BigInt(L)+BigInt(b)*BigInt(R), P=BigInt(R);
  const inverse=eg(BigInt(L),P)[0]; assert(((exponent*inverse%P)+P)%P===BigInt(a),'additive component independently readable');injectChecks++;
 }
}
console.log(JSON.stringify({kernels,injectChecks}));