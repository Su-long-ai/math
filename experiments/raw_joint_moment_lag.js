#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),mod=(a,p)=>((a%p)+p)%p;
const inv=(a,p)=>Array.from({length:p},(_,i)=>i).find(i=>mod(a*i,p)===1);
const gcd=(a,b)=>!b?Math.abs(a):gcd(b,a%b);
const hit=(a,b,c,d,q)=>(mod(a-b,q)===0&&mod(c-d,q)===0)||(mod(a-c,q)===0&&mod(b-d,q)===0);
const z= (M,a,b,c,d)=>{const h=mod(a-b-c+d,M),g=mod(a*a-b*b-c*c+d*d,M);return h+g===0;};
let cubes=0,lifts=0,conds=0,rows=0;
for(const p of [5,7,11])for(let a=0;a<p;++a)for(let b=0;b<p;++b)for(let c=0;c<p;++c)for(let d=0;d<p;++d){
 assert.equal(hit(a,b,c,d,p),z(p,a,b,c,d));++cubes;
}
for(const p of [5,7,11]){
 const Q=p*p;for(let a=0;a<Q;++a)for(let d=0;d<Q;++d)if(mod(a-d,p)!==0)for(let b=0;b<Q;++b){
   const c=mod(a+d-b,Q);assert.equal(hit(a,b,c,d,Q),z(Q,a,b,c,d));++lifts;
 }
}
assert.ok(z(25,1+5,1,1,1-5));assert.ok(!hit(1+5,1,1,1-5,25));
for(const [p,t,roots] of [[11,-275275,[2,67,1,51,24,34,100,95]],[13,-198406,[2,64,1,48,41,51,79,74]]]){
 const [x,y,X,Y,u,v,U,V]=roots;
 const f=x=>x**3;
 assert.equal(new Set(roots).size,8);
 assert.equal(f(x)-f(y)-f(u)+f(v),t);
 assert.equal(f(X)-f(Y)-f(U)+f(V),t);
 assert.equal(mod(t,p*p),0);
 const [h,g]=[(x-y-u+v)/p,(x*x-y*y-u*u+v*v)/p], [H,G]=[(X-Y-U+V)/p,(X*X-Y*Y-U*U+V*V)/p];
 const l=(x,y)=>mod(2*x*y*inv(x+y,p),p),a=l(x,y),b=l(X,Y);
 assert.ok(a!==b);
 assert.equal(mod(g-a*h,p),0);assert.equal(mod(G-b*H,p),0);
 const hh=mod((g-G-b*(h-H))*inv(a-b,p),p),HH=mod(hh-h+H,p);
 assert.equal(hh,mod(h,p));assert.equal(HH,mod(H,p));
 for(const [xx,yy,uu,vv,H0] of [[x,y,u,v,hh],[X,Y,U,V,HH]]){
   const A=mod(3*xx*xx,p),B=mod(3*yy*yy,p),b0=mod(-A*H0*inv(A-B,p),p),a0=mod(H0+b0,p);
   assert.equal(mod(xx-p*a0-uu,p*p),0);assert.equal(mod(yy-p*b0-vv,p*p),0);
 }
 ++rows;
}
for(const Q of [5,7,35]){
 const A=Array.from({length:9},(_,i)=>[i+1+i%3/2*2,(i%3+1)/3]).filter(([x],i,S)=>S.findIndex(([a])=>a===x)===i);
 const T=new Map(), D=new Map(), f=x=>x**3+2*x*x+x;
 for(const [x,a] of A)for(const [y,b] of A)for(const [u,c] of A)for(const [v,d] of A){
   const t=f(x)-f(y)-f(u)+f(v);if(t%Q)continue;const w=a*b*c*d;
   let L=T.get(t);if(!L){L=new Map();T.set(t,L);}
   const h=mod(x-y-u+v,Q),g=mod(x*x-y*y-u*u+v*v,Q),s=h*Q+g;L.set(s,(L.get(s)||0)+w);
   if(mod(x-u,Q)===0&&mod(y-v,Q)===0)D.set(t,(D.get(t)||0)+w);
 }
 const NS=x=>Array.from({length:Q},(_,i)=>i).filter(i=>Q/gcd(Q,i)<=x).length;
 for(const m of [Q,2*Q]){
   let mass=0,d=0,j=0;const L=[...T].filter(([t])=>!mod(t,m));
   for(const [t,h] of L){let s=0;for(const w of h.values())s+=w;mass+=s*s;d+=(D.get(t)||0)**2;j+=(h.get(0)||0)**2;}
   assert.ok(d<=j+1e-7&&j<=16*d+1e-7);
   for(const K of [1,2]){
     let norm=0;
     for(let s=0;s<Q;++s)if(Q/gcd(Q,s)>K)for(let r=0;r<Q;++r)if(Q/gcd(Q,r)>K){
       for(const [t,H] of L){let x=0,y=0;for(const [i,w] of H){const theta=2*Math.PI*mod(Math.floor(i/Q)*s+mod(i,Q)*r,Q)/Q;x+=w*Math.cos(theta);y+=w*Math.sin(theta);}norm+=(x*x+y*y)/(Q*Q);}
     }
     assert.ok(norm+1e-7>=Math.max(0,Math.sqrt(d)-2*NS(K)/Q*Math.sqrt(mass))**2);++conds;
   }
 }
}
console.log('true two-moment high-D receiver PASS:',cubes,'field gates;',lifts,'regular prime-power lifts;',rows,'private real decoders;',conds,'joint conductor norms.');

let translations=0,resultants=0,jointbanks=0;
for(const Q of [5,7,35]) {
 const a=2,b=4,c=-3, f=x=>a*x**3+b*x*x+c*x;
 const rho=3*a,dy=3*a+2*b,dy2=12*a+4*b;
 let count=0;
 for(let eta=0;eta<Q;++eta)for(let nu=0;nu<Q;++nu){
   const s=mod(dy*eta+dy2*nu,Q),r=mod(rho*eta+2*rho*nu,Q);
   const z0=2,z1=9,z2=5,z3=4;
   const t=f(z0)-f(z1)-f(z2)+f(z3),t1=f(z0+1)-f(z1+1)-f(z2+1)+f(z3+1),t2=f(z0+2)-f(z1+2)-f(z2+2)+f(z3+2);
   const h=z0-z1-z2+z3,g=z0*z0-z1*z1-z2*z2+z3*z3;
   assert.equal(mod(s*h+r*g,Q),mod(eta*(t1-t)+nu*(t2-t),Q));++translations;
   if(gcd(eta*nu,Q)===Q)++count;
 }
 assert.ok(count<=4*Q);++jointbanks;
}
for(const [p,t,roots] of [[11,-275275,[2,67,1,51,24,34,100,95]],[13,-198406,[2,64,1,48,41,51,79,74]]]){
 const [x,y,X,Y,u,v,U,V]=roots;
 for(const [x0,y0,u0,v0] of [[x,y,u,v],[X,Y,U,V]]){
   const h=x0-y0-u0+v0,g=x0*x0-y0*y0-u0*u0+v0*v0,K=(x0-y0)*(x0-u0)*(v0-y0)*(v0-u0);
   assert.equal(12*K,h**4+3*g*g-4*h*t);
   assert.equal(mod(K,p*p),0);assert.equal(mod(K/(p*p),p),mod((g/p)**2*inv(4,p),p));++resultants;
 }
}
console.log('true translated cubic coordinates PASS:',translations,'modular gauges;',jointbanks,'banks;',resultants,'private resultant angular checks.');
