#!/usr/bin/env node
"use strict";
// True physical scalar octets, their three reorientations, and the joint-hit modulus.
const ok=(a,s)=>{if(!a)throw Error(s)}, abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const mod=(x,p)=>(x%p+p)%p;
const d=(a,b)=>b.h*a.H-a.h*b.H;
const cross=(a,b,c,j)=>d(a,b)*d(c,j)-(a.g-b.g)*(c.g-j.g);
const ps=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n];
function pw(a,x,p){let v=1n;a=mod(a,p);while(x){if(x&1n)v=v*a%p;a=a*a%p;x>>=1n;}return v}
const inv=(x,p)=>pw(x,p-2n,p);
function ratio(a,b){
 const P=a.g+b.g,D=a.g-b.g,N=d(a,b);if(!P||!D||!a.g||!b.g)return 0;
 let g=gcd(N,D),A=N/g,B=D/g;
 if(A===B||A===-B)return 1;
 g=gcd(a.h,b.h);const u=b.h/g,v=a.h/g, Q=B*(u*u+v*v)-2n*A*u*v;
 ok(Q!==0n&&b.g*Q===P*u*(B*u-A*v)&&a.g*Q===P*v*(B*v-A*u),"literal diagonal ratio");
 ok((P*B**3n*(B*B-A*A))%Q===0n,"polynomial-height divisor cap");
 return 2;
}
let rec=0,priv=0,crosses=0,badRat=0,norms=0,joint=0,fibres=0;
for(const k of [0n,2n,-3n,9n]){
 const A=Array.from({length:16},(_,i)=>BigInt(i+1)), V=[];
 for(const a of A)for(const b of A)if(a!==b){
  const h=a-b,H=a*a+a*b+b*b+k;V.push({a,b,h,H,g:h*H});
 }
 const G=new Map();
 for(const a of V)for(const b of V)if(new Set([a.a,a.b,b.a,b.b]).size===4){
  const s=a.g-b.g;if(!s)continue;
  if(!G.has(s))G.set(s,[]);if(G.get(s).length<24)G.get(s).push([a,b]);
 }
 for(const [s,W] of [...G].sort((a,b)=>b[1].length-a[1].length).slice(0,18)){
  for(const [a,b] of W)for(const [c,j] of W){
   rec++;if(new Set([a,b,c,j].flatMap(u=>[u.a,u.b])).size===8)priv++;
   const t=a.g-c.g,P=a.g+j.g;
   ok(t===b.g-j.g&&P===b.g+c.g,"actual crossed equal and diagonal plus score");
   const R1=cross(a,b,c,j),R2=cross(a,c,b,j),R3=cross(a,j,b,c);
   ok(R1===d(a,b)*d(c,j)-s*s&&R2===d(a,c)*d(b,j)-t*t,"two literal reciprocal branches");
   ok(R1-R2+R3===0n,"physical Plucker difference");crosses++;
   for(const [u,v] of [[a,j],[b,c]]){const m=ratio(u,v);if(m===2)norms++;if(m===1)badRat++;}
   if(!R1||!R2)continue;
   for(const p of ps){
    if(R1%p||R2%p||s%p===0n||new Set([a,b,c,j].map(u=>mod(u.g,p))).size!==4||[a,b,c,j].some(u=>u.g%p===0n))continue;
    joint++;
    const dd=d(a,b),w=mod((j.g-b.g)*inv(s,p),p);
    const alpha=mod(d(c,b)*inv(dd,p),p),beta=mod(d(a,c)*inv(dd,p),p);
    const rho=mod(-beta*(1n+w)*inv(alpha*w,p),p);
    ok(rho!==0n&&mod(w*(w-1n)*(w+1n),p)!==0n,"actual projectivity parameter");
    const q=(A,B)=>(A*a.h+B*b.h)*(A*a.H+B*b.H);
    const diff=z=>z*z*dd**4n*(a.g+s*w)*(b.g+s*w)-s**4n*q(1n+w,-z*w)*q(w,z*(1n-w));
    ok(mod(diff(rho),p)===0n,"native quartic closure");
    let m=0;for(let q=0n;q<p;q++)if(!mod(diff(q),p))m++;
    ok(m<=4,"bounded actual score fibre");fibres+=m;
   }
  }
 }
}
ok(rec>1000&&priv>100&&norms>1000&&badRat>0&&joint>10,"nonvacuity");
console.log("PASS true scalar octets",rec,"all-eight-private",priv,"integer Plucker",crosses,"genuine ratio norm/divisor readouts",norms,"exceptional ratio",badRat,"joint live modular hits",joint,"native quartic fibre roots",fibres);
