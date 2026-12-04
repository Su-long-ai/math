#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function field(p,k=0){
 const m=x=>(x%p+p)%p, f=x=>m(x**3+k*x);
 function pw(x,e){let t=1;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)t=m(t*x);return t;}
 const div=(a,b)=>{assert(m(b));return m(m(a)*pw(b,p-2));};
 return {m,f,div,Q:(x,y)=>m(x*x+x*y+y*y+k)};
}

function actual({p,t,raw,otherP=null,otherC=null}){
 const {m,f,div,Q}=field(p),g=([x,w,y,v])=>m(f(x)-f(y));
 const scores=raw.map(r=>r[0]**3+r[1]**3);
 assert.equal(t%p,0);assert(raw.every(([x,w,y,v])=>x**3+w**3-y**3-v**3===t));
 assert.equal(new Set(scores.map(m)).size,raw.length);
 if(otherP){
   assert(t%otherP!==0);assert(scores.every(c=>c%otherP===otherC));
   assert.equal(new Set(raw.flatMap(r=>r.flatMap(x=>[x%otherP,(-x%otherP+otherP)%otherP]))).size,8*raw.length);
   const old=field(otherP), oldSigned=raw.flatMap(r=>r.flatMap(x=>[old.f(x),old.m(-old.f(x))]));
   assert.equal(new Set(oldSigned).size,8*raw.length);
   assert(scores.every((_,i)=>(raw[i][2]**3+raw[i][3]**3)%otherP===old.m(otherC-t)));
 }
 assert.equal(new Set(raw.flatMap(r=>r.flatMap(x=>[m(x),m(-x)]))).size,8*raw.length);
 assert.equal(new Set(raw.flatMap(r=>r.flatMap(x=>[f(x),m(-f(x))]))).size,8*raw.length);
 const Ns=new Map();
 for (const x of raw.flat())for(const y of raw.flat()) if(x!==y){const z=m(f(x)-f(y));Ns.set(z,(Ns.get(z)||0)+1);}
 function options(c,outer,port){
   const result=new Array(4).fill(null), x=c[0],y=c[2+port],j=m(x-y),G=m(f(x)-f(y));
   for(let i=0;i<2;i++)for(let k=0;k<2;k++){
    const a=outer[i],b=outer[2+k],r=m(a-b),D=m(f(a)-f(b));
    const H=m(j-r),J=m(G-D),C=m(m(a-x)*Q(b,y)-m(b-y)*Q(a,x));
    const U=m(m(f(a)-f(x))*m(m(j*j)*Q(a,b)-G*r));
    if(!H||!J||!C||!U)continue;
    result[2*i+k]={a,b,z:div(r*J,H),theta:div(U,m(j*G)*C),j,G,r,D};
   }
   return result;
 }
 const take=(c,o,k,d)=>{const q=options(c,o,k);return q[d]||q.find(Boolean);};
 let best=null;
 for(let shift=0;shift<4;shift++){
  let walk=0,positive=0,both=0,check=0,weighted=0;
  const B=new Map();
  for(let c=0;c<raw.length;c++)for(let i=0;i<raw.length;i++)for(let j=0;j<raw.length;j++){
   if(new Set([c,i,j]).size!==3)continue;
   const l=take(raw[c],raw[i],0,(i+shift)%4),r=take(raw[c],raw[j],1,0);
   if(!l||!r)continue;
   const key=[l.a,r.a].join(','), L=B.get(key)||[];
   L.push({c,i,j,Z:m(r.z-l.z),V:div(r.theta,l.theta),w:1/(Ns.get(g(raw[c]))**2*Ns.get(g(raw[i]))*Ns.get(g(raw[j])))});
   B.set(key,L);walk++;
   for(let c2=0;c2<raw.length;c2++){
     if(new Set([c,c2,i]).size!==3)continue;
     const l2=options(raw[c2],raw[i],0).find(a=>a&&a.a===l.a&&a.b===l.b);
     if(!l2||l.j===l2.j)continue;
     const h=m(l.z-l2.z);
     const D=div(m(l.G*m(l2.j-l.r))-m(l2.G*m(l.j-l.r))-m(h*div(m(m(l.j-l.r)*m(l2.j-l.r)),l.r)),l2.j-l.j);
     assert.equal(D,l.D);check++;
   }
  }
  for(const L of B.values())for(const a of L)for(const b of L){
   assert(a.i===b.i&&a.j===b.j);if(a.c===b.c)continue;
   assert.equal(new Set([a.i,a.j,a.c,b.c]).size,4);positive++;
   if(a.Z===b.Z||a.V===b.V)continue;
   both++;weighted+=a.w*b.w;
  }
  if(best===null||both>best.both)best={shift,walk,positive,both,check,weighted};
 }
 assert(best.both>0&&best.weighted>0);
 return {p,t,otherP,otherC,N:raw.length,...best};
}

