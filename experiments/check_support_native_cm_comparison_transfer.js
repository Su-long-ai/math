// Run: node experiments/check_support_native_cm_comparison_transfer.js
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
const E=[[28n,109n],[55n,71n]],F=[[39n,91n],[8n,27n]],p=23n,q=4931n;
const raw=[...E,...F].flat(),scores=[...E,...F].map(([x,y])=>f(x,y));
const t=scores[0]-scores[1];
check(t===792695n&&t===scores[2]-scores[3]&&t%q!==0n&&val(t,p)===1,"actual old level and new nonlevel prime");
check(new Set(raw.flatMap(x=>[mod(x,p),mod(-x,p)])).size===16&&scores.every(a=>mod(a,p)===1n),"actual old signed unit matching");
check(theta(E,p)===14n&&theta(F,p)===14n,"same actual old jet residue");
for(const [i,r] of [137n,19n,37n,577n].entries()){
 check(val(scores[i],r)===1&&scores.every((s,j)=>j===i||s%r!==0n),"four independent original score cubeclasses");
 const [x,y]=[...E,...F][i];nontorsion(x,y);
}
const grp=L=>add(twist(...L[0],p),twist(...L[1],p),p);
check(String(grp(E))==="2,17"&&String(grp(F))==="2,17","same true old T, not just signed quotient");
const k=32,N=p**BigInt(k),A=cmJacob(E,p,N),B=cmJacob(F,p,N);
const z=param(jacobAdd(A,[B[0],mod(-B[1],N),B[2]],N),p,k);
const j=val(z,p);check(j===3,"exactly third-order actual old contact");
const NE=cmField(E,q),NF=cmField(F,q);
check(String(NE)==="531,1891"&&String(NF)===String(NE),"same actual native E1 point at non-level q");
console.log("PASS true old p=23 order of CM-trio difference "+j+"; fresh q=4931 equality (531,1891); exact noncollision by four nontorsion independent classes");

const E2=[[428n,521n],[62n,114n]],F2=[[144n,918n],[102n,823n]],D=23n*47n,q2=7691n;
const raw2=[...E2,...F2].flat(),score2=[...E2,...F2].map(([x,y])=>f(x,y)),t2=score2[0]-score2[1];
check(t2===218103641n&&t2===score2[2]-score2[3]&&t2%D===0n&&t2%q2!==0n,"two distinct actual old factors and fresh prime");
check(score2.every(a=>mod(a,D)===1n),"true full two-factor common score class");
for(const [i,r] of [13n,11n,59n,31n].entries()){
 check(val(score2[i],r)===1&&score2.every((s,j)=>j===i||s%r!==0n),"dual-old fixture independent classes");
 nontorsion(...[...E2,...F2][i]);
}
const orders=[];
for(const [r,jt] of [[23n,2n],[47n,46n]]){
 check(new Set(raw2.flatMap(x=>[mod(x,r),mod(-x,r)])).size===16,"dual-old fixture actual signed masks");
 check(theta(E2,r)===jt&&theta(F2,r)===jt&&val(t2,r)===1,"common actual dual-old jet first surviving digit");
 const A=cmJacob(E2,r,r**BigInt(k)),B=cmJacob(F2,r,r**BigInt(k)),N0=r**BigInt(k);
 const w=param(jacobAdd(A,[B[0],mod(-B[1],N0),B[2]],N0),r,k);
 check(val(w,r)===3,"dual old actual third-order CM contact");orders.push(val(w,r));
}
check(String(cmField(E2,q2))==="5661,2668"&&String(cmField(F2,q2))==="5661,2668","actual E1 native point equality at fresh q not dividing t on same eight roots");
console.log("PASS two old factors 23,47 actual CM contact orders "+orders+" and same nonzero true E1 point at fresh q=7691");

for(const r of [23n,47n,4931n,7691n]){
 check(r%3n===2n,"inert actual old/new primes");
 for(let z=2n;z*z<=r;z++)check(r%z!==0n,"actual prime");
}
