// Run: node experiments/check_support_native_cm_full_conductor_approx.js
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

function rationalSum(A,B,N){
 const [x,y]=A,[z,w]=B;const slope=mod((x*x+x*z+z*z)*inv(y+w,N),N);
 const X=mod(slope*slope-x-z,N),Y=mod(slope*(x-X)-y,N);
 return [X,Y];
}
function scale(AB,lambda,N){return [mod(AB[0]*lambda*lambda,N),mod(AB[1]*lambda**3n,N)];}
function lam(t,b,h,N){
 const z=mod(t*inv(b,N),N);let c=1n,P=1n;
 for(let j=1;j<h;j++){const n=BigInt(j);c=mod(c*(4n-3n*n)*z*inv(3n*n,N),N);P=mod(P+c,N);}
 return P;
}
function twistN(x,y,N){
 const a=f(x,y),v=inv(x+y,N);return [mod(12n*a*v,N),mod(36n*a*(x-y)*v,N)];
}
function approx(L,p,N,h){
 const [[x,y],[u,v]]=L,a=f(x,y),b=f(u,v),t=a-b;
 const P=twistN(x,y,N),Q=scale(twistN(u,v,N),lam(t,b,h,N),N);
 const [X,Y]=rationalSum(P,Q,N),Z=inv(X,N),ell=mod(12n*a*Z,N),d=mod(-Y*Z*inv(3n,N),N);
 const R=[mod((ell+d)*inv(2n,N),N),mod((ell-d)*inv(2n,N),N)];
 return R;
}
function jacobC(L,p,N,h){
 const A=e1(...L[0],p,N),B=e1(...L[1],p,N),R=approx(L,p,N,h),C=e1(...R,p,N);
 const P=rationalSum(A,B,N),r=mod(C[0]-P[0],N),d=mod(C[1]-P[1],N),X=mod(d*d-(P[0]+C[0])*r*r,N);
 const Y=mod(d*(P[0]*r*r-X)-P[1]*r**3n,N);
 return [X,Y,r];
}
const E=[[113n,222n],[44n,153n]],F=[[18n,227n],[104n,123n]],raw=[...E,...F],D=23n*47n;
const scores=raw.map(([x,y])=>f(x,y)),t=scores[0]-scores[1],k=80;
check(t===8717184n&&t===scores[2]-scores[3]&&scores.every(a=>mod(a,D)===9n),"true composite old unit score and actual lag");
check(mod(E[0][0]-E[1][0],23n)===0n&&mod(E[0][1]-E[1][1],23n)===0n&&val(t,23n)===1,"genuine old native endpoint alias that invalidates distinct secant");
for(let p of [23n,47n]){
 check(raw.every(([x,y])=>mod(x*y,p)!==0n)&&raw.every(([x])=>raw.every(([,y])=>mod(x-y,p)!==0n)),"continued genuine disjoint roles at each old prime");
}
for(const [i,r] of [67n,197n,37n,227n].entries()){
 check(val(scores[i],r)===1&&scores.every((s,j)=>j===i||s%r!==0n),"actual independent endpoint classes");
 nontorsion(...raw[i]);
}
const observed=[];
for(let h of [1,2,3,5]){
 const out=[];
 for(let p of [23n,47n]){
  const N=p**BigInt(k),A=jacobC(E,p,N,h),B=jacobC(F,p,N,h);
  const ea=val(param(A,p,k),p),eb=val(param(B,p,k),p);
  const e=val(param(jacobAdd(A,[B[0],mod(-B[1],N),B[2]],N),p,k),p);
  check(ea===h*val(t,p)&&eb===h*val(t,p)&&e===h*val(t,p),"true full-conductor contact including native alias");
  out.push([ea,eb,e]);
 }
 observed.push([h,out]);
}
console.log("PASS real full-old-D native alias fixture, orders [E,F,E-F] per factor: "+JSON.stringify(observed));

function jetAtOld(L,p,N,h){
 const [[x,y],[u,v]]=L,a=f(x,y),b=f(u,v),t=a-b,e=val(t,p);
 const A=e1(x,y,p,p),B=e1(u,v,p,p),[X,Y]=A,[Z,W]=B,d=mod(Y+W,p);
 const n=mod(X*X+X*Z+Z*Z,p),s=mod(n*inv(d,p),p),xp=mod(s*s-X-Z,p);
 const sp=mod(((2n*X*Z+4n*Z*Z)*d-3n*W*n)*inv(d*d,p),p);
 const xder=mod(2n*s*sp-2n*Z,p),yder=mod(sp*(X-xp)-s*xder,p);
 let c=1n;for(let j=1;j<=h;j++){const k=BigInt(j);c=mod(c*(4n-3n*k)*inv(3n*k,p),p);}
 const pred=mod(2n*c*yder*inv(3n*pow(a,BigInt(h),p)*xp*xp,p),p);
 const r=param(jacobC(L,p,N,h),p,80),v0=p**BigInt(e*h);
 check(r%v0===0n,"native tangent depth");
 const obs=mod(2n*(r/v0)*inv(pow(t/(p**BigInt(e)),BigInt(h),p),p),p);
 check(pred===obs,"true reduced old Taylor coefficient, not just vanishing");
}
for(const h of [1,2,3,5])for(const p of [23n,47n])for(const L of [E,F])jetAtOld(L,p,p**BigInt(k),h);
function freshNonconstant(){
 for(const q of [23n,47n,59n,71n,83n])for(const h of [1,2,3]){
  const P=[4n,7n],a=f(...P);if(a%q===0n)continue;
  for(const b of [1n,2n,4n,5n]){
   if(b%q===0n)continue;const l=lam(a-b,b,h,q);if(!l||mod(l**3n*b-a,q)===0n)continue;
   const lob=new Set();
   for(let x=0n;x<q;x++)for(let y=0n;y<q;y++)if(mod(f(x,y),q)===b){
    const Q=[x,y],Bp=scale(twistN(x,y,q),l,q),Ap=twistN(...P,q);if(mod(Ap[1]+Bp[1],q)===0n)continue;
    const [U,V]=rationalSum(Ap,Bp,q);if(!U)continue;
    const R=approx([P,Q],q,q,h);if(mod(f(...R),q)===0n)continue;
    const C=add(add(e1(...P,q,q),e1(...Q,q,q),q),e1(...R,q,q),q);
    lob.add(C?C.join(","):"O");
   }
   check(lob.size>1,"fresh calibrated native full-point map is not constant");
  }
 }
}
freshNonconstant();
console.log("PASS actual old surviving-coefficient formula and finite fresh nonconstant maps");
