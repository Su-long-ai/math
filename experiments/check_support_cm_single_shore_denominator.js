#!/usr/bin/env node
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m);};
const P=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const mod=(x,p)=>(x%p+p)%p;
let recognized=0,zl=0,lo=0,lb=0;
for(const p of [5,7,11,13,17,19,23])for(const k of [0,1,2,-4]){
 const f=Array.from({length:p},(_,x)=>mod(x*x*x+k*x,p));
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
  if(mod(f[a]+f[b]+f[c]+f[d],p))continue;
  const l=a+b+c+d,U=a+b-c-d,V=a-b+c-d,W=a-b-c+d,F=3*U*V*W;
  if(mod(l*U*U+F,p)||mod(l*V*V+F,p))continue;
  const x=[a,b,c,d];
  ok(P.some(pair=>pair.every(([i,j])=>mod(f[x[i]]+f[x[j]],p)===0)),"one physical score-sum partition");
  if(l%p===0)zl++;else if(a===d&&b===c)lb++;else lo++;
  recognized++;
 }
}
ok(zl>100&&lo>100&&lb>100,"coverage of all genuine modular branches");

const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function primes(n){
 const out=[];
 for(let p=2n;p*p<=n;p++)if(n%p===0n){out.push(p);while(n%p===0n)n/=p;}
 if(n>1n)out.push(n);return out;
}
function had(row,k){
 const [a,b,c,d]=row.map(BigInt),f=x=>x**3n+k*x,l=a+b+c+d;
 const u=a+b-c-d,v=a-b+c-d,w=a-b-c+d,z=3n*u*v*w;
 const F=[a,b,c,d].map(f),s=F.reduce((x,y)=>x+y,0n);
 const T=[(l*u*u+z)/4n,(l*v*v+z)/4n];
 return {l,s,F,T};
}
let arithmetic=0,repeats=0,eightr=0;
function read(row,k){
 const {s,F,T}=had(row,k);
 if(!s||P.some(Y=>Y.some(([i,j])=>F[i]+F[j]===0n)))return;
 const D=gcd(gcd(s,T[0]),T[1]),B=T.map(t=>abs(s)/gcd(s,t)),lcm=B[0]*B[1]/gcd(B[0],B[1]);
 ok(D*lcm===abs(s),"true reduced denominator reconstruction");
 const m=[1n,1n,1n];
 for(const p of primes(D)){
  if(p<=3n)continue;
  const j=P.findIndex(A=>A.every(([v,w])=>(F[v]+F[w])%p===0n));
  ok(j>=0,"actual prime is attached to a true partition");m[j]*=p;
  if(D%(p*p)===0n)repeats++;
 }
 for(let i=0;i<P.length;i++)ok(P[i].every(([j,t])=>(F[j]+F[t])%m[i]===0n)&&s%m[i]===0n,"composite packet divides both actual summands");
 arithmetic++;
}
for(const k of [0n,1n,2n,-4n,7n])for(let i=1;i<=11;i++)for(let j=2;j<=12;j++)for(let u=3;u<=13;u++){
 const v=2+((i+4*j+5*u)%16);if(new Set([i,j,u,v]).size!==4)continue;
 read([i,j,-u,-v],k);
}
for(let t=1;t<=120;t++)for(const k of [0n,2n,-4n]){
 const A=[1,5,-2,-7].map(x=>x*t),B=[10,23,-14,-22].map(x=>x*t);
 ok(new Set([...A,...B].map(Math.abs)).size===8&&had(A,k).s===had(B,k).s,"original exact private scalar octet");
 read(A,k);read(B,k);eightr++;
}
ok(repeats>60,"meaningful higher valuation cases");

const H=new Map(), step=(h,k,v=1)=>h.set(k,(h.get(k)||0)+v);
const A=Array.from({length:24},(_,i)=>i+1), colors=Array.from({length:4},(_,c)=>A.filter(x=>x%4===c));
const sign=[1,1,-1,-1], f=x=>x*x*x+2*x, rec=x=>sign[x%4]*f(x);
const w=x=>1+x%5, rows=[];
for(const x of colors[0])for(const y of colors[1])for(const z of colors[2])for(const t of colors[3]){
 const r=[x,y,z,t], F=r.map(rec), s=F.reduce((a,b)=>a+b,0);
 if(s)rows.push([F,s,r.reduce((a,b)=>a*w(b),1)]);
}
let supported=0,profiles=0;
for(const pr of P){
 const cand=[];
 for(let m=2;m<=30;m++){
  const U=pr.map(([i,j])=>{const s=new Map();for(const x of colors[i])for(const y of colors[j])if((rec(x)+rec(y))%m===0)step(s,rec(x)+rec(y),w(x)*w(y));return s;});
  const R=new Map();for(const [a,wa] of U[0])for(const [b,wb] of U[1])if(a+b)step(R,a+b,wa*wb);
  const actual=new Map();for(const [F,s,w] of rows)if(pr.every(([i,j])=>(F[i]+F[j])%m===0))step(actual,s,w);
  ok(R.size===actual.size&&[...R].every(([s,a])=>s%m===0&&actual.get(s)===a),"actual residue convolution and exact-level divisor attachment");
  cand.push([m,R]);profiles++;
 }
 const union=new Map(),sumSquares=new Map();
 for(const [F,s,w] of rows)if(cand.some(([m])=>pr.every(([i,j])=>(F[i]+F[j])%m===0)))step(union,s,w);
 for(const [m,R] of cand)for(const [s,w] of R)step(sumSquares,s,w*w);
 for(const [s,c] of union){
  const dc=cand.filter(([m])=>s%m===0).length;
  ok(c*c<=dc*sumSquares.get(s),"same level Cauchy with genuine support");
  supported++;
 }
}
console.log("PASS "+recognized+" native CM zero tuples ("+zl+" l-zero, "+lb+" double aliases, "+lo+" one alias), "+arithmetic+" exact denominator rows, "+repeats+" repeated odd-prime checks, "+eightr+" actual octets, "+profiles+" weighted residue profiles, "+supported+" union levels");
