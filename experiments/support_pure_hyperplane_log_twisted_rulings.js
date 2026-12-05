#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");

let trueRows=0, nonplaneChecks=0, boundaryChecks=0, ambientChecks=0, quotientChecks=0;
const cubes=X=>X.reduce((sum,x)=>sum+x*x*x,0n);
const r=s=>[s*s*s+24n*s-9n,-s*s*s-24n*s-9n,
            3n*s*s+6n*s+36n,3n*s*s-6n*s+36n,1n];
// Signed-palette example, not a positive two-plus/two-minus claim.
for(let s=20n;s<220n;++s){
  const x=r(s);
  assert.equal(x[0]+x[1],-18n);
  assert.equal(cubes(x.slice(0,4)),91854n);
  assert.equal(new Set(x.slice(0,4).map(y=>y<0n?-y:y)).size,4);
  assert.equal(x[2]-x[3],12n*s);
  assert.equal(x[2]+x[3]-72n,6n*s*s);
  assert.equal(x[0]+9n-(x[2]-x[3])*2n,s*s*s);
  trueRows++;
}
// Projective binary-cubic coordinate rank: {W, X3-X4, X3+X4-72W,
// X1+9W-2(X3-X4)} = {1,12s,6s²,s³}. Independent; W has order3 at infinity.
for(let a=-4n;a<=5n;a++) for(let b=-4n;b<=5n;b++) for(let c=-4n;c<=5n;c++) for(let d=-4n;d<=5n;d++){
  if(new Set([a,b,c,d]).size!==4)continue;
  const vals=[a,b,c,d];
  let vandermonde=1n;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)vandermonde*=vals[j]-vals[i];
  assert.notEqual(vandermonde,0n);
  nonplaneChecks++;
}

for(const p of [7,11,13,17]){
 const m=x=>(x%p+p)%p, inv=x=>{for(let i=1;i<p;i++)if(m(i*x)===1)return i;throw new Error("zero");};
 function rank(X){
   const A=X.map(v=>v.slice()); let row=0;
   for(let j=0;j<A[0].length&&row<A.length;j++){
     const k=A.findIndex((x,i)=>i>=row&&x[j]);
     if(k<0)continue;
     [A[k],A[row]]=[A[row],A[k]];
     const q=inv(A[row][j]); for(let i=j;i<A[row].length;i++)A[row][i]=m(q*A[row][i]);
     for(let k2=row+1;k2<A.length;k2++){
       const u=A[k2][j]; for(let i=j;i<A[row].length;i++)A[k2][i]=m(A[k2][i]-u*A[row][i]);
     }
     row++;
   }
   return row;
 }
 function test(X,a){
   const cov=X.map((x,i)=>m(a[i]*x*x)), pivot=cov.findIndex(Boolean);
   const U=X.flatMap((_,i)=>i===pivot?[]:[X.map((_,j)=>i===j?1:j===pivot?m(-cov[i]*inv(cov[pivot])):0)]);
   const G=U.map(u=>U.map(v=>m(u.reduce((s,x,i)=>s+a[i]*X[i]*x*v[i],0))));
   assert.equal(rank(G),X.filter(Boolean).length-2);
 }
 function projective(n,fn){
   for(let i=n-1;i>=0;i--)for(let j=0;j<p**(n-i-1);j++){
     const v=Array(n).fill(0);v[i]=1;let r=j;
     for(let k=i+1;k<n;k++){v[k]=r%p;r=Math.floor(r/p);}
     fn(v);
   }
 }
 projective(4,X=>{if(m(X.reduce((s,x)=>s+x*x*x,0))!==0)return;test(X,[1,1,1,1]);boundaryChecks++;});
 for(const t of [1,2,5])projective(5,X=>{
    const expr=X.slice(0,4).reduce((s,x)=>s+x*x*x,0)-t*X[4]**3;
    if(m(expr)!==0)return;
    test(X,[1,1,1,1,-t]);ambientChecks++;
 });
 for(let u=0;u<p;u++)for(let v=0;v<p;v++){
   const X=m(u*u*u),Y=m(v*v*v),W=m(u*v);
   assert.equal(m(X*Y-W**3),0);assert.equal(!W,!X||!Y);
   quotientChecks++;
 }
}
console.log(JSON.stringify({trueRows,nonplaneChecks,boundaryChecks,ambientChecks,quotientChecks}));
