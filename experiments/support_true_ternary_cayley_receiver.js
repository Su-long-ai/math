#!/usr/bin/env node
"use strict";
const assert = require("assert");
const f=(x,c)=>x*x*x+c*x;
const triple=(a,c,K)=>{
  const [x,y,z]=a;
  const u=x+y+z,v=x*y+x*z+y*z,S=a.reduce((s,t)=>s+f(t,c),0n);
  const G=f(u,c)-S,Z=K*K+v;
  const pp=a.reduce((s,t)=>s*(K+t),1n),pm=a.reduce((s,t)=>s*(K-t),1n);
  assert.equal(pp,(K+u)*Z-G/3n);
  assert.equal(pm,(K-u)*Z+G/3n);
  assert.equal(G,3n*(x+y)*(x+z)*(y+z));
  if(Z!==0n) assert.equal(3n*Z*K*(pp-pm),(3n*Z*u-G)*(pp+pm));
  else { assert.equal(pp,-pm); assert(G!==0n); }
  return {u,v,S,G,Z,pp,pm};
};
let checked=0,equalityPole=0;
for(const c of [-7n,0n,4n])
for(let x=1n;x<=16n;x++)
for(let y=x+1n;y<=17n;y++)
for(let z=1n;z<=18n;z++) if(z!==x&&z!==y)
for(let K=1n;K<=16n;K++) if(K!==x&&K!==y&&K!==z){
  const t=triple([x,y,-z],c,K);
  checked++;
  if(!t.Z)equalityPole++;
  const S=t.S,U=t.u,kk=K*K,ll=c+3n*kk;
  // Independently compare the reduced cubic discriminant coefficient formula at t.
  const A=-U,B=-kk,C=(U*U*U+ll*U-S);
  const d0=9n*A*A*B*B-36n*B*B*B-12n*A*A*A*C-27n*C*C+54n*A*B*C;
  const d1=3n*(-5n*U**6n+(-14n*ll+18n*kk)*U**4n+14n*S*U**3n+
    (3n*kk*kk-9n*ll*ll+18n*kk*ll)*U**2n+18n*(ll-kk)*S*U+12n*kk**3n-9n*S*S);
  assert.equal(d0,d1);
}
const K=33n,prefix=[2n,20n,-5n,-11n,-16n];
const tail0=[9n,12n,-17n],tail1=[1n,15n,-18n],tail2=[184n,248n,-278n];
const pure=x=>f(x,0n);
for(let v=-14n;v<=14n;v++) assert(pure(v)!==-2456n);
const T=[tail0,tail1,tail2].map(a=>triple(a,0n,K));
for(const [i,t] of T.entries()){
  const a=[tail0,tail1,tail2][i];
  assert.equal(prefix.reduce((c,x)=>c+pure(x),0n)+t.S,0n);
  assert.equal(new Set([...prefix,...a].map(x=>x<0n?-x:x)).size,8);
  assert.equal(prefix.filter(x=>x>0n).length+a.filter(x=>x>0n).length,4);
}
assert.equal(T[0].G,3n*T[0].Z); assert.equal(T[1].G,3n*T[1].Z);
assert(T[2].G!==3n*T[2].Z);
const q=641n,mod=x=>(x%q+q)%q;
assert.equal(mod(T[2].G-3n*T[2].Z),0n);
const raw=[...prefix,...tail0,...tail1,...tail2].map(x=>x<0n?-x:x);
assert.equal(new Set(raw).size,raw.length);
assert.equal(new Set(raw.flatMap(x=>[mod(pure(x)),mod(-pure(x))])).size,2*raw.length);
assert(raw.every(x=>mod(x)&&mod(K+x)&&mod(K-x)));
for(const t of T)assert(mod(t.Z)&&mod(t.G));
const pole=triple([2n,3n,-11n],0n,7n);
assert.equal(pole.Z,0n); assert(pole.pp&&pole.pm);
console.log(checked+" exact signed ternary Cayley/discriminant cases; "+
  equalityPole+" live W=-1 cases; two genuine exact slope-one completions and a third at q641 only");
