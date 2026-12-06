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

function abc(P,Q,q){
 let u=P[0]-Q[0],v=P[1]-Q[1],g=gcd(u,v);
 const W0=(u/g)**3n+(v/g)**3n,t=f(...P)-f(...Q),L=norm([P,Q]);
 check(W0%q===0n&&t%q!==0n&&q>3n,"genuine nonlevel directional prime");
 check(g%q!==0n&&u%q!==0n&&v%q!==0n,"primitive direction q coordinates");
 const e=val(W0,q);
 check(val(L.d,q)===e&&val(L.V,q)===3*e,"denominator exact directional exponent");
 const Snum=f(...Q)*L.d+L.a*t;
 check(val(Snum,q)===0&&val(L.a,q)===0,"actual exact Vieta score/parameter pole");
 function ext(p){
  let A=1n,w=[0n,1n,0n], split=p%3n===1n;
  if(split){while(Array.from({length:Number(p)},(_,j)=>BigInt(j)).some(x=>mod(x**3n-A,p)===0n))A++;}
  else A=-1n;
  const n=a=>[mod(a,p),0n,0n],O=n(0n),I=n(1n),eq=(a,b)=>a.every((x,i)=>x===b[i]);
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i],p)),sub=(a,b)=>a.map((x,i)=>mod(x-b[i],p));
  function mul(a,b){
   if(!split) return [mod(a[0]*b[0]-a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],p),0n];
   const h=[...O];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const w=i+j;h[w%3]+=a[i]*b[j]*(w>=3?A:1n);}return h.map(x=>mod(x,p));
  }
  function pow(a,j){let b=I;while(j){if(j&1n)b=mul(b,a);a=mul(a,a);j>>=1n;}return b;}
  const inv=a=>{check(!eq(a,O),"extension field inverse");return pow(a,p**BigInt(split?3:2)-2n);};
  if(split){
   const o=Array.from({length:Number(p)-2},(_,j)=>BigInt(j+2)).find(x=>mod(x**3n,p)===1n);check(o,"split cube-root unity");w=n(o);
  }
  function cub(a){
   a=mod(a,p); if(!split)return n(cbrt(a,p,p));
   for(let k=0;k<3;k++)for(let j=1n;j<p;j++)if(mod(j**3n*A**BigInt(k),p)===a){
    const z=[...O];z[k]=j;return z;}
   throw Error("nonunit endpoint not supported in fixture");
  }
  function gadd(P,Q){if(!P)return Q;if(!Q)return P;
   const [x,y]=P,[z,w]=Q;if(eq(x,z)&&eq(add(y,w),O))return null;
   const d=eq(x,z)?mul(mul(n(3n),mul(x,x)),inv(mul(n(2n),y))):mul(sub(w,y),inv(sub(z,x)));
   const u=sub(sub(mul(d,d),x),z);return [u,sub(mul(d,sub(x,u)),y)];
  }
  return {O,I,w,n,eq,mul,inv,pow,cub,gadd};
 }
 const {O,I,w,n,eq,mul,inv:fi,pow:fp,cub,gadd}=ext(q),j=[I,w,mul(w,w)];
 const enc=([x,y])=>[mul(n(12n*inv(x+y,q)),cub(f(x,y))),n(36n*(x-y)*inv(x+y,q))];
 const B=enc(P),C=enc(Q);
 const tau=mod(u+v,q)?[O,n(36n*(u-v)*inv(u+v,q))]:null;
 check(!tau||gadd(gadd(tau,tau),tau)===null,"actual directional flex order three (or O)");
 const Z=[];
 for(let i=0;i<3;i++)for(let k=0;k<3;k++){
  const Cij=gadd(gadd([mul(j[i],B[0]),B[1]],[mul(j[k],C[0]),C[1]]),tau);
  const v=!Cij?"zero":eq(Cij[0],O)?"infinity":fp(fi(Cij[0]),3n).join(",");
  Z.push(v);
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)check(Z[3*i+j]===Z[3*((i+1)%3)+(j+1)%3],"all three true flex coalescence triples");
 return [String(q),e,!!tau,new Set(Z).size];
}
const folds=[abc(...F,5n),abc(...F,43n),abc(...E2,241n)];
check(folds.some(x=>x[2])&&folds.some(x=>!x[2]),"both infinity flex types checked");
console.log("PASS private direction exponent and all 3 triples collapse",JSON.stringify(folds));

