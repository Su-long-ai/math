#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(x,p)=>((x%p)+p)%p;
const sh=(A,z)=>{const X=z*z+2n*A*z;return [X-A,X+A,-(X-A-z-1n),-(X+A+z-1n)];};
const calc=(b,k)=>{const s=b.reduce((a,x)=>a+x**3n+k*x,0n),l=b.reduce((a,x)=>a+x,0n),z=b.reduce((a,x)=>a+x*x,0n)+2n*k;
return {s,l,N:[1,2,3].map(i=>{const [j,r]=[1,2,3].filter(x=>x!==i);return s-l*(z-b[0]*b[i]-b[j]*b[r]);})};};
const A=(x,y,s,c)=>2n*(x+y)*(x*y-s*s)-c*s*(x-y)**2n;
const inv=(x,p)=>{let a=md(x,p),b=p,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1n);return md(u,p);};
const div=(x,y,p)=>md(x*inv(y,p),p);
const count={aliasedRows:0,cleanRows:0,crtCandidates:0,hit:0,penultimate:0,off:0,triangular:0};
for(const p of [11n,13n,17n,23n,31n]){
 const raw=Array.from({length:Number((p-1n)/2n)},(_,i)=>BigInt(i+1));
 const H=raw.filter((_,i)=>i%2===0),T=raw.filter((_,i)=>i%2!==0);
 for(const k of [0n,1n,-3n])for(const x of H)for(const u of H)for(const y of T)for(const v of T){
   const E=[x,v,-y,-u],{s,l,N}=calc(E,k);if(s%p)continue;
   assert.equal(new Set(E.map(a=>md(a,p))).size,4);
   if(l%p){count.cleanRows++;continue;}
   assert.equal(x,u);assert.equal(y,v);assert.ok(N.every(z=>z%p===0n));count.aliasedRows++;
 }
}
{
 const E=[1n,71n,-2n,-24n],{s,l,N}=calc(E,0n);
 assert.equal(s,344080n);assert.equal(l%23n,0n);assert.notEqual(l%17n,0n);assert.equal(s%391n,0n);
 assert.equal(E[0],md(-E[3],23n));
 const u17=new Set();
 for(let y=0n;y<17n;y++)for(let z=0n;z<17n;z++)for(let w=0n;w<17n;w++){
  const b=[E[0],y,z,w],r=calc(b,0n);
  if(r.s%17n||r.l%17n===0n||new Set(b).size!==4)continue;
  if(r.N.slice(0,2).every((a,i)=>(a-N[i])%17n===0n))u17.add(md(-w,17n).toString());
 }
 const dict=[1n,2n,24n,71n],cand=dict.filter(u=>u%23n===1n&&u17.has((u%17n).toString()));
 assert.equal(cand.length,1);assert.equal(cand[0],24n);count.crtCandidates+=cand.length;
}
for(const [p,a,k,z0,w0,ell] of [[61n,9n,0n,2n,4n,0],[61n,12n,-6n,2n,4n,0],[73n,30n,0n,2n,6n,1]]){
 const q=p*p,L=calc(sh(a,z0),k),R=calc(sh(a,w0),k);
 assert.equal(L.s,R.s);assert.equal(L.s%p,0n);
 const x=L.N[ell],y0=R.N[ell],j=md(y0-x,q),target=x+j;
 if(j%p===0n||x%p===0n||target%p===0n||(x+target)%p===0n||(x+2n*target)%p===0n)continue;
 const vals=[];
 for(let i=0n;i<p;i++)for(const ww of [w0+i*p,w0+1n+i*p]){
  const B=calc(sh(a,ww),k);assert.equal(B.s,L.s);
  const y=B.N[ell];if(!md(y,p)||!md(x+y,p))continue;
  vals.push(md(y,q));const delta=md(y-target,q);
  for(const c of [0n,-1n,1n]){
   const val=A(x,y,L.s,c),ref=A(x,target,L.s,c),C=div(val,ref,q);
   if(delta===0n){assert.equal(C,1n);count.hit++;}
   else if(delta%p===0n){
    const deriv=div(2n*x*(x+2n*target),ref,p);
    assert.notEqual(deriv,0n);assert.equal(C,md(1n+delta*deriv,q));assert.notEqual(C,1n);count.penultimate++;
   }else{count.off++;}
  }
 }
 const mass=new Map();for(const v of vals)mass.set(v.toString(),(mass.get(v.toString())||0)+1);
 const r=5n;
 let full=0,expanded=0;
 for(let w=0n;w<q;w++){
  let a=0;for(let i=0n;i<=r;i++)a+=mass.get(md(w+i,q).toString())||0;full+=a*a;
 }
 for(const x of vals)for(const y of vals){let d=md(y-x,q);if(d>q/2n)d-=q;
  if((d<0n?-d:d)<=r)expanded+=Number(r+1n-(d<0n?-d:d));}
 assert.equal(full,expanded);assert.ok(full*Number(q)>=Number(r+1n)**2*vals.length**2);count.triangular++;
}
assert.ok(count.hit>0&&count.penultimate>0&&count.off>0&&count.aliasedRows>0);
console.log(JSON.stringify(count));
