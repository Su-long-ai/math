#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(x,p)=>((x%p)+p)%p;
function inv(x,p){for(let i=1;i<p;i++)if(md(i*x,p)===1)return i;return null;}
const N=4097n,raw=[[13,29,17,26],[67,211,213,30],[81,106,116,54],[94,417,276,374]];
assert.equal(new Set(raw.flat()).size,16);
const U=raw.map(a=>{const [x,v,y,u]=a.map(BigInt),h=x-y,k=u-v,H=x*x+x*y+y*y,K=u*u+u*v+v*v;
 assert.equal(h*H-k*K,N);return k*H-h*K;});
const pz=(u,p)=>{let x=md(Number(u)*inv(Number(N),p),p),d=inv(x-1,p);assert.ok(d!==null);return md(x*(x+1)*d,p);};
const curve=(z,p)=>md(z*(z*z-6*z+1),p);
const lk=(z,w,p)=>md((z-w)**2*36-12*((z+w)*(z*w+1)-12*z*w)+(z*w-1)**2,p);
function order(p){
 const add=(P,Q)=>{if(!P)return Q;if(!Q)return P;
  const [x,y]=P,[z,w]=Q;if(x===z&&md(y+w,p)===0)return null;
  const m=x===z?md((3*x*x-12*x+1)*inv(12*y,p),p):md((w-y)*inv(z-x,p),p);
  const b=md(6*m*m+6-x-z,p);return [b,md(m*(x-b)-y,p)];};
 let P=[md(6,p),1],Q=P;
 for(let j=1;j<4*p;j++){if(!Q)return j;Q=add(P,Q);}throw new Error("order");
}
const K=(i,j,t)=>{let u=U[i],v=U[j];return N*N*(u-v)**2n*t*t-2n*N*(u+v)*(u*v-N*N)*t+(u*v+N*N)**2n;};
const val=(z,p)=>{let n=0;assert.ok(z!==0n);while(z%p===0n){n++;z/=p;}return n;};
const fixture=[];
for(const p of [13,19]){
 assert.equal(order(p),10);
 const vals=U.map(u=>pz(u,p)),V=[];
 assert.ok(vals.every(z=>curve(z,p)!==0));
 assert.equal(vals[0]===vals[1],p===13);
 assert.equal(vals[2]===vals[3],p===19);
 for(let i=0;i<2;i++)for(let j=2;j<4;j++){
  assert.equal(lk(vals[i],vals[j],p),0);
  const a=val(K(i,j,2n),BigInt(p)),b=val(K(i,j,3n),BigInt(p));assert.equal(Math.abs(a-b),1);
  V.push([a,b]);
 }
 fixture.push({p,vals,V});
}
let rows=0,pairs=0,edges=0;
for(const p of [11,13,17,19,29,31]){
 assert.ok(order(p)>4);
 const p2=p*p,sq=new Set(Array.from({length:p},(_,y)=>md(6*y*y,p)));
 const l=Array.from({length:p2},(_,z)=>z).filter(z=>curve(z,p)!==0&&sq.has(curve(z,p)));
 const nbr=l.map(a=>l.filter(b=>lk(a,b,p2)===0));rows+=l.length;
 for(let i=0;i<nbr.length;i++){
  assert.ok(nbr[i].length<=2);edges+=nbr[i].length;
  for(let j=i+1;j<nbr.length;j++){pairs++;assert.ok(nbr[i].filter(a=>nbr[j].includes(a)).length<=1);}
 }
}
console.log(JSON.stringify({fixture,nonbranchRowsModPrimeSquare:rows,distinctRowPairs:pairs,liveEdges:edges}));