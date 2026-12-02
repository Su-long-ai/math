(() => {
"use strict";
const eq=(a,b,m)=>{if(a!==b)throw Error(m+": "+a+" != "+b)};
const sf=n=>{let d=n<0n?-1n:1n;if(n<0n)n=-n;
 for(let p=2n;p*p<=n;++p){let odd=false;while(n%p===0n){n/=p;odd=!odd}if(odd)d*=p}return d*n};
const sqrt=n=>{let a=0n,b=1n;while(b*b<=n)b*=2n;
 while(b-a>1n){let c=(a+b)/2n;if(c*c<=n)a=c;else b=c}eq(a*a,n,"integer square");return a};
function physical(k,x,y,z,w){
 if(new Set([x,y,z,w]).size!==4)throw Error("root repeat");
 const h=x-y-z+w,P=x**3n-y**3n-z**3n+w**3n+k*h;
 const Q=x*x-y*y-z*z+w*w,J=(x-y)*(x-z)*(w-y)*(w-z);
 const L=4n*P-h**3n-4n*k*h,U=h*L;
 eq(9n*Q*Q-36n*J,3n*U,"intrinsic norm");
 return [h,P,L,U,J];
}
function good(k,rec,e){
 const [h,t,L,C,K]=physical(k,...rec);
 eq(e**3n+4n*k*e,4n*t,"genuine level root");
 if(!t||!C||!K||16n*k**3n+27n*t*t===0n)throw Error("good separated cases");
 const la=sf(h),nu=sf(L),r=sqrt(h/la),s=sqrt(L/nu);
 eq(sf(la*nu),sf(C),"product squareclass split");
 eq(nu*s*s,4n*t-la**3n*r**6n-4n*k*la*r*r,"genus 2 carrier");
 // E1 at X=r^2,Y=s; E2 at X=1/r^2,Y=s/r^3, cleared by r^6.
 eq(4n*t-la**3n*(r*r)**3n-4n*k*la*(r*r),nu*s*s,"first quotient");
 eq(4n*t-4n*k*la*r*r-la**3n*r**6n,nu*s*s,"reciprocal quotient");
 // Y=0 torsion roots X=e/lambda and X=lambda/e; clear both denominators.
 eq(4n*t-e**3n-4n*k*e,0n,"first torsion");
 eq(4n*t*la**3n-4n*k*la**3n*e-la**3n*e**3n,0n,"reciprocal torsion");
 return {t:String(t),h:String(h),normClass:String(sf(C)),crossClass:String(sf(K))};
}
const sample=[good(6n,[1n,3n,6n,10n],14n), good(6n,[1n,2n,7n,4n],-10n),
              good(6n,[1n,5n,8n,14n],20n),good(6n,[1n,5n,10n,4n],-16n)];
eq(sample[0].normClass,"42","positive norm class");
eq(sample[0].crossClass,"70","positive cross class");
const [h,t,L,C,K]=physical(-3n,-3n,-1n,2n,3n);
const e=2n;
eq(4n*t,e**3n-12n*e,"repeated cubic root");
eq(L,-((h-e)**2n)*(h+2n*e),"repeated level factor");
eq(sf(-sf(L)),sf(h+2n*e),"repeated norm squareclass");
const [h0,t0,L0,C0,K0]=physical(6n,14n,8n,13n,1n);
eq(t0,0n,"true projected zero row");
eq(sf(C0),-15n,"projected norm class");
const u=sqrt(-(h0*h0+24n)/sf(C0));
eq(h0*h0+sf(C0)*u*u,-24n,"nonpure zero-level norm");
const result={separable:sample,repeated:"checked",zero_projected:"checked"};
if(typeof console!=="undefined")console.log(result);
return result;
})()
