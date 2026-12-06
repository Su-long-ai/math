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


const E=[[462n,1223n],[429n,1015n]],F=[[20n,1187n],[338n,940n]];
const t=f(...E[0])-f(...E[1]),p=7691n,q=23n,ell=641n;
function prime(n){for(let i=2n;i*i<=n;i++)if(n%i===0n)return false;return n>1n;}
check(t===803255731n&&t===f(...F[0])-f(...F[1])&&val(t,p)===1,"actual shared lag");
check(t%71n===0n&&t%q!==0n&&prime(p)&&prime(q)&&prime(ell)&&p%12n===11n&&p+1n===12n*ell&&ell**500n>p**337n,"actual old large prime component/separate true marks");
check(new Set(E.concat(F).flat().map(String)).size===8&&E.concat(F).every(P=>mod(f(...P),p)===107n),"actual private old unit matching");
function multiple(A,j,P){let B=null;while(j){if(j&1n)B=add(B,A,P);A=add(A,A,P);j>>=1n;}return B;}
const V=E.concat(F).map(P=>multiple(e1(...P,p,p),12n,p));
check(V.every(U=>U&&multiple(U,ell,p)===null)&&V.every((U,i)=>V.slice(0,i).every(T=>add(U,T,p)!==null)),"one actual old ± palette fits all four true original pair points");
E.concat(F).forEach(P=>nontorsion(...P));
// Private cubic valuations of the four true endpoint scores.
const scores=E.concat(F).map(P=>f(...P));
for(const [j,r] of [[0,337n],[1,778831n],[2,197947n],[3,157n]]){
 check(prime(r)&&val(scores[j],r)===1&&scores.every((z,i)=>i===j||val(z,r)===0),"four independent true scores");
}
function field(p){
 const f=a=>[mod(a,p),0n],I=f(1n),O=f(0n),w=[0n,1n],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const add=(a,b)=>[mod(a[0]+b[0],p),mod(a[1]+b[1],p)];
 const sub=(a,b)=>[mod(a[0]-b[0],p),mod(a[1]-b[1],p)];
 const mul=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],p)];
 const i2=([a,b])=>{const d=inv(a*a-a*b+b*b,p);return [mod((a-b)*d,p),mod(-b*d,p)];};
 function gadd(P,Q){if(!P)return Q;if(!Q)return P;
  const [x,y]=P,[z,w]=Q;if(eq(x,z)&&eq(add(y,w),O))return null;
  const d=eq(x,z)?mul(mul(f(3n),mul(x,x)),i2(mul(f(2n),y))):mul(sub(w,y),i2(sub(z,x)));
  const u=sub(sub(mul(d,d),x),z);return [u,sub(mul(d,sub(x,u)),y)];
 }
 const cb=a=>mul(a,mul(a,a));
 return {f,I,O,w,eq,add,sub,mul,i2,gadd,cb};
}
function all(L,p,old){
 const {f,I,O,w,eq,add,sub,mul,i2,gadd,cb}=field(p);
 const powers=[I,w,mul(w,w)];
 const X=vpt(L,p,p);
 const A=X.map(([x,y])=>powers.map(u=>[mul(f(x),u),f(y)]));
 let roots=[], vanished=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  let Z=gadd(gadd(A[0][i],A[1][j]),A[2][k]);
  if(old){
   check(!Z===(i===j&&j===k),"precisely diagonal actual orbit has old formal branch");
   if(!Z)vanished++;else check(!eq(Z[0],O),"all 24 nondiagonal x are units");
  }
  if(k===0){
   check(!Z||!eq(Z[0],O),"valid inverse x");
   roots.push(Z?cb(i2(Z[0])):O);
  }
 }
 let H=[I];
 for(const a of roots){
  const K=Array.from({length:H.length+1},()=>O);
  for(let j=0;j<H.length;j++){K[j]=sub(K[j],mul(H[j],a));K[j+1]=add(K[j+1],H[j]);}H=K;
 }
 check(H.length===10&&H.every(z=>z[1]===0n),"degree nine quotient descends over base field");
 if(old)check(vanished===3&&eq(H[0],O)&&!eq(H[1],O),"unique simple small old root");
 return {roots,H};
}
const A=all(E,p,true),B=all(F,p,true);
const universal=new Set(["1,2","3,6","4,8"]);
for(const U of [A,B]){
 let seen=[];
 for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(String(U.roots[i])===String(U.roots[j]))seen.push(i+","+j);
 check(seen.length===3&&seen.every(x=>universal.has(x)),"only three true universal old collisions");
 check(U.roots[5][1]!==0n&&U.roots[7][1]!==0n,"unsupported quadratic pair is nonrational residue");
}
{
 const w=[[1,0],[0,1],[-1,-1]],plus=(u,v)=>u.map((x,i)=>x+v[i]),neg=u=>u.map(x=>-x),minus=(u,v)=>plus(u,neg(v)),
  mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
 const c=w.map(u=>minus(u,w[0])),unit=w.concat(w.map(neg));
 const at=[];
 for(let A=0;A<9;A++)for(let B=A+1;B<9;B++)for(const z of unit){
  const alpha=minus(c[Math.floor(A/3)],mul(z,c[Math.floor(B/3)])),beta=minus(c[A%3],mul(z,c[B%3]));
  if(alpha.every(x=>!x)&&beta.every(x=>!x))at.push(A+","+B);
 }
 check(at.length===3&&at.every(x=>universal.has(x)),"fixed exact universal coefficient enumeration");
}
console.log("PASS both actual old reductions have 1 small / 3 double / 2 irreducible unit roots");
check(!A.roots.slice(1).some(x=>B.roots.slice(1).some(y=>String(x)===String(y))),"none of the unit recipient roots happen to match in this old fixture");
function old(L,ur){
 const N=p**32n,[R,_,W]=cmJacob(L,p,N),v=val(t,p),P24=p**24n,P25=p**25n;
 const a=mod(W*W*inv(R,P25),P25),z=mod(a**3n,P25);
 check(val(a,p)===4*v&&val(z,p)===12*v,"exact valuations of inverse x and its cube");
 const formal=param([R,_,W],p,32);
 check(val(formal,p)===2*v,"true formal order");
 const ff=field(p),S=ur.slice(1).map(ff.i2).reduce(ff.add,ff.O);
 check(S[1]===0n,"sum of reciprocals of unit roots descends");
 const K=mod(z-z*z*S[0],P25); // Taylor of reciprocal trace; higher terms vanish mod p^25.
 check(mod(K-z,P24)===0n&&val(K,p)===12*v,"exact rational Newton quotient digit test");
 return {z,K,formal,S:S[0]};
}
const U=old(E,A.roots),W=old(F,B.roots);
check(val(U.formal-W.formal,p)===3&&val(U.z-W.z,p)===13&&val(U.K-W.K,p)===13,"actual exact h=1 co-bin at p");
const ZE=cmField(E,q),ZF=cmField(F,q);
check(String(ZE)===String(ZF)&&String(ZE)==="3,3"&&!multiple(ZE,24n,q)&&multiple(ZE,12n,q)&&multiple(ZE,8n,q),"actual fresh full equality order 24");
const AE=all(E,q,false),AF=all(F,q,false);
check(String(AE.roots[0])===String(AF.roots[0]),"fresh exact quotient congruence");
console.log("PASS actual t",String(t),"old",String(p),"ell",String(ell),"three aligned and 24 unit branches per transition, exact resultant valuation",String(val(U.z-W.z,p)),"fresh",String(q),"Newton corrections",String(U.S),String(W.S));
