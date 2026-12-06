#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let a=md(x,p),b=p,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1n);return md(u,p);};
const div=(x,y,p)=>md(x*inv(y,p),p);
const pow=(x,j,p)=>{let y=1n;for(x=md(x,p);j;j>>=1n,x=md(x*x,p))if(j&1n)y=md(y*x,p);return y;};
const logU=(x,p,m)=>{const q=p**BigInt(m),T=pow(md(x,p),p**BigInt(m-1),q),u=md(div(x,T,q)-1n,q);
 let v=1n,s=0n;for(let j=1n;j<=BigInt(2*m);j++){v*=u;let t=j,d=1n;while(t%p===0n){t/=p;d*=p;}s=md(s+(j%2n?1n:-1n)*(v/d)*inv(t,q),q);}
 return s;
};
const params=(p,type,S)=>{
 if(type===0)return [0n,1n,-((p*S)**2n),0n,1n,1];
 if(type===1)return [0n,1n,-S*S,0n,p*p,1];
 if(type===2)return [0n,1n,-S*S,0n,1n,0];
 const e=type===3?1n:-1n;return [2n*e*S,p,0n,e*S,p,1];
};
const prim=(a,b,p,S,C)=>{const [l0,l1,x0,x1,x2,r]=C,l=l0+l1*(a+b),Q=x0+x1*(a+b)+x2*a*b;
 const F=2n*l*Q,FX=2n*(l1*Q+l*(x1+x2*b)),FY=2n*(l1*Q+l*(x1+x2*a)),FXY=2n*(l1*(2n*x1+x2*(a+b))+l*x2);
 const d=a-b,D=d*d,L=F-p**BigInt(r)*S*D,LY=FY+2n*p**BigInt(r)*S*d;
 return [F,FX,FY,FXY,L,LY,d,r];
};
const qcalc=(a,b,p,q,S,C,lam,beta)=>{
 const [F,FX,FY,FXY,L,LY,d]=prim(a,b,p,S,C);
 if(!(F%p)||!(L%p))return null;
 const U=d*d*FX-2n*d*F, V=d*d*FY+2n*d*F;
 const UY= -2n*d*(FX+FY)+d*d*FXY+2n*F;
 const hx=div(S*U,F*L,q),hy=div(S*V,F*L,q);
 const H=md(-2n*lam+beta*div(S*(UY*F*L-U*(FY*L+F*LY)),(F*L)**2n,p),p);
 return [md(2n*lam*d+beta*hx,q),md(-2n*lam*d+beta*hy,q),H];
};
const fun=(a,b,p,m,S,C,lam,beta)=>{
 const [F,_u,_v,_w,L,_L,d,r]=prim(a,b,p,S,C),q=p**BigInt(m+r),K=p**BigInt(r);
 return md(lam*d*d+beta*logU(div(L,F,q),p,m+r)/K,p**BigInt(m));
};
const stats={coarseGradient:0,regularExceptions:0,primeSquareGradient:0,actualBlockLifts:0,projectedDiagonals:0};
for(const p of [7n,19n,31n,43n]){
 assert.equal(pow(3n,(p-1n)/2n,p),p-1n);
 for(let type=0;type<5;type++)for(const S of [1n,2n])for(const [lam,beta] of [[1n,1n],[1n,-1n],[2n,1n],[3n,5n]]){
  const C=params(p,type,S);let E=0;
  const bad=[];
  for(let a=1n;a<p;a++)for(let b=1n;b<p;b++){
   if(type===2&&(md(a-S,p)===0n||md(a+S,p)===0n||md(b-S,p)===0n||md(b+S,p)===0n))continue;
   const w=qcalc(a,b,p,p,S,C,lam,beta);if(!w||!w[2])continue;
   stats.coarseGradient++;
   if(a!==b&&w[0]===0n&&w[1]===0n){
    assert.equal(type,2);
    const z=a+b;assert.equal(md((a-b)**2n-3n*z*z+4n*S*S,p),0n);
    assert.equal(md(2n*lam*z*z*(z-S)*(z+2n*S)+beta*S*(2n*S-z),p),0n);
    E++;bad.push([a,b]);
   }
  }
  assert.ok(E<=8);stats.regularExceptions+=E;
  if(p>19n)continue;
  const q=p*p;
  for(let a=1n;a<q;a++)if(a%p)for(let b=1n;b<q;b++)if(b%p){
   if(type===2&&(md(a-S,p)===0n||md(a+S,p)===0n||md(b-S,p)===0n||md(b+S,p)===0n))continue;
   if(bad.some(([x,y])=>md(a,p)===x&&md(b,p)===y))continue;
   const w=qcalc(a,b,p,q,S,C,lam,beta);if(!w||!w[2])continue;
   assert.equal(w[0]===0n&&w[1]===0n,a===b);stats.primeSquareGradient++;
   if(a===b)stats.projectedDiagonals++;
   if((a+b)%17n===0n) for(const [i,j] of [[1n,0n],[1n,2n]]){
    const m=4,Q=p**4n,base=fun(a,b,p,m,S,C,lam,beta);
    const lift=fun(a+q*i,b+q*j,p,m,S,C,lam,beta);
    assert.equal(md(lift-base,Q),q*md(i*w[0]+j*w[1],q));stats.actualBlockLifts++;
   }
  }
 }
}
console.log(JSON.stringify(stats));
