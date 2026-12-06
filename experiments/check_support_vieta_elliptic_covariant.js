"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
function F(a,b=1n){assert(b!==0n,"zero denom");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const sc=(a,b)=>mul(a,F(b));
const sq=a=>mul(a,a), cb=a=>mul(sq(a),a);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const mod=(x,q)=>(x%q+q)%q;
const vp=(x,p)=>{assert(x!==0n,"zero valuation");let i=0;while(x%p===0n){++i;x/=p}return i};
const val=(x,p)=>vp(x[0],p)-vp(x[1],p);
function check(a,b,S){
 const t=sub(a,b), A=mul(a,b), L=add(a,b), U=add(L,S);
 const c=sc(A,-27n), k=sc(mul(A,L),27n);
 const D=add(add(cb(U),mul(c,U)),k);
 const H=add(add(sc(mul(c,sq(U)),-3n),sc(mul(k,U),-9n)),sq(c));
 const Fu=add(sc(sq(U),3n),c), Fv=add(sc(mul(c,U),2n),sc(k,3n));
 const Hu=add(sc(mul(c,U),-6n),sc(k,-9n));
 const Hv=add(sc(mul(k,U),-9n),sc(sq(c),2n));
 const J=sub(mul(Fu,Hv),mul(Fv,Hu));
 const Delta=sc(mul(sq(A),sq(t)),-(27n**3n));
 assert(eq(sc(cb(H),4n),add(sq(J),sc(mul(Delta,sq(D)),27n))),"seminvariant identity");
 const B=sc(mul(mul(A,t),D),4n*3n**6n), X=sc(H,4n), Y=sc(J,4n);
 assert(eq(sq(Y),add(cb(X),sq(B))),"true rational elliptic point");
 const diff=sub(div(J,sc(A,-(3n**6n))),mul(L,D));
 const short=sc(mul(A,sub(add(sub(sc(A,3n),sq(L)),mul(L,S)),sq(S))),18n);
 assert(eq(diff,short),"directional second-degree error");
 return {D,r:B[0]===0n?null:div(Y,B),t,B,L};
}
function arm(P,Pp,k,q){
 const u=P[0]-Pp[0],v=P[1]-Pp[1];
 const W=u**3n+v**3n, g=(P)=>P[0]**3n+P[1]**3n+k*(P[0]+P[1]);
 const lam=F(-W-3n*(Pp[0]*u*u+Pp[1]*v*v),W);
 const a=F(g(P)),b=F(g(Pp)), t=sub(a,b);
 const S=add(b,mul(lam,t)), z=check(a,b,S);
 const R=Pp.map((w,i)=>add(F(w),sc(lam,P[i]-w)));
 const s2=add(add(cb(R[0]),cb(R[1])),sc(add(R[0],R[1]),k));
 assert(eq(S,s2),"score evaluated on literal third point");
 const e=vp(u+v,q);assert(e>0&&e<=2&&val(S,q)===-e,"true directional pole");
 assert(val(a,q)===0&&val(b,q)===0&&val(t,q)===0,"endpoint and true lag units");
 assert(val(add(z.r,div(z.L,t)),q)>=e,"actual elliptic Y digit");
 const r=z.r,w=sub(sc(mul(t,r),-1n),t);
 assert(mod(w[0]-2n*b[0]*w[1],q**BigInt(e))===0n,"recover endpoint b");
 console.log("true directional witness",k.toString(),q.toString(),e,t[0].toString());
 return z;
}
for(const [P,Q,Pp,Qp,k,pr] of [
 [[1n,66n],[34n,62n],[2n,43n],[9n,41n],0n,[11n,23n,29n]],
 [[2n,38n],[14n,34n],[1n,56n],[24n,53n],7n,[17n]]
]){
 const g=P=>P[0]**3n+P[1]**3n+k*(P[0]+P[1]); assert(g(P)-g(Q)===g(Pp)-g(Qp),"true eight-root score");
 assert(new Set([...P,...Q,...Pp,...Qp]).size===8,"physical privacy");
 arm(P,Pp,k,pr[0]); 
 if(pr.length===3){arm(Q,Qp,k,pr[1]);arm(P,Q,k,pr[2]);}
}
const primes=[7n,13n,19n,31n,37n,43n,61n];
function pow(a,b,q){let x=1n;for(;b;b>>=1n,a=a*a%q)if(b&1n)x=x*a%q;return x}
let zeros=0, noncubeZeros=0, test=0;
for(const q of primes)for(let a=1n;a<q;++a)for(let b=1n;b<q;++b)for(let S=1n;S<q;++S){
 ++test;
 if(mod((a+b+S)**3n-27n*a*b*S,q)!==0n)continue;
 ++zeros;
 const cls=[a,b,S].map(x=>pow(x,(q-1n)/3n,q)); 
 assert(cls[0]===cls[1]&&cls[1]===cls[2],"same character at split numerator prime");
 if(cls[0]!==1n)++noncubeZeros;
}
for(let a=-5n;a<=5n;++a)for(let b=-5n;b<=5n;++b)if(a&&b&&a!==b)
 for(let c=-7n;c<=7n;++c)for(let d=1n;d<=5n;++d)check(F(a),F(b),F(c,d));
console.log("split finite-field tests",test,"hits",zeros,"common noncube",noncubeZeros);
