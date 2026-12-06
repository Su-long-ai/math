#!/usr/bin/env node
// Exact and finite-field checks for support-adaptive-diagonal-curve-price.md.
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m)};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const adj=([a,b,c,d])=>[d,-b,-c,a],det=([a,b,c,d])=>a*d-b*c;
const C=t=>[-8n*t,11n-2n*t,91n+2002n*t+364n*t*t,-2730n+91n*t*t];
let actual=0, nondiag=0;
for(let m=200n;m<219n;m++)for(let j=222n;j<240n;j++)for(let k=250n;k<282n;k++){
 const E=C(m),Ep=C(j),F=C(k),s=det(E);
 const P=mul(adj(Ep),E),X=mul(adj(E),F),Y=mul(adj(Ep),F);
 const [a,b,c,d]=P,[u,w,z,v]=X,[U,W,Z,V]=Y;
 ck(det(P)===s*s&&det(X)===s*s&&u*v-s*s===w*z,"actual determinant");
 ck(mul(P,X).every((x,i)=>x===s*Y[i]),"actual change of source");
 ck((s*U-a*u)*(s*V-d*v)===b*c*(u*v-s*s),"actual product of shifted diagonals");
 if(b&&c&&a&&d)nondiag++;
 actual++;
}
// For generic projected source points with nonconstant u,v, distinct image
// hyperbola coefficients force two different curves; triangular images are lines.
const p=11,mod=x=>(x%p+p)%p,lambda=[...Array(p).keys()];
const inv=x=>lambda.find(y=>mod(x*y)===1);
let flat=0,diagonal=0,antidiag=0,nonconstant=0,offLines=0,field=0;
const family=lambda.flatMap(u=>lambda.filter(v=>mod(u*v)!==1).map(v=>[u,v]));
for(const a of lambda)for(const b of lambda)for(const c of lambda)for(const d of lambda){
 if(mod(a*d-b*c)!==1)continue;
 if(!b&&!c){diagonal++;continue;}
 if(!b||!c)offLines++;
 if(!a&&!d)antidiag++;
 const sig=(u,v)=>b&&c?[mod(a*u),mod(d*v),mod(b*c*(u*v-1))].join(","):!b?["U",mod(a*u)].join(":"):["V",mod(d*v)].join(":");
 const S=new Set();
 for(const [u,v] of family){
  S.add(sig(u,v));
  for(const w of [1,2,3]){
   const z=mod((u*v-1)*inv(w)),Up=mod(a*u+b*z),Vp=mod(c*w+d*v);
   ck(mod((Up-a*u)*(Vp-d*v))===mod(b*c*(u*v-1)),"field fiber identity");
   field++;
  }
 }
 ck(S.size>1,"unrestricted centers move");
 if(b&&c&&a&&d)nonconstant++;
 if(!a&&!d){
   const fixed=fam=>new Set(fam.map(([u,v])=>sig(u,v))).size;
   ck(fixed(family.filter(([u,v])=>mod(u*v)===2))===1,"antidiagonal product curve");
   flat++;
 }
}
ck(actual>1000&&nondiag>1000&&diagonal&&antidiag&&offLines&&nonconstant&&flat,"nonvacuous");
console.log({actual,nondiag,diagonal,antidiag,offLines,nonconstant,flat,field});
