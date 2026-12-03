#!/usr/bin/env node
"use strict";
const fail=s=>{throw new Error(s);};
const m=(x,p)=>(x%p+p)%p;
function inv(x,p){
 let n=p-2,u=1;x=m(x,p);if(!x)fail("zero inverse");
 while(n){if(n&1)u=m(u*x,p);x=m(x*x,p);n>>=1;}
 return u;
}
function rref(A,p){
 A=A.map(v=>v.map(x=>m(x,p)));
 const n=A[0].length-1,pivots=[];let r=0;
 for(let c=0;c<n;c++){
  let s=r;while(s<A.length&&!A[s][c])s++;
  if(s===A.length)continue;
  [A[r],A[s]]=[A[s],A[r]];
  const y=inv(A[r][c],p);A[r]=A[r].map(x=>m(x*y,p));
  for(let j=0;j<A.length;j++)if(j!==r&&A[j][c]){
   const u=A[j][c];A[j]=A[j].map((x,i)=>m(x-u*A[r][i],p));
  }
  pivots.push(c);r++;
 }
 for(let i=r;i<A.length;i++)if(A[i][n])fail("inconsistent carry");
 return {A,pivots};
}
const cubes=(x,p)=>m(x*x*x,p), sq=(x,p)=>m(x*x,p);
let chartStats=[];
for(const p of [101,227,1019]){
 const a=2,C=3; const vals=[];
 const roots=new Map();
 for(let x=0;x<p;x++)roots.set(cubes(x,p),x);
 if(roots.size!==p)fail("expected inert sample");
 const at=new Map();
 for(let x=0;x<p;x++){
  const w=roots.get(m(C-cubes(x,p),p));
  let S=m(x+w,p),D=m(x-w,p);
  if(!S)continue;
  let r=at.get(S);if(!r)at.set(S,r=[]);r.push(D);
 }
 for(const [S,DD] of at)for(const D of DD)for(const D1 of at.get(m(a*S,p))??[]){
  const val=[S,D,D1,1];
  if(m((a**3-1)*S*S+3*a*D1*D1-3*D*D,p))fail("wrong quadric");
  vals.push(val);
 }
 for(const L of [0,7]){
  const rows=vals.map(([S,D,D1,T])=>{
   const factor=m(-3*(a*a*S*S+D1*D1),p);
   const lin=[S,D,D1,T].map(x=>m(x*factor,p));
   const quad=[S*S,D*D,D1*D1,T*T,S*D,S*D1,S*T,D*D1,D*T,D1*T].map(x=>m(x*S,p));
   return [...lin,...quad,4*L];
  });
  const {A,pivots}=rref(rows,p);
  if(pivots.length!==12)fail("expected only two quadratic carry choices");
  for(const k of [1,2,3]){
   const n=pivots.indexOf(k);
   if(n<0||A[n].some((v,j)=>j!==k&&v))fail("non-straight residual normal");
  }
  // One b=1, rho=0 representative, using R=3b(a^2 S^2+g'^2)+(L/C)(S^2+3g^2).
  const mu=m(L*inv(C,p),p);
  const test=[1,0,0,0,3*a*a+mu,3*mu,3,0,0,0,0,0,0,0];
  if(rows.some(r=>m(r.slice(0,14).reduce((v,c,i)=>v+c*test[i],0)-r[14],p)))fail("wrong canonical carry representative");
  chartStats.push({p,L,rows:vals.length,rank:pivots.length});
 }
}
let exact=0;
for(const p of [7n,101n,227n])for(const a of [2n,3n,5n])for(let r=1n;r<=4n;r++){
 const pr=p**r;
 for(let j=-6n;j<=7n;j++){
  const S=7n+j,D=5n-j,D1=3n+j*j,l=j+1n,Sp=a*S+pr*l;
  const actual=S**3n+3n*S*D*D-Sp**3n-3n*Sp*D1*D1;
  const Q=(a**3n-1n)*S*S+3n*a*D1*D1-3n*D*D;
  if(actual!==-S*Q-3n*pr*l*(a*a*S*S+D1*D1)-3n*a*pr*pr*S*l*l-pr**3n*l**3n)
   fail("wrong exact p-adic expansion");exact++;
 }
}
let projectionStats=[];
for(const p of [101,227,1019]){
 const C=3,eta=2,A3=-7,B3=12,D3=-6;
 const at=new Map(),roots=new Map();
 for(let x=0;x<p;x++)roots.set(cubes(x,p),x);
 for(let x=0;x<p;x++){
  const w=roots.get(m(C-cubes(x,p),p)),s=m(x+eta*w,p);
  let rr=at.get(s);if(!rr)at.set(s,rr=[]);rr.push(w);
 }
 const pts=[];
 for(const [s,rr]of at)for(let i=0;i<rr.length;i++)for(let j=0;j<rr.length;j++)if(i!==j){
  const h=rr[i],h1=rr[j],Q=A3*(h*h+h*h1+h1*h1)+B3*s*(h+h1)+D3*s*s;
  if(m(Q,p))fail("false conjugate projection quadric");pts.push([s,h,h1,1]);
 }
 for(const L of [0,7]){
  const mu=m(L*inv(C,p),p),i3=inv(3,p);
  const rows=pts.map(([s,h,h1,T])=>{
   const Fs=m(3*s*s+2*D3*s*h1+B3*h1*h1,p);
   const lin=[s,h,h1,T].map(v=>m(-Fs*v,p));
   const quad=[s*s,h*h,h1*h1,T*T,s*h,s*h1,s*T,h*h1,h*T,h1*T].map(v=>m(-(h-h1)*v,p));
   return [...lin,...quad,L];
  });
  const {A,pivots}=rref(rows,p);
  if(pivots.length!==12)fail("expected two conjugate-section carry choices");
  for(const [k,val]of [[0,m(-mu*i3,p)],[3,0]]){
   const j=pivots.indexOf(k);
   if(j<0||A[j].slice(0,14).some((x,i)=>i!==k&&x)||A[j][14]!==val)fail("conjugate affine p-digit wrong");
  }
  const test=[m(-mu*i3,p),1,-1,0,-3,0,m(-B3+2*A3*mu*i3,p),0,0,m(-2*D3+B3*mu*i3,p),0,m(A3*mu*i3,p),0,0];
  if(rows.some(r=>m(r.slice(0,14).reduce((v,c,i)=>v+c*test[i],0)-r[14],p)))fail("false conjugate carry representative");
  projectionStats.push({p,L,rows:pts.length,rank:pivots.length});
 }
}
const result={chartStats,projectionStats,exact};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
result;
