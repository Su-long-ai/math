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
const stats={physicalBadCodes:0,normalizedDirections:0,originReductions:0,maxPforDC:0,maxDirectionsforPC:0,actualTrio:null};
for(const p of [5,11,17,23,29,41,47]){
 const root=new Map(Array.from({length:p},(_,i)=>[md(i**3,p),i]));
 const toE=(x,y)=>{const s=md(x**3+y**3,p),z=root.get(s);if(!z)return null;
 const a=div(x,z,p),b=div(y,z,p),U=div(12,a+b,p),V=div(36*(a-b),a+b,p);
 assert.equal(md(V*V-U**3+432,p),0);return [U,V];};
 const evalP=(x,y,a,b)=>{const w=md(a**3+b**3,p);if(!w)return null;
 const L=div(3*(a*a*x+b*b*y),w,p),R=[md(x-L*a,p),md(y-L*b,p)];
 const S=toE(...R);if(!S)return null;
 const P=toE(x,y),C=Eadd(Eadd(P,P,p),S,p);
 return {C,R};};
 for(const g of [1,2,p-1]){
  const codes=new Map(),dC=new Map(),PC=new Map();
  const points=[];
  for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(x!==y&&x+y!==p&&md(x**3+y**3,p)===g){
   const h=md(x+y,p),Q=md(2*(x*x-x*y+y*y),p);assert.equal(div(2*g,Q,p),h);
   const m=(codes.get(Q)||0)+1;codes.set(Q,m);assert.ok(m<=2);stats.physicalBadCodes++;
   points.push([x,y]);
  }
  const dirs=Array.from({length:p},(_,i)=>[1,i]).concat([[0,1]]);
  for(const [x,y] of points)for(const [a,b] of dirs){
   const r=evalP(x,y,a,b);if(!r)continue;
   stats.normalizedDirections++;if(!r.C)stats.originReductions++;
   const A=a+','+b+':'+JSON.stringify(r.C),B=x+','+y+':'+JSON.stringify(r.C);
   dC.set(A,(dC.get(A)||0)+1);PC.set(B,(PC.get(B)||0)+1);
   assert.ok(dC.get(A)<=15);assert.ok(PC.get(B)<=3);
   stats.maxPforDC=Math.max(stats.maxPforDC,dC.get(A));stats.maxDirectionsforPC=Math.max(stats.maxDirectionsforPC,PC.get(B));
  }
 }
 if(p===23){
  const P=[1,71],Q=[24,2],t=P.reduce((s,x)=>s+x**3,0)-Q.reduce((s,x)=>s+x**3,0);
  assert.equal(t,344080);assert.equal(t%(17*23),0);assert.equal(md(P[0]-Q[0],p),0);assert.equal(md(P[1]-Q[1],p),0);
  const r=evalP(P[0],P[1],(P[0]-Q[0])/p,(P[1]-Q[1])/p);
  assert.ok(r);stats.actualTrio={P,Q,t,p:Rmod(p),Vieta:r.R,C:r.C};
 }
}
function Rmod(p){return p;}
console.log(JSON.stringify(stats));
