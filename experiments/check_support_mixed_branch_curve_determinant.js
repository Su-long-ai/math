(() => {
"use strict";
const check=(x,s)=>{if(!x)throw Error(s);};
function bareiss(grid){
 const m=grid.map(r=>r.slice()), n=m.length; let prev=1n,sign=1n;
 for(let i=0;i<n-1;i++){
  if(m[i][i]===0n){
   const p=m.findIndex((r,j)=>j>i&&r[i]!==0n);
   if(p<0)return 0n;
   [m[i],m[p]]=[m[p],m[i]];sign=-sign;
  }
  let pivot=m[i][i];
  for(let u=i+1;u<n;u++){
   const lhs=m[u][i];
   for(let v=i+1;v<n;v++){
    const num=m[u][v]*pivot-lhs*m[i][v];
    check(num%prev===0n,"exact Bareiss division");m[u][v]=num/prev;
   }
   m[u][i]=0n;
  }
  prev=pivot;
 }
 return sign*m[n-1][n-1];
}
function vP(x,p){
 check(x!==0n,"nonzero determinant fixture");
 let v=0;while(x%p===0n){x/=p;v++;}return v;
}
function matrix(points,e,K){
 const cols=[];
 for(let i=0;i<=K;i++)for(let j=0;j<e;j++)cols.push([BigInt(i),BigInt(j)]);
 return points.map(({x,u,v})=>cols.map(([i,j])=>x**i*u**j*v**(BigInt(e-1)-j)));
}
const p=5n,e=6,K=1,r=e*(K+1),expect=r*(r-1)/2;
// F(x,y)=x*y^6-1. With p-unit y-denominator use the literal
// chart; after row clearing, all y-denominator heights are exact.
const affine=Array.from({length:r},(_,i)=>{
 const v=1n+p*BigInt(i);
 return {x:v**6n,u:1n,v};
});
check(affine.every(({x,u,v})=>x*u**6n===v**6n&&v%p===1n&&x%p===1n),"literal chart actual rational points and unit derivative");
const A=vP(bareiss(matrix(affine,e,K)),p);
// Same exact curve, but denominators are divisible by p. In the
// reciprocal chart w=1/y, F_infty(x,w)=x-w^6, with unit x derivative.
const recip=Array.from({length:r},(_,i)=>{
 const u=p*BigInt(i+1);
 return {x:u**6n,u,v:1n};
});
check(recip.every(({x,u})=>x===u**6n&&x%p===0n&&u%p===0n),"reciprocal chart exact integral residue");
const B=vP(bareiss(matrix(recip,e,K)),p);
check(A>=expect&&B>=expect,"p-adic determinant jump in both actual charts");
// Exact limiting exponent inequalities at e=6, L=3, and rational
// coordinate height exponent C=12. The reported margin is 1/200.
const fixedK=5000n;
const num=3n*fixedK+2n*12n*(6n-1n),den=6n*(fixedK+1n)-1n;
check(200n*num<101n*den,"arch exponent tends to integral-axis 1/2 despite height 12 on rational axis");
const result={literal_chart_determinant_valuation:A,reciprocal_chart_determinant_valuation:B,
 required_binomial_valuation:expect,exact_arch_ratio:[num.toString(),den.toString()]};
if(typeof console!=="undefined")console.log(result);
return result;
})()
