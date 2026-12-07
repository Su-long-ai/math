#!/usr/bin/env node
// Check the exact rational-horizontal pole exceptions and third-recut affine coefficients.
"use strict";
const mod=(x,p)=>(x%p+p)%p, ck=(x,s)=>{if(!x)throw Error(s)};
const f=(x,k)=>x*x*x+k*x;
const P=(r,s,k)=>([r*r*r+k*r,3*r*r*s+k*s,3*r*s*s,s*s*s]);
const sub=(A,B)=>A.map((a,i)=>a-B[i]);
const shift=(A,t)=>[A[0]+A[1]*t+A[2]*t*t+A[3]*t*t*t,A[1]+2*A[2]*t+3*A[3]*t*t,A[2]+3*A[3]*t,A[3]];
let diffs=0,quadratics=0,affine=0,pure=0;
for(const ka of [0,1,-2730])for(let h=-4;h<=4;h++)for(let k=-4;k<=4;k++)
for(let q=-4;q<=4;q++)for(let l=-4;l<=4;l++){
 const F=sub(P(0,1,ka),P(q,-l,ka)),G=sub(P(-h,1,ka),P(q-k,-l,ka));
 const W=sub(F,G);
 ck(W[3]===0&&W[2]===3*(h-k*l*l)&&W[1]===-3*h*h+6*k*q*l-3*k*k*l,"two score cubic coefficient subtraction");
 ck(F[3]===1+l*l*l&&F[2]===-3*q*l*l&&G[2]===-3*h-3*(q-k)*l*l,"rational third roots sums");
 diffs++;
}
for(const p of [7,13,19,31,37,43])for(const z of [...Array(p).keys()].filter(z=>mod(z**3,p)===1))
for(const K of [0,1,-2730])for(let h=-4;h<=4;h++)for(let d=-4;d<=4;d++)for(let q=-4;q<=4;q++){
 const k=-z*h+d,qp=q-d+2*z*h;
 const F=sub(P(0,1,K),P(q,z,K)),G=sub(P(-h,1,K),P(q-k,z,K));
 const G0=shift(sub(P(0,1,K),P(qp,z,K)),-h);
 ck(G.every((g,i)=>mod(g-G0[i],p)===0),"constant-slope second score shifted");
 const term1=F[1]*G[2]-G[1]*F[2];
 const term2=(K*(1-z)*(qp-q)-3*z*d*q*qp);
 ck(mod(term1+3*z*z*term2,p)===0,"both quadratic root sums");
 quadratics++;
}
for(const C of [-263,199,777])for(const b of [-5,215,867])for(const l of [-4,-2,2,3,5])
for(let s=-6;s<=6;s++)for(let a=-6;a<=6;a++){
 const L=l*a+b,d=s+b-C,values=[(1+l)*a+d,(l-1)*a+d,(1-l)*a+d-2*b,(-1-l)*a+d-2*b+2*C];
 const [u,v,U,V]=values;
 ck(u-v-U+V===2*C&&u-v===2*a&&u-U===2*L&&u+V===2*s,"actual third score affine forms");
 ck(new Set([1+l,l-1,1-l,-1-l]).size===4,"four distinct critical slopes");
 affine++;
}
for(let u=1;u<24;u++)for(let v=1;v<24;v++)for(let U=1;U<24;U++)for(let V=1;V<24;V++){
 if(new Set([u,v,U,V]).size!==4)continue;
 const a=u**3-v**3,L=u**3-U**3,b=L-2*a,C=u**3-v**3-U**3+V**3;
 if(!b||!C||b===C)continue;
 ck(U**3===2*v**3-u**3-b&&V**3===3*v**3-2*u**3-b+C,"integral affine score example surfaces");pure++;
}
ck(diffs>10000&&quadratics>10000&&pure>100000,"nonvacuous");
console.log({diffs,quadratics,affine,pure});
