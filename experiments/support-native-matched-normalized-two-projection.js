#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(x,p)=>((x%p)+p)%p;
function units(p){const a=[];for(let x=1;x<p;x++)a.push(x);return a;}
function inverses(p){const z=new Int32Array(p);z[1]=1;for(let x=2;x<p;x++)z[x]=md(-Math.floor(p/x)*z[p%x],p);return z;}
function p1(G,R,S,c,p){const L0=md((R-1)*G,p),A=md(R*G,p),B=md(G-S,p),V=md(3*c*A-L0*(A+B),p);return md(V*V-L0*L0*A*B,p);}
function enumerate(p,K,S,c){
 const inv=inverses(p),Q=BigInt(p)*BigInt(p),f=x=>x*x*x+BigInt(K)*x;
 let clean=0,oldRaw=0,constantRatio=0,opposite=0,pairs=0;
 for(let r=0;r<p;r++)for(let t=0;t<p;t++){
  if(r===t)continue;
  const I=md(3*r*r+K,p),J0=md(3*t*t+K,p);
  if(!I||!J0)continue;
  const k=md(I*inv[J0],p),J=md(r*r*r-t*t*t+K*(r-t),p),dt=inv[md(r-t,p)];
  for(let a=1;a<p;a++){
   const G=md(a*I,p),b=md((G-S)*inv[J0],p);if(!b)continue;
   const R=md(b*inv[a],p),L=md((b-a)*dt,p);
   assert.equal(md((R*G)*inv[md(G-S,p)],p),k);
   if(R===1)constantRatio++;
   if(k===1&&r!==t){assert.equal(md(r+t,p),0);opposite++;}
   if(k===1||R===1)continue;
   if(!p1(G,R,S,c,p)&&md(J*L-c,p)===0){
    const x=BigInt(r)+Q*BigInt(a+1),y=BigInt(r)+Q,
          u=BigInt(t)+Q*BigInt(b+1),v=BigInt(t)+Q;
    assert.equal(new Set([x,y,u,v]).size,4);
    const s=f(x)-f(y)-f(u)+f(v);
    assert.equal(s%Q,0n);assert.equal(Number(md(s/Q,BigInt(p))),S);
    const numerator=y-v-(x-u);
    assert.equal(Number(md(numerator/Q,BigInt(p)))*dt%p,L);
    clean++;if(Number(md(J*L, p))===c)oldRaw++;
   }
   pairs++;
  }
 }
 return {p,kappa:K,clean,constantRatio,opposite,pairs};
}
for(const p of [17,31,47,61,83,101]){
 const z=enumerate(p,0,1,2),w=enumerate(p,5,1,2);
 assert.ok(z.clean>=Math.max(1,(p-10)*(p-1)));
 assert.ok(w.clean<20*p);
 assert.ok(w.constantRatio>p && w.opposite>p);
 console.log(JSON.stringify([z,w]));
}
