"use strict";
const A=[1,2,4,5,7,9,12,15], P=x=>2*x**3+3*x*x-4*x+9, Q=x=>x*x+2*x;
const lU=3,lV=-2,b=5, v=[...A];
const map=new Map(), diff=(m,k,v)=>m.set(k,(m.get(k)||0)+v);
for(const x of A)for(const y of A)for(const z of A)for(const w of A){
 const U=P(x)+P(w),V=P(y)+P(z), T=U-V, L=lU*(Q(x)+Q(w))+lV*(Q(y)+Q(z))+b*U;
 const a=map.get(T)||new Map();diff(a,L,1);map.set(T,a);
}
let eq=0,shifted=0;
for(const [t,M] of map){
 const d=(((t%7)+7)%7)-3;
 for(const [L,m] of M){eq+=m*m;shifted+=m*(M.get(L+d)||0);}
}
if(shifted>eq) throw Error("literal t-dependent shift violates Cauchy");
const p=47, a1=3,a2=-2,beta=5,m=(x,n)=>(x%n+n)%n;
for(let sh=0;sh<p;sh++)for(let rh=0;rh<p;rh++) for(const z of v) {
 const X=(sh+beta*rh)*P(z)+a1*rh*Q(z);
 const Y=-sh*P(z)+a2*rh*Q(z);
 if(m(X+Y,p)!==m(rh*(beta*P(z)+(a1+a2)*Q(z)),p)) throw Error("true mixed coefficients");
}
console.log(JSON.stringify({n:A.length,literalExactSameTL:eq,movingExactOffsetPairs:shifted,torusDeterminants:[lU,-lV]}));
