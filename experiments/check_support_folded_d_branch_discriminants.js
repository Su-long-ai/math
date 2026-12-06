#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
let total=0,repeat=0,coincide=0;
for(const p of [17,19,23,29,31])for(const k of [0,1,4]){
 const m=x=>(x%p+p)%p,inv=x=>Array.from({length:p},(_,i)=>i).find(i=>m(i*x)===1);
 const tr=A=>{while(A.length&&!A.at(-1))A.pop();return A;};
 const scale=(A,c)=>A.map(x=>m(x*c));
 const mul=(A,B)=>{const C=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=m(C[i+j]+A[i]*B[j]);return tr(C);};
 const div=(A,B)=>{A=A.slice();const Q=Array(Math.max(A.length-B.length+1,0)).fill(0),u=inv(B.at(-1));while(A.length>=B.length){const n=A.length-B.length,c=m(A.at(-1)*u);Q[n]=c;for(let j=0;j<B.length;j++)A[n+j]=m(A[n+j]-c*B[j]);tr(A);}return [tr(Q),A];};
 const gcd=(A,B)=>{while(B.length)[A,B]=[B,div(A,B)[1]];return scale(A,inv(A.at(-1)));};
 const M=new Map;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  const da=m(3*a*a+k),db=m(3*b*b+k),U=m(a-3*b);if(a===b||!da||!db)continue;total++;
  const N=[m(2*a*a-a*U+k),U,1],W=mul(N,N),Z=[m(a*a),m(-2*a),1];
  for(let j=0;j<3;j++)W[j]=m(W[j]-4*db*Z[j]);
  const d=gcd(W,W.slice(1).map((x,i)=>m(x*(i+1))));
  const condition=m(a*a+14*a*b+b*b-16*k)===0;
  assert(d.length===(condition?2:1));
  const [sf,rem]=div(W,mul(d,d));assert(!rem.length);
  if(condition){
   repeat++;
   assert(sf.join()=== [m((3*a*a+13*a*b)*inv(2)+k),m((a-13*b)*inv(2)),1].join());
  }
  const key=sf.join(),L=M.get(key)??[];
  for(const [c0,d0,dc] of L){
   assert(m(db*db+dc*dc)!==0);coincide++;
   if(!condition)throw Error('distinct good pairs with equal squarefree quartic');
  }
  L.push([a,b,db]);M.set(key,L);
 }
}
console.log('Actual source anchor pairs: '+total+'; repeated branch cases '+repeat+'; same-field distinct cases '+coincide+' (no cancellation).');
