#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const e=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const c=a=>[a[0],-a[1]],norm=a=>a[0]*a[0]+a[1]*a[1];
const inv=(a,p)=>Array.from({length:p},(_,i)=>i).find(i=>mod(a*i,p)===1);
const sum=(d,k,w)=>d.set(k,(d.get(k)||0)+w);
function masks(x,y,u,v,p,R){
  return (mod(x-y,p)===0&&mod(u-v,p)===0?1:0)|
         (mod(x-u,p)===0&&mod(y-v,p)===0?2:0)|
         (mod(x+v-R,p)===0&&mod(y+u-R,p)===0?4:0);
}
let local=0,readTwo=0,actual=0,lag=0,alias=0;
for(const [ps,a,b,cc] of [[[5,7],1,0,0],[[7,11],2,4,-1],[[5,7,11],1,2,4]]){
 const q=ps.reduce((a,b)=>a*b,1), f=x=>a*x**3+b*x*x+cc*x;
 const refs=ps.map(p=>mod(-2*b*inv(3*a,p),p));
 for(let i=0;i<ps.length;++i){const p=ps[i],R=refs[i];for(let x=0;x<p;++x)for(let y=0;y<p;++y)for(let u=0;u<p;++u)for(let v=0;v<p;++v){
  const lhs=mod(f(x)-f(y)-f(u)+f(v),p)===0&&mod(x-y-u+v,p)===0;
  assert.equal(lhs,!!masks(x,y,u,v,p,R));++local;
 }}
 const crt=ps.map(p=>q/p*inv(q/p,p));
 const z=Array.from({length:q},(_,i)=>e((i*i+3*i+19)/(q+2)).map(x=>x*((i*7+3)%11+1)/11));
 const H=z.reduce((t,x)=>t+norm(x),0);
 function term(vv){const [x,y,u,v]=vv.map(i=>z[mod(i,q)]);return mul(mul(x,c(y)),mul(c(u),v));}
 for(let code=0;code<3**ps.length;++code){
   let X=[0,0];
   function rec(k,V){if(k===ps.length){X=plus(X,term(V));return;}
    const p=ps[k],R=refs[k],k0=crt[k],A=Math.floor(code/3**k)%3;
    for(let l=0;l<p;++l)for(let r=0;r<p;++r){
      const g=A===0?[l,l,r,r]:A===1?[l,r,l,r]:[l,r,R-r,R-l];
      rec(k+1,V.map((u,i)=>u+k0*g[i]));
    }
   }
   rec(0,[0,0,0,0]);assert.ok(Math.sqrt(norm(X))<=H*H+1e-7);++readTwo;
 }
 const A=Array.from({length:14},(_,i)=>[i*3+i%5+1,(i%3+1)/3]);
 const h0=new Map(), dd=new Map(), r0=new Map(), hist=new Map();
 for(const [x,w] of A)for(const [y,w1] of A)for(const [u,w2] of A)for(const [v,w3] of A){
   const t=f(x)-f(y)-f(u)+f(v),h=mod(x-y-u+v,q),w0=w*w1*w2*w3;
   if(mod(t,q))continue;
   ++actual;
   if(h===0)sum(h0,t,w0);
   if(mod(x-u,q)===0&&mod(y-v,q)===0)sum(dd,t,w0);
   sum(r0,t,w0);
   if(!hist.has(t))hist.set(t,new Float64Array(q));hist.get(t)[h]+=w0;
 }
 for(const m of [q,2*q,q*q]){
  const d2=Array.from(dd).reduce((v,[t,r])=>v+(mod(t,m)?0:r*r),0);
  const o=Array.from(h0).reduce((v,[t,r])=>v+(mod(t,m)?0:r*r),0);
  const T=Array.from(r0).reduce((v,[t,r])=>v+(mod(t,m)?0:r*r),0);
  assert.ok(o>=d2-1e-7&&o<=9**ps.length*d2+1e-7);++lag;
  for(let h=0;h<q;++h){let c0=0;for(const [t,v] of hist)if(mod(t,m)===0)c0+=v[h]**2;assert.ok(c0<=16**ps.length*d2+1e-7);}
  for(const lim of [1,Math.min(...ps),Math.max(...ps)]) {
   let l=0,nlow=0;
   const gcd=(x,y)=>y===0?x:gcd(y,x%y);
   for(let s=0;s<q;++s){
     if(q/gcd(s,q)<=lim){++nlow;continue;}
     for(const [t,V] of hist)if(mod(t,m)===0){
       let c0=[0,0];for(let i=0;i<q;++i)if(V[i])c0=plus(c0,e(s*i/q).map(x=>x*V[i]));
       l+=norm(c0)/q;
     }
   }
   assert.ok(l+1e-7>=Math.max(0,Math.sqrt(d2)-nlow/q*Math.sqrt(T))**2);++alias;
  }
 }
}
console.log('actual h=0 raw-equivalence PASS:',local,'local quartet gates;',readTwo,'entangled CRT assignments;',actual,'true marked integer quartets;',lag,'exact old cut comparisons;',alias,'conductors.');
