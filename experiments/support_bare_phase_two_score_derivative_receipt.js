#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict"), u=-220n;
const K=["265195779546610113","9892280637852344566496774624899809043049304990165124820000000000000038","14838420956778516849745161937349713564573957485247687230000000000000126","19784561275704689132993549249799618086098609980330249640000000000000083","24730701594630861416241936562249522607623262475412812050000000055289245"].map(BigInt);
const key=(i,j)=>100*i+j, ij=k=>[Math.floor(k/100),k%100];
const constant=c=>new Map(c===0n?[]:[[0,c]]);
const put=(M,k,c)=>{const d=(M.get(k)||0n)+c;if(d)M.set(k,d);else M.delete(k)};
const lin=(a,b,c)=>{const M=constant(a);put(M,key(1,0),b);put(M,key(0,1),c);return M};
const mul=(F,G)=>{const H=new Map();for(const [i,a] of F)for(const [j,b] of G)put(H,i+j,a*b);return H};
const add=(F,G,c=1n)=>{const H=new Map(F);for(const [i,a] of G)put(H,i,c*a);return H};
const df=(F,k)=>{
 const H=new Map();
 for(const [i,a] of F){const j=ij(i)[k];if(j)put(H,i-(k?1:100),BigInt(j)*a);}
 return H;
};
let N=constant(1n),D=constant(1n);
for(const k of K){
 N=mul(N,constant(k-u));N=mul(mul(mul(N,lin(k,-1n,0n)),lin(k,0n,-1n)),lin(k+u,1n,1n));
 D=mul(D,constant(k+u));D=mul(mul(mul(D,lin(k,1n,0n)),lin(k,0n,1n)),lin(k-u,-1n,-1n));
}
const eval2=(F,v,w)=>{let s=0n;for(const [k,a] of F){const [i,j]=ij(k);s+=a*v**BigInt(i)*w**BigInt(j);}return s};
const at=(F,v)=>{const W=[];for(const [k,a] of F){const [i,j]=ij(k);W[j]=(W[j]||0n)+a*v**BigInt(i);}for(let j=0;j<W.length;j++)W[j]=W[j]||0n;while(W.length&&!W.at(-1))W.pop();return W};
const det=A0=>{
 const M=A0.map(row=>row.slice());let sign=1n, d=1n;
 for(let i=0;i<M.length-1;i++){
  if(!M[i][i]){let j=i+1;while(j<M.length&&!M[j][i])j++;if(j===M.length)return 0n;[M[i],M[j]]=[M[j],M[i]];sign=-sign;}
  for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++){
   const z=M[j][k]*M[i][i]-M[j][i]*M[i][k];
   A(z%d===0n);M[j][k]=z/d;
  }
  d=M[i][i];
  for(let j=i+1;j<M.length;j++)M[j][i]=0n;
 }
 return sign*M.at(-1).at(-1);
};
const res=(f,g)=>{
 if(!f.length||!g.length)return 0n;
 const m=f.length-1,n=g.length-1,M=Array.from({length:m+n},()=>Array(m+n).fill(0n));
 if(m+n===0)return 1n;
 for(let i=0;i<n;i++)for(let j=0;j<=m;j++)M[i][i+j]=f[m-j];
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++)M[n+i][i+j]=g[n-j];
 return det(M);
};
for(const [q,z] of [[131n,44n],[151n,1n]]){
 const G=add(N,D,-z),F=new Map();
 for(const [k,a] of G)put(F,k,(a%q+q)%q);
 put(F,0,q);
 A(eval2(F,-470n,670n)%q===0n);
 const C0=add(mul(D,df(N,0)),mul(N,df(D,0)),-1n),C1=add(mul(D,df(N,1)),mul(N,df(D,1)),-1n);
 const J=add(mul(df(F,0),C1),mul(df(F,1),C0),-1n);
 let receipt=0n;
 for(let v=1n;v<10n&&!receipt;v++){
  // Only choose fixed full-degree evaluation for a nonzero coefficient receipt.
  const f=at(F,v),j=at(J,v), fdeg=Math.max(...[...F.keys()].map(x=>ij(x)[1])),jdeg=Math.max(...[...J.keys()].map(x=>ij(x)[1]));
  if(f.length!==fdeg+1||j.length!==jdeg+1)continue;
  receipt=res(f,j);
 }
 A(receipt!==0n&&receipt%q===0n);
 console.log("true q-level forecast fixture",String(q),"phase",String(z),"nonzero differential receipt bits",receipt.toString(2).length);
}
const q=131, m=x=>(x%q+q)%q, kk=K.map(x=>Number(x%BigInt(q))), U=m(Number(u));
const modPow=(a,k)=>{let r=1;for(;k;k>>=1,a=m(a*a))if(k&1)r=m(r*a);return r};
const rho=Array.from({length:q},(_,g)=>{
 let a=1,b=1;for(const k of kk){a=m(a*(k+g));b=m(b*(k-g));}
 return a&&b?m(a*modPow(b,q-2)):0;
});
const ir=rho.map(x=>x?modPow(x,q-2):0);
const val=(v,w)=>m(rho[m(U+v+w)]*ir[v]*ir[w]*ir[U]);
const flats=[];
const check=(vertical,a,b)=>{
 let have=0,ct=0;
 for(let x=0;x<q;x++){
  let v=vertical?a:x,w=vertical?x:m(a*x+b),F=val(v,w);
  if(!F)continue;
  if(have&&have!==F)return;
  have=F;ct++;
 }
 if(ct>15)flats.push([vertical,a,b,have]);
};
for(let a=0;a<q;a++){check(true,a,0);for(let b=0;b<q;b++)check(false,a,b);}
const aa=[[true,m(-U),0,1],[false,0,m(-U),1],[false,q-1,0,1]].map(JSON.stringify).sort();
const bb=flats.map(JSON.stringify).sort();
A.equal(JSON.stringify(aa),JSON.stringify(bb));
console.log("all",q*(q+1),"actual factor-model affine residue lines: only the three true axes have a constant live word");
