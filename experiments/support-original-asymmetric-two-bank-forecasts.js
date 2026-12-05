#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const [x,w,y,z]=[22n,213n,155n,181n], [a,b,c,d]=[51n,73n,20n,79n];
const p=131n,q=421n,f=x=>x**3n,mod=(x,p)=>(x%p+p)%p;
const roots=[x,w,y,z,a,b,c,d];
for(const m of [p,q]){
 for(const read of [v=>v,f]){
  const vals=roots.flatMap(v=>[mod(read(v),m),mod(-read(v),m)]);
  assert.equal(new Set(vals).size,2*roots.length);assert(!vals.includes(0n));
 }
}
const h=f(x)+f(w)-f(y)-f(z),T=f(a)+f(b)-f(x)-f(w);
assert.equal(h,f(a)+f(b)-f(c)-f(d));
assert(h!==0n&&T!==0n&&h%q===0n&&T%p===0n&&h%p!==0n&&T%q!==0n);
const read=(score,m)=>{
 const rr=roots.filter(v=>mod(f(v),m)===mod(score,m));assert.equal(rr.length,1);return rr[0];
};
const F1=a-x-2n*w-y+p;
assert(F1!==0n&&F1%q===0n);
const zr=read(f(x)+f(w)-f(y),q);
assert.equal(zr,z);
const br=read(f(x)+f(w)-f(a),p);
assert.equal(br,b);
const F2=a-2n*x-w-2n*q;
assert(F2!==0n&&F2%p===0n);
const B=2n*a-3n*x-3n*w+y-z-3n*q;
assert.equal(mod(B,p),b);
const result=f(a)+f(B)-f(x)-f(w);
assert(result!==0n&&result%p===0n);
const exact0=a-51n;
assert.equal(exact0,0n);
assert.equal(f(x)+f(w)-f(y)-f(z),h);
assert.equal(f(a)+f(b)-f(x)-f(w),T);
console.log({p:String(p),q:String(q),h:String(h),T:String(T),
  F1:String(F1),F2:String(F2),B:String(B),eliminatedForecast:String(result)});
