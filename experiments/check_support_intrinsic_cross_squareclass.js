(() => {
"use strict";
const eq=(a,b,msg)=>{if(a!==b)throw Error(msg+" "+a+" "+b)};
const pow=(x,j)=>x**BigInt(j);
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const sf=(a)=>{let d=a<0n?-1n:1n;a=a<0n?-a:a;
 for(let i=2n;i*i<=a;i++){let p=false;while(a%i===0n){p=!p;a/=i}if(p)d*=i}return d*a};
const isqrt=(a)=>{let l=0n,r=1n;while(r*r<=a)r*=2n;while(r-l>1n){let m=(l+r)/2n;if(m*m<=a)l=m;else r=m}return l};
function row(x,y,z,w,k){
 const h=x-y-z+w, P=x*x*x-y*y*y-z*z*z+w*w*w+k*h;
 const Q=x*x-y*y-z*z+w*w, U=(x-y)*(z-w), V=(x-z)*(y-w);
 const K=(x-y)*(x-z)*(w-y)*(w-z);
 eq(U*V,K,"two recuts");
 eq(12n*K,h**4n+3n*Q*Q-4n*h*(P-k*h),"moment bridge");
 eq(9n*Q*Q-36n*K,3n*h*(4n*P-4n*k*h-h**3n),"full product norm");
 const L=(h*h+Q)/2n;
 eq((h*x-L)*(h*w-L),K,"fixed moment factors");
 if(h&&4n*P===h**3n+4n*k*h){
  eq(4n*K,Q*Q,"terminal square");
  const g=x-y,j=z-w,S=x+y,T=z+w;
  eq(g*S*S-j*T*T+g*j*h,0n,"terminal gap norm");
  if(S)eq((g*S*S)%j,0n,"first chord divisor");
  else eq(T*T,g*(g-z+w),"zero-midpoint quadratic");
 }
 return {h,P,Q,U,V,K};
}
let signed=0,term=0;
const a=Array.from({length:13},(_,i)=>BigInt(i-6));
for(const x of a)for(const y of a)for(const z of a)for(const w of a){
 if(new Set([x,y,z,w]).size!==4)continue;
 for(const k of [-1n,0n,6n]){
  const c=row(x,y,z,w,k);signed++;
  if(c.h&&4n*c.P===c.h**3n+4n*k*c.h)term++;
 }
}
let count=0;const observed=new Set();
for(const h of [2n,4n,10n]){
 let old=0n;const cls=new Set();
 for(let m=1n;m<=160n;m++){
  const a=h*m,b=h*(m+1n),r=4n*m+3n,u=4n*m+1n;
  const S=a*r*r,T=b*u*u,A=a*r,B=b*u;
  eq(T-S,h,"pair sum difference");
  const [x,w,y,z]=[(T+A)/2n,(T-A)/2n,(S+B)/2n,(S-B)/2n];
  if(!(old<z&&z<w&&w<x&&x<y))throw Error("positivity and global privacy");
  old=y;
  for(const k of [-1n,0n,6n]){
   const c=row(x,y,z,w,k);
   eq(c.h,h,"fixed ordinary shift");
   eq(c.P,h**3n/4n+k*h,"fixed score");
   eq(c.K,pow(2n*h*h*(2n*m+1n)*m*(m+1n),2),"fixed full product class");
   eq(sf(c.U),sf(m*(m+1n)),"first recut class");
   eq(sf(c.V),sf(m*(m+1n)),"second recut class");
  }
  const D=sf(m*(m+1n)), q=isqrt(m*(m+1n)/D);
  eq((2n*m+1n)**2n-D*(2n*q)**2n,1n,"recut Pell orbit");
  cls.add(D);
  // The degree-two norms and nontrivial unit ratio in section 4.
  const d=gcd(S,T), aa=a/d,bb=b/d,R=d,U=d;
  eq(bb*u*u-aa*r*r,h/d,"center norm");
  eq(bb*U*U-aa*R*R,d*h,"same-role gap norm");
  const s=(bb*u*U-aa*r*R), ell=r*U-u*R;
  eq(s*s-aa*bb*ell*ell,h*h,"norm-one quotient");
  if(!(ell>0n&&aa*bb*(bb*U*U)*ell*ell<=d*h*h*T))throw Error("ambient class product gate");
  count++;
 }
 if(cls.size<80)throw Error("family does not visibly vary the recut classes");
 observed.add(cls.size);
}
const result={signed,terminal_small:term,growing_rows:count,individual_class_count:[...observed]};
if(typeof console!=="undefined")console.log(result);
return result;
})()
