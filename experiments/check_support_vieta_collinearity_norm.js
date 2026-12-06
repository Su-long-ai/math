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


function norm(L){
 const [[x,y],[X,Y]]=L,u=x-X,v=y-Y,W=u**3n+v**3n,t=f(x,y)-f(X,Y),s=f(X,Y);
 if(!t||!W)return null;
 let a= -3n*((x+X)*u*u+(y+Y)*v*v)+W,d=2n*W,g=gcd(a,d);
 if(d<0n)g=-g; a/=g;d/=g;
 const C=a*a-a*d+d*d,V0=d**3n,U0=9n*s*d*C+t*(a+d)**3n,g2=gcd(U0,V0),U=U0/g2,V=V0/g2;
 check((V*t)%d===0n&&(U*U+27n*V*V*t*t)%C===0n,"exact two divisor labels");
 const h=(U*d**3n-V*t*(a+d)**3n);
 check(h%(9n*V*d*C)===0n&&h/(9n*V*d*C)===s,"exact raw score receiver");
 const mu=d-a,N0=s*d+t*a,N1=N0*d*d-a**3n*(s+t)-mu**3n*s;
 const det=N1**3n-27n*a**3n*mu**3n*(s+t)*s*N0*d*d;
 check(det===a**3n*mu**3n*t*t*U0,"factor of nine-branch norm");
 const w=(2n*a-d),thN=x*Y-X*y,thD=2n*W,m=x+X,n=y+Y;
 check(3n*thD*d*m===-w*u*thD-12n*thN*v*v*d&&3n*thD*d*n===-w*v*thD+12n*thN*u*u*d,"exact midpoint 2x2 inverse");
 return {a,d,C,U,V,t};
}
function Vnorm(L,p){
 const A=norm(L); if(!A||!mod(A.d*A.V,p))return null;
 return [theta(L,p),mod(A.U*inv(A.V,p),p),mod(A.a*inv(A.d,p),p)];
}
function field2(p,score,T,Phi){
 let roots=[];
 for(let l=0n;l<p;l++){
  if(mod(9n*score*(1n-l+l*l)-Phi,p))continue;
  let r=2n*l-1n,A=mod(-(r*r+3n)*inv(144n*T*T,p),p),C=mod(r*(r*r-9n)*inv(108n,p),p);
  check(A!==0n,"inert nonzero gap product");const Q=A**3n;
  for(let z=1n;z<p;z++){
   if(mod(8n*T**3n*z**4n+C*z**3n-score*z*z+C*Q*z-8n*T**3n*Q*Q,p))continue;
   const u=cbrt(z,p,p),v=mod(A*inv(u,p),p),m=mod(-r*u*inv(6n,p)-2n*T*v*v,p),n=mod(-r*v*inv(6n,p)+2n*T*u*u,p);
   const [x,y,X,Y]=[2n*m+u,2n*n+v,2n*m-u,2n*n-v].map(q=>mod(q*inv(2n,p),p));
   check(mod(f(x,y)-score,p)===0n&&mod(f(X,Y)-score,p)===0n,"all candidate true score residues");
   check(mod((x*Y-X*y)*inv(2n*(u**3n+v**3n),p)-T,p)===0n,"full reconstructed old tag");
   roots.push([x,y,X,Y].map(String).join(","));
  }
 }
 check(roots.length<=8,"degree-eight maximum old receiver");
 return roots;
}
const p=47n,s=17n,E=[[38n,70n],[44n,66n]],F=[[40n,52n],[28n,54n]];
const t=f(...E[0])-f(...E[1]);
check(t===25192n&&t===f(...F[0])-f(...F[1])&&t%p===0n,"actual exact shared raw lag");
check(new Set(E.concat(F).flat().map(x=>String(mod(x,p)))).size===8,"eight truly distinct old raw residues");
const a=Vnorm(E,p),b=Vnorm(F,p);
check(String(a)==="26,34,14"&&String(b)==="26,34,34","same genuine old theta/Psi and reflected lambda");
const cand=field2(p,s,a[0],a[1]);
check([E,F].every(A=>cand.includes(A.flat().map(x=>String(mod(x,p))).join(","))),"both original live transitions recovered");
const E2=[[462n,1223n],[429n,1015n]],F2=[[20n,1187n],[338n,940n]],p2=7691n;
const c=Vnorm(E2,p2),d=Vnorm(F2,p2);
check(c[0]===d[0]&&c[1]!==d[1]&&String(c)==="897,3605,837"&&String(d)==="897,2184,4859","same old original theta alone does not force same Psi");
let tests=0;
for(let i=1n;i<=5000n;i++){
 const P=[1n+i*7n%533n,1n+i*23n%521n],Q=[1n+i*i*11n%509n,1n+i*i*31n%503n];
 if(norm([P,Q]))tests++;
}
console.log("PASS exact collinearity factor/divisor checks",tests,"actual joint p=47 menu",cand.length,"true alternatives reflected lambda 14/34; high-prime jet alone does not give Psi");
