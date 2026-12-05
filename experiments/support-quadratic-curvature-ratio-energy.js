'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const h=gcd(a,b);return[a/h,b/h]};
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>R(-x[0],x[1]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>R(x[0]*y[1],x[1]*y[0]);
const same=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const q=(p)=>R(BigInt(p));
const sq=x=>mul(x,x);
const fieldSqrt=n=>{if(n<0n)return -1n;let lo=0n,hi=n+1n;while(lo+1n<hi){const m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m;}return lo};
const isSquare=x=>{const a=fieldSqrt(x[0]),b=fieldSqrt(x[1]);return a>=0n&&a*a===x[0]&&b*b===x[1];};
const F=x=>R(x*x+1n,x*x+3n),G=y=>R(y*y+2n,y*y+5n);
const fBr=[R(1n,3n),q(1)], gBr=[R(2n,5n),q(1)];
const d1=[q(-12),q(16),q(-4)];
const d2=r=>[div(q(-20),sq(r)),div(q(28),r),q(-8)];
const binary=(p,s)=>add(add(mul(p[0],sq(s)),mul(p[1],s)),p[2]);
const comb=(p,q,j)=>p.map((x,i)=>add(mul(j,x),q[i]));
const det=p=>add(mul(p[0],p[2]),neg(sq(div(p[1],q(2)))));
let live=0,nonzero=0,skipped=0,distinct=0;
const groups=new Map();
for(let x=1n;x<=25n;x++) for(let y=1n;y<=25n;y++){
 const s=F(x),r=div(s,G(y));
 if(fBr.some(a=>gBr.some(b=>same(a,mul(r,b))))){++skipped;continue;}
 const Y=div(s,r);
 const U=mul(mul(q(2),add(q(1),neg(s))),R(x));
 const V=mul(mul(q(2),add(q(1),neg(Y))),R(y));
 const d2r=d2(r);
 for(const [u,v] of [[U,V],[neg(U),V],[U,neg(V)],[neg(U),neg(V)]]){
  assert(same(sq(u),binary(d1,s))); assert(same(sq(v),binary(d2r,s)));
  const rr=r.join('/');
  if(!groups.has(rr))groups.set(rr,[]);
  groups.get(rr).push({s,u,v,r});
 }
}
const pol=(a,s,t)=>add(add(mul(a[0],mul(s,t)),mul(div(a[1],q(2)),add(s,t))),a[2]);
for(const G of groups.values()){
 const p=G[0], D=d2(p.r);
 for(const a of G.slice(1)){
  const A=add(mul(p.u,a.u),neg(pol(d1,p.s,a.s))),B=add(mul(p.v,a.v),neg(pol(D,p.s,a.s)));
  assert(A[0]!==0n||B[0]!==0n);
  ++live;
  if(!same(p.s,a.s))++distinct;
  if(A[0]===0n)continue;
  const lambda=div(neg(B),A);
  const d=mul(lambda,det(comb(d1,D,lambda)));
  assert(isSquare(d));
  if(d[0]!==0n)++nonzero;
 }
}
assert(live>1000&&nonzero>500);
console.log('verified',live,'physical secants;',nonzero,'nonzero square determinants;',distinct,'different score coordinates;',skipped,'branch-overlap input seeds');
