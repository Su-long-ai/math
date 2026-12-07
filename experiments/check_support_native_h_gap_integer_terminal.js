'use strict';
// No packages. Genuine eight-private original equality; exact integer and reduced-word arithmetic.
const assert = require('node:assert/strict');
const abs=a=>a<0n?-a:a, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function red(a,b){assert(b);let g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
function mod(a,p){return (a%p+p)%p;}
function inv(a,p){for(let u=1n;u<p;u++)if(mod(a*u,p)===1n)return u;throw Error('nonunit');}
const f=(x,kappa)=>x**3n+kappa*x;
const sf=(x,y,kappa)=>f(x,kappa)-f(y,kappa);
function parts([x,y,u,v],kappa){
 const j=x-y,k=u-v,G=sf(x,y,kappa),h=sf(u,v,kappa);
 return {j,k,G,h,t:G-h,x,y,u,v};
}
let data={triples:0,twoWords:0,primitivePole:0,shortWindow:0,knownGap:0,exceptionGap:0,twoLiteral:0,fiveReceiver:0,integer:0,oldPrime:0,negative:0,reverseSigns:0};
function test(E,F,kappa,special=false){
 let a=parts(E,kappa),b=parts(F,kappa),j=a.j,k=a.k,r=b.j,s=b.k,C=a.G-b.G;
 assert.equal(a.t,b.t);assert.equal(C,a.h-b.h);
 const d=j-r,e=k-s,D=d*e,N=j*k-r*s;
 if(!C||!D||!N)return;
 assert(j*r*k*s);
 const numerator=C*k*s*N, denom=D, A=numerator*denom;
 assert.equal(A,C*k*s*N*d*e);
 assert.equal((N-d*k)/e,r);
 for(let z of [C,k,s,N,d,e])assert.equal(A%z,0n);
 assert.equal(3n*j*(a.x+a.y)**2n-3n*r*(b.x+b.y)**2n,4n*C-j**3n+r**3n-4n*kappa*(j-r));
 assert.equal(3n*k*(a.u+a.v)**2n-3n*s*(b.u+b.v)**2n,4n*C-k**3n+s**3n-4n*kappa*(k-s));
 data.integer++;if(A<0n)data.negative++;if(j*r<0n&&k*s<0n)data.reverseSigns++;
 const [aa,bb]=red(numerator,denom),g=gcd(k,s),k0=k/g,s0=s/g;
 assert.equal(C%g,0n);assert.equal(gcd(k0*s0,k0-s0),1n);
 assert.equal((aa*d)%(k0*s0),0n);
 assert.equal((aa*d*(k-s))/(bb*C*k*s),N);data.triples++;
 const d0=gcd(j,r),aj=j/d0,br=r/d0,prim=aj-br,Lp=aj*k0-br*s0;
 assert.equal(abs(prim),abs(d)/d0);assert.equal(C%d0,0n);
 assert.equal(aa*prim*(k0-s0),bb*C*g*g*k0*s0*Lp);
 assert.equal((aa*prim)%(k0*s0),0n);
 assert.equal((Lp-prim*s0)/(k0-s0),aj);data.primitivePole++;
 const q0=gcd(d,e),ep=d/q0,dp=e/q0,N0=N/q0;
 assert.equal(gcd(ep,dp),1n);
 assert.equal(N0,k*ep+j*dp-q0*ep*dp);
 assert.equal((aa*q0*j*k)%N0,0n);
 assert.equal((aa*k*k*ep)%s,0n);
 assert.equal(j*k-q0*N0,r*s);data.shortWindow++;
 const knownGap=j*((bb*a.G*k*k+aa)*s-aa*k);
 assert.equal(knownGap%r,0n);data.knownGap++;
 if(!knownGap){assert.equal((a.G*(k-s))%N,0n);
  assert.equal(b.G*N,a.G*r*(k-s));data.exceptionGap++;}
 const [Hn,Hd]=red(C*N,D),X=Hn*(k-s);
 const linearNum=j*(X-Hd*C*k),linearDen=X-Hd*C*s;
 assert(linearDen);assert.equal(linearNum,r*linearDen);
 assert.equal((Hd*j*X*(k-s))%linearDen,0n);
 assert.equal(aa*Hd,bb*Hn*k*s);data.twoLiteral++;
 const [up,down]=red(k*s,j*r);
 let z=abs(k*s),P=abs(C*up*down),q;
 while((q=gcd(z,P))>1n)z/=q;
 assert.equal(aa%z,0n);data.twoWords++;
 const CS=a.G-a.t-f(b.u,kappa)+f(b.u-s,kappa);
 assert.equal(CS,C);
 const left=aa*(k-s)-bb*CS*k*s*s,right=j*(aa*(k-s)-bb*CS*k*k*s);
 assert.equal(r*left,right);data.fiveReceiver++;
 for(const p of (special?[5n,13n,17n,19n,23n]:[5n,7n,11n])){
   if(a.t%p!==0n||mod(D*C*j*r*k*s*N,p)===0n)continue;
   assert.equal(mod(numerator*inv(D,p)*D**2n,p),mod(A,p));data.oldPrime++;
 }
}
test([2n,3n,14n,22n],[4n,6n,59n,60n],323n,true);
test([21n,25n,27n,28n],[9n,16n,12n,10n],0n,true);
for(let kappa of [-2n,0n,11n]){
 const rows=new Map();
 for(let x=2n;x<=12n;x++)for(let y=2n;y<=12n;y++)for(let u=2n;u<=12n;u++)for(let v=2n;v<=12n;v++){
   const E=[x,y,u,v];if(new Set(E).size!==4)continue;
   const t=parts(E,kappa).t;if(t===0n)continue;
   const bucket=rows.get(t);if(bucket)bucket.push(E);else rows.set(t,[E]);
 }
 for(const bucket of rows.values())for(const E of bucket)for(const F of bucket)if(new Set([...E,...F]).size===8)test(E,F,kappa);
}
assert(data.integer>5000&&data.oldPrime>10&&data.negative&&data.reverseSigns&&data.exceptionGap>0&&data.primitivePole===data.integer&&data.shortWindow===data.integer&&data.twoLiteral===data.integer);
console.log(data);
