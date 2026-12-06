"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){let a=mod(x,p),b=p,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]};assert(a===1n,"unit");return mod(u,p)}
const power=(x,k,p)=>{let a=mod(x,p),b=1n;while(k){if(k&1n)b=b*a%p;a=a*a%p;k>>=1n};return b};
const f=(x,y)=>x**3n+y**3n;
function prime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true}
function norm(x,y,p){const r=power(f(x,y),(2n*p-1n)/3n,p);assert(r!==0n&&mod(r**3n-f(x,y),p)===0n,"unique inert cubic root");const j=inv(x+y,p);return [mod(12n*r*j,p),mod(36n*(x-y)*j,p)]}
function add(P,Q,p){if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w,p)===0n)return null;
 const a=x===z?mod(3n*x*x*inv(2n*y,p),p):mod((w-y)*inv(z-x,p),p),X=mod(a*a-x-z,p);return [X,mod(a*(x-X)-y,p)];}
function mul(k,P,p){let Q=null;while(k){if(k&1n)Q=add(Q,P,p);P=add(P,P,p);k>>=1n};return Q}
function Z([[x,y],[a,b]],p){
 const j=x-a,k=y-b,U=x+a,V=y+b,W=j**3n+k**3n,A=3n*(U*j*j+V*k*k);
 const h=mod(-A*inv(W,p),p),X=mod((U+h*j)*inv(2n,p),p),Y=mod((V+h*k)*inv(2n,p),p);
 return add(add(norm(x,y,p),norm(a,b,p),p),norm(X,Y,p),p);
}
const E=[[428n,521n],[62n,114n]],F=[[144n,918n],[102n,823n]],p=7691n,l=641n,c=12n;
const t=f(...E[0])-f(...E[1]);assert(t===218103641n&&t===f(...F[0])-f(...F[1]),"true lag");
assert(t%(23n*47n*37n)===0n&&t%p!==0n,"old factors and distinct actual lag divisor");
assert(p%3n===2n&&prime(p)&&prime(l)&&p+1n===c*l&&l**500n>p**337n,"unique large prime factor >p^.674");
const ZE=Z(E,p),ZF=Z(F,p);
assert(String(ZE)==="5661,2668"&&String(ZF)===String(ZE),"actual elliptic equality");
assert(mul(2564n,ZE,p)===null&&mul(1282n,ZE,p)!==null&&mul(4n,ZE,p)!==null,"exact order");
const L=mul(c,ZE,p);
assert(String(L)==="3876,3783"&&mul(l,L,p)===null,"genuine prime-order component");
console.log("PASS actual p="+p+" ell="+l+" cofactor="+c+" full equal-point order=2564; true lag="+t+" old p=23,47 and separate 37.");
