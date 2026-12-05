#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const u=-220,v=-470,h=9,S=u+v,y=4;
const K=["265195779546610113","9892280637852344566496774624899809043049304990165124820000000000000038","14838420956778516849745161937349713564573957485247687230000000000000126","19784561275704689132993549249799618086098609980330249640000000000000083","24730701594630861416241936562249522607623262475412812050000000055289245"].map(BigInt);
const trim=a=>{while(a.length&&!a[a.length-1])a.pop();return a;};
const calc=(p,zet)=>{
 const mod=x=>((x%p)+p)%p,mb=x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
 const inv=a=>{let r=1,k=p-2;for(;k;k>>=1,a=mod(a*a))if(k&1)r=mod(r*a);return r;};
 const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
 const scale=(a,c)=>trim(a.map(x=>mod(x*c)));
 const mul=(a,b)=>{const r=Array(a.length+b.length).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]+a[i]*b[j]);return trim(r)};
 const comp=(a,b)=>{let r=[];for(let i=a.length-1;i>=0;i--)r=add(mul(r,b),[a[i]]);return trim(r)};
 const rem=(a,b)=>{let r=a.slice(), I=inv(b[b.length-1]);for(let i=r.length-b.length;i>=0;i--){const c=mod(r[i+b.length-1]*I);if(c)for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]-c*b[j]);} return trim(r);};
 const gcd=(a,b)=>{while(b.length){[a,b]=[b,rem(a,b)];}return a;};
 let N=[1],D=[1];
 for(const kk of K){const k=mb(kk);
  N=mul(N,scale([mod(k*(k+S)),p-1],mod((k-u)*(k-v))));
  D=mul(D,scale([mod(k*(k-S)),p-1],mod((k+u)*(k+v))));
 }
 let Z=add(N,scale(D,-zet));
 if(zet===1){
  Z=trim(Z);
  const z=Z.slice(), r=Array(Math.max(Z.length-1,0)).fill(0), P=mod(u*v);
  for(let i=Z.length-1;i>0;i--){r[i-1]=z[i]; z[i-1]=mod(z[i-1]-P*z[i]);}
  A(!z[0]);Z=trim(r);
 }
 const w=[mod(h*h*h+h),p-1,0,p-1], V=mul(w,add(w,[mod(S)]));
 const F=comp(Z,V);
 const deg=6*(K.length-(zet===1?1:0));
 if(F.length!==deg+1)return false;
 let X=[0,1],k=deg,Frob=new Set();
 for(let d=2;d*d<=k;d++)if(k%d===0){Frob.add(deg/d);while(k%d===0)k/=d;}
 if(k>1)Frob.add(deg/k);
 const powF=(a,j)=>{let r=[1];for(;j;j>>=1,a=rem(mul(a,a),F))if(j&1)r=rem(mul(r,a),F);return r;};
 for(let i=1;i<=deg;i++){X=powF(X,p);if(Frob.has(i)&&gcd(F,add(X,[0,p-1])).length!==1)return false;}
 return JSON.stringify(X)==="[0,1]";
};
const prime=p=>{for(let i=2;i*i<=p;i++)if(p%i===0)return false;return p>1;};
A(calc(113,44)); A(calc(83,1));
const roots=[2,3,1,6,12,13,4,9], f=x=>x*x*x+x, gs=[-20,-220,-470,-670];
A.equal(gs[0]+gs[3],gs[1]+gs[2]); A.equal(y,4);
const ub=p=>x=>(x%p+p)%p;
const bare=(q,z)=>{
 const m=ub(q),a=x=>Math.min(m(x),m(-x)), bb=x=>Number((x%BigInt(q)+BigInt(q))%BigInt(q));
 if([roots,roots.map(f),gs,K.map(bb)].some(list=>list.some(x=>m(x)===0)||new Set(list.map(a)).size!==list.length))return false;
 let N=1,D=1;
 for(const kk of K){const k=bb(kk);for(let i=0;i<4;i++){
  const sign=i===0||i===3?1:-1;
  N=m(N*(k+sign*gs[i]));D=m(D*(k-sign*gs[i]));
 }}
 return N&&D&&m(N-z*D)===0;
};
A(prime(83)&&prime(113)&&prime(131)&&prime(151));
A(bare(131,44)); A(bare(151,1));
console.log("true octet admits zeta 44 at q131 and zeta 1 at q151; irreducible 30- and 24-degree integer receivers certified modulo 113 and 83");
