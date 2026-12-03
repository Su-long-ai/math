"use strict";
const old=(()=>{
const M=(x,p)=>(x%p+p)%p;
const p=4397,kap=0;
const F=x=>x**3+kap*x;
const E=(x,y)=>x*x+x*y+y*y+kap;

const T=A=>F(A[0])+F(A[1])-F(A[2])-F(A[3]);
const J=A=>F(A[0])+F(A[1]);
const t=64723840;
const sq=(x,p)=>Number(BigInt(x)**2n%BigInt(p));
const primes=n=>{let a=Math.abs(n),L=[];for(let d=2;d*d<=a;d++)if(a%d===0){L.push(d);while(a%d===0)a/=d;}if(a>1)L.push(a);return L;};
const clean=(L,p)=>new Set(L.map(x=>sq(x,p))).size===L.length
 && new Set(L.map(x=>sq(F(x),p))).size===L.length;
function live(A,B,p){
 const f=x=>M(F(x),p), e=(x,y)=>M(E(x,y),p);
 function port(x,y,a,v){
 const j=M(x-y,p),q=M(a-v,p),h=M(j-q,p),r=M(a-x,p),s=M(v-y,p),G=M(f(x)-f(y),p),D=M(f(a)-f(v),p),U=M(f(a)-f(x),p),V=M(f(v)-f(y),p);
 return [j,q,h,r,s,G,D,M(G-D,p),U,V,M(j*j*e(a,v)-G*q,p),M(r*e(v,y)-s*e(a,x),p)].every(Boolean);
 }
 const [x,u,y,v]=A,[a,w,b,z]=B;
 return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
function qmark(a,b){
 let h=J(a)-J(b); if(h%p===0||!live(a,b,p))return [];
 return primes(h).filter(q=>q>37&&q%12===7&&q<50000&&q!==p&&t%q!==0&&clean(a.concat(b),q)&&live(a,b,q));
}

const scores=new Map,M0=700;
for(let x=1;x<=M0;x++)for(let y=x+1;y<=M0;y++){let J=F(x)+F(y);
 if(!scores.has(J))scores.set(J,[]);scores.get(J).push([x,y]);}
const pool=[];
for(let [J,A] of scores){let B=scores.get(J-t);if(!B)continue;
 for(let a of A)for(let b of B)if(new Set(a.concat(b)).size===4&&clean(a.concat(b),p)){ const X=a.concat(b);pool.push(X);}}
const cache=new Map,d=X=>X[0]+X[1]-X[2]-X[3];
function qf(i,j){const k=i+":"+j;if(!cache.has(k))cache.set(k,qmark(pool[i],pool[j]));return cache.get(k);}
let hit;
outer:for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++){
 if(d(pool[i])===d(pool[j])||!clean(pool[i].concat(pool[j]),p))continue;const a=qf(i,j);if(!a.length)continue;
 for(let k=j+1;k<pool.length;k++) {
  if(!clean(pool[i].concat(pool[j],pool[k]),p)||d(pool[k])===d(pool[j]))continue;const b=qf(k,j);if(!b.length)continue;
  for(let l=k+1;l<pool.length;l++){
   const A=[i,j,k,l].map(i=>pool[i]);if(new Set(A.flat()).size!==16||!clean(A.flat(),p)||d(A[2])===d(A[3])||d(A[0])===d(A[3]))continue;
   const c=qf(k,l),d0=qf(i,l);if(!c.length||!d0.length)continue;
   let Q;for(let q0 of a)for(let q1 of b)for(let q2 of c)for(let q3 of d0)if(new Set([q0,q1,q2,q3]).size===4&&Math.max(q0,q1,q2,q3)<=8*Math.min(q0,q1,q2,q3))Q=[q0,q1,q2,q3];
   if(!Q)continue;const V=A.map(J), h=[V[0]-V[1],V[2]-V[1],V[2]-V[3],V[0]-V[3]],L=A.map(d);
   hit={A,Q,h,p,t,degree:pool.length,L,gaps:[L[0]-L[1],L[2]-L[1],L[2]-L[3],L[0]-L[3]]};break outer;
  }
 }
}
return hit;

})();
if(!old)throw Error("No actual q≡7 mod 12 rainbow");
const M=(x,q)=>(x%q+q)%q;
function e(x,k,q){let z=1;for(x=M(x,q);k;k=Math.floor(k/2),x=M(x*x,q))if(k%2)z=M(z*x,q);return z;}
function inv(x,q){if(!M(x,q))throw Error("zero inverse");return e(x,q-2,q);}
function geo(q){
 const A=Array.from({length:q-1},(_,i)=>i+1).find(a=>M(a*a+3,q)===0);
 if(!A||q%12!==7)throw Error("expected sqrt(-3) and supersingular q");
 const alphas=new Map;
 for(let a=1;a<q;a++){const k=e(a,4,q);if(!alphas.has(k))alphas.set(k,a);}
 function point(x,u,a,b){
  const C=M(x**3+u**3,q),S=M(x+u,q),s=M(a+b,q),L=M(S-s,q),
        Y=M(3*(x*x+u*u-a*a-b*b),q);
  const K=[x-a,x-b,u-a,u-b].reduce((P,z)=>M(P*M(z,q),q),1);
  if(!C||C!==M(a**3+b**3,q)||!K||!s||!S||!L)throw Error("outside geometric hypotheses");
  const eps=alphas.has(K)?1:-1,alpha=alphas.get(M(eps*K,q));
  if(!alpha)throw Error("bad twist rep");
  const d=M(L*inv(alpha,q),q),v=M(Y*inv(alpha*alpha,q),q),B=M(36*eps,q);
  if(M(v*v+3*e(d,4,q)-B,q))throw Error("quartic equality");
  const X=M(2*A*M(v+A*d*d,q),q),Z=M(2*A*d*X,q),g=M(432*eps,q);
  if(!X||M(Z*Z-X*X*X-g*X,q))throw Error("elliptic equality");
  if(M(Z*inv(2*A*X,q)-d,q)||M(X*inv(2*A,q)-A*d*d-v,q))throw Error("inverse equality");
  const rat=M(Y*inv(L*L,q),q);
  if(M((rat*(S-s)-S-s)*S*s+2*C,q))throw Error("target sum quadratic identity");
  return {X,Z,eps,rat};
 }
 function add(l,r,eps) {
  if(!l)return r;if(!r)return l;
  const g=M(432*eps,q),[x,z]=l,[y,w]=r;
  if(x===y&&M(z+w,q)===0)return null;
  const slope=x===y?M((3*x*x+g)*inv(2*z,q),q):M((w-z)*inv(y-x,q),q);
  const X=M(slope*slope-x-y,q),Z=M(slope*(x-X)-z,q);return [X,Z];
 }
 function order(P){
  let S=null; for(let j=1;j<=q+1;j++){S=add(S,[P.X,P.Z],P.eps);if(!S)return j;}
  throw Error("point order not found");
 }
 function reverse(P,Q){
  const g=M(432*P.eps,q),ai=inv(P.X,q);
  if(!(P.eps===Q.eps&&Q.X===M(g*ai,q)&&Q.Z===M(-g*P.Z*ai*ai,q)))throw Error("reverse equals 2-torsion translation");
  if(add([P.X,P.Z],[0,0],P.eps).join()!==[Q.X,Q.Z].join())throw Error("independent group law failed");
 }
 return {point,order,reverse};
}
let cases=0,maxFiber=0;
for(const q of [7,19,31,43,67,79,103]){
 const G=geo(q),groups=new Map;
 const clean=A=>new Set(A.map(x=>e(x,2,q))).size===A.length
 && new Set(A.map(x=>e(x,6,q))).size===A.length;
 for(let x=0;x<q;x++)for(let u=0;u<q;u++){
  const C=M(x**3+u**3,q);
  if(!C||!clean([x,u]))continue;
  if(!groups.has(C))groups.set(C,[]);groups.get(C).push([x,u]);
 }
 for(const L of groups.values())for(const [x,u] of L){
  const seen=new Map;
  for(const [a,b] of L)if(clean([x,u,a,b])){
   const P=G.point(x,u,a,b),Q=G.point(a,b,x,u);
   G.reverse(P,Q);
   const k=[P.eps,P.X,P.Z].join(),v=(seen.get(k)||0)+1;seen.set(k,v);
   if(v>4)throw Error("geometric point fibre >4");
   cases++;maxFiber=Math.max(maxFiber,v);
  }
 }
 for(const sig of [1,-1]){
  let count=1;
  for(let x=0;x<q;x++){const f=M(x*x*x+432*sig*x,q);count+=f?1+(e(f,(q-1)/2,q)===1?1:-1):1;}
  if(count!==q+1)throw Error("wrong supersingular point count");
 }
}
const E=[[0,1],[2,1],[2,3],[0,3]];
const actual=E.map(([a,b],i)=>{
 const q=old.Q[i],G=geo(q),A=old.A[a],B=old.A[b],
  U=G.point(...A.slice(0,2),...B.slice(0,2)),V=G.point(...A.slice(2),...B.slice(2));
 const w=G.order(U),z=G.order(V);
 if((q+1)%w||(q+1)%z)throw Error("wrong actual order");
 return {q,upper:U,lower:V,ordUpper:w,ordLower:z};
});
console.log(JSON.stringify({old,actual,cases,maxFiber}));
