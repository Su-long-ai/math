#!/usr/bin/env node
import assert from "node:assert/strict";
const f=x=>x**3n;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function v(a,p){let k=0;while(a&&a%p===0n){k++;a/=p;}return k;}
// A genuinely physical row on a nonconstant pencil that contains both old boundaries.
{
 const [x,y,u,vv]=[9n,2n,8n,5n],G=f(x)-f(y),C=G-f(u)+f(vv),j=x-y,r=u-vv;
 const N=(a,b)=>-2320n*a*a+6626n*a*b-3972n*b*b;
 const F=(G,j,r)=>G*(j+r)**2n-N(j+2n*r,j+r);
 assert.equal(C,334n);assert.equal(F(G,j,r),0n);
 for(let h=-20n;h<=20n;h++){
   assert.equal(F(0n,0n,h),0n);
   assert.equal(F(C,h,0n),0n);
 }
 const d=gcd(j+2n*r,j+r),b=(j+r)/d;
 assert.equal(-2320n%b,0n);
}
// A genuine score-root boundary with multiplicity two: the setwise but not full divisor case.
{
 const [x,y,u,vv]=[630n,5n,12n,8n],G=f(x)-f(y),C=G-f(u)+f(vv),j=x-y,r=u-vv;
 const T=125n,d=16003n,p=5n,X=G/j,Y=(G-C)/r;
 const P=t=>d*t*t,A=t=>1n,B=t=>t,D=t=>-9n*t;
 assert.equal(P(T),G);
 assert.equal(A(T)*j+B(T)*r+D(T),0n);
 assert.equal(B(0n),0n);assert.equal(D(0n),0n);assert.equal(A(0n),1n);
 assert.ok(p&&C%p&&d%p);
 assert.equal(T*d*Y+(G-C)*X-9n*X*Y,0n);
 assert.equal(v(X,p),2);
 assert.equal(v(gcd(j,X),p),2);
 assert.equal(gcd(j,X),gcd(j,3n*x*x));
}
// Even-multiplicity nonboundary component, odd-multiplicity boundary component.
{
 const f=x=>x**3n+x,[x,y,u,vv]=[346n,3n,5n,1n], p=7n;
 const j=x-y,r=u-vv,G=f(x)-f(y),H=f(u)-f(vv),C=G-H,T=49n,d=17252n;
 const X=G/j,Y=H/r;
 const Podd=t=>t-48n, Veven=t=>d*t*t, P=t=>Podd(t)*Veven(t);
 const A=t=>1n,B=t=>Podd(t),D=t=>-347n*Podd(t);
 assert.equal(G,P(T));
 assert.equal(A(T)*j+B(T)*r+D(T),0n);
 assert.equal(B(48n),0n);assert.equal(D(48n),0n);assert.notEqual(B(0n),0n);
 assert.ok(C%p&&d%p);
 assert.equal(Veven(T)*Y+H*X-347n*X*Y,0n);
 assert.equal(v(G,p),4);assert.equal(v(X,p),1);
 assert.equal(v(gcd(j,X),p),1);
 const z=1n,e=X;
 assert.equal((2n*j-3n*x)**2n-4n*e*z*z,-3n*x*x-4n);
}
console.log(JSON.stringify({pencilBothBoundaries:true,repeatedBoundaryTrueCriticalFactor:25,oddOnlyBoundaryCofactorPrime:7}));
