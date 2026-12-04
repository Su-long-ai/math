#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function fp(p){
 let m=x=>(x%p+p)%p;
 function inv(x){assert(m(x));let r=1,e=p-2;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)r=m(r*x);return r;}
 return {m,div:(a,b)=>m(m(a)*inv(b))};
}
// Original cube rectangle with both native source ports on the SAME affine line.
// Its two physical negative cofactors agree only mod q; they are not equal in Z.
const C={"q":101,"p":113,"t":1717,"pRows":[35,13],"A":92,"B":31,"raw":[[123,87,13,136],[8,11,1,5]],"col":[26,25]};
const {m,div}=fp(C.q);
assert(C.t%C.q===0&&C.t%C.p!==0);
const phi=(x,y)=>(x*x+x*y+y*y);
const N=C.raw.map(([x,z,y,w],i)=>{
 const f=x=>x**3;
 const U=f(x)+f(z),V=f(y)+f(w);
 assert.equal(U-V,C.t);
 assert.equal(U%C.p,C.pRows[0]);assert.equal(V%C.p,C.pRows[1]);assert.equal(U%C.q,C.col[i]);assert.equal(V%C.q,C.col[i]);
 for(const b of [y,w])assert.equal(m(f(x)-f(b)-C.B*(x-b)),C.A);
 assert.equal(m(phi(y,w)),C.B);return phi(y,w);
});
assert(N[0]!==N[1]&&m(N[0]-N[1])===0&&new Set(C.col).size===2);
for(const p of [C.q,C.p]){
 const {m}=fp(p);for(const k of [1,3])assert.equal(new Set(C.raw.flat().flatMap(x=>[m(x**k),m(-(x**k))])).size,16);
}
// Paired-curved common-centre check: explicit finite-field fibre of (4),
// with all three actual source roots of the candidate state recovered.
let state=78129;function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;}
function paired(q,k,rounds){
 const {m,div}=fp(q);
 let total=0,observedMax=0,sameCoefficient=0,b=0;
 for(let t=0;t<rounds;t++){
  const C1=1+rnd(q-1),C2=t%3===0?C1:1+rnd(q-1),A1=rnd(q),A2=rnd(q),B1=rnd(q),B2=rnd(q),d=rnd(q);
  if(C1===C2)sameCoefficient++;
  const w=(z)=>div(C1*z-d,C2);
  let fcount=0;
  for(let z=1;z<q;z++){
   const W=w(z);if(W===0||W===z)continue;
   const j=div(1,z),l=div(1,W),L=m(B1+A1*z+C1*z*z),R=m(B2+A2*W+C2*W*W);
   const x=div(j*j-l*l-L+R,3*(j-l));
   const U=m(3*x*x-3*x*j+j*j+k),V=m(3*x*x-3*x*l+l*l+k);
   if(U!==L)continue;assert.equal(V,R);
   assert.equal(m(C1*z-C2*W),d);assert(new Set([x,m(x-j),m(x-l)]).size===3);
   fcount++;total++;
  }
  assert(fcount<=12);observedMax=Math.max(observedMax,fcount);if(fcount)b++;
 }
 return {q,k,rounds,total,observedMax,sameCoefficient,nonempty:b};
}
// For a prescribed source curve, the literal port actually simplifies
// to B r-C/j; recovering h uses the same true target chord.
function recut(q){
 const {m,div}=fp(q);let tested=0;
 for(let n=0;n<512;n++){
  const A=rnd(q),B=rnd(q),C=rnd(q),j=1+rnd(q-1),jp=1+rnd(q-1);
  if(j===jp)continue;
  for(let r=1;r<q;r++){
   if(r===j||r===jp)continue;
   const D=t=>m(A+B*t+div(C,t)),G=D(j),Gp=D(jp),g=D(r);
   const z=div(r*(G-g),j-r),Z=div(r*(Gp-g),jp-r);
   assert.equal(z,m(B*r-div(C,j)));assert.equal(Z,m(B*r-div(C,jp)));
   const h=m(z-Z);
   assert.equal(C,div(-h*j*jp,jp-j));
   if(C===0)assert.equal(h,0);
   tested++;
  }
 }
 return {q,tested};
}
// General fixed integer cubic: equality of the two normalizations.
let norm=0;for(let u=0;u<1000;u++){
 const a=1+rnd(5),b=rnd(11)-5,c=rnd(11)-5,x=rnd(100),y=101+rnd(100);
 const v=a*(x*x+x*y+y*y)+b*(x+y)+c,X=3*a*x+b,Y=3*a*y+b;
 assert.equal(X*X+X*Y+Y*Y,9*a*(v-c)+3*b*b);norm++;
}
console.log(JSON.stringify({actualCommonLine:{...C,exactCofactors:N},paired:[paired(29,-3,4000),paired(53,5,6000)],recut:recut(47),norm},null,2));
