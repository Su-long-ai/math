#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const mod=(x,p)=>(x%p+p)%p;
const inv=(a,p)=>{for(let i=1;i<p;i++)if(mod(i*a,p)===1)return i;throw Error("nonunit");};
const id=[0,1,2,3,4,5];
function cyc(a,b,c){const pi=id.slice();pi[a]=b;pi[b]=c;pi[c]=a;return pi}
function rep(pi){
  return Array.from({length:5},(_,j)=>Array.from({length:5},(_,i)=>Number(pi[i]===j)-Number(pi[5]===j)));
}
function rank(a,p){a=a.map(r=>r.map(x=>mod(x,p)));let rank=0;
  for(let j=0;j<a[0].length;j++){
    const i=a.findIndex((r,k)=>k>=rank&&r[j]);if(i<0)continue;
    [a[i],a[rank]]=[a[rank],a[i]];
    const z=inv(a[rank][j],p);
    for(let k=rank+1;k<a.length;k++)if(a[k][j]){
      const w=mod(a[k][j]*z,p);a[k]=a[k].map((v,s)=>mod(v-w*a[rank][s],p));
    }
    rank++;
  }
  return rank;
}
function hom(e,f,p){
  const eq=[];
  for(let z=0;z<e.length;z++)for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const R=Array(25).fill(0);
    for(let k=0;k<5;k++){R[i*5+k]+=e[z][k][j];R[k*5+j]-=f[z][i][k];}
    eq.push(R);
  }
  return 25-rank(eq,p);
}
const G=[2,3,4,5].map(i=>rep(cyc(0,1,i)));
const H=[...G,rep([1,0,2,3,4,5])];
const I=rep(id);
let ranks=0,approximations=0;
for(const p of [7,11,17,101,727,751,1009,2003]){
  for(const N of [G,H]){
    A.equal(hom(N,N,p),1);
    A.equal(hom([...N,...N.map(()=>I)],[...N.map(()=>I),...N],p),0);
    ranks+=2;
  }
  const width=Math.ceil(Math.sqrt(p));
  for(let c=1;c<p;c++){
    const bins=new Map;let hit=false;
    for(let b=0;b<=width;b++){
      const y=mod(c*b,p),B=Math.floor(y/width);
      if(!bins.has(B)){bins.set(B,[b,y]);continue;}
      const [b0,y0]=bins.get(B), db=b-b0, a=y0-y;
      A(a&&db&&Math.abs(a)<=width&&db<=width);
      A.equal(mod(a+db*c,p),0);
      hit=true;break;
    }
    A(hit);approximations++;
  }
}
console.log("verified",ranks,"augmentation intertwiner dimensions and",approximations,"nonprincipal coefficient-lattice approximations");
