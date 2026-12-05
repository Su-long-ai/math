'use strict';
const assert=require('node:assert/strict');
let checks=0, maxBad=0, checkedFrames=0, gramFrames=0;
for(const p of [101,107,127]) for(const k of [0,1,-1]) {
 const m=x=>(x%p+p)%p;
 const power=(x,n)=>{let z=1;for(x=m(x);n;n>>=1,x=m(x*x))if(n&1)z=m(z*x);return z;};
 const inv=x=>{assert(m(x));return power(x,p-2);};
 const div=(u,v)=>m(u*inv(v));
 const Q=(x,y)=>m(x*x+x*y+y*y+k),F=x=>m(x*x*x+k*x);
 const N=(x,y)=>div(Q(x,y),x-y);
 const pol=(a,b,c)=>m(c*c+a*c+b);
 const inspect=(x,y,a)=>{
  const C=N(x,y),E=N(a,x);
  const a1=m(a+C),a0=m(a*a+k-a*C),b1=m(y-E),b0=m(y*y+k+y*E);
  const repeated=m(a1*a1-4*a0)===0||m(b1*b1-4*b0)===0;
  const common=a1===b1?a0===b0:pol(a1,a0,div(b0-a0,a1-b1))===0;
  return{a1,a0,b1,b0,repeated,common};
 };
 for(let x=1;x<=10;x++) for(let a=12;a<=25;a++){
  let bad=0;
  for(let y=0;y<p;y++)if(y!==x) {const z=inspect(x,y,a);if(z.repeated||z.common)++bad;}
  assert(bad<=20);maxBad=Math.max(maxBad,bad);++checkedFrames;
 }
 for(let x=1;x<=6;x++) for(let y=7;y<=12;y++) for(let a=13;a<=18;a++){
  const z=inspect(x,y,a),C=N(x,y),E=N(a,x),G=m(F(x)-F(y));
  if(!G)continue;
  for(let b=19;b<=28;b++){
   if(!m(N(b,y)-E)||!pol(z.b1,z.b0,b))continue;
   const old=m(div((x-y)*(a-b),G)*div(a-x,b-y)*E*div(N(a,b)-C,N(b,y)-E));
   const now=m(div((x-y)*Q(a,x),G)*div(pol(z.a1,z.a0,b),pol(z.b1,z.b0,b)));
   assert.equal(old,now);++checks;
  }
 }
 // For a fixed native a, good source rows with distinct unordered zero/pole sets
 // have complete quadratic character correlations bounded by a degree-only Weil bound.
 const a=31;
 const ch=z=>z?power(z,(p-1)/2)===1?1:-1:0;
 const rows=[];
 for(let x=1;x<=5;x++)for(let y=8;y<=12;y++){
  const z=inspect(x,y,a);
  if(z.repeated||z.common)continue;
  const v=Array.from({length:p},(_,b)=>{
    const d=pol(z.b1,z.b0,b),n=pol(z.a1,z.a0,b);
    return d&&n?ch(div(n,d)):0;
  });
  const u=Array(p+4).fill(0);
  const pols=[z.a0,z.a1,1],qols=[z.b0,z.b1,1];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)u[i+j]=m(u[i+j]+pols[i]*qols[j]);
  rows.push({v,u:u.slice(0,5).join(',')});
 }
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)if(rows[i].u!==rows[j].u){
  const g=rows[i].v.reduce((s,v,k)=>s+v*rows[j].v[k],0);
  assert(Math.abs(g)<=8*Math.sqrt(p));++gramFrames;
 }
}
assert(checks>10000&&gramFrames>1000);
console.log('verified',checks,'literal old ratios;',checkedFrames,'head pairs (max',maxBad,'bad y);',gramFrames,'native complete tail Grams');
