#!/usr/bin/env node
const assert=require("node:assert/strict");
const cm=(u,v)=>[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0]];
const key=A=>A.sort((x,y)=>x-y).join(",");
let checked=0,equalities=0,least=Infinity;
for(const N of [3,4,5,6,7,8,9,11,12,15,17,21,24,29]){
 const m=x=>((x%N)+N)%N, z=Array.from({length:N},(_,a)=>[Math.cos(2*Math.PI*a/N)-1,Math.sin(2*Math.PI*a/N)]);
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++)for(let d=0;d<N;d++){
   const x=cm(z[a],z[d]),y=cm(z[b],z[c]),gap=Math.hypot(x[0]-y[0],x[1]-y[1]);
   const exact=key([m(a+d),b,c])===key([m(b+c),a,d]);
   assert.equal(gap<1e-10,exact);
   if(exact){
    equalities++;
    if(a&&b&&c&&d)assert.ok((a===b&&c===d)||(a===c&&b===d));
   }else{least=Math.min(least,gap*N**3);assert.ok(gap>1/N**3);}
   checked++;
 }
}
console.log("PASS",checked,"composite and prime root minors;",equalities,"exact equalities; minimum positive determinant × N^3",least.toFixed(3));
