// Run: node experiments/check_support_literal_cm_conic_depth.js
// Exact finite-field/formal-group helpers from the existing true comparison regression.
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

const E=[[428n,521n],[62n,114n]],F0=[[144n,918n],[102n,823n]];
const u0=102n,v0=823n,j=42n,k=95n;
const A=3n*j*(2n*u0+j),B=3n*k*(2n*v0+k),C0=3n*j*B*B+3n*k*A*A;
const t=f(...E[0])-f(...E[1]),old=[23n,47n],q=7691n;
const witnesses=[13n,11n,59n,31n],torsion=[5n,11n,17n,23n,29n,41n,47n,53n,59n,71n];
const aux=[...new Set([...witnesses,...torsion,q])].filter(p=>!old.includes(p));
function conic(n,d){
 const m=-A*d+B*n,C=3n*j*B*B*d*d+3n*k*m*m;
 return [u0*C-B**3n*n*d,v0*C-B*B*m*n,C];
}
function lift(n,p,N){
 const [u,v,C]=conic(n,1n),Ic=inv(C,N);
 const x=mod(u*Ic,N),y=mod(v*Ic,N);
 return [[mod(x+j,N),mod(y+k,N)],[x,y]];
}
function compare(F,p,h){
 const e=h+4,N=p**BigInt(e),U=param(cmJacob(E,p,N),p,e),V=param(cmJacob(F,p,N),p,e);
 return mod(U-V,p**BigInt(h));
}
function contact(n,p,h){
 const N=p**BigInt(h+4);
 return compare(lift(n,p,N),p,h)===0n;
}
function local(p,h){
 check(contact(0n,p,3),"fixed true first digit equality");
 let n=0n,step=p;
 for(let r=1;r<=h;r++){
  const good=[],bad=[];
  for(let z=0n;z<p;z++){
   const s=n+z*step;
   (contact(s,p,r+3)?good:bad).push(s);
  }
  check(good.length===1&&bad.length===Number(p)-1,"simple normalized Hensel derivative");
  if(r===h)return [bad[0],step*p];
  n=good[0];step*=p;
 }
}
function crt(a,m,b,n){return [a+m*mod((b-a)*inv(m,n),n),m*n];}
check(t===218103641n&&t===f(...F0[0])-f(...F0[1]),"real base fixed nonzero level");
for(const [i,p] of old.entries()){
 const a=f(...F0[0]),L=j*v0-k*u0,dL=-k*B-j*A;
 const da=3n*(u0+j)**2n*B-3n*(v0+k)**2n*A;
 check(mod(C0,p)===[6n,13n][i]&&mod(B,p)===6n,"rational chart good");
 check(mod(3n*a*dL-5n*L*da,p)===[20n,41n][i],"actual normalized log simple derivative");
}
function build(h){
 let r=0n,R=1n;
 for(const p of old){
  const [a,m]=local(p,h);
  [r,R]=crt(r,R,a,m);
 }
 for(const p of aux)[r,R]=crt(r,R,0n,p**BigInt(2*val(C0,p)+4));
 const n=r||R,d=1000000n*R+1n;
 const [un,vn,C]=conic(n,d),g=gcd(C,gcd(un,vn)),H=C/g;
 check(H>0n&&d>1000000n*n&&[...old,...aux].every(p=>H%p!==0n),"positive rational m and all marks unit");
 const U=un/g,V=vn/g,F=[[U+j*H,V+k*H],[U,V]],Es=E.map(s=>s.map(x=>x*H));
 const all=[...Es,...F],flat=all.flat(),scores=all.map(C=>f(...C)),T=H**3n*t;
 check(flat.every(x=>x>0n)&&new Set(flat).size===8,"eight positive physical integers");
 check(scores[0]-scores[1]===T&&scores[2]-scores[3]===T&&T%q!==0n,"one exact nonzero lag and fresh q");
 for(const [i,p] of witnesses.entries()){
  check(val(scores[i],p)===1&&scores.every((s,z)=>z===i||s%p!==0n),"four independent exact classes");
  nontorsion(...all[i]);
 }
 for(const p of old){
  check(val(T,p)===1&&scores.every(a=>mod(a,p)===mod(H**3n,p)),"same native unit score");
  check(new Set(flat.flatMap(x=>[mod(x,p),mod(-x,p)])).size===16,"all old raw +/- private");
  const e=h+7,N=p**BigInt(e),z1=param(cmJacob(Es,p,N),p,e),z2=param(cmJacob(F,p,N),p,e);
  check(val(mod(z1-z2,p**BigInt(e)),p)===h+2,"exact formal contact on cleared eight roots");
 }
 const P=cmField(Es,q),Q=cmField(F,q);
 check(String(P)==="5661,2668"&&String(Q)===String(P),"unchanged true fresh full-point equality");
 console.log("PASS literal true contact "+(h+2)+" at 23 and 47; fresh q=7691 fixed; both lags clear with unit scale of "+H.toString().length+" decimal digits");
}
for(const h of [1,3,6,10])build(h);

