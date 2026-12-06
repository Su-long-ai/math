// Modular CM addition helpers from the independent exact comparison regression at 42fda90bd3a455629c17c60a83be7e855b706f09.
function check(b,m){if(!b)throw Error(m);}
const abs=x=>x<0n?-x:x;
function mod(x,N){return (x%N+N)%N;}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function inv(x,N){
 let a=mod(x,N),b=N,u=1n,v=0n;
 while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}
 check(a===1n,"unit inverse");return mod(u,N);
}
function pow(a,j,p){let r=1n;a=mod(a,p);while(j){if(j&1n)r=mod(r*a,p);a=mod(a*a,p);j>>=1n;}return r;}
function val(a,p){let j=0;if(!a)return Infinity;while(a%p===0n){a/=p;j++;}return j;}
function cbrt(a,p,N){
 let x=pow(a,(2n*p-1n)/3n,p),h=p;check(x!==0n&&mod(x**3n-a,p)===0n,"inert unit cube root");
 while(h<N){
  const k=mod((a-x**3n)/h*inv(3n*x*x,p),p);
  x+=h*k;h*=p;check(mod(x**3n-a,h)===0n,"exact Hensel root");
 }
 return x;
}
function f(x,y){return x**3n+y**3n;}
function e1(x,y,p,N){const z=cbrt(f(x,y),p,N),i=inv(x+y,N);return [mod(12n*z*i,N),mod(36n*(x-y)*i,N)];}
function twist(x,y,p){const a=f(x,y),i=inv(x+y,p);return [mod(12n*a*i,p),mod(36n*a*(x-y)*i,p)];}
function add(A,B,p){
 if(!A)return B;if(!B)return A;
 const [x,y]=A,[z,w]=B;if(x===z&&mod(y+w,p)===0n)return null;
 const d=x===z?mod(3n*x*x*inv(2n*y,p),p):mod((w-y)*inv(z-x,p),p);
 const u=mod(d*d-x-z,p);return [u,mod(d*(x-u)-y,p)];
}
function sumAffine(A,B,N){
 if(!A)return B;if(!B)return A;
 const h=mod(B[0]-A[0],N),d=mod(B[1]-A[1],N);
 const a=mod(d*inv(h,N),N),x=mod(a*a-A[0]-B[0],N);
 return [x,mod(a*(A[0]-x)-A[1],N)];
}
function vpt(L,p,N){
 const [[x,y],[a,b]]=L,u=x-a,v=y-b,X=x+a,Y=y+b,W=u**3n+v**3n,A=3n*(X*u*u+Y*v*v);
 const z=mod(-A*inv(W,N),N);
 return [[x,y],[a,b],[mod((X+z*u)*inv(2n,N),N),mod((Y+z*v)*inv(2n,N),N)]].map(([x,y])=>e1(x,y,p,N));
}
function cmField(L,p){const [A,B,C]=vpt(L,p,p);return add(add(A,B,p),C,p);}
function cmJacob(L,p,N){
 const [A,B,C]=vpt(L,p,N),P=sumAffine(A,B,N);
 const h=mod(C[0]-P[0],N),d=mod(C[1]-P[1],N),T=mod(d*d-(P[0]+C[0])*h*h,N);
 const U=mod(d*(P[0]*h*h-T)-P[1]*h**3n,N);
 return [T,U,h];
}
function jacobAdd(A,B,N){
 const [x,y,z]=A,[u,v,w]=B;
 const X=mod(x*w*w,N),U=mod(u*z*z,N),Y=mod(y*w**3n,N),V=mod(v*z**3n,N),H=mod(U-X,N),d=mod(V-Y,N);
 const X0=mod(d*d-H**3n-2n*X*H*H,N),Y0=mod(d*(X*H*H-X0)-Y*H**3n,N);
 return [X0,Y0,mod(H*z*w,N)];
}
function param(A,p,k){
 const [a,b,c]=A,cnum=-a*c;
 const vb=val(b,p),vn=val(cnum,p);check(vb<k&&vn<k,"precision sufficient");
 const N=p**BigInt(k-vb),g=p**BigInt(vb);
 check(vn>=vb,"formal coordinate integral");
 return mod((cnum/g)*inv(b/g,N),N);
}
function theta(L,p){
 const [[x,y],[a,b]]=L;return mod((x*b-a*y)*inv(2n*((x-a)**3n+(y-b)**3n),p),p);
}
function nontorsion(x,y){
 const a=f(x,y),bank=[5n,11n,17n,23n,29n,41n,47n,53n,59n,71n].filter(p=>mod(a,p)!==0n);
 check(bank.map(p=>p+1n).reduce(gcd)===6n,"good reductions bound rational torsion order by six");
 check(bank.some(p=>{const P=twist(x,y,p);let A=null;for(let j=0;j<6;j++)A=add(A,P,p);return A!==null;}),"true normalized score point is nontorsion");
}

