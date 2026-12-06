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

const stats={nativeDigitCases:0,finiteBaseExpansions:0,infinityExpansions:0,actual:null};
let maxFibre=0;
for(const p of [5,11,17,23,29,41,47]){
 const root=new Map(Array.from({length:p},(_,i)=>[md(i**3,p),i]));
 const toE=(x,y)=>{const s=md(x**3+y**3,p),zc=root.get(s);if(!zc)return null;
 const X=div(x,zc,p),Y=div(y,zc,p);return [div(12,X+Y,p),div(36*(X-Y),X+Y,p)];};
 const calc=(x,y,a,K)=>{
  x=md(x,p);y=md(y,p);const L=md(K-a*x*x,p),b=div(L,y*y,p),w=md(a**3+b**3,p),Y3=md(y**3,p),Y4=md(Y3*y,p),Y6=md(Y3*Y3,p);
  const A=md(x*(L**3-2*a**3*Y6)-3*a*L*L*Y3,p),
        B=md(y*(a**3*Y6-2*L**3)-3*a*a*L*Y4*x,p);
  if(!w){assert.ok(A||B);return null;}
  const g=div(3*(a*a*x+b*b*y),w,p),R=[md(x-g*a,p),md(y-g*b,p)];
  assert.equal(md(R[0]*B-R[1]*A,p),0);assert.ok(A||B);
  const P=toE(x,y),Q=toE(...R);if(!Q)return null;
  return {a,b,K,R,C:Eadd(Eadd(P,P,p),Q,p)};
 };
 for(const G of [1,2,p-1]){
   const points=[];
   for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(md(x**3+y**3,p)===G)points.push([x,y]);
   for(let K=1;K<p;K++)for(let a=0;a<p;a++){
    const seen=new Map();
    for(const [x,y] of points){const o=calc(x,y,a,K);if(!o)continue;
     const key=JSON.stringify(o.C),m=(seen.get(key)||0)+1;seen.set(key,m);assert.ok(m<=27);stats.nativeDigitCases++;maxFibre=Math.max(maxFibre,m);}
   }
   const M=8;
   const ab=(a,b)=>a.map((x,i)=>md(x+b[i],p));
   const scale=(a,x)=>a.map(z=>md(z*x,p));
   const mul=(a,b)=>Array.from({length:M},(_,i)=>md(a.slice(0,i+1).reduce((u,x,j)=>u+x*b[i-j],0),p));
   const mon=(d,c)=>Array.from({length:M},(_,i)=>i===d?md(c,p):0);
   const pol=(X,Y,L,a)=>{
    const Y2=mul(Y,Y),Y3=mul(Y,Y2),Y4=mul(Y2,Y2),Y6=mul(Y3,Y3),L2=mul(L,L),L3=mul(L,L2);
    return [ab(mul(X,ab(L3,scale(Y6,-2*a**3))),scale(mul(L2,Y3),-3*a)),
            ab(mul(Y,ab(scale(Y6,a**3),scale(L3,-2))),scale(mul(mul(L,Y4),X),-3*a*a))];
   };
   for(let a=1;a<p;a++)for(let K=1;K<p;K++){
    const X=mon(0,1),Y3=ab(mon(0,-1),mon(3,G)),L=ab(mon(0,-a),mon(2,K)),L3=mul(mul(L,L),L),Y6=mul(Y3,Y3);
    const Ai=ab(ab(L3,scale(Y6,-2*a**3)),scale(mul(mul(L,L),Y3),-3*a));
    const Bi=ab(ab(scale(Y6,a**3),scale(L3,-2)),scale(mul(L,Y3),-3*a*a));
    assert.equal(Ai[0],0);assert.equal(Bi[0],0);assert.equal(Ai[2],md(-3*a*a*K,p));assert.equal(Bi[2],md(-3*a*a*K,p));
    stats.infinityExpansions++;
    const v=root.get(G);
    if(md(a*v*v-K,p)===0){
       const xx=ab(ab(mon(0,v),mon(3,div(-1,3*v*v,p))),mon(6,div(-1,9*v**5,p)));
       const L=ab(mon(0,K),scale(mul(xx,xx),-a));
       const [A,B]=pol(xx,mon(1,1),L,a);
       assert.equal(A.slice(0,6).some(Boolean),false);assert.equal(B.slice(0,6).some(Boolean),false);
       assert.equal(A[6],md(-2*a**3*v,p));assert.notEqual(A[6],0);stats.finiteBaseExpansions++;
    }
   }
 }
 if(p===23){
   const P=[1,71],Q=[24,2],t=P.reduce((s,x)=>s+x**3,0)-Q.reduce((s,x)=>s+x**3,0);
   const o=calc(...P,md((P[0]-Q[0])/p,p),div(t/p,3,p));
   assert.equal(o.b,md((P[1]-Q[1])/p,p));
   assert.equal(JSON.stringify(o.C),'[11,18]');stats.actual={P,Q,t,...o};
 }
}
console.log(JSON.stringify({stats,maxFibre}));
