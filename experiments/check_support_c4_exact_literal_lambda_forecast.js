"use strict";
function assert(x){if(!x)throw Error("assertion")}
function abs(x){return x<0n?-x:x}
function gcd(a,b){for(a=abs(a),b=abs(b);b;){let r=a%b;a=b;b=r}return a}
function reduced(x,y){let g=gcd(x,y);if(y<0n)g=-g;return [x/g,y/g]}
function ck(x,y,z,w,c) {
 const P=u=>u*u*u+c*u,Q=(u,v)=>u*u+u*v+v*v+c;
 [x,y,z,w,c]=[x,y,z,w,c].map(BigInt);
 const j=x-y,k=z-w,G=P(x)-P(y),D=P(z)-P(w),T=D-G,
  U=Q(x,y),V=Q(z,w),F=j*V-k*U;
 if (!G||!D||!T||!j||!k)return null;
 assert(G===j*U&&D===k*V);
 const [a,b]=reduced(F,G),[m,n]=reduced(k,j);
 let N=b*m*m+a*m*n-b*n*n;
 assert(N!==0n && (b%gcd(N,n))===0n);
 assert(G*N===T*b*n*n && (T*b**3n)%N===0n);
 assert((2n*U*k+F)**2n===F**2n+4n*G*D);
 assert(U*k*k+F*k-j*D===0n);
 return {j,k,G,D,T,F};
}
let cut=0;
for(let c of [-5,-3,0,1,4])for(let a=-6;a<=12;a++)for(let b=-6;b<=12;b++)
 for(let u=-6;u<=12;u++)for(let v=-6;v<=12;v++){
  if(new Set([a,b,u,v]).size<4)continue;
  if(ck(a,b,u,v,c))cut++;
 }
let p=ck(5625,-2401,13305,13096,0);
assert(p&&p.T!==0n);
let plus=ck(17,12,28,23,0);
assert(plus&&plus.F===plus.T&&plus.j===plus.k);
let minu=ck(17,12,23,28,0);
assert(minu&&minu.F===-minu.T&&minu.j===-minu.k);
for(let y=1n;y<20n;y++){
 // Rational affine vanishing discriminant is actually a rational square:
 // beta=1, t=y, alpha=(y²−1)/y. Clear denominators by multiplying all.
 let a=y*y-1n,b=y,t=y*y,d=123n;
 let lhs=(a*d+b)**2n+4n*y*y*d*(d-y);
 let rhs=((y*y+1n)*d-y)**2n;
 assert(lhs===rhs);
}
console.log("literal phase, exact h-divisor and discriminant: "+cut+" four-root comparisons");
