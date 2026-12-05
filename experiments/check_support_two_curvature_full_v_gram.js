#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fixtures=[
 [
  101,
  0,
  -1,
  [
   9,
   7,
   8,
   5
  ],
  [
   26,
   20,
   57,
   56
  ],
  "nonnative_shared_P"
 ],
 [
  101,
  0,
  -1,
  [
   9,
   7,
   8,
   5
  ],
  [
   33,
   25,
   49,
   46
  ],
  "shared_K"
 ],
 [
  101,
  0,
  -1,
  [
   9,
   7,
   8,
   5
  ],
  [
   170,
   168,
   57,
   24
  ],
  "shared_J"
 ],
 [
  101,
  0,
  -1,
  [
   14,
   7,
   21,
   19
  ],
  [
   105,
   95,
   67,
   8
  ],
  "shared_G"
 ],
 [
  101,
  0,
  -101,
  [
   3,
   1,
   7,
   6
  ],
  [
   36,
   10,
   124,
   123
  ],
  "native_shared_K"
 ],
 [
  101,
  0,
  -101,
  [
   3,
   1,
   7,
   6
  ],
  [
   132,
   126,
   85,
   68
  ],
  "native_shared_G"
 ],
 [
  101,
  0,
  -101,
  [
   6,
   1,
   7,
   3
  ],
  [
   27,
   22,
   21,
   5
  ],
  "native_shared_J"
 ],
 [
  103,
  7,
  -2,
  [
   12,
   9,
   10,
   3
  ],
  [
   47,
   29,
   65,
   58
  ],
  "nonpure_shared_K"
 ],
 [
  103,
  7,
  -2,
  [
   12,
   9,
   10,
   3
  ],
  [
   136,
   30,
   153,
   103
  ],
  "nonpure_shared_J"
 ],
 [
  103,
  7,
  -2,
  [
   12,
   9,
   10,
   3
  ],
  [
   146,
   27,
   193,
   160
  ],
  "nonpure_shared_G"
 ],
 [
  103,
  7,
  -2,
  [
   12,
   10,
   9,
   3
  ],
  [
   40,
   28,
   119,
   118
  ],
  "nonpure_shared_P"
 ]
];
for(const [p,k,t,E0,E1,tag] of fixtures) {
 const m=x=>(x%p+p)%p, f=x=>x*x*x+k*x, abs=x=>Math.min(m(x),m(-x));
 const chi=new Int8Array(p).fill(-1);chi[0]=0;
 const rt=Array.from({length:p},()=>[]),inv=new Int32Array(p);inv[1]=1;
 for(let x=0;x<p;x++){rt[m(x*x)].push(x);if(x)chi[m(x*x)]=1;}
 for(let x=2;x<p;x++)inv[x]=m(-Math.floor(p/x)*inv[p%x]);
 const row=([x,y,u,v])=>[m(x-y),m(u-v),m(f(x)-f(y))];
 const [J,K,G]=row(E0),[j,l,g0]=row(E1),P=m(J*K),P0=m(j*l),A=m(G-g0);
 const eq=P===P0;assert(G&&g0&&m(G-t)&&m(g0-t)&&m(G*j*j-g0*J*J));
 assert.equal(J===j,tag.endsWith('shared_J'));assert.equal(K===l,tag.endsWith('shared_K'));assert.equal(G===g0,tag.endsWith('shared_G'));
 assert.equal(eq,tag.endsWith('shared_P'));
 assert(t<0);assert.equal(!m(t),tag.startsWith('native_'));
 const all=[...E0,...E1];
 assert.equal(new Set(all.map(abs)).size,8);assert.equal(new Set(all.map(x=>abs(f(x)))).size,8);
 for(const E of [E0,E1])assert.equal(f(E[0])-f(E[1])-f(E[2])+f(E[3]),t);
 const Q=(x,y)=>m(x*x+x*y+y*y+k);
 const face=(x,y,u,v)=>{
   const N=m((x-y)*Q(u,v)-(u-v)*Q(x,y));
   const D=m((u-x)*Q(v,y)-(v-y)*Q(u,x));
   return m(m(f(u)-f(x))*N*inv[D]);
 };
 const vchi=(E,F)=>{
   const a=face(E[0],E[1],F[0],F[1]),b=face(E[2],E[3],F[2],F[3]);
   const v=face(...E),w=face(...F);
   return chi[m(m(a*b)*inv[v]*inv[w])];
 };
 const R=(r,s,j,k,P)=>m(m(r*s-P)*inv[m(r-j)]*inv[m(s-k)]);
 const H=(r,s,g,j,k,G,P)=>m((g-G)*R(r,s,j,k,P));
 if(tag.endsWith('shared_G')){
   let n=0,signed=0;
   const g=G;
   for(let r=1;r<p;r++)for(let s=1;s<p;s++){
     if(!m(r-J)||!m(r-j)||!m(s-K)||!m(s-l))continue;
     assert.equal(H(r,s,g,J,K,G,P),0);assert.equal(H(r,s,g,j,l,g0,P0),0);
     const x2=m(inv[3]*(g*inv[r]-k-inv[4]*m(r*r)));
     const y2=m(inv[3]*(m(g-t)*inv[s]-k-inv[4]*m(s*s)));
     for(const x of rt[x2])for(const y of rt[y2]){
       const F=[m(x+inv[2]*r),m(x-inv[2]*r),m(y+inv[2]*s),m(y-inv[2]*s)];
       assert.equal(m(f(F[0])-f(F[1])),g);
       assert.equal(m(f(F[2])-f(F[3])),m(g-t));
       const z=vchi(E0,F)*vchi(E1,F);if(z){signed+=z;n++;}
     }
   }
   assert(n>p*p/5);console.log(JSON.stringify({p,k,t,tag,axis:'same G',n,signed}));
 }
 for(const c of new Set([0,17,A,m(-A)])) {
   let n=0,in0=0,ties=0;
   const hsum=new Int32Array(p),hist=new Int32Array(p);
   for(let r=1;r<p;r++)for(let s=1;s<p;s++){
     const a=R(r,s,J,K,P),b=R(r,s,j,l,P0);if(!a||!b)continue;
     const rhs=m(a*G-b*g0-c), coeff=m(a-b);
     if(!coeff&&rhs)continue;
     if(!coeff)ties++;
     const gv=coeff?[m(rhs*inv[coeff])]:Array.from({length:p},(_,i)=>i);
     for(const g of gv){
       const h=m(a*(g-G)), h2=m(b*(g-g0));
       assert.equal(m(h2-h),c);
       if(!h||!h2)continue;
       const B=m(r-J)*m(s-K),B0=m(r-j)*m(s-l);
       const lft=m(A*m(r*s-P)*m(r*s-P0)+h*B*m(r*s-P0)-h2*B0*m(r*s-P));
       assert.equal(lft,0);
       const x2=m(inv[3]*(g*inv[r]-k-inv[4]*m(r*r)));
       const y2=m(inv[3]*(m(g-t)*inv[s]-k-inv[4]*m(s*s)));
       for(const x of rt[x2])for(const y of rt[y2]){
         const F=[m(x+inv[2]*r),m(x-inv[2]*r),m(y+inv[2]*s),m(y-inv[2]*s)];
         assert.equal(m(f(F[0])-f(F[1])),g);
         assert.equal(m(f(F[2])-f(F[3])),m(g-t));
         in0++;
         const p0=vchi(E0,F),p1=vchi(E1,F);
         if(!p0||!p1)continue;
         
         hsum[h]+=p0*p1;hist[h]++;n++;
       }
     }
   }

   const total=hsum.reduce((a,b)=>a+Math.abs(b),0);
   const max=Math.max(...hsum.map(Math.abs));
   assert(n>p*p/3&&total<25*p**1.5&&max<25*Math.sqrt(p));
   console.log(JSON.stringify({p,k,t,tag,eq,c,A,ties,in0,n,total,max}));
 }
}
console.log('PASS actual shared-gap/score/equal-product charts with and without p|t');
