// Run: node experiments/check_support_literal_cm_three_lag_joint.js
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

const q=7691n,t0=218103641n;
const E0=[428n,521n,62n,114n],F0=[144n,918n,102n,823n],G0=[2152n,6061n,2151n,6065n];
const old=[
[47n,[[2n,31n,38n,17n],[7n,37n,25n,3n],[27n,35n,43n,14n]]],
[59n,[[2n,54n,4n,31n],[7n,15n,18n,34n],[12n,42n,39n,27n]]]];
const witness=[73n,11n,2281n,3889n,1567n,7489n];
const torsion=[5n,11n,17n,23n,29n,41n,47n,53n,59n,71n,83n,89n,101n,107n];
const eps0=[...E0,1n,2n,8900n,1n,2n,8901n];
function lag(U){return [U.slice(0,2),U.slice(2)];}
function level([x,y,u,v]){return f(x,y)-f(u,v);}
function phi(t,j,r,m,N){
 const k=-j*r*r,B=mod((4n*t-j**3n-k**3n)*inv(3n*j*m,N),N);
 const X=mod((m+B)*inv(2n,N),N),Y=mod((B-m)*inv(2n*r,N),N),u=mod((X-j)*inv(2n,N),N),v=mod((Y-k)*inv(2n,N),N);
 return [mod(u+j,N),mod(v+k,N),u,v];
}
function phiQ(t,[j,r,m],d){
 const kg=-j*r*r,jg=j*d*d;
 const C=4n*t*d**6n-jg**3n-kg**3n,A=3n*j*m*m*d**6n,D=12n*j*m*r*d**7n;
 const U=r*(A+C)-j*(D/(2n*d)),V=d*(C-A)-kg*(D/(2n*d**3n));
 return [[U+j*(D/d),V+kg*(D/d**3n),D],[U,V,D]];
}
function invphi(A,p){
 const [x,y,u,v]=A,j=mod(x-u,p),k=mod(y-v,p);let r=1n;
 while(r<p&&mod(j*r*r+k,p)!==0n)r++;
 check(r<p&&r!==1n,"native split gap direction");
 const n=mod(x+u-r*(y+v),p);check(n&&j,"native split conic chart");
 check(String(phi(mod(level(A),p),j,r,n,p))===String(A.map(x=>mod(x,p))),"actual split inverse");
 return [j,r,n];
}
function Ely(E,p,N){
 let [x,y,u,v]=E,m=p;
 const eq=Y=>level([x,Y,u,v])-p;
 while(m<N){
  y+=m*mod((-eq(y)/m)*inv(3n*y*y,p),p);m*=p;
  check(eq(y)%m===0n,"old exact level lift");
 }
 return [x,y,u,v];
}
function zd(E,F,p,N,d){
 const a=param(cmJacob(lag(E),p,N),p,d),b=param(cmJacob(lag(F),p,N),p,d);
 check((a-b)%p**2n===0n,"literal formal double old depth");
 return mod((a-b)/(p*p),p**BigInt(d-2));
}
function lold(p,anchors,h){
 const d=h+6,N=p**BigInt(d),E=Ely(anchors[0],p,N);
 const F=invphi(anchors[1],p),G=invphi(anchors[2],p);
 for(const R of [F,G]){
  const gv=(S)=>zd(E,phi(p,...S,N),p,N,d);
  check(gv(R)%p===0n,"actual old same normalized digit");
  let m=p;
  for(let r=1;r<=h;r++){
   const base=gv(R);check(base%m===0n,"old current depth");
   const slopes=R.map((_,i)=>mod((gv(R.map((x,j)=>i===j?x+m:x))-base)/m,p)),idx=slopes.findIndex(x=>x!==0n);
   check(idx>=0,"simple old companion digit");
   R[idx]+=m*mod(-base/m*inv(slopes[idx],p)+(r===h?1n:0n),p);m*=p;
  }
  check(val(gv(R),p)===h,"two independent old literal depth lifts");
 }
 return [p**BigInt(h+1),[...E,...F,...G]];
}
function crt(a,m,b,n){return a+m*mod((b-a)*inv(m,n),n);}
function reduceRat(A){let g=gcd(A[0],gcd(A[1],A[2]));return A.map(x=>x/g);}
function construct(h){
 let Z=Array(10).fill(0n),D=1n;
 for(const [p,A] of old){const [N,d]=lold(p,A,h);Z=Z.map((x,i)=>crt(x,D,d[i],N));D*=N;}
 const fresh=[...E0,...invphi(F0,q),1n,2n,3124n];
 Z=Z.map((x,i)=>crt(x,D,fresh[i],q));D*=q;
 for(const p of new Set([...witness,...torsion].filter(p=>old.every(d=>d[0]!==p)))){
  const N=p**8n;Z=Z.map((x,i)=>crt(x,D,eps0[i],N));D*=N;
 }
 const d=10n**12n*D+1n,R=Z.map((x,i)=>eps0[i]*d+mod(x-eps0[i],D));
 const E=R.slice(0,4),T=level(E),F=phiQ(T,R.slice(4,7),d),G=phiQ(T,R.slice(7,10),d);
 const rational=[[E[0],E[1],d],[E[2],E[3],d],...F,...G].map(reduceRat);
 let H=1n;for(const x of rational)H=H*x[2]/gcd(H,x[2]);
 const L=rational.map(([x,y,z])=>[x*(H/z),y*(H/z)]),raw=L.flat(),score=L.map(P=>f(...P)),t=score[0]-score[1];
 check(raw.every(x=>x>0n)&&new Set(raw).size===12,"actual private positive roots");
 check(t===score[2]-score[3]&&t===score[4]-score[5]&&t%q!==0n,"same true integer level across 3 lags");
 for(const p of [...old.map(A=>A[0]),q]){
  check(H%p!==0n&&new Set(raw.flatMap(x=>[mod(x,p),mod(-x,p)])).size===24,"true global raw +/- privacy, unit clearing");
  if(p===q){
   check(L.every((_,i)=>i%2||String(cmField(L.slice(i,i+2),p))==="5661,2668"),"three literal true full fresh points agree");
  }else{
   check(val(t,p)===1&&score.every(a=>a%p!==0n&&mod(a-score[0],p)===0n),"common unit native score, actual t exponent one");
   const d0=h+8,N=p**BigInt(d0),z=[0,2,4].map(i=>param(cmJacob(L.slice(i,i+2),p,N),p,d0));
   check(val(mod(z[0]-z[1],N),p)===h+2&&val(mod(z[0]-z[2],N),p)===h+2,"joint literal exact old depths");
  }
 }
 for(const [i,p] of witness.entries()){
   check(val(score[i],p)%3!==0&&score.every((s,k)=>k===i||s%p!==0n),"six independent actual score classes");
   const bank=torsion.filter(p=>p!==47n&&p!==59n&&H%p!==0n&&score[i]%p!==0n);
   check(bank.map(p=>p+1n).reduce(gcd)===6n,"true torsion prime-gcd");
   check(bank.some(p=>{const P=twist(...L[i],p);let Q=null;for(let t=0;t<6;t++)Q=add(Q,P,p);return Q!==null;}),"actual endpoint nontorsion");
 }
 console.log("PASS three genuine literal lags, common depth "+(h+2)+" at old 47,59, full group equality at fresh 7691, six independent nontorsion own classes");
}
for(const h of [1,3])construct(h);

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


