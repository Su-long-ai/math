#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict"),p=23,m=x=>(x%p+p)%p;
const X=[32,36,-2,-43],k=4,score=X.reduce((a,x)=>a+x*x*x+4*x,0);
assert.equal(score,1);assert.equal(new Set(X.map(Math.abs)).size,4);
const dot=(x,y)=>m(x.reduce((a,z,i)=>a+z*y[i],0));
const g=X.map(x=>m(3*x*x+4)),q=(x,y)=>dot(X,x.map((a,i)=>m(a*y[i])));
const P=[9,1,16,0],A=[18,0,1,0],B=[9,0,0,1];
for(const v of [P,A,B])assert.equal(dot(g,v),0);
assert.equal(q(P,P),0);
assert.notEqual(m(P[1]*(A[2]*B[3]-A[3]*B[2])),0);
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return c};
const plus=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)+(b[i]||0)));
const trim=a=>{let z=a.slice();while(z.length&&!z[z.length-1])z.pop();return z};
const inv=x=>{for(let i=1;i<p;i++)if(m(i*x)===1)return i;throw Error("zero");};
const rem=(a,b)=>{let z=trim(a);while(z.length>=b.length){const i=z.length-b.length,c=m(z[z.length-1]*inv(b[b.length-1]));for(let j=0;j<b.length;j++)z[i+j]=m(z[i+j]-c*b[j]);z=trim(z);}return z};
const gcd=(a,b)=>b.length?gcd(b,rem(a,b)):a;
const wq=[q(B,B),m(2*q(A,B)),q(A,A)],pq=[q(P,B),q(P,A)];
const cubic=trim(P.reduce((f,_,i)=>{
 const n=plus(wq.map(x=>m(x*P[i])),mul([B[i],A[i]],pq).map(x=>m(-2*x)));
 return plus(f,mul(mul(n,n),n));
},[]));
assert.deepEqual(cubic,[14,8,3,22,14,13,15]);
const pow=(a,e)=>{let s=[1];while(e){if(e%2)s=rem(mul(s,a),cubic);e=Math.floor(e/2);if(e)a=rem(mul(a,a),cubic);}return s};
const frob=j=>trim(plus(pow([0,1],p**j),[0,p-1]));
const deg2=gcd(cubic,frob(2)).length-1,deg3=gcd(cubic,frob(3)).length-1;
assert.equal(deg2,0);assert.equal(deg3,0);assert.equal(frob(6).length,0);
for(const j of [1,2,3]){const S=X[0]+X[j],T=X.filter((_,i)=>i!==0&&i!==j).reduce((a,b)=>a+b,0);assert.notEqual(S*T*(4-S*S*S-T*T*T-16*(S+T)),0);}
console.log(JSON.stringify({X,k,score,p,cubic,deg2,deg3,frob6:frob(6)}));
