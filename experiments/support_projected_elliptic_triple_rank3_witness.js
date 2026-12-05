#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const p=13,k=1,m=x=>(x%p+p)%p, inv=x=>{for(let j=1;j<p;j++)if(m(x*j)===1)return j;throw Error("zero");};
const sum=a=>m(a.reduce((x,y)=>x+y,0)),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const det=M=>m(M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]));
function solve(M,b){let A=M.map((v,i)=>[...v,b[i]]);for(let j=0;j<4;j++){const k=A.findIndex((x,i)=>i>=j&&x[j]);assert(k>=0);[A[k],A[j]]=[A[j],A[k]];const q=inv(A[j][j]);for(let i=j;i<5;i++)A[j][i]=m(q*A[j][i]);for(let k2=0;k2<4;k2++)if(k2!==j){const u=A[k2][j];for(let i=j;i<5;i++)A[k2][i]=m(A[k2][i]-u*A[j][i]);}}return A.map(v=>v[4]);}
const real=[1,14,-9,-22],f=x=>x*x*x+x,exact=real.reduce((s,x)=>s+f(x),0);
assert.equal(exact,-8648);assert.equal(new Set(real.map(Math.abs)).size,4);
const X=real.map(m),h=sum(X),t=m(exact),g=X.map(x=>m(3*x*x+k));
assert.equal(t,10); assert(m(27*t*t+64*k**3));assert(m(108*t*t+64*k**3));
assert(m(9*t-3*k*h+k*k*sum(X.map(inv))));
const ix=g.findIndex(Boolean),DX=g.flatMap((_,i)=>i===ix?[]:[X.map((_,j)=>i===j?1:j===ix?m(-g[i]*inv(g[ix])):0)]);
const L=[];for(let j=0;j<4;j++)for(let a=0;a<p**(3-j);a++){const v=Array(4).fill(0);v[j]=1;let q=a;for(let i=j+1;i<4;i++){v[i]=q%p;q=Math.floor(q/p)}if(!dot(g,v)&&!dot(X,v.map(y=>m(y*y)))&&!sum(v.map(y=>m(y*y*y))))L.push(v)}
assert.equal(L.length,6);
const JAC=[];
for(const v of L){
 const j0=v.findIndex(Boolean),M=[g,X.map((x,i)=>m(2*x*v[i])),v.map(x=>m(3*x*x)),v.map((_,i)=>i===j0?1:0)],JJ=[];
 for(const q of DX){
   const b=[-6*sum(q.map((x,i)=>m(X[i]*v[i]*x))),-sum(q.map((x,i)=>m(v[i]*v[i]*x))),0,0].map(m);
   const dv=solve(M,b),col=[];
   for(const j of [1,2,3]){
     const u=m(X[0]+X[j]),W=m(v[0]+v[j]),du=m(q[0]+q[j]),dW=m(dv[0]+dv[j]),ab=[1,2,3].filter(i=>i!==j);
     const [r,s]=ab.map(i=>m(W*X[i]-u*v[i]));
     const [dr,ds]=ab.map(i=>m(dW*X[i]+W*q[i]-du*v[i]-u*dv[i]));
     let d;
     if(!W)d=m(-dW*inv(3)*inv(r));
     else if(m(3*s*s+k*W*W))d=m((dr*W-r*dW)*inv(m(3*s*s+k*W*W)));
     else d=m(-(ds*W-s*dW)*inv(m(3*r*r+k*W*W)));
     col.push(d);
   }
   JJ.push(col);
 }
 JAC.push(JJ);
}
const determinants=[];
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++){
 const M=JAC[a].map((row,i)=>row.map((val,j)=>sum([val,JAC[b][i][j],JAC[c][i][j]])));
 const d=det(M);assert(d!==0);determinants.push(d);
}
assert.equal(determinants.length,20);
console.log(JSON.stringify({real,exact,p,X,t,L,determinants}));
