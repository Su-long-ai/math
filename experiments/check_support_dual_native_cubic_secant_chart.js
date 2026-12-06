"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
let charts=0,cubes=0;
for(const q of [5,7,11,13,17,19,23,29])for(let k=-5;k<=5;k++){
 const f=x=>mod(x**3+k*x,q),d=x=>mod(3*x*x+k,q);
 const critical=[...Array(q).keys()].filter(x=>d(x)===0);
 const sing=new Set(critical.flatMap(x=>critical.map(y=>mod(f(x)+f(y),q))));
 for(let s=0;s<q;s++){
  const bad=mod(s*(27*s*s+16*k**3),q)===0;
  assert(bad===(s===0||sing.has(s)),"exact binary cubic geometric discriminant");
  charts++;
 }
 const handles=new Map();
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  const h=mod(x+y,q),s=mod(f(x)+f(y),q);
  if(!h) { assert(s===0,"odd depressed cubic raw sum zero");continue; }
  assert(s===mod(h**3+k*h-3*h*x*y,q),"ordinary sum/product formula");
  const key=h+q*s, pair=[Math.min(x,y),Math.max(x,y)].join(":");
  if(handles.has(key))assert(handles.get(key)===pair,"raw-sum plus cubic-sum determines true unordered slots");
  else handles.set(key,pair);
  cubes++;
 }
}
function secant(A,B,k){
 const a=A[0],b=A[1],x=B[0]-a,y=B[1]-b;
 const C=x**3n+y**3n,h=3n*(a*x*x+b*y*y);
 assert(C!==0n,"actual nonzero cubic leading secant");
 const Z=-C-h, W=[a*C+Z*x,b*C+Z*y];
 const F=([a,b])=>a**3n+b**3n+k*(a+b);
 const l=F(B)-F(A);
 assert(F(W)+k*(C*C-1n)*(W[0]+W[1])===F(A)*C**3n+Z*l*C*C,"exact Vieta third-point score identity");
 assert(Number(Z)/Number(C)<-1||Number(Z)/Number(C)>2,"real auxiliary point off the literal segment");
 const revC=-(x**3n+y**3n),revZ=-revC-3n*(B[0]*x*x+B[1]*y*y);
 const Wrev=[B[0]*revC-revZ*x,B[1]*revC-revZ*y];
 assert(W.every((v,i)=>v*revC===Wrev[i]*C),"actual endpoint-reversal invariance");
 return {C,Z,W,l,S:F(A)};
}
const E=[79n,250n,1234n,712n],F=[23n,635n,2333n,2252n];
const pos=E=>[E[0],E[3]],neg=E=>[E[2],E[1]];
const fixture=[[11n,[pos(E),neg(E)],[pos(F),neg(F)]],[56731n,[pos(E),neg(E)],[pos(F),neg(F)]],
               [17n,[pos(E),pos(F)],[neg(E),neg(F)]],[53n,[pos(E),pos(F)],[neg(E),neg(F)]]];
let good=0,bad=0,Vieta=0;
for(const [q,...xs] of fixture)for(const [a,b] of xs){
 const S=a[0]**3n+a[1]**3n,W=b[0]**3n+b[1]**3n;
 assert((S-W)%q===0n,"actual six-recutted native binary scores");
 const d=a.map((x,i)=>x-b[i]),h=d[0]+d[1];
 if(S%q===0n||h%q===0n){bad++;continue;}
 assert(d.every(z=>z%q!==0n),"good true physical coordinates");
 good++;
 const qh=secant(a,b,0n);
 if(qh.C%q!==0n){
  assert(qh.l%q===0n&&mod(qh.W[0]**3n+qh.W[1]**3n-qh.S*qh.C**3n,q)===0n,"same true native cubic for the Vieta point");
  Vieta++;
 }
}
for(const k of [-7n,0n,19n])secant([2n,7n],[10n,3n],k);
assert(good>0&&bad>0&&Vieta>0,"actual strong and exceptional dual-bank charts");
console.log("True cubic dual native chart and exact Vieta section:",JSON.stringify({charts,cubes,good,bad,Vieta}));
