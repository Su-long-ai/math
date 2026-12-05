#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fixtures=[
 [233,0,-233,[4,1,8,6],[5,3,11,10],[19,14,21,17],false,143],
 [257,7,-514,[8,3,19,18],[9,6,10,2],[32,20,33,22],false,82],
 [401,0,-802,[89,67,74,6],[110,95,78,5],[10,1,25,24],true,348],
];
for(const [p,k,t,E0,E1,actual,eq,expectedC] of fixtures) {
 const m=x=>(x%p+p)%p, f=x=>x*x*x+k*x, abs=x=>Math.min(m(x),m(-x));
 const chi=new Int8Array(p).fill(-1);chi[0]=0;
 const rt=Array.from({length:p},()=>[]),inv=new Int32Array(p);inv[1]=1;
 for(let x=0;x<p;x++){rt[m(x*x)].push(x);if(x)chi[m(x*x)]=1;}
 for(let x=2;x<p;x++)inv[x]=m(-Math.floor(p/x)*inv[p%x]);
 const row=([x,y,u,v])=>[m(x-y),m(u-v),m(f(x)-f(y))];
 const [J,K,G]=row(E0),[j,l,g0]=row(E1),P=m(J*K),P0=m(j*l),A=m(G-g0);
 assert.equal(eq,P===P0);assert(G&&g0&&A&&m(G*j*j-g0*J*J));
 assert(t<0&&t%p===0);
 const all=[...E0,...E1,...actual];
 assert.equal(new Set(all.map(abs)).size,12);assert.equal(new Set(all.map(x=>abs(f(x)))).size,12);
 for(const E of [E0,E1,actual])assert.equal(f(E[0])-f(E[1])-f(E[2])+f(E[3]),t);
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
 const trueH1=H(...row(actual),J,K,G,P),trueH2=H(...row(actual),j,l,g0,P0);
 assert(trueH1&&trueH2&&vchi(E0,actual)&&vchi(E1,actual));
 assert.equal(m(trueH2-trueH1),expectedC);
 if(eq) {
   let in0=0,n=0,signed=0,rows=0,maxRow=0;
   for(let r=1;r<p;r++){
     const s=m(P*inv[r]);if(!m(r-J)||!m(r-j)||!m(s-K)||!m(s-l))continue;
     let sum=0, count=0;
     for(let g=0;g<p;g++)if(g!==G&&g!==g0) {
       assert.equal(H(r,s,g,J,K,G,P),0);assert.equal(H(r,s,g,j,l,g0,P0),0);
       const x2=m(inv[3]*(g*inv[r]-k-inv[4]*m(r*r)));
       const y2=m(inv[3]*(g*inv[s]-k-inv[4]*m(s*s)));
       for(const x of rt[x2])for(const y of rt[y2]){
         in0++;
         const F=[m(x+inv[2]*r),m(x-inv[2]*r),m(y+inv[2]*s),m(y-inv[2]*s)];
         assert.equal(m(f(F[0])-f(F[1])),g);assert.equal(m(f(F[2])-f(F[3])),g);
         const z=vchi(E0,F)*vchi(E1,F);if(z){sum+=z;count++;}
       }
     }
     if(count)rows++;n+=count;signed+=sum;maxRow=Math.max(maxRow,Math.abs(sum));
   }
   assert(n>p*p/3&&maxRow<20*Math.sqrt(p));
   console.log(JSON.stringify({p,k,t,axis:'rs=P',in0,n,signed,rows,maxRow}));
 }
 for(const c of new Set([expectedC,0,A,m(-A)])) {
   let n=0,in0=0,ties=0,seen=false;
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
       const y2=m(inv[3]*(g*inv[s]-k-inv[4]*m(s*s)));
       for(const x of rt[x2])for(const y of rt[y2]){
         const F=[m(x+inv[2]*r),m(x-inv[2]*r),m(y+inv[2]*s),m(y-inv[2]*s)];
         assert.equal(m(f(F[0])-f(F[1])),g);
         assert.equal(m(f(F[2])-f(F[3])),g);
         in0++;
         const p0=vchi(E0,F),p1=vchi(E1,F);
         if(!p0||!p1)continue;
         if(F.every((x,i)=>x===m(actual[i])))seen=true;
         hsum[h]+=p0*p1;hist[h]++;n++;
       }
     }
   }
   if(c===expectedC)assert(seen);
   const total=hsum.reduce((a,b)=>a+Math.abs(b),0);
   const max=Math.max(...hsum.map(Math.abs));
   assert(n>p*p/3&&total<25*p**1.5&&max<25*Math.sqrt(p));
   console.log(JSON.stringify({p,k,t,eq,c,A,ties,in0,n,total,max,seen}));
 }
}
console.log('PASS actual p|t three full native V charts, shifted equal H including ±A, both products and equal rational multiplier pairs');
