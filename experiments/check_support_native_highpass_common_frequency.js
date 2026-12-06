// Run: node experiments/check_support_native_highpass_common_frequency.js
"use strict";
const A=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const S=(x,y)=>[x[0]-y[0],x[1]-y[1]];
const P=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
const C=x=>[x[0],-x[1]], W=(v,x)=>[v*x[0],v*x[1]];
const nm=x=>Math.hypot(x[0],x[1]);
const same=(x,y,msg)=>{if(nm(S(x,y))>2e-9)throw Error(msg+": "+[x,y]);};
const mod=(a,q)=>(a%q+q)%q;
let tested=0;
const tp=[];
for(const q of [11,23,47]){
 const F=Array.from({length:q},(_,i)=>i);
 const Q=new Set(F.slice(1).map(i=>i*i%q));
 const chi=x=>x===0?0:(Q.has(x)?1:-1);
 const ET=F.map(j=>[Math.cos(2*Math.PI*j/q),Math.sin(2*Math.PI*j/q)]);
 const e=k=>ET[mod(k,q)];
 const sum=arr=>arr.reduce(A,[0,0]);
 const compound=[];
 for(const B of [[0],[0,2]]){
 const kernels=[];
 for(const c of F.slice(1)){
  const raw=F.map(x=>W(chi(x),e(c*x)));
  const hats=F.map(j=>W(1/q,sum(F.map(x=>P(raw[x],e(-j*x))))));
  const active=F.filter(j=>!B.includes(j)&&j!==c);
  for(const j of F){
   if(j===c)same(hats[j],[0,0],"actual Gauss zero");
   else same([nm(hats[j])**2,0],[1/q,0],"actual Gauss size");
  }
  const proj=F.map(x=>S(raw[x],sum(B.map(j=>P(hats[j],e(j*x))))));
  const diag=F.map(x=>sum(active.map(j=>W(nm(hats[j])**2,e(j*x)))));
  for(const x of F)
   same(diag[x],S([x===0?1:0,0],W(1/q,sum(F.filter(j=>!active.includes(j)).map(j=>e(j*x))))),"common-frequency edge term independent of mask");
  kernels.push({proj,diag});
 }
 for(const a of F.slice(1))for(const b of F.slice(1)){
  const ave=W(1/(q-1),sum(kernels.map(({proj,diag})=>S(P(proj[a],C(proj[b])),diag[mod(a-b,q)]))));
  if(B.length===1){
   const targ=(a===b?(q-3):-(q*chi(mod(a*b,q))+3))/(q-1);
   same(W(q,ave),[targ,0],"direct centered primitive average");
   compound.push({a,b,ave:W(q,ave),targ,rawSymbol:chi(mod(a*b,q)),sign:chi(mod(a*b,q))*(a===b?1:-1)});
  }
  tested++;
 }
 }
 tp.push(compound);
}
let pairChecks=0;
for(let j=0;j<400;j++){
 const a=tp[0][j%tp[0].length],b=tp[1][(2*j+13)%tp[1].length];
 same(P(a.ave,b.ave),[a.targ*b.targ,0],"CRT local two-coordinate exact product");
 const parity=(a.a===a.b?-1:1)*(b.a===b.b?-1:1);
 // Two inert factors; (-1)^k=+1 in the original normalization.
 const oldSign=a.rawSymbol*b.rawSymbol;
 if(a.sign*b.sign!==oldSign*parity)throw Error("S-difference common prime parity");
 pairChecks++;
}
console.log("OK",JSON.stringify({localPairs:tested,pairChecks}));
