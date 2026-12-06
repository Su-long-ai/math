#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
let directions=0, planes=0, genuine=0;
for(const p of [5,7,11,13]) {
 const z=x=>(x%p+p)%p,num=[...Array(p).keys()], cube=x=>x*x*x;
 const inv=x=>num.find(y=>z(x*y)===1), all=u=>u.every(v=>z(v)===0);
 for(const a of num)for(const b of num)for(const c of num)for(const d of num){
  // First two line coordinates as independent parameters (possible after permuting four slots).
  // Plane point = (s,t,a*s+b*t+u,c*s+d*t+v). This normalizes the translated origin too.
  const leading=all([1+cube(a)+cube(c),a*a*b+c*c*d,a*b*b+c*d*d,1+cube(b)+cube(d)]);
  directions++;
  if(!leading)continue;
  assert(z(a*d-b*c)!==0);
  assert((b===0&&c===0&&z(1+cube(a))===0&&z(1+cube(d))===0)
       ||(a===0&&d===0&&z(1+cube(b))===0&&z(1+cube(c))===0));
  for(const u of num)for(const v of num)for(const k of [0,1,4]){
   const found=all([a*a*u+c*c*v,a*b*u+c*d*v,b*b*u+d*d*v,
      3*a*u*u+3*c*v*v+k*(1+a+c),3*b*u*u+3*d*v*v+k*(1+b+d),
      cube(u)+cube(v)+k*(u+v)]);
   const f=x=>z(cube(x)+k*x), F=(s,t)=>z(f(s)+f(t)+f(a*s+b*t+u)+f(c*s+d*t+v));
   assert(found===num.every(s=>num.every(t=>F(s,t)===0)));
   planes++;
   if(found){
     genuine++;
     assert(u===0&&v===0);
     for(const s of num)for(const t of num){
       const x=a*s+b*t,y=c*s+d*t;
       if(b===0) assert(z(f(s)+f(x))===0&&z(f(t)+f(y))===0);
       else assert(z(f(t)+f(x))===0&&z(f(s)+f(y))===0);
     }
   }
  }
 }
}
console.log('Binary-cubic direction masks: '+directions+'; affine planes over null leading masks: '+planes+'; identically zero score planes verified: '+genuine);
console.log('This tests exact geometric shape, not weighted mass or an excess hypothesis.');