// Over F_q^2=F_q[omega], the full cartesian cube-root orbit is a
// superset of the actual Frobenius-place orbit, so checking it is safe.
const m=x=>mod(x,q), c=x=>[m(x),0n], eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const sf=(x,y)=>[m(x[0]+y[0]),m(x[1]+y[1])],nf=x=>[m(-x[0]),m(-x[1])];
const mf=(x,y)=>[m(x[0]*y[0]-x[1]*y[1]),m(x[0]*y[1]+x[1]*y[0]-x[1]*y[1])];
const df=(x,y)=>{const I=inv(m(y[0]*y[0]-y[0]*y[1]+y[1]*y[1]),q);return mf(x,mf([m(y[0]-y[1]),m(-y[1])],c(I)));};
function ad(A,B){
 if(!A)return B;if(!B)return A;const [x,y]=A,[z,w]=B;
 if(eq(x,z)&&eq(y,nf(w)))return null;
 const a=eq(x,z)?df(mf(c(3n),mf(x,x)),mf(c(2n),y)):df(sf(w,nf(y)),sf(z,nf(x)));
 const X=sf(mf(a,a),nf(sf(x,z)));return [X,sf(mf(a,sf(x,nf(X))),nf(y))];
}
const ng=P=>P?[P[0],nf(P[1])]:null;
const orbit=L=>{const out=[];const [A,B,C]=vpt(L,q,q).map(([x,y])=>[[c(x),c(y)],[[0n,x],c(y)],[[m(-x),m(-x)],c(y)]]);
 for(const a of A)for(const b of B)for(const c of C)out.push(ad(ad(a,b),c));return out;};

const aa=[...orbit(E),...orbit(F0)];
const signs=new Set(),opposites=new Set(),key=p=>String(p);
let t0=aa.map(()=>null);
for(let j=1;j<=128;j++){
 t0=t0.map((x,i)=>ad(x,aa[i]));
 t0.forEach(x=>{signs.add(key(x));opposites.add(key(ng(x)));});
}
check([...signs].every(x=>!opposites.has(x)),"all conjugate fresh plus multiples up to 128 separated");
let Q0=null,ord=0;
do{Q0=ad(Q0,aa[0]);++ord;}while(Q0&&ord<7693);
check(ord===2564,"fixed fresh common point order");
console.log("PASS full F_q^2 cartesian cube-root orbit: all positively oriented 128-multiple sets disjoint from their negatives; common order "+ord);

// A finite *rank* certificate, stronger than a search through bounded multiples.
const ell=641;
check((Number(q)+1)===12*ell&&ell%3===2,"inert auxiliary torsion factor");
for(let a=2;a*a<=ell;a++)check(ell%a!==0,"prime torsion factor");
function mul(A,j){let B=null;while(j){if(j&1)B=ad(B,A);A=ad(A,A);j>>=1;}return B;}
const base=mul(aa[0],12),log=new Map();let zz=null;
for(let i=0;i<ell;i++){log.set(key(zz),i);zz=ad(zz,base);}
check(zz===null&&log.size===ell,"genuine cyclic Fq auxiliary basis");
const get=L=>vpt(L,q,q).map(([x,y])=>log.get(key(mul([c(x),c(y)],12))));
const e0=get(E),f0=get(F0);
check(String(e0)==="559,217,507"&&String(f0)==="322,21,299","exact finite coefficients of actual score summands");
function vcoords([A,B,C]){
 const out=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  const v=[0,0];
  for(const [d,w] of [[i,A],[j,B],[k,C]]){
   if(d===0)v[0]+=w;if(d===1)v[1]+=w;if(d===2){v[0]-=w;v[1]-=w;}
  }
  out.push(v.map(x=>((x%ell)+ell)%ell));
 }
 return out;
}
const Evec=vcoords(e0),Fvec=vcoords(f0);
const dep=(a,b)=>(a[0]*b[1]-a[1]*b[0])%ell===0;
for(const list of [Evec,Fvec]){
 check(list.every(x=>x[0]||x[1]),"no singleton orbit torsion residue");
 for(let a=0;a<27;a++)for(let b=a+1;b<27;b++)check(!dep(list[a],list[b]),"same-shore projective orbits distinct");
}
const coinc=[];
for(let a=0;a<27;a++)for(let b=0;b<27;b++)if(dep(Evec[a],Fvec[b]))coinc.push([a,b]);
check(String(coinc)==="0,0,13,13,26,26","cross-shore exact rank exceptions = common rotations only");
console.log("PASS all 54 cartesian orbit residues nonzero; 3 sole cross- and 0 same-shore F641 rank exceptions");