function projectivities(p,k){
 const {m,div,Q}=field(p,k);let num=0,nonidentity=0;
 for(let z=0;z<4;z++){
  const v=[0,0,0,0];v[z]=1;
  function step(i){
   if(i===4){
    const [a,b,c,d]=v,det=m(a*d-b*c);if(!det)return;
    const u=m(3*a*a+k*c*c-3*det),w=m(6*a*b+2*k*c*d),t=m(3*b*b+k*d*d-k*det);
    if(u||w||t)return;
    num++;
    if(m(b)===0&&m(c)===0&&a===d)return;
    assert(c);nonidentity++;
    const a0=div(-d,c),beta=div(a,c),res=new Set();
    for(let x=0;x<p;x++){
     if(x===a0||m(3*x*x+k)===0)continue;
     const y=div(a*x+b,c*x+d);
     res.add(m((y-beta)*Q(a0,x)));
    }
    assert(res.size>1);
    return;
   }
   for(let u=0;u<p;u++){v[i]=u;step(i+1);}
  }
  step(z+1);
 }
 assert.equal(nonidentity,num-1);
 if(k===0)assert.equal(num,p);
 else {
   const split=Array.from({length:p},(_,x)=>x).some(x=>m(3*x*x+k)===0);
   assert.equal(num,split?p-1:p+1);
 }
 return {p,k,num,nonidentity};
}
function splitLeading(p,k){
 const {m,f}=field(p,k),lambda=Array.from({length:p-2},(_,i)=>i+2).find(x=>m(x**3)===1);
 assert(lambda&&k);
 for(let x=1;x<p;x++){
  const y=m(lambda*x),z=m(lambda*lambda*x);
  assert(new Set([x,y,z]).size===3);
  assert.equal(m(f(x)-f(y)-k*(x-y)),0);
  assert.equal(m(f(x)-f(z)-k*(x-z)),0);
  assert.equal(m(f(y)+f(z)-f(x)),m(x**3-2*k*x));
 }
 let n=0;for(let a=0;a<p;a++)for(let b=0;b<p;b++)if([0,1,2,3].every(x=>f(m(a*x+b))===m(x**3-2*k*x)))n++;
 assert.equal(n,0);return {p,k,lambda,possibleAffineFourthRoot:n};
}
const splitBook={"p":421,"otherP":131,"t":20629,"raw":[[22,213,155,181],[51,73,20,79],[163,395,9,404],[185,354,257,323],[214,293,66,326],[279,283,269,292]],"otherC":26};
const actualSplit=actual(splitBook);
assert.equal(actualSplit.N,6);assert.equal(actualSplit.p%3,1);
console.log(JSON.stringify({splitBook:actualSplit,ODE:[projectivities(31,0),projectivities(31,3),projectivities(43,-3),projectivities(47,0),projectivities(47,3)],splitLeading:splitLeading(31,-3)},null,2));
