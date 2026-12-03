"use strict";
const ck=(o,m)=>{if(!o)throw Error(m);};
const M=(a,p)=>(a%p+p)%p;
function pow(a,b,p){let r=1;for(a=M(a,p);b;b>>=1,a=a*a%p)if(b&1)r=r*a%p;return r;}
const I=(a,p)=>{ck(M(a,p),"unit");return pow(a,p-2,p);};
const P=(a,k,p)=>M(a*a*a+k*a,p),sq=(a,p)=>M(a*a,p);
const sqtab=p=>{const L=Array.from({length:p},()=>[]);for(let a=0;a<p;a++)L[sq(a,p)].push(a);return L;};
let fibres=0,max=0,exceptions=0;
for(const p of [5,7,11,13,17,19,23])for(const k of [0,1,p-1,2]){
 const A=[];for(let x=0;x<p;x++)for(let w=0;w<p;w++)A.push([x,w,M(x*x+w*w,p),P(x,k,p),P(w,k,p)]);
 const K=new Map();
 for(const [x,w,q,f,g] of A)for(const [y,z,r,h,j] of A){
  const b=M(f-h,p);if(!b)continue;
  const t=M(f+g-h-j,p), id=((t*p+b)*p+q)*p+r;
  const n=(K.get(id)||0)+1;K.set(id,n);fibres++;
  if(!k&&!q&&!r&&sq(M(1-t*I(b,p),p),p)===p-1){exceptions++;continue;}
  ck(n<=36,"all-level bounded native (Q+,Q-,g) comparison");
  max=Math.max(max,n);
 }
}
// Honest large finite-field, not exact integer, zero-Q lifts at the same modular level.
let fields=[];
for(const p of [101,401,1009]){
 const S=sqtab(p),i=S[p-1][0],k=1,conf=[new Set(),new Set()],X=[];
 const canon=x=>Math.min(M(x,p),p-M(x,p));
 for(let x=1;x<p;x++){
  const D=M(-3*x*x-4*k*i,p);
  for(const r of S[D]){
   const y=M((r-x)*I(2,p),p),w=M(i*x,p),z=M(i*y,p),raw=[x,w,y,z].map(canon),sig=[x,w,y,z].map(x=>canon(P(x,k,p)));
   const valid=(a,i)=>a.every(x=>x&&!conf[i].has(x))&&new Set(a).size===4;
   if(!valid(raw,0)||!valid(sig,1))continue;
   const C=M(P(x,k,p)+P(w,k,p),p),g=M(P(x,k,p)-P(y,k,p),p);
   if(!C||!g)continue;
   ck(M(x*x+w*w,p)===0&&M(y*y+z*z,p)===0&&M(P(y,k,p)+P(z,k,p),p)===C,"actual modular common level and joint zero fold");
   raw.forEach(x=>conf[0].add(x));sig.forEach(x=>conf[1].add(x));X.push({C,g,x,w,y,z});
  }
 }
 let differences=new Set();
 for(const R of X)for(const S of X)differences.add(p*M(R.C-S.C,p)+M(R.g-S.g,p));
 ck(X.length>=p/30&&differences.size>=X.length*X.length/8,"genuine growing native and spread conic family");
 fields.push({p,i,vertices:X.length,differences:differences.size});
}
// Laurent algebra with r=1/x, sufficient coefficients to read order 1 and 3 of the lower norm.
const range=[-1,0,1,2,3,4],la=(P,n,C,p)=>{P.set(n,M((P.get(n)||0)+C,p));};
function lprod(A,B,p){const R=new Map();for(const [i,x] of A)for(const [j,y] of B)if(i+j>=-2&&i+j<=4)la(R,i+j,x*y,p);return R;}
let jets=0,scores=0;
for(const p of [13,37,61,73])for(const i of sqtab(p)[p-1]){
 const rr=Array.from({length:p-1},(_,x)=>x+1).filter(x=>pow(x,3,p)===1);
 for(const e of rr)for(const k of [0,1,3])for(const q of [0,2,3,M(-4*k*I(3,p),p)])for(const g of [1,2]){
  const t=M((1-i)*g,p),u=I(3*e*e,p),A=M(k*(1-e)*u,p),B=M(-g*u,p),Bp=M((g-t)*u,p),
        C=M(-(3*e*A*A+k*A)*u,p),D=M(-(6*e*A*B+k*B)*u,p),Dp=M(-(6*e*A*Bp+k*Bp)*u,p);
  const y=new Map([[-1,e],[1,A],[2,B],[3,C],[4,D]]),z=new Map();
  for(const [j,v] of [[-1,e*i],[1,-e*i*q*I(2,p)],[3,-e*i*q*q*I(8,p)],[1,A*I(i,p)],[3,A*I(i,p)*q*I(2,p)],[2,Bp*I(i*i,p)],[4,Bp*I(i*i,p)*q],[3,C*I(i*i*i,p)],[4,Dp*I(i**4,p)]])la(z,j,v,p);
  const a2=lprod(y,y,p),b2=lprod(z,z,p);
  ck(M((a2.get(1)||0)+(b2.get(1)||0),p)===0,"matched first odd pole coefficient");
  ck(M((a2.get(3)||0)+(b2.get(3)||0),p)===M(-e*B*(q+4*k*I(3,p)),p),"third odd pole coefficient exact");
  if(q===M(-4*k*I(3,p),p)){
   for(let x=0;x<p;x++)for(const w of sqtab(p)[M(q-x*x,p)]){
    ck(M(P(x,k,p)**2+P(w,k,p)**2,p)===M(q**3*I(16,p),p),"special circle maps to score circle");scores++;
   }
  }
  jets++;
 }
}
function gcdPoly(A,B,p){
 A=A.slice();B=B.slice();
 const trim=X=>{while(X.length&&X.at(-1)===0)X.pop();};trim(A);trim(B);
 while(B.length){const R=A.slice(),bi=I(B.at(-1),p);
  while(R.length>=B.length){const c=R.at(-1)*bi%p,d=R.length-B.length;for(let k=0;k<B.length;k++)R[d+k]=M(R[d+k]-c*B[k],p);trim(R);}
  A=B;B=R;
 }return A.length-1;
}
let slopes=0;
for(let a=-7;a<=7;a++)for(let b=1;b<=7;b++)if(a&&a!==b){
 const [p]=[101,103,107,109].filter(p=>M(4*b**3-2*a**3,p)&&M(a**3-b**3,p)&&M(a,p)&&M(b,p));
 ck(p,"avoid the finitely many leading and critical factors");
 const K=[4*b**3-2*a**3,0,-6*a**3,8*b**3,-6*a**3,0,4*b**3-2*a**3].map(z=>M(z,p));
 ck(gcdPoly(K,K.slice(1).map((z,i)=>M((i+1)*z,p)),p)===0,"nonzero exact discriminant of leading all-rational affine slope form");
 slopes++;
}
const old=[[202,1019,1021,2],[217,1169,1171,17],[233,1329,1331,33],[779,6789,6791,579]],p=101,t=1999800;
const f=x=>x*x*x-x;
let actual=old.map(([x,w,y,z])=>{ck(f(x)+f(w)-f(y)-f(z)===t&&t%p===0,"literal common fixed t");return [M(x*x+w*w,p),M(y*y+z*z,p),M(f(x)-f(y),p),M(f(x)+f(w),p)];});
ck(actual.every(a=>a[2])&&new Set(old.flat().map(x=>Math.min(M(x,p),p-M(x,p)))).size===16&&new Set(old.flat().map(x=>Math.min(M(f(x),p),p-M(f(x),p)))).size===16,"actual original raw/score dictionary");
ck(max>2&&exceptions&&jets>100&&scores>1000&&slopes>80,"all tests nonvacuous");
console.log(JSON.stringify({fibres,max,exceptions,fields,jets,scores,slopes,actual}));