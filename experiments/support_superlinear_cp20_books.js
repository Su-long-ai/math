#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=107,q=167,h=73647;
const records=[[3,42,5,7],[8,358,249,312],[46,15,4,30],
 [44,16,25,2],[69,45,52,59],[188,118,97,194]];
const A=records.flat(), K=records.length;
const m=(a,k)=>((a%k)+k)%k, f=x=>x*x*x;
function inv(a) {
 let z=m(a,q),y=1,e=q-2;assert(z);
 for(;e;e>>=1,z=m(z*z,q))if(e&1)y=m(y*z,q);
 return y;
}
const sq=(x,y)=>x*x+x*y+y*y, g=([x,y])=>f(x)-f(y),gap=([x,y])=>x-y;
const U=records.map(([x,w,y,z])=>[x,y]),V=records.map(([x,w,y,z])=>[z,w]);
for(const r of [p,q]) {
 assert(new Set(A.flatMap(x=>[m(x,r),m(-x,r)])).size===2*A.length);
 assert(new Set(A.flatMap(x=>[m(f(x),r),m(-f(x),r)])).size===2*A.length);
}
assert(m(h,q)===0 && m(h,p)!==0);
assert(U.every((e,i)=>g(e)-g(V[i])===h&&m(g(e),p)===9));
assert(new Set(U.map(e=>m(g(e),q))).size===K);
const dictionary=A.flatMap(x=>A.filter(y=>y!==x).map(y=>[x,y]));
let competitors=0;
for(const e of U.concat(V)){
 let exactly=0;
 for(const d of dictionary) {
  const diff=g(e)-g(d);
  if(m(diff,p*q)===0) assert(diff===0);
  if(m(diff,p)!==0)continue;
  if(d[0]===e[0]&&d[1]===e[1])continue;
  ++competitors;
  assert(m(gap(e)-gap(d),p)!==0 && m(sq(...e)-sq(...d),p)!==0);
  assert(m(gap(e)-gap(d),q)!==0 && m(sq(...e)-sq(...d),q)!==0);
  if(!diff)++exactly;
 }
 assert(exactly===0);
}
for(let i=0;i<K;i++)for(let j=0;j<K;j++)if(i!==j){
 const t=g(U[i])-g(U[j]);
 assert(t!==0&&t===g(V[i])-g(V[j])&&m(t,p)===0&&m(t,q)!==0);
}
const N=U.map(e=>dictionary.filter(d=>m(g(e)-g(d),q)===0).length);
function port(r,s,j) {
 const [x,w,y,z]=records[r], v0=j===0?y:z;
 const target=records[s], J=x-v0,G=f(x)-f(v0);
 for(const a of target.slice(0,2))for(const b of target.slice(2)){
   const D=f(a)-f(b),R=a-b;
   if(J===R||G===D)continue;
   // Choose the literal first exact-admissible target before field checks.
   if(![J,R,a-x,b-v0,G,D,J-R,G-D].every(e=>m(e,q)!==0)) return null;
   const n=m(m(f(a)-f(x),q)*m(J*J*sq(a,b)-G*R,q),q);
   const d=m(m(J*G,q)*m((a-x)*sq(b,v0)-(b-v0)*sq(a,x),q),q);
   if(!n||!d)return null;
   return {a,b,H:m(m(R*(G-D),q)*inv(J-R),q),V:m(n*inv(d),q)};
 }
 return null;
}
const S=records.map(r=>r.reduce((x,y)=>x+y,0));
assert(new Set(S).size===K);
const support=Array.from({length:K},(_,r)=>Array.from({length:K},(_,s)=>
  r===s?[null,null]:[port(r,s,0),port(r,s,1)]));
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
let D=1n;
for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++)
 if(new Set([r,s,u]).size===3) {let d=BigInt(N[r]**2*N[s]*N[u]);D=D*d/gcd(D,d);}
let best;
for(let mask=0;mask<(1<<K);mask++){
 const by=new Map();let n=0;
 for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
  if(new Set([r,s,u]).size!==3||!(mask>>s&1)||(mask>>u&1))continue;
  const L=support[r][s][0],R=support[r][u][1];
  if(!L||!R)continue;
  const key=[L.a,R.a].join(',');
  if(!by.has(key))by.set(key,[]);
  const W=by.get(key);assert(W.every(z=>z.r!==r));
  W.push({r,Z:m(R.H-L.H,q),Q:m(R.V*inv(L.V),q),w:D/BigInt(N[r]**2*N[s]*N[u])});n++;
 }
 let positive=0n, count=0,Z=0n,V=0n,joint=0n;
 for(const W of by.values())for(const a of W)for(const b of W) {
  if(a.r===b.r)continue;
  const w=a.w*b.w;positive+=w;count++;
  if(a.Z===b.Z)Z+=w;
  if(a.Q===b.Q)V+=w;
  if(a.Z===b.Z&&a.Q===b.Q)joint+=w;
 }
 const record={mask,p,q,K,h,competitors,N,n,count,D,positive,Z,V,joint};
 if(best===undefined||best.positive<positive)best=record;
}
assert(best.positive>0n&&best.count>0);
console.log(JSON.stringify(best,(_,v)=>typeof v==='bigint'?String(v):v));
