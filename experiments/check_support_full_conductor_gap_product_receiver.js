"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,p)=>((x%p)+p)%p, f=(x,k)=>x*x*x+k*x;
let states=0, fibres=0, max=0, singular=0;
for(const q of [5,7,11,13,19,23,31,47])for(const c of [0,1,2,-3,7]){
 const cs=Array.from({length:q},()=>[]);
 for(let X=0;X<q;X++)for(let Y=0;Y<q;Y++)cs[mod(f(X,c)+f(Y,c),q)].push([X,Y]);
 for(let s=1;s<q;s++){
  const M=new Map;
  if(mod(27*s*s+16*c*c*c,q)===0)singular++;
  for(const [X,V] of cs[s])for(const [U,Y] of cs[s]){
   const j=mod(X-Y,q),k=mod(U-V,q);if(!j||!k)continue;
   const key=j+q*k, Z=M.get(key)||[];
   Z.push([X,U]);
   M.set(key,Z);states++;
   assert(mod(f(X,c)+f(U-k,c),q)===s&&mod(f(X,c)-f(X-j,c)-f(U,c)+f(U-k,c),q)===0,"simultaneous actual score cubic and secant conic");
  }
  for(const V of M.values()){
   assert(V.length<=6&&new Set(V.map(Z=>Z.join(","))).size===V.length,"native head residue fibre at most six even for singular nonzero class");
   max=Math.max(max,V.length);
  }
  fibres+=M.size;
 }
}
const D=253,c=0,s=16;
const Edges=[[1263,645],[742,1233],[680,348],[709,56]];
assert(new Set(Edges.flat().map(x=>x%D)).size===8,"true global matching dictionary with eight private roots");
const S=E=>E.map(x=>f(x,c)).reduce((a,b)=>a+b);
const Gap=(A,B)=>[A[0]-B[1],B[0]-A[1]];
const t=(A,B)=>S(A)-S(B),prod=(A,B)=>Gap(A,B).reduce((a,b)=>a*b);
assert(Edges.every(E=>S(E)%D===s)&&t(Edges[0],Edges[1])===-253&&t(Edges[2],Edges[3])===-253,"genuine same exact t and native matching");
const P=prod(Edges[0],Edges[1]),P1=prod(Edges[2],Edges[3]);assert(P!==P1,"actual nonzero gap product displacement");
for(const A of Edges)for(const B of Edges){
 const j=Gap(A,B)[0],k=Gap(A,B)[1];if(!j||!k)continue;
 for(const q of [11,23]){
   const S0=s%q, X=mod(A[0],q),U=mod(B[0],q);
   assert(mod(f(X,c)+f(U-k,c),q)===S0&&mod(f(X,c)-f(X-j,c)-f(U,c)+f(U-k,c),q)===0,"genuine match fits both local equations with their true integer gaps");
 }
}
console.log("True full-conductor gap-product receiver:",
 JSON.stringify({states,fibres,singular,max,D,t:-253,P,P1}));
