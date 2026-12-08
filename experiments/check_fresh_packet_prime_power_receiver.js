#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const p=103n, e=140, kap=4n;
const f=x=>x*x*x+kap*x,Q=(x,y)=>x*x+x*y+y*y+kap;
const mod=(x,q)=>(x%q+q)%q;
function inv(a,m){
 let [u,v,R,S]=[m,mod(a,m),0n,1n];
 while(v){const q=u/v;[u,v]=[v,u-q*v];[R,S]=[S,R-q*S];}
 assert.equal(u,1n);return mod(R,m);
}
const forms=(a,u,v)=>[a+5n*u,a-5n*u,a+5n*v,a-5n*v,a+3n*u+4n*v,a-3n*u-4n*v,a-4n*u+3n*v,a+4n*u-3n*v];
const C=([x,y,X,Y])=>f(x)-f(y)-f(X)+f(Y);
const flat=([x,y,X,Y])=>[Y,X,y,x];
const det=([x,y,X,Y])=>(x-y)**2n-(X-Y)**2n;
function hpart([x,y,X,Y],[u,v,U,V]){
 const a=x-u,b=y-v,c=X-U,d=Y-V;
 return [(f(x)-f(X)-f(u)+f(U))*(a*b-c*d),(a-c)*(b-d)];
}
let local=null;
for(let v=1n;v<35n&&!local;v++)for(let a=0n;a<p&&!local;a++){
 const z=forms(a,1n,v);
 const R=z.map(x=>mod(x,p));if(new Set(R).size!==8)continue;
 if(!R[0]||!R[4]||mod(Q(z[0],z[4]),p)!==0n||!mod(3n*(z[0]+z[4]),p))continue;
 const value=mod(f(z[0]),p);
 if(mod(f(z[4]),p)!==value||z.some((x,i)=>i!==0&&i!==4&&mod(f(x),p)===value))continue;
 for(const i of [1,2,3])for(const j of [5,6,7]){
   const ts=[0,4,j,i],nn=[5,6,7].filter(k=>k!==j),pp=[1,2,3].filter(k=>k!==i),es=[nn[0],pp[0],pp[1],nn[1]];
   const E=es.map(k=>z[k]),F=ts.map(k=>z[k]);
   assert.equal(C(E),C(F));
   if(!mod(C(F),p)||!mod(det(E),p)||!mod(hpart(E,F)[1],p)||!mod(hpart(flat(E),F)[1],p))continue;
   if(new Set(E.map(w=>mod(f(w),p))).size!==4)continue;
   local={a,v,ts,es};break;
 }
}
assert.ok(local!==null);
let a=local.a,h=p;
function root(t){const X=forms(t,1n,local.v);return [Q(X[0],X[4]),3n*(X[0]+X[4])];}
for(let i=1;i<e;i++){
 const [g,g1]=root(a);
 assert.equal(g%h,0n);
 a=mod(a-h*mod((g/h)*inv(g1,p),p),h*p);h*=p;
}
if(root(a)[0]%(h*p)===0n)a+=h;
a+=5n*h*p;
const Z=forms(a,1n,local.v), E=local.es.map(i=>Z[i]),F=local.ts.map(i=>Z[i]);
assert.ok(Z.every(x=>x>0n));assert.equal(new Set(Z).size,8);
assert.equal(C(E),C(F));assert.equal(Q(F[0],F[1])%h,0n);
assert.ok(Q(F[0],F[1])%(h*p)!==0n);
const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V, CC=C(F);
const [t1,t2]=[j*k-r*s,-r*k+j*s];
const slope=mod((r*t1+j*t2)*inv(j*t1+r*t2,h),h);
assert.equal(mod(k*slope-s,h),0n);
const B=flat(E),[n1,d1]=hpart(E,F),[n2,d2]=hpart(B,F);
assert.ok(d1%p!==0n&&d2%p!==0n);
const lambda=mod((n1*d2-n2*d1)*inv(d1*d2,h),h);
function normAt(k,base){
 const a=mod((-k*k-4n*kap)*inv(3n,base),base);
 const r=mod(slope*k,base);
 const b=mod((-r*r-4n*kap-4n*CC*inv(r,base))*inv(3n,base),base);
 const con=z=>[mod(z,base),0n,0n,0n],add=(u,v)=>u.map((w,i)=>mod(w+v[i],base)),
 sub=(u,v)=>u.map((w,i)=>mod(w-v[i],base)),sc=(u,z)=>u.map(w=>mod(w*z,base));
 const M=[0n,1n,0n,0n],N=[0n,0n,1n,0n];
 function mul(u,v){
   const w=con(0n);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
     const k=i^j,m=i&j;
     w[k]=mod(w[k]+u[i]*v[j]*(m&1?a:1n)*(m&2?b:1n),base);
   }
   return w;
 }
 const ff=x=>add(mul(mul(x,x),x),sc(x,kap));
 const a2=inv(2n,base);
 const [u,v,U,V]=[sc(add(M,con(k)),a2),sc(sub(M,con(k)),a2),sc(add(N,con(r)),a2),sc(sub(N,con(r)),a2)];
 function HP([x,y,X,Y]){
  const [a,b,c,d]=[sub(con(x),u),sub(con(y),v),sub(con(X),U),sub(con(Y),V)];
  return [mul(add(con(f(x)-f(X)),sub(ff(U),ff(u))),sub(mul(a,b),mul(c,d))),mul(sub(a,c),sub(b,d))];
 }
 const [c,d]=HP(E),[g,h]=HP(B);
 const P=sub(sub(mul(c,h),mul(g,d)),sc(mul(d,h),lambda));
 const columns=[con(1n),M,N,mul(M,N)].map(x=>mul(P,x));
 let out=0n;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)for(let k=0;k<4;k++)if(k!==i&&k!==j)for(let l=0;l<4;l++)if(l!==i&&l!==j&&l!==k){
   const J=[i,j,k,l];let n=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(J[a]>J[b])n++;
   out+=BigInt((-1)**n)*columns.reduce((a,x,m)=>a*x[J[m]],1n);
 }
 return mod(out,base);
}
assert.equal(normAt(mod(k,h),h),0n);
let zeros=0, nonzero=0;
for(let b=1n;b<p;b++){if(normAt(b,p)===0n)zeros++;else nonzero++;}
assert.ok(nonzero>0&&zeros<=42);
const [m,n]=[u+v,U+V];
assert.equal(mod(3n*m*m+k*k+4n*kap,h),0n);
assert.equal(mod(s*(3n*n*n+s*s+4n*kap)+4n*CC,h),0n);
console.log(JSON.stringify({privatePhysicalRoots:8,exactFreshPrime:Number(p),exactPrimePower:e,nonpure:true,fullDepthSlopeRead:true,fullDepthRelativeNormVanishing:true,primitiveNormZeros:zeros,primitiveNormNonzeros:nonzero,rawDigits:String(Z[0]).length,targetPitchExponent:Math.ceil(e/132)}));
