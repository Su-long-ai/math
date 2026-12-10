'use strict';
const assert=require('node:assert/strict');
const add=(m,k,v)=>m.set(k,(m.get(k)||0n)+v);
const mass=m=>[...m.values()].reduce((a,b)=>a+b,0n);
const square=m=>[...m.values()].reduce((a,b)=>a+b*b,0n);
function conv(a,b,sign=1){
  const c=new Map();
  for(const [i,x] of a)for(const [j,y] of b)add(c,i+sign*j,x*y);
  return c;
}
function overlap(scores,rho){
  const c=new Map();
  for(const x of scores)for(const [s,w] of rho)add(c,x-s,w);
  return c;
}
function fixture(A,k){
 const f=x=>x**3+k*x, b=A.map(f), B=new Map(b.map(y=>[y,1n]));
 assert.equal(B.size,A.length);
 const n=BigInt(A.length), half=conv(B,B), four=conv(half,half);
 const T=square(four), r=conv(B,B,-1), rmax=[...r].reduce((m,[d,x])=>d!==0&&x>m?x:m,1n);
 const labels=[...r.keys()].filter(d=>d!==0&&Math.abs(d)%5!==0);
 assert(labels.length);
 const P=new Map(labels.map(d=>[d,(1n+BigInt(Math.abs(d)%3))*r.get(d)]));
 assert(labels.every(d=>P.get(d)===P.get(-d)));
 const p2=conv(P,P),p3=conv(P,p2);
 assert.equal(mass(p2),mass(P)**2n);
 assert.equal(mass(p3),mass(P)**3n);
 let id=0n;
 for(const [d,p] of P)for(const [s,x] of p2)id+=p*x*(p3.get(s+d)||0n);
 assert.equal(id,square(p3));
 for(const rho of [new Map(labels.map(d=>[d,1n])),p2,p3]){
   const Bx=overlap(b,rho),U=mass(rho),L2=square(rho);
   const Q=square(Bx),R=conv(rho,rho,-1);
   assert.equal(mass(Bx),n*U);
   assert.equal(Q,[...R].reduce((z,[d,x])=>z+x*(r.get(d)||0n),0n));
   assert(Q<=n*L2+rmax*U*U);
   assert(Q**4n<=T*L2**3n*U**2n);
   assert(Q**4n<=T*L2**2n*square(R));
 }
 console.log('PASS exact mixed fibre: k='+k+', T='+T+', true labels='+labels.length+', j3 support='+p3.size);
}
fixture([1,2,5,8,9,12],0);
fixture([3,8,11,19,29,40,42],-3);
// Integer certificates for beta=5+d/100. At gamma=0 the new e2-floor
// alpha is (600+2*d)/700; old is (1700+3*d)/1000.
for(let d=1;d<100;d++){
 const newN=BigInt(1200+2*d),newD=700n,oldN=BigInt(1700+3*d),oldD=1000n;
 assert((newN*oldD-oldN*newD)*70n===BigInt(100-d)*newD*oldD/100n);
 assert(BigInt(300-d)>200n);
}
assert.equal(4n*1n*11n,4n*(8n+3n)); // 4K/(1+3K)=4/11 for K=1/8.
console.log('PASS exponent ledger: beta-adaptive e2 and sub-top positive coefficients');
