#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const F={"D":132,"r0":{"w":4668,"rr":[19,13,17,5]},"R":[{"w":136608,"rr":[55,31,53,23]},{"w":1330910,"rr":[112,42,110,4]},{"w":-13960,"rr":[20,28,47,49]},{"w":117604,"rr":[141,139,74,66]}],"pr":[593,293,1061,4751],"u":4800,"v":-4668,"arr":[19,13,17,5,55,31,53,23,112,42,110,4,20,28,47,49,141,139,74,66],"zs":[2,3,4,5,6,7],"own":[[593,4751,5101,5147,5189,5233],[593,293,5107,5167,5209,5237],[1061,293,5113,5171,5227,5261],[1061,4751,5119,5179,5231,5273]],"data":[[593,2,[2,5,11,13,238],[0,1]],[293,3,[2,5,11,13,38],[1,2]],[1061,2,[2,5,11,13,513],[2,3]],[4751,3,[2,5,11,13,1336],[3,0]],[5101,4,[2,5,11,13,2157],[0]],[5107,4,[2,5,11,14,3249],[1]],[5113,4,[2,5,11,16,2723],[2]],[5119,4,[2,5,11,13,136],[3]],[5147,5,[2,5,11,17,1809],[0]],[5167,5,[2,5,11,14,4545],[1]],[5171,5,[2,5,11,19,3619],[2]],[5179,5,[2,5,11,15,4172],[3]],[5189,6,[2,5,11,14,469],[0]],[5209,6,[2,5,11,13,1748],[1]],[5227,6,[2,5,11,13,1108],[2]],[5231,6,[2,5,11,13,3503],[3]],[5233,7,[2,5,11,13,2156],[0]],[5237,7,[2,5,11,13,1175],[1]],[5261,7,[2,5,11,16,574],[2]],[5273,7,[2,5,11,13,4784],[3]]]};
const f=x=>x**3+x, prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1;};
const mod=(x,p)=>(x%p+p)%p, sg=(x,p)=>Math.min(mod(x,p),mod(-x,p));
const mb=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const pow=(x,t,p)=>{let r=1;for(x=mod(x,p);t;t>>=1,x=mod(x*x,p))if(t&1)r=mod(r*x,p);return r;};
const sgn=[1,-1,-1,1], signed=[1,-1,-1,1,-1,1,1,-1];
const oct=F.R.map(({rr})=>[rr[2],rr[3],F.r0.rr[2],F.r0.rr[3],F.r0.rr[1],F.r0.rr[0],rr[1],rr[0]]);
A(new Set(F.arr).size===20);
for(let i=0;i<oct.length;i++){
 const E=oct[i],a=f(E[0])-f(E[1]),u=f(E[2])-f(E[3]),v=f(E[4])-f(E[5]),d=f(E[6])-f(E[7]);
 A.equal(E.reduce((t,x,i)=>t+signed[i]*f(x),0),0);
 A(a+d===u+v&&u===F.u&&v===F.v&&-d===F.R[i].w);
 A.equal(mod(F.R[i].w-F.R[(i+1)%4].w,F.pr[i]),0);
 A(F.R[i].w!==F.R[(i+1)%4].w);
}
const P=F.data.reduce((u,[p])=>u*BigInt(p),1n);
const base=10000n*P*(P+1n)**3n;
function crt(i){
 let x=0n;
 for(const [q,z,kk] of F.data){
  const d=P/BigInt(q);
  x+=BigInt(kk[i]*pow(mb(d,q),q-2,q))*d;
 }
 x%=P;
 return x+(i===0?base:BigInt(i+1)*base**3n);
}
const ks=Array.from({length:5},(_,i)=>crt(i));
const round=(n,d)=>n<0n?-round(-n,d):(2n*n+d)/(2n*d);
for(const E of oct){
 const g=[0,2,4,6].map(j=>f(E[j])-f(E[j+1])),[a,b,c,d]=g;
 let N=1n,D=1n;
 for(const k of ks)for(let j=0;j<4;j++){N*=k+BigInt(sgn[j]*g[j]);D*=k-BigInt(sgn[j]*g[j]);}
 A.equal(round(ks[0]**3n*(N-D),N+D),BigInt(a-b)*BigInt(a-c)*BigInt(a+d));
}
const labels=[...new Set(F.own.flat())];
A(labels.length===20&&labels.every(prime));
for(const [q,z,kk,rows] of F.data){
 A.equal(JSON.stringify(ks.map(k=>mb(k,q))),JSON.stringify(kk));
 A(new Set(kk.map(x=>sg(x,q))).size===kk.length&&kk.every(x=>sg(x,q)));
 A(new Set(F.arr.map(x=>sg(x,q))).size===20&&new Set(F.arr.map(x=>sg(f(x),q))).size===20);
 A(F.arr.every(x=>sg(x,q)&&sg(f(x),q)));
 for(let i=0;i<oct.length;i++){
  const E=oct[i],g=[0,2,4,6].map(j=>f(E[j])-f(E[j+1]));
  A(new Set(g.map(x=>sg(x,q))).size===4&&g.every(x=>sg(x,q)));
  let N=1n,D=1n;
  for(const k of ks)for(let j=0;j<4;j++){N*=k+BigInt(sgn[j]*g[j]);D*=k-BigInt(sgn[j]*g[j]);}
  const t=mb(N,q)&&mb(D,q)?mod(mb(N,q)*pow(mb(D,q),q-2,q),q):0;
  A.equal(t===z,rows.includes(i));
  A.equal(F.own[i].includes(q),rows.includes(i));
 }
}
console.log("4 actual cubic octets, 4 distinct adjacent true prime names and 16 other private names, one early fixed common offset word, no raw alias, all literal carry differences nonzero");
