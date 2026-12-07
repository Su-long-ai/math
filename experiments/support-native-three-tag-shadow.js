#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),md=(x,p)=>((x%p)+p)%p;
function inv(a,m){a=md(a,m);let b=m,u=1,v=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}return a===1?md(u,m):0;}
function audit(p,k0){
 const f=x=>x*x*x+k0*x,D=x=>3*x*x+k0;
 let live=0,nonzero1=0,nonzero2only=0,checked=0,fullTies=0,maximum=0;
 const bins=new Map(),full=new Map(), P=p*p;
 function keys(z,m){const [x,y,u,v]=z,h=md(x-y,m),k=md(u-v,m),h2=md(x-u,m),k2=md(y-v,m);
 const s=md(f(x)-f(y)-f(u)+f(v),m),g1=md(f(x)-f(y),m),g2=md(f(x)-f(u),m);
 return [s,g1,g2,md(k*inv(h,m),m),md(k2*inv(h2,m),m)];}
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
  const z=[x,y,u,v];
  if(new Set(z).size!==4||new Set(z.map(x=>md(f(x),p))).size!==4)continue;
  const dd=z.map(x=>inv(D(x),p));if(dd.some(a=>!a))continue;
  const a=keys(z,p);if(a[3]===1&&a[4]===1)continue;
  const key=a.slice(0,4).join(","),g=1+(bins.get(key)||0);bins.set(key,g);maximum=Math.max(maximum,g);
  const key2=a.join(",");
  if(full.has(key2)){
   const old=full.get(key2), q=md((z[0]-z[1])*inv(old[0]-old[1],p),p),b=md(z[0]-q*old[0],p);
   assert.ok(z.every((x,i)=>md(q*old[i]+b,p)===x));assert.equal(md(q*q*q,p),1);assert.equal(b,0);
   if(k0)assert.equal(q,1);fullTies++;
  }
  else full.set(key2,z);
  const R1=md(dd[2]-dd[3]-a[3]*(dd[0]-dd[1]),p),R2=md(dd[1]-dd[3]-a[4]*(dd[0]-dd[2]),p);
  assert.ok(R1||R2);live++;if(R1)nonzero1++;else nonzero2only++;
  if(live%127)continue;
  const index=R1?3:4, k=keys(z,P);
  for(let w=0;w<p;w++){
   const z1=z.map((x,i)=>x+p*md(w*dd[i],p));assert.ok(z1.every((x,i)=>md(f(x)-f(z[i]),P)===p*w));
   const K=keys(z1,P);
   assert.ok(K.slice(0,3).every((a,i)=>a===k[i]));
   assert.equal(K[index]===k[index],w===0);
   checked++;
  }
 }
 assert.ok(maximum<=81);return {p,kappa:k0,live,nonzero1,nonzero2only,checked,fullTies,maximum};
}
for(const p of [11,13,17,19,23,31])console.log(JSON.stringify([audit(p,0),audit(p,5)]));
