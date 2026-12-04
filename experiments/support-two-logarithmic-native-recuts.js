'use strict';
const assert=require('node:assert/strict');
const gd=(x,y)=>y?gd(y,x%y):x<0n?-x:x;
const frac=(a,b=1n)=>{assert.notEqual(b,0n);let g=gd(a,b);if(b<0n)g=-g;return [a/g,b/g]};
const mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]), div=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
const square=a=>mul(a,a), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],one=[1n,1n];
const rev=e=>[e[1],e[0],e[3],e[2]], trans=e=>[e[0],e[2],e[1],e[3]];
const tests=[
 [0n,30029n,[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]]],
 [-21n,83621n,[[79,20,74,103],[76,59,89,118],[16,47,86,124],[58,68,107,136],[25,11,32,106],[91,50,77,100],[88,44,110,124]]]
];
let edges=0, loops=0, overlapLoops=0, equalityLoops=0, exactFactors=0;
for(const [kap,p,rows] of tests){
 const B=rows.map(e=>e.map(BigInt)), n=B.length;
 function f(x){return x*x*x+kap*x}
 const score=B.map(e=>e.map(f));const level=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]);const t=level(B[0]);
 assert(t!==0n && t%p===0n && B.every(e=>level(e)===t&&level(trans(e))===t&&level(rev(e))===-t&&level(rev(trans(e)))===-t));
 const Q=(x,y)=>x*x+x*y+y*y+kap;
 const phi=(x,y,u,v)=>[(f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x)];
 const word=(e,g)=>{
   const u=[...e,...g];
   const face=(a,b,h)=>{const z=(1<<(3-a-b))*h;return phi(u[z],u[z+(1<<a)],u[z+(1<<b)],u[z+(1<<a)+(1<<b)])};
   const L=[face(0,2,0),face(0,2,1),face(0,1,0),face(0,1,1)];
   if(L.some(pair=>pair.some(x=>!x||x%p===0n)))return null;
   return div(mul(frac(...L[0]),frac(...L[1])),mul(frac(...L[2]),frac(...L[3])));
 };
 const all=Array.from({length:n},()=>Array(n).fill(null));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const e=B[i],g=B[j];if(new Set([...e,...g]).size!==8)continue;
   const w=word(e,g),wr=word(rev(e),rev(g)),v=word(trans(e),trans(g)),vr=word(rev(trans(e)),rev(trans(g)));
   if(!w||!wr||!v||!vr)continue;
   const h=div(w,wr),v1=div(v,vr),P=score[i],U=score[j],d=U.map((x,k)=>x-P[k]);
   const unary=(S,k)=>frac(S[0]-S[k]-t,S[0]-S[k]);
   assert(eq(h,mul(mul(unary(P,2),unary(U,2)),frac(d[0]*d[2],d[1]*d[3]))));
   assert(eq(v1,mul(mul(unary(P,1),unary(U,1)),frac(d[0]*d[1],d[2]*d[3]))));
   all[i][j]=[mul(h,v1),div(h,v1)];
   assert(all[i][j].every(r=>r[0]!==0n)&&d.every(z=>z!==0n)); edges++;
 }
 for(let e=0;e<n;e++)for(let e1=0;e1<n;e1++)for(let g=0;g<n;g++)for(let g1=0;g1<n;g1++){
   const A=all[e][g],B1=all[e1][g],C=all[e][g1],D=all[e1][g1];if(!A||!B1||!C||!D)continue;
   const shared=score[e].filter((x,i)=>x===score[e1][i]).length;
   if(shared===1)overlapLoops++;
   const z=[];
   for(const [dir,l,r] of [[0,0,3],[1,2,1]]){
     const [p0,q0]=[score[e][l],score[e][r]],[p1,q1]=[score[e1][l],score[e1][r]];
     const R=u=>{const P=score[u][l],Q1=score[u][r];return frac((P-p1)*(Q1-q0),(P-p0)*(Q1-q1));};
     const hol=div(mul(B1[dir],C[dir]),mul(A[dir],D[dir]));
     assert(eq(hol,square(div(R(g),R(g1)))));z.push(hol);
     const [a,b]=R(g),P=score[g][l],Q1=score[g][r],a0=b-a,b0=a*q1-b*q0,c0=a*p0-b*p1,d0=b*p1*q0-a*p0*q1;
     assert.equal(a0*P*Q1+b0*P+c0*Q1+d0,0n);
     assert.equal((a0*P+c0)*(a0*Q1+b0),a*b*(p1-p0)*(q0-q1));
     if(p0!==p1&&q0!==q1&&a!==b)exactFactors++;
     if(p0===p1&&q0!==q1)assert(eq(R(g),frac(Q1-q0,Q1-q1)));
     if(q0===q1&&p0!==p1)assert(eq(R(g),frac(P-p1,P-p0)));
   }
   if(z.every(x=>eq(x,one)))equalityLoops++;loops++;
 }
}
assert(overlapLoops>0&&edges>40&&loops>500&&exactFactors>0);
console.log(JSON.stringify({edges,loops,overlapLoops,equalityLoops,exactFactors}));
