#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x, m=(x,p)=>(x%p+p)%p;
const Q=(x,y)=>x*x+x*y+y*y, r=([x,y])=>x-y, score=([x,y])=>f(x)-f(y);
const N=(A,B)=>r(A)*Q(...B)-r(B)*Q(...A);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const vp=(x,p)=>{assert(x);let v=0;while(x%p===0n){x/=p;v++;}return v;};
const vphi=(A,B,p)=>vp(f(B[0])-f(A[0]),p)+vp(N(A,B),p)-vp(D(A,B),p);
const vV=(E,F,p)=>vphi(E[0],F[0],p)+vphi(E[1],F[1],p)-vphi(...E,p)-vphi(...F,p);
const h=(E,F,p)=>vphi(E[0],F[0],p)+vphi(E[1],F[1],p);
const E=[[249,34],[54,52]], G=[[1,20],[208,290]], F=[[36,369],[327,465]], H=[[8,309],[251,393]];
const X=[E,G,F,H].map(e=>e.map(c=>c.map(BigInt))), pOwn=[7517n,196193n,58511n,96353n], q=[14813n,1109n,13757n,26297n];
const t=15382089n, real=X.flat(2), U=[X.slice(0,2),X.slice(2)], prime=p=>{
 for(let i=2n;i*i<=p;i++)if(p%i===0n)return false; return p>1n;
};
assert.equal(new Set(real).size,16);assert(real.every(z=>z>0n));
for(const x of X)assert.equal(score(x[0])-score(x[1]),t);
for(const p of [...pOwn,...q]){
 assert(prime(p)); assert(m(t,p));
 for(const Y of [z=>z,f]){
   assert.equal(new Set(real.flatMap(z=>[m(Y(z),p), m(-Y(z),p)])).size,32);
   assert(real.every(z=>m(Y(z),p)));
 }
}

const L=43n, alpha=U[0][0], beta=U[0][1], phi=U[1][0], theta=U[1][1];
const g=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const rat=(n,d)=>{assert(d);let a=g(n,d)*(d<0n?-1n:1n);return [n/a,d/a];};
const add=(a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]), div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
function A(E,F){
 const [e,i]=E,[c,d]=F,j=r(e),k=r(i),v=r(c),s=r(d),
       G=score(e),H=score(c),T=score(e)-score(i);
 return add(mul([G-H,1n],add(rat(v,j-v),rat(k,k-s))),mul([T,1n],add(rat(k,k-j),rat(v,s-v))));
}
function V(E,F){
 const [e,i]=E,[c,d]=F,
  P=(a,b)=>rat((f(b[0])-f(a[0]))*N(a,b),D(a,b));
 return div(mul(P(e,c),P(i,d)),mul(P(e,i),P(c,d)));
}
const tw=(P)=>[P(alpha,phi),P(beta,theta),P(alpha,theta),P(beta,phi)];
const a=tw(A), v=tw(V), HZ=add(add(a[0],a[1]),neg(add(a[2],a[3]))), Z=div(mul(v[0],v[1]),mul(v[2],v[3]));
assert.equal(vp(Z[0],q[0])-vp(Z[1],q[0]),1);
assert(HZ[0]);const power=(x,k,p)=>{let a=1n;x=m(x,p);while(k){if(k&1n)a=a*x%p;x=x*x%p;k>>=1n;}return a;};
const R=(r,p)=>m(r[0]*power(r[1],p-2n,p),p);
let tested=0,powers=0,nonpowers=0,ordinary=0;
for(let p=2n*L+1n;p<50000n;p+=2n*L)if(prime(p)&&[...a,...v].every(([x,y])=>y%p)&&v.every(([x,y])=>x%p)){
 const zm=R(Z,p), hm=R(HZ,p), z1=power(zm,(p-1n)/L,p);
 const basis=([2n,3n,4n,5n,6n,7n,8n,9n,10n,11n,12n,13n,14n,15n,16n,17n,18n,19n,20n].map(x=>power(x,(p-1n)/L,p)).find(x=>x!==1n));
 if(!basis)continue;let map=new Map();for(let i=0n;i<L;i++)map.set(power(basis,i,p),i);
 const ee=v.map(x=>map.get(power(R(x,p),(p-1n)/L,p)));
 assert.equal(m(ee[0]+ee[1]-ee[2]-ee[3],L),map.get(z1));
 const vchi=Array.from({length:Number(L)-1},(_,i)=>Math.cos(2*Math.PI*(i+1)*Number(map.get(z1))/Number(L))).reduce((a,b)=>a+b,0)/(Number(L)-1);
 assert(Math.abs(vchi-(z1===1n?1:-1/(Number(L)-1)))<1e-12);
 if(p<3000n){
  const avg=Array.from({length:Number(p)-1},(_,i)=>Math.cos(2*Math.PI*Number(m(BigInt(i+1)*hm,p))/Number(p))).reduce((a,b)=>a+b,0)/(Number(p)-1);
  assert(Math.abs(avg-(hm===0n?1:-1/(Number(p)-1)))<1e-12);
 }
 tested++; if(z1===1n)powers++;else nonpowers++;
 if(!hm)ordinary++;
}
assert(tested>=25&&nonpowers&&powers);
console.log(JSON.stringify({ell:String(L),tested,powers,nonpowers,ordinary,H:HZ.map(String),Zbits:Z[0].toString(2).length+Z[1].toString(2).length}));
