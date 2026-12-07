#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const g=(a,b)=>b===0?Math.abs(a):g(b,a%b);
function inv(a,p){for(let i=1;i<p;++i)if(mod(a*i,p)===1)return i;return 0;}
let tested=0,axes=0,grid=0,gauss=0;
for(const p of [5,7,11,13]){
 const degree=new Map(),rev=new Map(),hist=new Float64Array(p), f=x=>mod(x**3,p);
 for(let a=0;a<p;++a)for(let b=0;b<p;++b)for(let c=0;c<p;++c)for(let d=0;d<p;++d){
  const D=mod((a-c)*(b-d),p),J=mod(a*b-c*d,p);
  if(!D||!J)continue;
  for(let delta=1;delta<p;++delta){
   const h=mod(delta*J*inv(D,p),p), lam=mod(J*inv(delta,p),p),key=[delta,h,lam];
   assert.equal(mod(c*d-a*b+lam*delta,p),0);
   assert.equal(mod(b*c+a*d-a*b-c*d+lam*delta*delta*inv(h,p),p),0);
   if(!a&&!b){assert.equal(h,mod(-delta,p));assert.ok(c*d);++axes;}
   else if(!c&&!d){assert.equal(h,delta);assert.ok(a*b);++axes;}
   else {
    const u=[...key,a,b].join(','),v=[...key,c,d].join(',');
    const nu=(degree.get(u)||0)+1,nv=(rev.get(v)||0)+1;
    assert.ok(nu<=2);assert.ok(nv<=2);degree.set(u,nu);rev.set(v,nv);
   }
   if(lam===1)hist[h]+=((a+2*b+c+d)%7+1)/7;
   ++tested;
  }
 }
 const W=hist.reduce((a,b)=>a+b,0), pchi=h=>{for(let i=1;i<p;++i)if(mod(i*i,p)===h)return 1;return -1;};
 let abs=0,square=0;
 for(let x=0;x<p;++x){
  let re=0,im=0;for(let h=1;h<p;++h){const theta=2*Math.PI*x*h/p;re+=hist[h]*pchi(h)*Math.cos(theta);im+=hist[h]*pchi(h)*Math.sin(theta);}
  if(x)abs+=Math.hypot(re,im);square+=re*re+im*im;
 }
 assert.ok(abs+1e-7>=Math.sqrt(p)*W);
 assert.ok(Math.abs(square/p-hist.reduce((a,b)=>a+b*b,0))<1e-7*Math.max(1,square/p));++gauss;
 if(p%3===2){
  const C=Array.from({length:p},()=>[]);
  for(let x=1;x<p;++x)for(let y=1;y<p;++y)C[mod(f(x)-f(y),p)].push(mod(x-y,p));
  const L=new Int32Array(p);
  for(let z=1;z<p;++z)for(let zz=1;zz<p;++zz)if(z!==zz)for(const a of C[z])for(const b of C[z])for(const c of C[zz])for(const d of C[zz]){
   const den=mod((a-c)*(b-d),p), J=mod(a*b-c*d,p);
   if(den&&J)L[mod(J*inv(z-zz,p),p)]++;
  }
  assert.ok(Math.max(...L)>0);grid+=L.reduce((a,b)=>a+b,0);
 }
}
console.log('literal cross-lag projective forecast PASS:',tested,'live gap fibres;',axes,'axis cases;',grid,'native pure unit residue tuples;',gauss,'complete Gauss comparisons.');