const _E=[[428n,521n],[62n,114n]],_F=[[144n,918n],[102n,823n]];
const _t=f(..._E[0])-f(..._E[1]);
check(_t===218103641n&&_t===f(..._F[0])-f(..._F[1]),"true actual lag");
check(_t%(23n*47n*37n)===0n,"old two factors and genuine separate lag divisor");
function uold(L,p,digits){
 const N=p**24n,[T,_,h]=cmJacob(L,p,N);
 const U=h*h,V=T*_t**4n,a=val(U,p),b=val(V,p);
 check(a===b&&a<20,"early normalization produces p-unit");
 const g=p**BigInt(a),P=p**BigInt(digits);
 return mod((U/g)*inv(V/g,P),P);
}
let old=[];
for(const p of [23n,47n]){
 const a=uold(_E,p,2),b=uold(_F,p,2);
 check(a%p===b%p,"old order h=1 normalized inverse-x congruence");
 old.push([String(p),String(a),String(b)]);
}
const p0=7691n,Za=cmField(_E,p0),Zb=cmField(_F,p0);
check(String(Za)===String(Zb)&&_t%p0!==0n,"true fresh nonlevel full equality");
check(inv(Za[0]*_t**4n,p0)===inv(Zb[0]*_t**4n,p0),"same normalized target fresh");

function polynom(L,p){
 // Möbius notation: a+b*omega, omega^2+omega+1=0 (inert p).
 const n=a=>[mod(a,p),0n],w=[0n,1n],Z0=n(0n),I=n(1n);
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const add2=(a,b)=>[mod(a[0]+b[0],p),mod(a[1]+b[1],p)];
 const neg=a=>[mod(-a[0],p),mod(-a[1],p)];
 const sub=(a,b)=>add2(a,neg(b));
 const mul=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],p)];
 const i2=a=>{const d=inv(a[0]**2n-a[0]*a[1]+a[1]**2n,p);return [mod((a[0]-a[1])*d,p),mod(-a[1]*d,p)]};
 function gadd(P,Q){if(!P)return Q;if(!Q)return P;
  const [x,y]=P,[z,w]=Q;if(eq(x,z)&&eq(add2(y,w),Z0))return null;
  const u=eq(x,z)?mul(mul(n(3n),mul(x,x)),i2(mul(n(2n),y))):mul(sub(w,y),i2(sub(z,x)));
  const v=sub(sub(mul(u,u),x),z);return [v,sub(mul(u,sub(x,v)),y)];
 }
 const [[x,y],[a,b]]=L,u=x-a,v=y-b,X=x+a,Y=y+b,W=u**3n+v**3n,A=3n*(X*u*u+Y*v*v);
 if(!mod(W,p)||!(_t%p))return null;
 const r=mod(-A*inv(W,p),p),R=[mod((X+r*u)*inv(2n,p),p),mod((Y+r*v)*inv(2n,p),p)];
 const raw=[L[0],L[1],R];if(raw.some(([x,y])=>!mod(x+y,p)||!mod(f(x,y),p)))return null;
 const unary=raw.map(([x,y])=>e1(x,y,p,p));
 const versions=unary.map(([x,y])=>[I,w,mul(w,w)].map(omega=>[mul(n(x),omega),n(y)]));
 const roots=[];
 for(const P of versions[0])for(const Q of versions[1])for(const R of versions[2]){
  const T=gadd(gadd(P,Q),R);if(!T||eq(T[0],Z0))return null;
  roots.push(i2(mul(n(_t**4n),T[0])));
 }
 if(new Set(roots.map(x=>x.join(","))).size!==27)return null;
 let poly=[I];
 for(const x of roots){
  const out=Array.from({length:poly.length+1},()=>Z0);
  for(let j=0;j<poly.length;j++){out[j]=sub(out[j],mul(poly[j],x));out[j+1]=add2(out[j+1],poly[j])}poly=out;
 }
 check(poly.length===28&&poly.every(z=>z[1]===0n),"degree 27 conjugate root polynomial descends mod p");
 return poly.map(z=>String(z[0])).join(",");
}
let diag=0n;
for(const p of [1013n,1019n,1031n,1049n,1061n,1091n,1103n,1109n,1613n,1741n,2003n]){
 if(p%3n!==2n)continue;let good=true;for(let k=2n;k*k<=p;k++)if(p%k===0n)good=false;if(!good)continue;
 const P=polynom(_E,p),Q=polynom(_F,p);
 if(P&&Q&&P!==Q){diag=p;break}
}
check(diag>0n,"diagnostic exact distinct degree-27 minimal polynomials");
console.log("PASS actual normalized u old mod p^2 residues",JSON.stringify(old),"fresh",String(p0),"polynomials distinct with 27 roots each at diagnostic prime",String(diag));
