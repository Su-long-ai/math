#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'), abs=x=>x<0n?-x:x, f=x=>x**3n, mod=(x,p)=>(x%p+p)%p;
const gap=([x,y])=>x-y, score=([x,y])=>f(x)-f(y);
const Q=(x,y)=>x*x+x*y+y*y;
const N=(a,b)=>gap(a)*Q(...b)-gap(b)*Q(...a);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function fr(n,d){assert(d);const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g];}
const sum=(a,b)=>fr(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=([n,d])=>[-n,d];
function v(x,p){assert(x);let a=0;while(x%p===0n){a++;x/=p;}return a;}
const vF=([n,d],p)=>v(n,p)-v(d,p);
const vP=(a,b,p)=>v(f(b[0])-f(a[0]),p)+v(N(a,b),p)-v(D(a,b),p);

const mul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]),div=(a,b)=>fr(a[0]*b[1],a[1]*b[0]),
      rev=([a,b])=>[b,a], P=(a,b)=>fr((f(b[0])-f(a[0]))*N(a,b),D(a,b));
function inv(a,q){let x=1n;for(let e=q-2n;e;e>>=1n,a=a*a%q)if(e&1n)x=x*a%q;return x;}
const red=([n,d],q)=>mod(n*inv(d,q),q);
function doOne(input,q){
 let [e,i,c,d]=input.map(a=>a.map(BigInt));
 const [j,k,r,s]=[e,i,c,d].map(gap), [x,y]=e,[u,v]=i,[z,w]=c,[z2,w2]=d;
 const t=score(e)-score(i), G=score(e),delta=G-score(c), ua=(r-j)/q;
 assert.equal(t,score(c)-score(d));assert(ua&&mod(ua,q));assert.equal((r-j)%q,0n);assert(mod(k-s,q));
 const A=sum(sum(fr(delta*r,j-r),fr(delta*k,k-s)),sum(fr(t*k,k-j),fr(t*r,s-r)));
 const H=sum(fr(delta,1n),sum(fr(delta*(z-x),j-r),fr(-delta*(w2-v),k-s)));
 assert.equal(vF(A,q),-1);assert.equal(vF(H,q),-1);
 const aa=red(fr(A[0]*q,A[1]),q), hh=red(fr(H[0]*q,H[1]),q);
 assert.equal(hh,mod(3n*j*(x-z)**2n*(x+z-j)*inv(ua,q),q));
 assert.equal(mod(hh*inv(aa,q),q),mod((z-x)*inv(j,q),q));

 const G2=score(rev(i)), D2=score(rev(d)), Uf=f(v)-f(w2), Vf=f(u)-f(z2);
 const oldTheta1=div(P(e,c),[G,1n]),oldTheta2=div(P(rev(i),rev(d)),[G2,1n]);
 const oldQ=mul(fr(G2*Vf,D2*Uf),mul(oldTheta1,oldTheta2));
 const vert=mul(P(e,i),P(c,d)), V=div(mul(P(e,c),P(i,d)),vert);
 assert.deepEqual(oldQ, mul(V,div(vert,[G*D2,1n])));
 assert.equal(vF(V,q),0);assert.equal(vF(oldQ,q),0);
 const contracted=red(mul(V,fr(aa,hh)),q),
       pred=red(mul(fr(-j*Q(x,z),1n),div(P(i,d),vert)),q);
 assert.equal(contracted,pred);
 const nativeHigh=mod(x+j*hh*inv(aa,q),q);assert.equal(mod(z,q),nativeHigh);
 const roots=input.flat().map(BigInt),cNative=roots.filter(Z=>mod(Z,q)===nativeHigh);
 assert.deepEqual(cNative,[z]);
 const ghCand=roots.filter(Z=>mod(3n*j*(x-Z)**2n*(x+Z-j)*inv(ua,q),q)===hh);
 assert(ghCand.includes(z) && ghCand.length<=3);
 return {t:String(t), q:String(q), oldGraphDigit:String(hh), ordinaryDigit:String(aa),
    upperHeadRecovered:String(z),nativeOldQ:String(red(oldQ,q)), contracted:String(contracted),
    nativeCubicCandidates:ghCand.map(String)};
}
console.log(JSON.stringify(doOne([[59,12],[362,148],[31,355],[129,142]],53n)));

{
 const P=7n,M=3n,v=2n,N=Number(P), e=(a,b=P)=>{const t=2*Math.PI*Number(mod(a,b))/Number(b);return [Math.cos(t),Math.sin(t)];};
 const add=(u,v)=>[u[0]+v[0],u[1]+v[1]],err=(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]));
 for(let U=0n;U<P;U++)for(let D=0n;D<P;D++)for(let Z=0n;Z<P;Z++){
  let L=[0,0];
  for(let u=1n;u<P;u++)for(let d=0n;d<P;d++)for(let z=0n;z<P;z++)L=add(L,e(M*d*z*inv(u,P)-U*u-D*d-Z*z));
  assert(err(L,[mod(U+D*Z*inv(M,P),P)===0n?N*(N-1):-N,0])<1e-10);
 }
 for(let U=0n;U<P;U++)for(let D=0n;D<P;D++){
   let L=[0,0];
   for(let u=1n;u<P;u++)for(let d=0n;d<P;d++)L=add(L,e(M*v*d*inv(u,P)-U*u-D*d));
   assert(err(L,D?e(-U*M*v*inv(D,P)).map(z=>z*N):[0,0])<1e-10);
 }
 for(let a=-10n;a<10n;a++)for(let k=0n;k<P;k++){
   let L=[0,0];for(let y=0n;y<P;y++)L=add(L,e((k+y*P)*a,P*P));
   assert(err(L.map(x=>x/N),a%P===0n?e(k*a/P):[0,0])<1e-10);
 }
 console.log(JSON.stringify({smallPrime:N,graphModes:N**3,ordinaryModes:N**2,squareLiftTests:20*N}));
}
