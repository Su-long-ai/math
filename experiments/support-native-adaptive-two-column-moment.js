#!/usr/bin/env node
// Independent finite check of the common-reference triple gate, not an analytic trace proof.
"use strict";
const check=(p,w)=>{if(!p)throw Error(w);};
let goodPairs=0,goodTriples=0,pairOnlyFail=0,identityChecks=0,fixture=null;
for(const p of [11,17,23,29,47,59]){
 const m=x=>(x%p+p)%p,C=x=>[m(x),0],E=([a,b])=>a===0&&b===0;
 const add=([a,b],[c,d])=>[m(a+c),m(b+d)],neg=([a,b])=>[m(-a),m(-b)],sub=(x,y)=>add(x,neg(y));
 const mul=([a,b],[c,d])=>[m(a*c-b*d),m(a*d+b*c-b*d)]; // omega^2=-1-omega
 const sq=x=>mul(x,x),poly=(P,X)=>add(mul(add(mul(P[0],X),P[1]),X),P[2]);
 const D=([A,B,C])=>sub(sq(B),mul(C4,mul(A,C))),C4=C(4);
 const res=([A,B,C],[D,E,F])=>sub(sq(sub(mul(A,F),mul(C,D))),mul(sub(mul(A,E),mul(B,D)),sub(mul(B,F),mul(C,E))));
 const f=x=>m(x*x*x),f2=X=>mul(sq(X),X);
 const Q=(x,y)=>m(x*x+x*y+y*y), QQ=(X,Y)=>add(add(sq(X),mul(X,Y)),sq(Y));
 const shape=([X,Y],z)=>{
  const j=m(X-Y),g=m(f(X)-f(Y)),U=C(Q(X,Y)),R=sub(z,C(X)),Z=QQ(z,C(X));
  const n=[C(j),add(mul(C(j),z),U),sub(mul(C(j),sq(z)),mul(z,U))];
  const b=[R,sub(mul(R,C(Y)),Z),add(mul(R,C(Y*Y)),mul(Z,C(Y)))];
  const pole=sub(z,C(j)),r=mul(R,add(sub(C(g),f2(z)),f2(pole)));
  return {P:[n,b],pole,r};
 };
 const nz=(...a)=>a.every(x=>!E(x));
 const good=(rows,z)=>{
  const P=[], poles=[];
  for(const v of rows){const o=shape(v,z);
   if(!nz(o.r,...o.P.map(F=>F[0]),...o.P.map(D)))return false;
   P.push(...o.P);poles.push(o.pole);
  }
  return P.every((F,i)=>P.slice(i+1).every(G=>nz(res(F,G)))&&poles.every(a=>nz(poly(F,a)))) &&
    poles.every((a,i)=>poles.slice(i+1).every(x=>nz(sub(a,x))));
 };
 const alpha=([x])=>[0,x]; // omega*x
 let s=1664525+p;
 const next=()=>{s=(Math.imul(s,1103515245)+12345)>>>0;return 1+s%(p-1);};
 for(let k=0;k<24000;k++){
  const rs=[[next(),next()],[next(),next()],[next(),next()]];
  if(rs.some(([a,b])=>a===b)||new Set(rs.map(r=>r[0])).size!==3)continue;
  if(!rs.every((_,i)=>rs.slice(i+1).every((_,j)=>good([rs[i],rs[i+j+1]],alpha(rs[i]))&&good([rs[i],rs[i+j+1]],alpha(rs[i+j+1])))))continue;
  goodPairs++;
  const all=rs.every(a=>good(rs,alpha(a)));
  if(all)goodTriples++;
  else {pairOnlyFail++;if(!fixture)fixture={p,rs};}
 }
 // Actual relative AS polynomial part and possible degree drop at a nonrational alpha.
 for(const z of [1,3,5,7])for(const w of [2,4,6,8])for(const [X,Y] of [[1,3],[2,5],[5,8]]){
  const cc=m(X-Y-z), a=m(z-X), g=m(f(X)-f(Y));
  const lhs=m(a*(g-f(z)+f(w)));
  const poly=m(a*(w*w-cc*w+cc*cc));
  const rhs=m(poly*(w+cc)+a*(g-f(z)+f(-cc)));
  check(lhs===rhs,"AS actual Euclidean quotient");
  identityChecks++;
 }
}
check(goodTriples>100&&pairOnlyFail>0,"regression coverage");
console.log(JSON.stringify({goodPairs,goodTriples,pairOnlyFail,identityChecks,fixture}));