function sameLevelType(P,Q,p){
 const a=f(...P),b=f(...Q),t=a-b,u=P[0]-Q[0],v=P[1]-Q[1],W=u**3n+v**3n,N=norm([P,Q]);
 check(N&&t%p===0n&&gcd(gcd(...P),gcd(...Q))===1n,"actual primitive nonzero level test");
 if(a%p===0n){
  check(P.some(z=>mod(z,p))||Q.some(z=>mod(z,p)),"one projective endpoint is a flex at primitive score zero");
  return "zero score";
 }
 if(u%p===0n&&v%p===0n)return "same raw state";
 if(N.d%p===0n){
  check(W%p===0n&&u%p!==0n&&v%p!==0n,"level pole puts true Vieta point at flex");
  const d=val(N.d,p),z=f(...Q)*N.d+N.a*t,L=val(z,p);
  check(3*d+(L-d)>0,"strict positive scaled projective z-coordinate valuation");
  return mod(u+v,p)?"nonorigin flex":"origin flex";
 }
 check(W%p!==0n,"distinct raw unit score and integral lambda imply leading W unit");
 const l=mod(N.a*inv(N.d,p),p),R=[mod(Q[0]+l*u,p),mod(Q[1]+l*v,p)];
 check(mod(f(...R)-a,p)===0n,"actual aligned root remains in same native cubic");
 return "aligned unit branch";
}
const levels=[
 sameLevelType([1n,2n],[3n,8n],5n),
 sameLevelType([1n,2n],[6n,7n],5n),
 sameLevelType([1n,2n],[7n,11n],5n),
 sameLevelType([1n,2n],[4n,11n],7n),
 sameLevelType([1n,4n],[2n,8n],5n)
];
check(levels.join(",")==="aligned unit branch,same raw state,origin flex,nonorigin flex,zero score","all five genuine primitive-lag degenerations");
console.log("PASS five actual primitive-level discriminant support routes",levels.join("; "));
let tests=0;
for(let i=1n;i<=5000n;i++){
 const P=[1n+i*7n%533n,1n+i*23n%521n],Q=[1n+i*i*11n%509n,1n+i*i*31n%503n];
 if(norm([P,Q]))tests++;
}
console.log("PASS exact collinearity factor/divisor checks",tests,"actual joint p=47 menu",cand.length,"true alternatives reflected lambda 14/34; high-prime jet alone does not give Psi");

function generalPsi(P,Q,kappa){
 const [[x,y],[X,Y]]=[P,Q],A=norm([P,Q]);if(!A)return false;
 const u=x-X,v=y-Y,g=gcd(u,v),H=(u+v)/g,W0=(u/g)**3n+(v/g)**3n;
 if(!H)return false;
 const T0=f(x,y)-f(X,Y),T=T0+kappa*(u+v),b=f(X,Y)+kappa*(X+Y);
 if(!T)return false;
 const c=A.a,d=A.d,C=c*c-c*d+d*d,n=9n*b*d*C+T*(c+d)**3n,D=d**3n,J=gcd(n,D),U=n/J,V=D/J;
 check((V*T)%d===0n&&(U*U+27n*V*V*T*T)%C===0n,"true general rational Psi fixed-lag numerator");
 check(T%g===0n&&(3n*d*T/g)%H===0n&&(3n*d*T0/g)%W0===0n,"true general H first, then homogeneous primitive W norm denominator");
 for(let q=2n;q*q<=d;q++){if(d%q!==0n)continue;let prime=true;for(let j=2n;j*j<=q;j++)if(q%j===0n)prime=false;if(prime&&d%q===0n&&val(d,q)>val(T,q))check(val(V,q)===3*val(d,q)-val(T,q),"true general support forecast");}
 return {T,b,T0,H,V,U,n,D,c,d,lambdaN:c,lambdaD:d,W:W0*g**3n};
}
let general=0;
for(let i=1n;i<=1400n;i++){
 const P=[1n+i*13n%121n,1n+i*71n%97n],Q=[1n+i*i*31n%109n,1n+i*i*23n%113n];
 if(generalPsi(P,Q,7n))general++;
}
const d7=generalPsi([2n,38n],[1n,56n],7n),q7=17n;
check(d7.T===-120856n&&d7.T0===-120737n&&d7.H===-17n&&val(d7.V,q7)===3,"true general κ7 directional prime in raw λ and Ψ denominators");
const numUnit=d7.n*d7.d**3n,denUnit=d7.D*d7.T*d7.c**3n;
const en=val(numUnit,q7),ed=val(denUnit,q7);
check(en===ed&&mod((numUnit-denUnit)/q7**BigInt(ed),q7)===0n,"literal full Psi/tλ³ has its actual q-unit equal 1");
console.log("PASS",general,"general full-lag Ψ norm/cancellation checks, actual κ7 split-vs-ramified q17");
