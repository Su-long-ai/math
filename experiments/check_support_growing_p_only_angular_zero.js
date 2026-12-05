#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function E(b,w){return[w+b*b,w-b*b,b*w+1n,b*w-1n];}
function R(b,z){return[b*z-1n,b*z+1n,z-b*b,z+b*b];}
const f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y;
function level([x,y,u,v]){return f(x)-f(y)-f(u)+f(v);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a;}
const rat=(a,b)=>{if(b===0n)throw Error('pole');if(b<0n){a=-a;b=-b;}const c=gcd(a,b);return[a/c,b/c];};
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
function sqrt(x){if(x<2n)return x;let a=x,b=(x+1n)/2n;while(b<a){a=b;b=(a+x/a)/2n;}return a;}
const absSq=x=>x>=0n&&sqrt(x)**2n===x;
function phase(A,B){
 const root=[...A,B[0],B[2],B[1],B[3]];
 const face=(a,b,c,l)=>{
  const i=l<<c,j=1<<a,k=1<<b;
  const [x,y,u,v]=[root[i],root[i|j],root[i|k],root[i|j|k]];
  const N=(x-y)*Q(u,v)-(u-v)*Q(x,y);
  const D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
  if(!N||!D||u===x)throw Error('dead');
  return rat((f(u)-f(x))*N,D);
 };
 let angular=[1n,1n];
 for(let a=0;a<3;a++){
  const b=(a+1)%3,c=(a+2)%3;
  angular=mul(angular,div(mul(face(a,c,b,0),face(a,c,b,1)),mul(face(a,b,c,0),face(a,b,c,1))));
 }
 const [x,y,u,v]=A,[X,Y,U,V]=B,Dy=f(U)-f(y),Du=f(Y)-f(u);
 const J=(f(v)-f(y))*(f(v)-f(u))*(f(U)-f(X))*(f(Y)-f(X));
 const t=div(angular,[J,1n]);
 const square=div(t,[Dy*Du,1n]);
 assert(absSq(square[0])&&absSq(square[1]));
 return t;
}
// A single constant b/w/z witness that the required face polynomials
// along all four type-pair combinations are not identically zero.
for(const A of [E(3n,133n),R(3n,133n)])for(const B of [E(3n,271n),R(3n,271n)])phase(A,B);
for(const [p,num] of [[47n,6],[59n,5],[103n,4],[23n,26]]){
 const mod=x=>(x%p+p)%p, b=p+1n,t=2n*(b**6n-1n);
 assert(t!==0n&&mod(t)===0n);
 const inv=x=>{for(let y=1n;y<p;y++)if(mod(x*y)===1n)return y;throw Error('nonunit');};
 const chi=x=>{x=mod(x);assert(x!==0n);for(let y=1n;y<p;y++)if(mod(y*y)===x)return 1;return -1;};
 const unit=x=>{assert(x!==0n);while(mod(x)===0n)x/=p;return mod(x);};
 const raw=x=>mod(x*mod((p/2n)*inv(2n))+p/10n), sc=x=>mod(f(x)*mod((p/2n)*inv(8n))+p/10n);
 const head=x=>raw(x)>=p/2n&&raw(x)<p/2n+p/5n&&sc(x)>=p/2n&&sc(x)<p/2n+p/5n;
 const tail=x=>raw(x)<p/5n&&sc(x)<p/5n;
 const roster=[], roots=new Set();
 for(let type=0;type<2;type++){
  let made=0;
  for(let k0=0;made<num;k0++){
    const w=b*b+20n+BigInt(k0)*p+mod((type?-1n:1n)-b*b-20n);
    const A=(type?R:E)(b,w);
    if(A.some(x=>roots.has(x))||new Set(A).size!==4)continue;
    let live=true;
    try{for(const [B] of roster){phase(A,B);phase(B,A);}}catch(e){live=false;}
    if(!live)continue;
    assert.equal(level(A),t);
    assert(mod((A[0]-A[1])*(A[2]-A[3]))===4n && head(A[0])&&tail(A[1])&&head(A[2])&&tail(A[3]));
    roster.push([A,type]);for(const a of A)roots.add(a);made++;
  }
 }
 assert.equal(roots.size,8*num);
 const hist=new Int32Array(Number(p));
 for(let i=0;i<roster.length;i++)for(let j=0;j<roster.length;j++)if(i!==j){
   const [A,ei]=roster[i],[B,ej]=roster[j], [x,y,u,v]=A,[X,Y,U,V]=B;
   const [j0,k0,r,s]=[x-y,u-v,X-U,Y-V],g=f(x)-f(y),g0=f(X)-f(U);
   const H=mod(mod((g-g0)*(j0*k0-r*s))*inv((j0-r)*(k0-s)));
   assert.equal(H,mod(ei?-8n:8n));
   const vword=phase(A,B),sgn=chi(unit(vword[0]))*chi(unit(vword[1]));
   assert.equal(sgn,ei===ej?-1:1);
   hist[Number(H)]+=sgn;
 }
 assert.equal(hist[8],num);assert.equal(hist[Number(p)-8],num);
 assert.equal(hist.reduce((a,b)=>a+Math.abs(b),0),2*num);
 console.log(JSON.stringify({p:String(p),n:roots.size,rows:roster.length,exact_t:String(t),coefficient_bound:2*num,
                            actual_offdiag_mass:roster.length*(roster.length-1)}));
}
console.log('PASS growing full-P native old angular obstruction: both matched supports, all offdiagonal rational words, universe-sized same-roster sum');
