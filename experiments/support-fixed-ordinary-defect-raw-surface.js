#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const kap=0;
const f=x=>x**3+kap*x;
const row=(x,w,y,z)=>{
 const t=f(x)+f(w)-f(y)-f(z),d=x+w-y-z,s=y+z,u=x-y,v=x-z,C3=d**3+4*kap*d-4*t;
 assert.equal(12*s*u*v+3*d*(s-u-v+d)**2+C3,0);
 const sp=u+v,sm=u-v,up=s+v,um=s-v;
 assert.equal(3*((s+d)*(sp-d)**2-s*sm**2+d*s*(s+d))+C3,0);
 assert.equal(3*(u*up**2+(d-u)*(um+d)**2-d*u*(d-u))+C3,0);
 const E=[C3+3*d*s*(s+d),C3-3*d*u*(d-u),C3-3*d*v*(d-v)];
 return {x,w,y,z,t,d,s,u,v,E};
};
const a=row(201,199,48,52),b=row(73,137,65,139),d0=row(1,8,4,5);
assert.equal(a.E[0],0);assert.equal(a.t,15750000);
assert.equal(b.E[1],0);assert.equal(b.t,126);
assert.equal(b.u*(b.x+b.y)**2+(b.d-b.u)*(b.w+b.z)**2,0);
assert.equal(d0.d,0);assert(d0.t!==0&&d0.E.every(v=>v!==0));
const map=new Map();let checks=0,paid=0;
const N=17;
for(let x=1;x<=N;x++)for(let w=1;w<=N;w++)
for(let y=1;y<=N;y++)for(let z=1;z<=N;z++){
 if(new Set([x,w,y,z]).size!==4)continue;
 const r=row(x,w,y,z);checks++;
 if(r.t===0)continue;
 if(r.E.some(v=>v===0)){paid++;continue;}
 if(!map.has(r.t))map.set(r.t,[]);
 map.get(r.t).push(r);
}
const levels=[...map.entries()].sort((a,b)=>b[1].length-a[1].length);
const [t,X]=levels[0],[t2,Y]=levels[3],hist=new Map();
for(const a of X)for(const b of Y){
 const k=a.d-b.d,u=[a.x-b.x,a.y-b.y,a.z-b.z];
 const w=a.w-b.w;
 assert.equal(w,k-u[0]+u[1]+u[2]);
 const code=[...u,k].join(",");
 hist.set(code,(hist.get(code)||0)+1);
}
const bins=new Map();
let mixE=0;
for(const [code,v] of hist){const k=Number(code.split(",")[3]);bins.set(k,(bins.get(k)||0)+v*v);mixE+=v*v;}
assert.equal(mixE,[...bins.values()].reduce((a,b)=>a+b,0));
const ms=Z=>{const m=new Map();for(const z of Z)m.set(z.d,(m.get(z.d)||0)+1);return m;};
const mx=ms(X),my=ms(Y);let mixedUpper=0;
for(const k of bins.keys()){
 let bnd=0;
 for(const [d,m] of my) bnd+=Math.sqrt(m*(mx.get(d+k)||0));
 mixedUpper+=bnd*bnd;
}
const localE=Z=>{
 const strat=new Map(),E=new Map();
 for(const a of Z){ if(!strat.has(a.d))strat.set(a.d,[]);strat.get(a.d).push(a);}
 for(const [d,B] of strat){
  const h=new Map();for(const a of B)for(const b of B){
    const key=[a.x-b.x,a.w-b.w,a.y-b.y,a.z-b.z].join(",");
    h.set(key,(h.get(key)||0)+1);
  } E.set(d,[...h.values()].reduce((s,a)=>s+a*a,0));
 } return E;
};
const ex=localE(X),ey=localE(Y);
for(const [k,Ek] of bins){
 let ub=0;for(const [d,g] of ey)ub+=((ex.get(d+k)||0)*g)**0.25;
 assert(Ek<=ub*ub+1e-9);
}
console.log({checks,paidLineRows:paid,levels:[t,t2],widths:[X.length,Y.length],mixE,retainedDefectShifts:bins.size,mixedUpper});
