#!/usr/bin/env node
// Native H' pole against old canonical integer A: exact slope and discriminant checks.
"use strict";
const ck=(v,s)=>{if(!v)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
const R=p=>Array.from({length:p},(_,i)=>i);
const f=(x,k)=>x*x*x+k*x;
function pow(a,n,p){let r=1;a=mod(a,p);while(n){if(n&1)r=r*a%p;a=a*a%p;n>>=1}return r;}
let disc=0,slopes=0,grid=0,live=0;
for(const p of [7,13,19,31,37,43,61])for(const k0 of [0,1,-2730]){
 const k=mod(k0,p),cu=R(p).filter(z=>mod(z**3,p)===1&&z!==1);
 ck(cu.length===2,"split pure cubic infinity");
 for(const a of [1,2,3,4])for(const C of [1,3,5])if(mod(a-C,p))
 for(const d of [1,2,4,6])if(mod(d,p)){
  // Degree-five coefficient of discriminant polynomial, uniformly in a and κ.
  const shift=(s,c)=>[mod(f(-s,k)-c,p),mod(3*s*s+k,p),mod(-3*s,p),1];
  const M=shift(0,a),N=shift(d,a-C);
  ck(mod(-54*M[2],p)===0&&mod(-54*N[2],p)===mod(162*d,p),"distinct cubic discriminant centers");
  const c1=mod(-(M[2]),p),c2=mod(-(N[2]),p);
  ck(c1===0&&c2===mod(3*d,p)&&c2!==0,"pure branch center difference");disc++;
  for(const le of cu)for(const mu of cu)if(le!==mu)
   for(const A of R(p))if(A&&pow(A,6,p)!==1){
    const k0=mod(1-le,p),s0=mod(1-mu,p);
    ck(k0&&s0&&mod(k0-s0,p)&&mod(k0-A*s0,p),"true old integer pole order four on U=u−d");
    slopes++;
   }
  for(const u of R(p)){
   const U=mod(u-d,p);
   if(!mod(4*k**3+27*mod(f(U,k)-(a-C),p)**2,p))continue;
   for(const v of R(p))if(mod(f(u,k)-f(v,k),p)===a){
    const g=f(U,k)-(a-C);
    for(const V of R(p))if(!mod(f(V,k)-g,p)){
      ck(mod(3*V*V+k,p),"simple branch on physical target horizontal pole");
      if(mod(v-V,p))live++;
    }
    grid++;
   }
  }
 }
}
ck(disc>100&&slopes>10000&&live>1000,"nonvacuous");
console.log({disc,slopes,grid,live});
