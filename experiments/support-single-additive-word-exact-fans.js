'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const fac=(a,b=1n)=>{assert(b!==0n,'zero denominator');let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g];};
const plus=(X,Y)=>fac(X[0]*Y[1]+X[1]*Y[0],X[1]*Y[1]);
const minus=(X,Y)=>plus(X,[-Y[0],Y[1]]);
const times=(X,Y)=>fac(X[0]*Y[0],X[1]*Y[1]);
const ord=(x,p)=>{if(!x)return Infinity;let i=0;while(x%p===0n){x/=p;i++;}return i;};
const f=x=>x*x*x;
const rows=[[1,198,217,262],[7,10,39,40],[110,113,12,49],[162,165,35,66],
 [2,56,53,69],[76,130,62,126],[5,6,14,19]].map(xs=>xs.map(BigInt));
const T=4024n, oldP=503n, q=97n;
const features=([x,y,u,v])=>[x-y,u-v,f(x)-f(y),f(u)-f(v)];
const A=(j,k,r,s)=>plus(fac(r,j-r),fac(k,k-s));
const H=([j,k,G],[r,s,Gp])=>times(fac(G-Gp),A(j,k,r,s));
const Vleft=([j,k])=>fac(T*k,k-j);
const Vright=([r,s])=>fac(T*r,s-r);
const full=(E,F)=>plus(H(E,F),plus(Vleft(E),Vright(F)));
const all=rows.flatMap(X=>X.flatMap(x=>[x,oldP-x]));
assert(new Set(all).size===56&&T%oldP===0n,'old simultaneous signed raw chart; inert cubic');
const S=rows.map(features);
let numeratorChecks=0,gapResultants=0,rectangles=0,states=0;
for(let i=0;i<S.length;i++){
 const [j,k,g,h]=S[i],[x,y,u,v]=rows[i];assert(g-h===T&&j!==k,'true exact t');
 assert(4n*g===j*(j*j+3n*(x+y)**2n),'upper midpoint');
 assert(4n*h===k*(k*k+3n*(u+v)**2n),'lower midpoint');
 for(let c=-10n;c<=10n;c++){const alpha=j+c*k, R=f(x)-f(x-alpha)-T;
  assert(R%k===0n,'exact seam resultant divides by true lower gap');gapResultants++;
 }
 for(let a=0;a<i;a++){
   const [r,s]=S[a];if(j===r||k===s)continue;
   const [p,d]=A(j,k,r,s);assert(p*(j-r)*(k-s)===(j*k-r*s)*d,'literal multiplication');numeratorChecks++;
 }
}
for(const [a,b] of [[1,4],[2,5],[3,4]]) {
 const fullRect=minus(minus(full(S[0],S[a]),full(S[6],S[a])),minus(full(S[0],S[b]),full(S[6],S[b])));
 const HRect=minus(minus(H(S[0],S[a]),H(S[6],S[a])),minus(H(S[0],S[b]),H(S[6],S[b])));
 assert(fullRect[0]===HRect[0]&&fullRect[1]===HRect[1],'exact unary cancellation');
 const v=ord(fullRect[0],q)-ord(fullRect[1],q);
 assert(v===-1,'fresh raw-gap simple pole on true rectangle');rectangles++;
}
const headGroup=S.slice(1,4),other=S.slice(4,6),j=headGroup[0][0]+2n*q;
for(let G=0n;G<q;G++)for(let k=0n;k<q;k++){
 const i=headGroup.find(F=>(G-F[2])%q!==0n&&(k-F[1])%q!==0n);
 const b=other.find(F=>(k-F[1])%q!==0n);
 assert(i&&b,'conditional local 3+2 fresh valuation sampler gate');
 const L=H([j,k,G],i),R=H([j,k,G],b);
 assert(ord(L[1],q)===1&&ord(R[1],q)===0,'synthetic local pole versus integral');
 states++;
}
const determinant=(M)=>plus(minus(times(M[0][0],minus(times(M[1][1],M[2][2]),times(M[1][2],M[2][1]))),
 times(M[0][1],minus(times(M[1][0],M[2][2]),times(M[1][2],M[2][0])))),
 times(M[0][2],minus(times(M[1][0],M[2][1]),times(M[1][1],M[2][0]))));
const model=(u,constG=false)=>{const j=u,k=2n*u+7n,G=constG?4n:u*u+11n*u,W=constG?21n:u**3n;
 const B=A(j,k,17n,19n);return [fac(1n),B,minus(times(fac(G),B),fac(W))];};
assert(determinant([1n,2n,3n].map(u=>model(u)))[0]!==0n,'nonconstant explicit evaluation');
assert(determinant([1n,2n,3n].map(u=>model(u,true)))[0]===0n,'constant G,L obstruction');
console.log(JSON.stringify({t:String(T),oldPrime:String(oldP),transverse:String(q),numeratorChecks,gapResultants,rectangles,states}));