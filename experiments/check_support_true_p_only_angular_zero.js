#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=47n,f=x=>x*x*x,m=x=>(x%p+p)%p;
const E=[[235n,1161n,874n,1070n],[19n,951n,517n,155n]];
const F=[[470n,174n,1109n,647n],[254n,11n,1692n,1565n]];
const all=[...E.flat(),...F.flat()];assert.equal(new Set(all).size,16);
const t=-994543030n;
assert(t!==0n&&m(t)===0n);
for(const [a,b,c,d] of [...E,...F]){
 assert.equal(f(a)-f(b)-f(c)+f(d),t);
 assert.equal(m((a-b)*(c-d)),29n);
 for(const x of [a,c]){
  const r=m(15n*x+28n),s=m(17n*f(x)+27n);
  assert(23n<=r&&r<32n&&23n<=s&&s<32n);
 }
 for(const x of [b,d]){
  const r=m(15n*x+28n),s=m(17n*f(x)+27n);
  assert(r<9n&&s<9n);
 }
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a;}
const rat=(a,b)=>{assert(b!==0n);if(b<0n){a=-a;b=-b;}const c=gcd(a,b);return[a/c,b/c];};
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
function sqrtround(x){if(x<2n)return x;let a=x,b=(x+1n)/2n;while(b<a){a=b;b=(a+x/a)/2n;}return a;}
const sq=x=>x>=0n&&sqrtround(x)**2n===x;
const units=x=>{assert(x!==0n);while(x%p===0n)x/=p;return m(x);};
const qchi=z=>{z=m(z);assert(z!==0n);for(let x=1n;x<p;x++)if(m(x*x)===z)return 1;return -1;};
const ang=x=>qchi(units(x[0]))*qchi(units(x[1]));
const inv=x=>{for(let y=1n;y<p;y++)if(m(x*y)===1n)return y;throw Error("nonunit");};
const Q=(x,y)=>x*x+x*y+y*y;
const phi=(x,y,u,v)=>{
 const N=(x-y)*Q(u,v)-(u-v)*Q(x,y);
 const D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
 assert(N!==0n&&D!==0n&&f(u)!==f(x));
 return rat((f(u)-f(x))*N,D);
};
function read(A,B) {
 const [x,y,u,v]=A,[X,Y,U,V]=B;
 const cube=[x,y,u,v,X,U,Y,V];
 const face=(a,b,c,h)=>{
    const i=h<<c,A0=1<<a,B0=1<<b;
    return phi(cube[i],cube[i|A0],cube[i|B0],cube[i|A0|B0]);};
 let three=[1n,1n];
 for(let a=0;a<3;a++){
   const b=(a+1)%3,c=(a+2)%3;
   const W=div(mul(face(a,c,b,0),face(a,c,b,1)),mul(face(a,b,c,0),face(a,b,c,1)));
   three=mul(three,W);
 }
 const Dy=f(U)-f(y),Du=f(Y)-f(u);
 const J=(f(v)-f(y))*(f(v)-f(u))*(f(U)-f(X))*(f(Y)-f(X));
 const q=div(three,[J*Dy*Du,1n]);
 assert(sq(q[0])&&sq(q[1]));
 const sign=ang(div(three,[J,1n]));
 assert.equal(sign,qchi(Dy*Du));
 const a0=x-y,b0=u-v,r=X-U,s=Y-V,g=f(x)-f(y),g0=f(X)-f(U);
 const H=m(m((g-g0)*(a0*b0-r*s))*inv((a0-r)*(b0-s)));
 assert(H!==0n);
 return[Number(H),sign,Number(m(f(y)+f(u))),Number(m(f(Y)+f(U)))];
}
const cert=E.map(a=>F.map(b=>read(a,b)));
assert.equal(JSON.stringify(cert.map(r=>r.map(x=>x[0]))),JSON.stringify([[29,29],[41,41]]));
assert.equal(JSON.stringify(cert.map(r=>r.map(x=>x[1]))),JSON.stringify([[-1,1],[1,-1]]));
for(const row of cert)assert.equal(row[0][1]+row[1][1],0);
console.log(JSON.stringify({p:47,t:String(t),cert}));
console.log('PASS 16 genuine positive disjoint roots, P/color/old-prime checks, all three literal unit-angle phases, every coherent frequency cancels on this 2x2 product');
