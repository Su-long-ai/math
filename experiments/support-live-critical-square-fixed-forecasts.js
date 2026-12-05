#!/usr/bin/env node
"use strict";
// Exact finite-field algebra checks. The curve/pole tests do not invent
// additional physical leaves in the two real source rows below.
const assert=require('node:assert/strict');
const p=131,q=421,h=20629;
const a=[22,213,155,181],b=[51,73,20,79];
const f=(x,k=0)=>x**3+k*x;
const level=(w,k=0)=>f(w[0],k)+f(w[1],k)-f(w[2],k)-f(w[3],k);
const T=f(b[0])+f(b[1])-f(a[0])-f(a[1]);
assert.equal(level(a),h); assert.equal(level(b),h); assert.equal(h%q,0);
assert(T&&T%p===0);
const mod=(x,P=q)=>(x%P+P)%P;
const inv=(x,P=q)=>{
 x=mod(x,P);assert(x);let r=1,e=P-2;
 while(e){if(e&1)r=mod(r*x,P);x=mod(x*x,P);e>>=1;}
 return r;
};
const div=(x,y,P=q)=>mod(x*inv(y,P),P);
const Q=(x,y,k=0)=>x*x+x*y+y*y+k;
let checks=0,holes=0;
for(let A=1;A<q;A++)for(let y=1;y<q;y+=19){
 const j=mod(A-y); if(!j)continue;
 const R=mod(21*A+7*y),ay=mod(3*y*y),G=mod(f(A)-f(y));
 const k1=mod(ay+R),km=mod(R*j*j),k0=mod(G-ay*j-2*R*j);
 assert.equal(mod(3*y*j*j+j**3-2*R*j),k0);
 assert.equal(div(k0-j**3+2*div(km,j),3*j*j),y);
 for(const r of [1,61,137,293]){
  const D=mod(G-ay*(j-r)+div(R*(j-r)**2,r));
  assert.equal(D,mod(k0+k1*r+div(km,r)));checks++;
 }
 if(mod(2*A*A+2*A*y-y*y)===0&&(mod(3*y*y)===0||mod((A-y)**2-3*y*y)===0)) {
   assert.equal(y,0); holes++;
 }
}
// The double-alternate L=0 exception is genuinely nonempty over fields;
// the universal slope/intercept receiver must be used, not a no-solution claim.
const B=t=>2+2*t-t*t,H=t=>2-2*t-2*t*t-t**3;
for(const [P,u,v] of [[43,5,27],[101,2,41],[131,5,121],[421,234,245]]){
 assert.equal(mod(u*u*B(v)-v*v*H(v),P),0);
 assert.equal(mod(v*v*B(u)-u*u*H(u),P),0);
 assert(mod(B(u),P)&&mod(B(v),P));
 for(let A=1;A<P;A++){
   const y=mod(u*A,P), z=mod(v*A,P), aa=mod(3*y*y,P), bb=mod(3*z*z,P);
   const Mx=mod((A-z)**2-bb,P),Mz=mod(2*A*A+2*A*z-z*z,P);
   const Nx=mod((A-y)**2-aa,P),Ny=mod(2*A*A+2*A*y-y*y,P);
   assert.equal(mod((aa-bb*v)*Mz-2*bb*Mx,P),0);
   assert.equal(mod((bb-aa*u)*Ny-2*aa*Nx,P),0); checks+=2;
 }
}
// Exhaustive local intercept condition in kbar descends to any finite-field point.
for(const k of [0,1,-3,7])for(let A=0;A<q;A++)for(let z=0;z<q;z++){
 const b=mod(3*z*z+k),Mx=mod((A-z)**2-b),Mz=mod(2*A*A+2*A*z-z*z+k);
 if(Mz!==0||mod(b*Mx)!==0) continue;
 assert((b===0&&(A===z||mod(A+2*z)===0))||
        (mod(A+z)===0&&mod(z*z-k)===0));holes++;
}
console.log({q,p,h,T,checks,verifiedFiniteInterceptContacts:holes});
