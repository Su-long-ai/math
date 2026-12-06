#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let a=md(x,p),b=p,u=1,v=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1);return md(u,p);};
const div=(x,y,p)=>md(x*inv(y,p),p);
const Eadd=(A,B,p)=>{
 if(!A)return B;if(!B)return A;
 const [x,y]=A,[z,w]=B;if(x===z&&md(y+w,p)===0)return null;
 const l=(x===z)?div(3*x*x,2*y,p):div(w-y,z-x,p),X=md(l*l-x-z,p);
 return [X,md(l*(x-X)-y,p)];
};

const stats={nativeCases:0,unalignedInfinity:0,alignedInfinity:0,finiteBase:0,actual:null};
let maxFibre=0;
for(const p of [5,7,11,13,17,19,23,29,31,37]){
 const root=new Map(Array.from({length:p},(_,i)=>[md(i**3,p),i]));
 const toE=(x,y)=>{const s=md(x**3+y**3,p),zc=root.get(s);if(!zc)return null;
 const X=div(x,zc,p),Y=div(y,zc,p);return [div(12,X+Y,p),div(36*(X-Y),X+Y,p)];};
 const evalP=(x,y,alpha,beta,K,L)=>{
  x=md(x,p);y=md(y,p);
  const M=md(beta*x*x-alpha*y*y,p),A=md(K*beta-L*y*y,p),B=md(L*x*x-K*alpha,p);
  if(!M)return null;
  const a=div(A,M,p),b=div(B,M,p),w=md(a**3+b**3,p);
  assert.equal(md(alpha*a+beta*b,p),L);
  assert.equal(md(x*x*a+y*y*b,p),K);
  if(!w)return null;
  const J=div(3*(a*a*x+b*b*y),w,p),R=[md(x-J*a,p),md(y-J*b,p)];
  const W=md(A**3+B**3,p),T=md(A*A*x+B*B*y,p);
  assert.equal(md(R[0]*(y*W-3*B*T)-R[1]*(x*W-3*A*T),p),0);
  const R2=toE(...R);if(!R2)return null;
  const P=toE(x,y);return {R,a,b,C:Eadd(Eadd(P,P,p),R2,p)};
 };
 if(p%3===2){
  for(const G of [1,2,p-1]){
   const points=[];
   for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(md(x**3+y**3,p)===G)points.push([x,y]);
   for(const [alpha,beta] of [[1,1],[1,2],[2,1],[1,p-1],[0,1],[1,0]])for(let K=1;K<p;K++)for(let L=0;L<p;L++){
    const seen=new Map();
    for(const [x,y] of points){const o=evalP(x,y,alpha,beta,K,L);if(!o)continue;
      const key=JSON.stringify(o.C),n=(seen.get(key)||0)+1;seen.set(key,n);assert.ok(n<=27);maxFibre=Math.max(maxFibre,n);stats.nativeCases++;}
   }
  }
  if(p===23){
   const P=[1,71],Q=[24,2],t=P.reduce((u,z)=>u+z**3,0)-Q.reduce((u,z)=>u+z**3,0),K=div(t/p,3,p);
   const L=md((P[0]+P[1]-Q[0]-Q[1])/p,p),o=evalP(...P,1,1,K,L);
   assert.equal(o.a,md((P[0]-Q[0])/p,p));assert.equal(o.b,md((P[1]-Q[1])/p,p));
   assert.equal(JSON.stringify(o.C),'[11,18]');stats.actual={p,t,L,K,...o};
  }
 }
 const M=8;
 const ab=(a,b)=>a.map((z,i)=>md(z+b[i],p));
 const scale=(a,x)=>a.map(z=>md(z*x,p));
 const mul=(a,b)=>Array.from({length:M},(_,i)=>md(a.slice(0,i+1).reduce((u,x,j)=>u+x*b[i-j],0),p));
 const mon=(d,c)=>Array.from({length:M},(_,i)=>i===d?md(c,p):0);
 const order=(a)=>a.findIndex(Boolean);
 const evalPoly=(X,Y,Z,alpha,beta,K,L)=>{
  const X2=mul(X,X),Y2=mul(Y,Y),Z2=mul(Z,Z);
  const A=ab(scale(Z2,K*beta),scale(Y2,-L)),B=ab(scale(X2,L),scale(Z2,-K*alpha)),A2=mul(A,A),B2=mul(B,B);
  const W=ab(mul(A,A2),mul(B,B2)),T=ab(mul(A2,X),mul(B2,Y));
  return [ab(mul(X,W),scale(mul(A,T),-3)),ab(mul(Y,W),scale(mul(B,T),-3))];
 };
 for(const r of Array.from({length:p},(_,i)=>i).filter(z=>md(z**3+1,p)===0)){
  for(const G of [1,2,p-1])for(const [alpha,beta] of [[1,1],[1,2],[2,1],[1,p-1], [md(-r,p),1]] )
  for(const K of [1,2])for(const L of [1,2]){
   const Y=ab(ab(mon(0,r),mon(3,div(G,3*r*r,p))),mon(6,div(-G*G,9*r**5,p)));
   const [U,V]=evalPoly(mon(0,1),Y,mon(1,1),alpha,beta,K,L);
   if(md(alpha+beta*r,p)){
    assert.equal(order(U),2);assert.equal(order(V),2);
    assert.equal(order(ab(V,scale(U,-r))),4);stats.unalignedInfinity++;
   }else{
    assert.equal(order(U),3);assert.equal(order(V),3);stats.alignedInfinity++;
   }
  }
 }
 for(let x=1;x<p;x++)for(let y=1;y<p;y++){
  if(!md(x**3+y**3,p))continue;
  const X=ab(mon(0,x),mon(1,div(-y*y,x*x,p))),Y=ab(mon(0,y),mon(1,1)),Z=mon(0,1);
  const [U,V]=evalPoly(X,Y,Z,md(x*x,p),md(y*y,p),1,1);
  assert.equal(Math.min(order(U),order(V)),3);stats.finiteBase++;
 }
}
console.log(JSON.stringify({stats,maxFibre}));
