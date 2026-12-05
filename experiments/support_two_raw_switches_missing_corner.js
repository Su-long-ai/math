#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const f=x=>x**3+x;
const q=359,P=179, Xs=[[2,3,1,6,12,13,4,9],[22,15,17,6,16,13,4,9],[29,44,40,50,12,13,4,9]];
const S=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,46,47,49,50];
const mod=x=>(x%q+q)%q, sf=x=>Math.min(mod(x),mod(-x));
A(S.length===48&&new Set(S.map(sf)).size===S.length&&new Set(S.map(x=>sf(f(x)))).size===S.length);
const pow=(x,t)=>{let r=1;for(x=mod(x);t;t>>=1,x=mod(x*x))if(t&1)r=mod(r*x);return r};
const prime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d!==0);
A(prime(P)&&prime(q)&&(q-1)%P===0);
const rr=[2,5,11,17,22], G=2n*BigInt(f(50)), O=10000n*(1n+G)**3n, R=O**4n;
const ks=rr.map((r,i)=>{const b=i?R*BigInt(i+1):O;return b+BigInt(mod(r-Number(b%BigInt(q))));});
const mb=x=>Number((x%BigInt(q)+BigInt(q))%BigInt(q));
const vsg=[1,-1,-1,1], sgn=[1,-1,-1,1,-1,1,1,-1];
const rnd=(n,b)=>n<0n?-rnd(-n,b):(2n*n+b)/(2n*b);
for(const X of Xs){
 A(X.every(x=>S.includes(x))&&new Set(X).size===8);
 A.equal(X.reduce((a,x,i)=>a+sgn[i]*f(x),0),0);
 const g=Array.from({length:4},(_,i)=>f(X[2*i])-f(X[2*i+1])),[a,b,c,d]=g;
 A(g.every(x=>sf(x))&&new Set(g.map(sf)).size===4);
 let N=1n,B=1n;
 for(const k of ks)for(let i=0;i<4;i++){N*=k+BigInt(vsg[i]*g[i]);B*=k-BigInt(vsg[i]*g[i]);}
 const t=mod(mb(N)*pow(mb(B),q-2));
 A(mb(N)&&mb(B)&&t===182&&t!==1&&pow(t,P)===1);
 A.equal(rnd(ks[0]**3n*(N-B),N+B),BigInt(a-b)*BigInt(a-c)*BigInt(a+d));
}
const [I,J]=[[3,5,6,7],[4,5,6,7]];
for(const [k,U] of [[1,I],[2,J]]){
 A(U.every(i=>Xs[k][i]===Xs[0][i]));
 A(Xs[k].filter((x,i)=>!U.includes(i)).every(x=>!Xs[0].includes(x)));
}
A(Xs[1].filter((x,i)=>!I.includes(i)).every(x=>!Xs[2].filter((x,i)=>!J.includes(i)).includes(x)));
const crossed=[Xs[2][3],Xs[1][4],...Xs[0].slice(5)];
const C=-crossed.reduce((a,x,i)=>a+sgn[i+3]*f(x),0);
A.equal(C,-122478);
for(let x=1;x<=50;x++)for(let y=1;y<=50;y++)for(let z=1;z<=50;z++)A(f(x)-f(y)-f(z)!==C);
console.log("q359 exact common phase 182, order 179, two disjoint real replacements; crossed five heads have no completion even in [1,50]");

const L=5147n,kappa=7075436090766011n,ell=10007n;
const base=[124n,580n,1337n,1092n,1095n,15000n,10000n,10001n].map(x=>x*L);
const H=x=>x**3n+kappa*x, eps=[1n,1n,1n,-1n,-1n,1n,-1n,-1n];
const list1=s=>base.map((x,i)=>x+L*s*[0n,11n,16n,11n,16n,0n,0n,0n][i]);
const list2=t=>base.map((x,i)=>x+L*t*[1n,0n,2n,1n,2n,0n,0n,0n][i]);
const eq=X=>X.reduce((a,x,i)=>a+eps[i]*H(x),0n), res=x=>Number((x%ell+ell)%ell);
const vals=new Set([...base,...list1(49n),...list2(1n)].map(H).map(res));
A(vals.size===16);
for(let s=0n;s<128n;s++){
 const E1=list1(49n+ell*s), E2=list2(1n+ell*s);
 A.equal(eq(base),0n); A.equal(eq(E1),0n); A.equal(eq(E2),0n);
 A(new Set(E1.map(String)).size===8&&new Set(E2.map(String)).size===8);
 A([...E1,...E2].every(x=>vals.has(res(H(x)))));
}
const crossedL=-(H(list2(1n)[0])+H(list1(49n)[1])+H(base[5])-H(base[6])-H(base[7]));
A.equal(res(crossedL),6346);
for(const a of vals)for(const b of vals)for(const c of vals)A(res(BigInt(a-b-c))!==res(crossedL));
const [p,qq,B,Cc,D,Z,L1,L2]=base, gs=[H(p)-H(Cc),H(D)-H(qq),H(L1)-H(B),H(Z)-H(L2)];
A(gs.every(x=>x!==0n));
A(new Set(gs.map(x=>String(x<0n?-x:x))).size===4);
console.log("fixed cubic two affine-line exact fibres; 128 examples each; all 16^3 residue triples fail every crossed prefix mod 10007");
