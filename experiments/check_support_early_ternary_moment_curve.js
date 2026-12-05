
'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x-3n*x;
const sf=(h,s)=>27n*(4n*s-h*h*h+12n*h)**2n-1728n; // κ=-3
const A=5n,u0=25n,c0=12n*A*u0*u0-2n,w=u0*(c0-1n);
const B=(-w+7n*A)/5n,D=(7n*w+A)/5n;
const seen=[-(A+B),-(A-B),-(A+D),-(A-D),c0];
assert.equal(seen.map(f).reduce((a,b)=>a+b,0n),-(2n*f(2n*A)+2n));
let singular=0;
for(let u=26n;u<=100n;u++){
 const z=12n*A*u*u-2n,b=u*(z-1n),X=2n*A+b,Y=2n*A-b,Z=-z;
 const h=X+Y,s=f(X)+f(Y)+f(Z);
 assert.equal(sf(h,s),0n);
 assert.equal(3n*h*(X-Y)**2n,4n*s-h*h*h+12n*h-4n*f(Z));
 assert.equal(new Set([...seen,X,Y,Z].map(x=>x<0n?-x:x)).size,8);
 singular++;
}
const q=197n, m=x=>(x%q+q)%q;
const X=7n,Z0=13n;
const s=(h,z)=>m(f(X)+f(h-X)+f(z));
const F=(h,w)=>m((w-s(h,Z0))*sf(h,w));
let exceptional=0,ordinary=0,total=0;
const zs=Array.from({length:55},(_,j)=>BigInt(j+4)).filter(z=>z!==X);
const i=new Set();
for(const z of zs){
 if(i.has(m(f(z))))continue;
 i.add(m(f(z)));
 const hs=[];
 for(let h=0n;h<q;h++)if(!F(h,s(h,z)))hs.push(h);
 if(hs.length===Number(q)){assert.equal(m(f(z)),m(f(Z0)));exceptional++;}
 else{assert(hs.length<=18);ordinary++;}
 total+=hs.length;
}
assert.equal(exceptional,1);
const G=x=>[m(x),m(x*x)];
let distinct=0;
const pool=new Set();
for(const Z of zs){
 const [g,h]=G(X),[j,k]=G(Z);
 const shift=m(g+j),shift2=m(h+k);
 // (U,V) translates of parabola. Its U linear coefficient identifies Z after X is read.
 const descriptor=m(-2n*shift)+':'+m(shift*shift+shift2);
 assert(!pool.has(descriptor));pool.add(descriptor);
 for(let Y=1n;Y<=40n;Y++){
  const U=m(X+Y+Z),V=m(X*X+Y*Y+Z*Z);
  assert.equal(V,m((U-shift)**2n+shift2));
 }
 distinct++;
}
console.log({singular,exceptional,ordinary,total,distinct});