const E=lag(E0),F=lag(F0),G=lag(G0),ell=641, Rm=3124n,N0=q*q;
const derivativeAtG=mm=>{const [a,b,c]=vpt(lag(phi(t0,1n,2n,mm,N0)),q,N0);return sumAffine(sumAffine(a,b,N0),c,N0);};
const DA=derivativeAtG(Rm),DB=derivativeAtG(Rm+q);
check(String(cmField(G,q))==="5661,2668"&&mod((DB[0]-DA[0])/q,q)===4719n,"third fresh simple Hensel derivative");
function mul(A,j){let B=null;while(j){if(j&1)B=ad(B,A);A=ad(A,A);j>>=1;}return B;}
const base=mul(orbit(E)[0],12),log=new Map(),key=p=>String(p);let zz=null;
for(let i=0;i<ell;i++){log.set(key(zz),i);zz=ad(zz,base);}
check(zz===null&&log.size===ell,"true q finite rank basis");
const get=L=>vpt(L,q,q).map(([x,y])=>log.get(key(mul([c(x),c(y)],12))));
const ec=get(E),fc=get(F),gc=get(G);
check(String(ec)==="559,217,507"&&String(fc)==="322,21,299"&&String(gc)==="307,192,143","all actual projected summand coefficients");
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
const groups=[ec,fc,gc].map(vcoords),dep=(a,b)=>(a[0]*b[1]-a[1]*b[0])%ell===0;
for(const A of groups){
 check(A.every(x=>x[0]||x[1]),"singleton nontorsion rank");
 for(let i=0;i<27;i++)for(let j=i+1;j<27;j++)check(!dep(A[i],A[j]),"nonproportional same-lag conjugates");
}
for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
 const coinc=[];for(let i=0;i<27;i++)for(let j=0;j<27;j++)if(dep(groups[a][i],groups[b][j]))coinc.push([i,j]);
 check(String(coinc)==="0,0,13,13,26,26","exactly 3 common rotations for each pair of lags");
}
let nr19=1;for(let x=0;x<19;x++)for(let y=0;y<19;y++)if((y*y-x*x*x+432)%19===0)nr19++;
check(20-nr19===-7,"ordinary Frob19 trace");
const Q=(x,y)=>((x%ell)+ell)%ell,prod=(x,y)=>[Q(x[0]*y[0]-3*x[1]*y[1]),Q(x[0]*y[1]+x[1]*y[0])];
let Frob=[Q(-7*321),Q(3*321)],zz1=[1,0],B3=(ell*ell-1)/2;
while(B3){if(B3%2)zz1=prod(zz1,Frob);Frob=prod(Frob,Frob);B3=Math.floor(B3/2);}
check(String(zz1)==="640,0","Frobenius type 19 has 2-adic order exponent 8");
console.log("PASS third fresh Hensel root, 81 actual cartesian rank vectors and only common rotations, torsion-excluding Frob19");
