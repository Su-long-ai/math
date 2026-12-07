#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(x,m)=>((x%m)+m)%m;
const abs2=z=>z[0]*z[0]+z[1]*z[1];
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const e=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);
function fold(arr,f,W,beta) {
  const z=Array.from({length:W},()=>[0,0]);
  for(const [x,w] of arr)z[mod(x,W)]=sum(z[mod(x,W)],mul([w,0],e(beta*f(x))));
  return z;
}
function scoreHistogram(arr,f,W) {
  const g=new Map();
  for(const [x,wx] of arr)for(const [y,wy] of arr)
    if(mod(x-y,W)===0){const s=f(x)-f(y);g.set(s,(g.get(s)||0)+wx*wy);}
  const r=new Map();
  for(const [g1,w1] of g)for(const [g2,w2] of g)
    {const t=g1+g2;r.set(t,(r.get(t)||0)+w1*w2);}
  return r;
}
function D(arr,f,W,m){
 let d=0,off=0;for(const [t,c] of scoreHistogram(arr,f,W))if(mod(t,m)===0){d+=c*c;if(t)off+=c*c;}
 return [d,off];
}
let examples=0,samples=0;
for(const [U,V,m,kappa] of [[5,25,125,0],[5,35,70,0],[5,35,70,1],[1,13,39,1],[5,125,125,0],[7,49,147,4],[2,6,30,0]]) {
 const f=x=>x*x*x+kappa*x,L=V/U;
 const arr=Array.from({length:26},(_,i)=>[i+1,(i%4+1)/4]).filter(([x])=>kappa!==0||mod(x,5)!==0);
 ++examples;
 for(let j=0;j<10;++j){
   const x=(j+1)/(103*V);
   const gam=fold(arr,f,V,x),HV=gam.reduce((z,v)=>z+abs2(v),0);
   const u=[];
   for(let h=0;h<L;++h){
     let N=0;
     for(let r=0;r<U;++r){
       let z=[0,0];
       for(let b=0;b<L;++b)z=sum(z,mul(gam[r+U*b],e(h*(f(r+U*b)-f(r))/V)));
       N+=abs2(z);
     }
     u[h]=N/(L*HV);near(N,fold(arr,f,U,x+h/V).reduce((z,v)=>z+abs2(v),0));
   }
   near(u.reduce((s,v)=>s+v*v,0)*L*L*HV*HV,
     Array.from({length:L},(_,h)=>fold(arr,f,U,x+h/V).reduce((z,v)=>z+abs2(v),0)**2).reduce((a,b)=>a+b,0));
   for(let j0=0;j0<m/V;++j0){
     const yy=x+j0/m;
     const H=(w,b)=>fold(arr,f,w,b).reduce((z,v)=>z+abs2(v),0);
     function squareAlias(y){let z=0;for(let h=0;h<L;++h)z+=H(U,y+h/V)**2;return z/(L*H(V,y))**2;}
     let total=0;
     for(let r=0;r<V;++r)for(let v=0;v<V;++v)total+=H(U,x+r/V)**2*H(U,yy+(r+v)/V)**2;
     near(total,V*V*L*L*H(V,x)**2*H(V,yy)**2*squareAlias(x)*squareAlias(yy));
     ++samples;
   }
 }
 if(U===5&&V!==35)assert.ok(D(arr,f,U,m)[0]<=L*L*D(arr,f,V,m)[0]);
}
const f=x=>x**3;
const a=[1,4,31,9], b=[29,3,39,18], lag=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
assert.equal(new Set([...a,...b]).size,8);assert.equal(lag(a),-29125);assert.equal(lag(a),lag(b));
assert.equal(lag(a)%125,0);for(const Q of [a,b]){assert.equal(mod(Q[0]-Q[2],5),0);assert.equal(mod(Q[1]-Q[3],5),0);}
const A=Array.from({length:39},(_,i)=>[i+1,1]).filter(([x])=>x%5);
assert.ok(D(A,f,5,125)[1]>0); assert.equal(D(A,f,125,125)[1],0);
console.log('exact raw-lag refinement PASS:',examples,'nested moduli;',samples,'joint alias identities; true nonzero-lag failure beyond height.');
