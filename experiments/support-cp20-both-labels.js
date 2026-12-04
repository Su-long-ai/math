#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function field(p,k=0){
 const m=x=>(x%p+p)%p, f=x=>m(x**3+k*x);
 function pw(x,e){let t=1;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)t=m(t*x);return t;}
 const div=(a,b)=>{assert(m(b));return m(m(a)*pw(b,p-2));};
 return {m,f,div,Q:(x,y)=>m(x*x+x*y+y*y+k)};
}
function basic(p,k){
 const {m,f,div}=field(p,k);
 const groups=new Map(); for(let a=0;a<p;a++)for(let b=a+1;b<p;b++){
   const C=m(f(a)+f(b)), l=groups.get(C)||[];l.push([a,b]);groups.set(C,l);
 }
 const gap=new Map(),affine=new Map();
 let N=0,curves=0,nonaffine=0,zero=0;
 for(const [C,B] of groups)for(const [a,b] of B)for(const [u,v] of B){
   if(new Set([a,b,u,v]).size!==4)continue;
   const s=[a,b].flatMap(x=>[u,v].map(y=>({r:m(x-y),D:m(f(x)-f(y))})));
   const J=s.map(x=>x.r).join(',');
   gap.set(J,(gap.get(J)||0)+1); assert(gap.get(J)<=2);
   const rr=[...new Set(s.map(z=>z.r))]; assert(rr.length>=3);
   const [x,y,z]=rr.slice(0,3);
   const vd=r=>m(s.find(k=>k.r===r).D*r);
   const Bxy=div(vd(x)-vd(y),x-y), Byz=div(vd(y)-vd(z),y-z);
   const c1=div(Bxy-Byz,x-z),c2=m(Bxy-c1*(x+y)), c3=m(vd(x)-c1*x*x-c2*x);
   const K=rr.map(r=>m(c1*r*r+c2*r+c3));
   if(!s.every(w=>m(w.D*w.r)===K[rr.indexOf(w.r)])){N++;continue;}
   curves++;
   if(c3){
     assert.equal(m(a+b),0);assert.equal(m(u+v),0);assert.equal(C,0);
     nonaffine++;zero++;
   }else{
     assert(c1&&c2);const h=[c1,c2,c3].join(',');
     affine.set(h,(affine.get(h)||0)+1);assert(affine.get(h)<=2);
   }
   N++;
 }
 return {p,k,N,curves,nonaffine,zero,affineProfiles:affine.size};
}
function cloneCheck(p,k){
 const {m,f,div}=field(p,k),ch=[];
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  const j=m(x-y),G=m(f(x)-f(y)); if(j&&G)ch.push({j,G,A:div(G,j*j),x,y});
 }
 let n=0;
 for(const which of ["G","A"]){
   const gg=new Map();for(const c of ch){const l=gg.get(c[which])||[];l.push(c);gg.set(c[which],l);}
   for(const [value,src] of gg)for(let a=0;a<48;a++)for(let b=a+1;b<52;b++){
    const t=ch[(37*a+31*b)%ch.length],u=ch[(31*a+101*b)%ch.length];if(t.j===u.j&&t.G===u.G)continue;
    if(which==="G"&&(value===t.G||value===u.G))continue;
    if(which==="A"&&(value===t.A||value===u.A))continue;
    const cc=new Map();
    for(const c of src){const j=c.j;if(j===t.j||j===u.j)continue;
      const J=m(div(t.j*(c.G-t.G),j-t.j)-div(u.j*(c.G-u.G),j-u.j));
      let mm=cc.get(J)||new Set();mm.add(j); cc.set(J,mm); assert(mm.size<=(which==="G"?2:3));
    }
    n++;
   }
 }
 return n;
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
const small=[basic(17,0),basic(23,2),basic(29,-3),basic(41,-4),basic(47,5),basic(53,8)];
assert(small.some(x=>x.affineProfiles>0&&x.k!==0));assert(small.some(x=>x.zero>0));
const large={p:30029,t:1681624,raw:[
 [12,148,10,116],[84,217,4,209],[27,207,77,189],[249,295,50,340],
 [164,415,314,351],[1,191,72,170],[130,318,231,273],[104,349,132,341],
 [40,379,288,307],[54,316,160,296],[45,319,111,309],[16,262,184,216]
]};
const twoPrime={"p":509,"t":3563,"raw":[[6,62,20,61],[8,24,5,22],[35,84,54,78],[52,104,13,108],[101,177,32,187],[190,498,382,421]],"otherP":173,"otherC":150};
const other=actual(twoPrime);
assert.equal(other.both,360); assert.equal(other.positive,360);
console.log(JSON.stringify({small,cloneTests:cloneCheck(29,-3),large:actual(large),other},null,2));
