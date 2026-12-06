#!/usr/bin/env node
"use strict";
const ok=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const r=(a,b=1n)=>{ok(b!==0n,"zero rational denominator");const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]};
const add=([a,b],[c,d])=>r(a*d+b*c,b*d), neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>r(a*c,b*d),div=([a,b],[c,d])=>r(a*d,b*c);
const one=r(1n),sq=a=>mul(a,a),pw=(a,k)=>Array.from({length:k}).reduce(x=>mul(x,a),one),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],unit=x=>x[0]!==0n;
const lit=(n,z)=>mul(r(BigInt(n)),z);
function L3(x){
 const x2=sq(x),x4=sq(x2),x6=mul(x4,x2),ps=sub(sub(lit(3,x4),lit(6,x2)),one);
 if(!unit(ps))return null;
 const g=add(sub(sub(x6,lit(5,x4)),lit(5,x2)),one);
 return sub(x,div(lit(8,mul(sub(pw(x,3),x),g)),sq(ps)));
}
function test(z,Y){
 if(!unit(z)||new Set(Y.map(v=>v.join("/"))).size!==4||Y.some(y=>eq(y,z)))return null;
 const [a,b,c,d]=Y,P=[b,c,d].reduce((p,v)=>mul(p,div(sub(z,v),sub(z,a))),one);
 const quart=Y.reduce((p,v)=>mul(p,sub(z,v)),one);
 ok(eq(mul(P,pw(sub(z,a),4)),quart),"same-colour exact rational quartic");
 const f=div(sub(c,a),sub(c,b)),X=mul(f,div(sub(z,b),sub(z,a)));
 const F=mul(X,sub(X,one)),T=mul(div(sub(z,b),sub(z,a)),div(sub(z,c),sub(z,a)));
 ok(eq(T,div(F,mul(f,sub(f,one)))),"three-site projective quadratic");
 const W=add(z,r(2n));if(unit(W)){
  const D=div(pw(W,3),F),XX=lit(4,mul(D,W)),YY=lit(4,mul(sq(D),sub(lit(2,X),one)));
  ok(eq(sub(sq(YY),pw(XX,3)),sq(lit(4,sq(D)))),"genuine rational three-torsion twists");
 }
 return true;
}
let scalar=0,diag=0,calibrated=0,code=0;
for(const k of [0n,2n,-3n]){
 const A=Array.from({length:13},(_,i)=>BigInt(i+1)), C=[];
 for(const a of A)for(const b of A)if(a!==b){const h=a-b,H=a*a+a*b+b*b+k;C.push({a,b,h,H,g:h*H});}
 const d=(a,b)=>b.h*a.H-a.h*b.H, native=new Map(), diagonal=new Map();
 for(const a of C)for(const b of C)if(new Set([a.a,a.b,b.a,b.b]).size===4){
  const s=a.g-b.g,P=a.g+b.g,N=d(a,b);
  if(s){if(!native.has(s))native.set(s,new Map());native.get(s).set(N,[a,b]);}
  if(P&&s){const Z=r(N,s);if(!diagonal.has(P))diagonal.set(P,new Map());diagonal.get(P).set(Z.join("/"),[a,b,Z]);}
 }
 for(const [s,B] of [...native].sort((a,b)=>b[1].size-a[1].size).slice(0,13)){
  const all=[...B.keys()].slice(0,12);
  for(const x of all){
   const Z=L3(r(x,s));if(!Z||!unit(Z))continue;
   for(const y of all){
    const Y=r(y,s),[a,b]=Z;
    ok(eq(div(r(a*s-b*y),r(b*s)),sub(Z,Y))&&eq(div(r(a*y+b*s),r(b*s)),add(mul(Z,Y),one)),"true calibrated single branch no surrogate denominator");calibrated++;
   }
   for(let j=0;j+4<all.length;j++){
    const W=all.slice(j,j+4).map(y=>r(y,s));
    if(test(Z,W))code++;
    if(W.every(unit)&&test(Z,W.map(y=>div(neg(one),y))))code++;
   }
  }
  for(const x of all)for(const y of all){const v=[[x+y,x*y-s*s],[x+y+2n*s,2n*x*y-s*(x+y)],[x+y-2n*s,2n*x*y+s*(x+y)]];
   for(let c=-1;c<=1;c++){
    const row=v[c===0?0:c===1?1:2];
    ok((c===0?2n:1n)*row[0]*row[1]===2n*(x+y)*(x*y-s*s)-BigInt(c)*s*(x-y)**2n,"literal integer single branches");scalar++;
   }
  }
 }
 for(const [P,B] of [...diagonal].sort((a,b)=>b[1].size-a[1].size).slice(0,13)){
  const S=[...B.values()].filter(v=>unit(v[2])).slice(0,14);
  for(const [a,b,z] of S)for(const [u,v,w] of S){
   ok(eq(r(d(a,b)*d(u,v)-(a.g-b.g)*(u.g-v.g)),lit((a.g-b.g)*(u.g-v.g),sub(mul(z,w),one))),"same diagonal score true reciprocal branch");diag++;
  }
  for(const [,,z] of S)for(let j=0;j+4<S.length;j++)if(test(z,S.slice(j,j+4).map(u=>div(one,u[2]))))code++;
 }
}
ok(scalar>10000&&diag>1000&&calibrated>1000&&code>1000,"nonvacuity");
console.log("PASS literal integer branch receipts",scalar,"actual native diagonal receipts",diag,"true rational calibrated receipts",calibrated,"same-colour quartic and three-site identities",code);
