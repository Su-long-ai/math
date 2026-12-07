'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x,gcd=(x,y)=>y?gcd(y,x%y):abs(x);
const mod=(x,m)=>(x%m+m)%m, F=(x,K)=>x*x*x+K*x;
function factors(z){z=abs(z);const out=[];for(let p=2n;p*p<=z;p+=(p===2n?1n:2n)){let e=0;while(z%p===0n){z/=p;e++;}if(e)out.push([p,e]);}if(z>1n)out.push([z,1]);return out;}
function val(n,p){let e=0;assert(n);while(n%p===0n){e++;n/=p;}return e;}
function kth(v,l){assert(v>=0n);let a=0n,b=v+1n;while(b-a>1n){let q=(a+b)/2n;if(q**l<=v)a=q;else b=q;}return a;}
function ratios(E,Ft,K){
 const [x,y,u,v]=E,[X,Y,U,V]=Ft;
 const j=x-y,k=u-v,r=X-Y,s=U-V,G=F(x,K)-F(y,K),h=F(u,K)-F(v,K); 
 const C=z=>G-F(X,K)+F(X-z,K),t=G-h;
 assert.equal(t,F(X,K)-F(Y,K)-F(U,K)+F(V,K));
 const A=k*s*C(r)*(j-r)*(k-s)*(j*k-r*s);
 return{j,k,r,s,G,h,t,C,A};
}
const count={native:0,earlyExceptional:0,classPowers:0,outsideChecks:0,negative:0,fixture:0,retained:0};
function test(E,Ft,K,exception=false){
 const {j,k,r,s,G,h,t,C,A}=ratios(E,Ft,K);if(!A)return;
 const X=Ft[0], target=F(X,K)-G;
 let rationalRoot=false;
 if(K===0n)rationalRoot=kth(abs(target),3n)**3n===abs(target);
 else {
   // If C(rho)=0 with rational rho, monicity gives integral rho|G.
   for(let a=1n;a*a<=abs(G);a++)if(G%a===0n){
    for(const z of [a,-a,G/a,-G/a]) if(C(z)===0n)rationalRoot=true;
   }
 }
 if(!C(j)||h===C(j)||rationalRoot){
   count.earlyExceptional++;assert(!exception);return;
 }
 assert.equal((h-C(r))%s,0n);
 // Two true integer resultants and their common-prime mechanism.
 const L1=r-j,L2=j*k-r*s;
 const a=j*k, q=X*s-a, Res2=G*s**3n-F(X,K)*s**3n+q**3n+K*q*s*s;
 assert(C(j)*Res2);
 assert.equal(C(j)%gcd(L1,C(r)),0n);
 assert.equal(Res2%gcd(L2,C(r)),0n);
 assert.equal((j*(k-s))%gcd(L1,L2),0n);
 assert.equal(s*L1+L2,j*(k-s));
 for(const [p,e] of factors(s)){
   if((h*j*k*(h-C(j)))%p===0n)continue;
   assert.equal(val(A,p),e);count.outsideChecks++;
 }
 if(!exception){
   const fac=(v,l)=>{let d=v<0n&&l%2n===0n?-1n:1n,z=v<0n&&l%2n===1n?-1n:1n;for(const [p,e] of factors(v)){d*=p**(BigInt(e)%l);z*=p**(BigInt(e)/l);}return[d,z];};
   for(const l of [2n,3n,5n,7n]){
    const [d1,z1]=fac(L1,l),[d2,z2]=fac(L2,l),aa=s*d1, zz=aa*z1;
    assert.equal(zz**l+aa**(l-1n)*d2*z2**l,aa**(l-1n)*j*(k-s));
    count.classPowers++;
   }
 }
 count.native++;if(A<0n)count.negative++;
}
for(const K of [-2n,0n,11n]){
 const A=Array.from({length:11},(_,i)=>2n+BigInt(i)), by=new Map();
 for(const x of A)for(const y of A)for(const u of A)for(const v of A){
   const E=[x,y,u,v],t=F(x,K)-F(y,K)-F(u,K)+F(v,K);
   if(!t||new Set(E).size!==4)continue;
   if(!by.has(t))by.set(t,[]);by.get(t).push(E);
 }
 for(const rows of by.values())for(const E of rows)for(const Ft of rows)
   if(new Set([...E,...Ft]).size===8)test(E,Ft,K);
}
// Same physical root fixture, same complementary first-cut/second-cut marks,
// and same q's as the separately verified native two-recut regression.
const E=[16n,12986072n,1467425910n,1467426249n], Ft=[1n,106735322n,9659543745n,9659548089n];
test(E,Ft,0n,true);
const parts=ratios(E,Ft,0n),Q=41n*127n;
assert.equal(parts.t,4097n);assert.equal(gcd(parts.s,Q),1n);
function read([a,y,u,d],K){
 const b=-y,c=-u;const cof=(x,y)=>x*x-x*y+y*y+K;
 const N=(a,b,c,d)=>-(c+d)*cof(a,b)-(a+b)*cof(c,d);
 return [N(a,b,c,d),N(a,c,b,d)];
}
function Kmark(t,x,y,b){return t*t*(x-y)**2n*b*b-2n*t*(x+y)*(x*y-t*t)*b+(x*y+t*t)**2n;}
const e=read(E,0n),f=read(Ft,0n),T1=32967781n,T2=48693559n,T3=53032197n;
for(const p of [41n,127n]){
 assert.equal(val(Kmark(parts.t,e[0],f[0],T1),p),1);
 assert.equal(val(Kmark(parts.t,e[0],f[0],T2),p),1);
 assert.equal(val(Kmark(parts.t,e[1],f[1],T3),p),1);
 count.fixture++;
}
const ll=5n,M=Ft[3],B=kth(2n*M,ll);
assert(Q>B&&B>1n);
let d=-1n,z=1n;
for(const [p,h] of factors(parts.s)){d*=p**(BigInt(h)%ll);z*=p**(BigInt(h)/ll);}
assert.equal(d*z**ll,parts.s);
for(let a=-B;a<=B;a++)if(mod(d*a**ll-parts.s,Q)===0n)count.retained++;
assert.equal(count.retained,1);
assert(count.native>1000&&count.earlyExceptional>0&&count.classPowers>1000&&count.outsideChecks>100&&count.fixture===2);
console.log(count);
