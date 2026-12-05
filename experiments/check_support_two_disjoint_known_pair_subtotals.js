#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const cases=[{"k":0,"S":-46584,"X":[[2,4,36],[9,71,74],[11,54,59],[15,17,38]],"Y":[1,5,37,3,46],"p":673},{"k":1,"S":-98018,"X":[[1,18,47],[6,37,53],[16,80,85],[26,43,58]],"Y":[2,5,65,48,64],"p":467},{"k":7,"S":-10352,"X":[[5,15,24],[8,11,23],[25,65,67],[28,44,49]],"Y":[1,3,9,16,19],"p":739}];
for(const {k,S,X,Y,p} of cases){
 const f=x=>x*x*x+k*x,m=x=>(x%p+p)%p;
 const T=X.map(([a,b,c])=>[f(a),f(b),-f(c)]);
 const yy=[f(Y[0]),f(Y[1]),f(Y[2]),-f(Y[3]),-f(Y[4])];
 assert.equal(yy.reduce((a,b)=>a+b,0),S);
 const sig0=yy[0]+yy[1],sig1=yy[2]+yy[3],all=T.flat();
 const c=T.map(row=>{assert.equal(row.reduce((a,b)=>a+b,0),S);return row.map((v,j)=>{
  const sum=row.reduce((a,b,i)=>a+(i===j?0:b),0);assert.equal(sum,S-v);
  assert.equal([yy[0],yy[1],...row.filter((_,i)=>i!==j)].reduce((a,b)=>a+b,0),sig0+sum);
  assert.equal([yy[2],yy[3],...row.filter((_,i)=>i!==j)].reduce((a,b)=>a+b,0),sig1+sum);
  return sum;
 });});
 const dif=[];for(let i=0;i<all.length;i++)for(let j=0;j<all.length;j++)if(i!==j)dif.push(m(all[i]-all[j]));
 assert.equal(new Set(dif).size,132);assert(!dif.includes(0));
 const site=all.flatMap(x=>[x,-x]);assert.equal(new Set(site.map(m)).size,24);
 if(k===0){assert(m(S));assert(all.every(x=>site.every(y=>m(x-S-y))));}
 else assert(site.every((x,i)=>site.every((y,j)=>i===j||m(27*(x-y)**2+16*k**3))));
 const chi=new Int8Array(p).fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[m(x*x)]=1;
 const fs=Array.from({length:p},(_,i)=>m(f(i)));
 const C1=Array.from({length:p},(_,i)=>c.flat().reduce((a,b)=>a*chi[m(i+b)],1));
 const C2=Array.from({length:p},(_,i)=>c.flatMap(row=>[row[0],row[2]]).reduce((a,b)=>a*chi[m(i+b)],1));
 const K=(j,sg)=>(x)=>X.reduce((a,B)=>a*chi[m((sg?f(x):x)-(sg?f(B[j]):B[j]))],1);
 const one=()=>1,A=K(0,false),B=K(1,true),D=K(2,false);
 const evalPair=(Ai,Bi,C)=>{
  const L=new Int32Array(p),M=new Int32Array(p);
  for(let x=0;x<p;x++){L[fs[x]]+=Ai(x);M[fs[x]]+=Bi(x);}
  let raw=0,pushed=0;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){raw+=Ai(x)*Bi(y)*C[m(fs[x]+fs[y])];pushed+=L[x]*M[y]*C[m(x+y)];}
  assert.equal(raw,pushed);return raw;
 };
 const P=[evalPair(A,B,C1),evalPair(A,one,C2),evalPair(one,one,C1),evalPair(one,one,C2)];
 const tail=Array.from({length:p},(_,x)=>D(x)).reduce((a,b)=>a+b,0);
 console.log(JSON.stringify({k,S,p,sidon:132,trueSigmas:[sig0,sig1],pairSums:P,tail,product:P[0]*P[1]*tail}));
}
console.log('PASS six true aligned subtotals on two disjoint known pairs, all-12 Sidon gates and exact fused-score completion');