// The second budget is counted on exact matching four-root rows, not on field tuples.
const A=Array.from({length:17},(_,i)=>i+1), ps=[7,11,13], rows=new Map();
for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const t=a**3+b**3-c**3-d**3;
  if(!t||!ps.some(p=>t%p===0))continue;
  if(!rows.has(t))rows.set(t,[]);rows.get(t).push([a,b,c,d]);
}
let exact=0,fold=0,w=null,binaryMax=0;
const binary=new Map();
for(const a of A)for(const b of A)if(a!==b){
 const score=a**3-b**3;binary.set(score,(binary.get(score)||0)+1);
}
binaryMax=Math.max(...binary.values());
for(const [t,rs] of rows){
 const p=ps.find(v=>t%v===0);
 for(const L of rs)for(const R of rs){
  if((L[0]-R[0])%p||(L[2]-R[2])%p)continue;
  if(L[0]===R[0]&&L[2]===R[2]){exact++;continue;}
  fold++;
  const j=L[0]!==R[0]?0:2;
  check((L[j]-R[j])%p===0&&L[j]!==R[j],"old p attaches a true nonzero raw difference");
  check((R[1]**3-R[3]**3+R[0]**3-R[2]**3)%p===0,"right native binary score fixed by p|t");
  check(binary.has(t-L[0]**3+L[2]**3),"left exact complementary binary score");
  if(!w&&L[0]!==R[0]&&L[2]!==R[2])w={p,t,L,R};
 }
}
const pred=2*binaryMax*ps.reduce((acc,p)=>{
 const D=A.reduce((a,x)=>a+A.filter(y=>(x-y)%p===0).length,0);
 return acc+3*(D-A.length)*D*D;
},0);
check(w&&fold>0&&fold<=pred,"real two-fold collision budget");
console.log(JSON.stringify({exact,fold,binaryMax,upper:pred,w}));


// Split references: the AS leading coefficient can vanish at one branch,
// so demonstrate why the other already-clean branch must be available.
let quadraticDrops=0,linearDrops=0;
for(const p of [13,19,31,37,43,61]){
  const mod=x=>(x%p+p)%p;
  const inv=x=>{for(let i=1;i<p;i++)if(mod(i*x)===1)return i;throw Error("unit");};
  for(let X=1;X<p;X++){
    const roots=[];
    for(let z=0;z<p;z++)if(mod(z*z+X*z+X*X)===0&&z!==X)roots.push(z);
    if(roots.length!==2)continue;
    const [h,k]=roots;
    if(h!==1&&h!==2){
      const b=mod((h-1)*inv(2-h));
      const v=z=>mod(z-1+b*(z-2));
      check(v(h)===0&&v(k)!==0,"two roots control affine w² drop");quadraticDrops++;
    }
    if(![1,2,3].includes(h)){
      const d=mod(h+((h-1)*(h-4)-2*(h-2)*(h-5))*inv(h-3));
      const w=z=>mod((z-1)*(z-4)-2*(z-2)*(z-5)+(z-3)*(z-d));
      check(w(h)===0,"w coefficient tuning");
      if(d!==6){check(w(k)!==0,"two roots control affine w drop");linearDrops++;}
    }
  }
}
check(quadraticDrops>100&&linearDrops>100,"split-branch coverage");
console.log(JSON.stringify({quadraticDrops,linearDrops}));
