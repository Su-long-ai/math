"use strict";
const L=[
  [27,437,174,238],[170,462,142,330],[245,369,39,55],[414,416,126,424],
].map(X=>X.map(BigInt));
const primes=[10711,27127,84967,26647].map(BigInt);
const first=4397n,T=64723840n;
const es=[[0,1],[2,1],[2,3],[0,3]];
function fac(k){const out=[];for(let i=2n;i*i<=k;i++)if(k%i===0n){let a=0;while(k%i===0n){a++;k/=i;}out.push([i,a]);}if(k>1n)out.push([k,1]);return out;}
const g=x=>x*x*x,J=A=>g(A[0])+g(A[1]),t=A=>J(A)-g(A[2])-g(A[3]);
if(!L.every(A=>t(A)===T)||T%first!==0n||new Set(L.flat()).size!==16)throw Error("bad actual roots");
const mod=(x,q)=>(x%q+q)%q;
function exp(x,k,q){let z=1n;for(x=mod(x,q);k;k>>=1n,x=mod(x*x,q))if(k&1n)z=mod(z*x,q);return z;}
function clean(xs,q){return new Set(xs.map(x=>exp(x,2n,q))).size===xs.length
&&new Set(xs.map(x=>exp(x,6n,q))).size===xs.length;}
function live(A,B,q){
 const f=x=>mod(g(x),q),E=(a,b)=>mod(a*a+a*b+b*b,q);
 function port(x,y,a,v){
 const j=mod(x-y,q),k=mod(a-v,q),r=mod(a-x,q),s=mod(v-y,q),
 G=mod(f(x)-f(y),q),D=mod(f(a)-f(v),q),U=mod(f(a)-f(x),q),V=mod(f(v)-f(y),q);
 return [j,k,mod(j-k,q),r,s,G,D,mod(G-D,q),U,V,mod(j*j*E(a,v)-G*k,q),
 mod(r*E(v,y)-s*E(a,x),q)].every(Boolean);
 }
 const [x,u,y,v]=A,[a,w,b,z]=B;return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
function point(q,x,u,a,b){
 const m=v=>mod(v,q), inv=v=>{if(!m(v))throw Error("zero inverse");return exp(v,q-2n,q);};
 const C=m(g(x)+g(u)),S=m(x+u),s=m(a+b),l0=m(S-s);
 const y0=m(3n*(x*x+u*u-a*a-b*b)),K=m((x-a)*(x-b)*(u-a)*(u-b));
 if(!C||!S||!s||!l0||!K||m(g(a)+g(b))!==C)throw Error("bad actual quadratic");
 const eps=exp(K,(q-1n)/2n,q)===1n?1n:-1n;
 let A=1n;while(m(A*A+3n)!==0n)A++;
 let alpha=1n;while(m(alpha**4n-eps*K)!==0n)alpha++;
 const l=m(l0*inv(alpha)),y=m(y0*inv(alpha*alpha));
 const X=m(2n*A*m(y+A*l*l)),Z=m(2n*A*l*X),k=432n*eps;
 if(!X||m(Z*Z-X*X*X-k*X))throw Error("curve point");
 function add(P,Q){
  if(!P)return Q;if(!Q)return P;
  const [x,y]=P,[u,v]=Q;
  if(x===u&&!m(y+v))return null;
  const B=x===u?m((3n*x*x+k)*inv(2n*y)):m((v-y)*inv(u-x));
  const z=m(B*B-x-u);return [z,m(B*(x-z)-y)];
 }
 function mul(s){let P=[X,Z],Q=null;for(;s;P=add(P,P),s>>=1n)if(s&1n)Q=add(Q,P);return Q;}
 if(mul(q+1n))throw Error("the group order should annihilate this point");
 let ord=q+1n;for(const [l] of fac(ord))while(ord%l===0n&&!mul(ord/l))ord/=l;
 if(ord<=8n||!fac(ord).some(([l])=>l**5n>=q))throw Error("8-kernel or no large factor on this true edge");
 return {eps,X,Z,order:ord,orderFactorization:fac(ord)};
}
if(!clean(L.flat(),first))throw Error("first mask failed");
const out=es.map(([i,j],a)=>{
 const h=J(L[i])-J(L[j]),q=primes[a], z=fac((q+1n)/8n);
 if(fac(q).length!==1||fac(q)[0][0]!==q||q%48n!==7n||z.some(([l,k])=>l**5n<q||k!==1)
 || !h || h%q || h%first===0n || T%q===0n || !clean(L[i].concat(L[j]),q)
 || !live(L[i],L[j],q)||!live(L[i],L[j],first))throw Error("old rough mask failed");
 return {q,h,oddPart:z,upper:point(q,...L[i].slice(0,2),...L[j].slice(0,2)),
 lower:point(q,...L[i].slice(2),...L[j].slice(2))};
});
console.log(JSON.stringify({p:first,T,roots:L,edges:out},(_,x)=>typeof x==="bigint"?String(x):x));
