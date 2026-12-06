#!/usr/bin/env node
function run(log){
 const ok=(v,s)=>{if(!v)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function pow(a,b,p){let z=1n;for(a=m(a,p);b;b>>=1n,a=m(a*a,p))if(b&1n)z=m(z*a,p);return z;}
 const inv=(x,p)=>{ok(m(x,p)!==0n,"division by native zero");return pow(x,p-2n,p);};
 function add(A,B,p){if(A===null)return B;if(B===null)return A;const [x,y]=A,[u,v]=B;
  if(x===u&&m(y+v,p)===0n)return null;
  const l=m((x===u?3n*x*x:v-y)*inv(x===u?2n*y:u-x,p),p);const X=m(l*l-x-u,p);
  return [X,m(l*(x-X)-y,p)];
 }
 function pt(x,y,p){
  const a=m(x**3n+y**3n,p);ok(a!==0n&&m(x+y,p)!==0n,"unit normalization");
  const z=pow(a,(2n*p-1n)/3n,p);ok(m(z**3n,p)===a,"inert canonical cube root");
  const u=m(12n*z*inv(x+y,p),p),v=m(36n*(x-y)*inv(x+y,p),p);
  ok(m(v*v-u**3n+432n,p)===0n,"genuine Fermat point on E1");return [u,v];
 }
 function trio(E,p){
  const [x,y,X,Y]=E,u=x-X,v=y-Y,W=u**3n+v**3n;
  const r=m(((W-3n*u**3n)*(x+X)-3n*u*v*v*(y+Y))*inv(2n*W,p),p),
        s=m((-3n*u*u*v*(x+X)+(W-3n*v**3n)*(y+Y))*inv(2n*W,p),p);
  return add(add(pt(x,y,p),pt(X,Y,p),p),pt(r,s,p),p);
 }
 function order(A,p){let B=null;for(let j=1n;j<=p+1n;j++){B=add(B,A,p);if(B===null)return j;}throw Error("Hasse order for inert p");}
 const slopes=[243n,1600n,1587n,484n],b=[13773760n,580569n,0n,9816540n],
       old=[23n,47n,59n,71n,83n],D=old.reduce((x,y)=>x*y,1n);
 const E=k=>slopes.map((a,i)=>a*k+D*b[i]);
 const sc=r=>r[0]**3n+r[1]**3n,t0=1667339185057827472009n;
 const scoreSlope=slopes[0]**3n+slopes[1]**3n;
 const T=r=>sc(r)-sc(r.slice(2));
 let fresh=0n,P=null,h=0n;
 function prime(p){for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
 for(let q=4871n;q<5100n;q+=2n) if(q%3n===2n&&prime(q)&&m(D*t0,q)!==0n){
  try{const Q=trio(E(1n),q),s=order(Q,q);if(s===q+1n){fresh=q;P=Q;h=s;break;}}catch(e){}
 }
 ok(fresh!==0n,"one fresh inert full-order group point in the tested actual family");
 const A=E(1n),B=E(1n+fresh);
 ok(T(A)===D**3n*t0&&T(B)===T(A)&&T(A)%D===0n&&T(A)%fresh!==0n,"same exact nonzero t, true old and fresh disjoint");
 ok(P+""===trio(B,fresh)+"","same actual normalized Vieta trio group point at fresh q");
 const roots=[...A,...B];ok(new Set(roots.map(String)).size===8&&roots.every(z=>z>0n),"eight private positive roots");
 const sig=x=>{let r=m(x,D);return String(r<D-r?r:D-r);};
 ok(new Set(roots.map(sig)).size===8&&new Set(roots.map(z=>sig(z**3n))).size===8,"true whole-old signed raw and score injection");
 for(const p of old)ok(p%3n===2n&&scoreSlope%p!==0n,"unit nonconstant old colour polynomial");
 ok(m(sc(A),D)!==m(sc(B),D),"the two transitions emphatically NOT both in the same old unit color matching");

 // Independent exact order-three descent checks for the same physical trios.
 function F2(p){
  const s=(a,b)=>[m(a[0]+b[0],p),m(a[1]+b[1],p)],n=a=>[m(-a[0],p),m(-a[1],p)],
   u=(a,b)=>[m(a[0]*b[0]-a[1]*b[1],p),m(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],p)];
  const inv2=a=>{const r=inv(a[0]*a[0]-a[0]*a[1]+a[1]*a[1],p);return[m((a[0]-a[1])*r,p),m(-a[1]*r,p)];};
  const p2=(a,j)=>{let v=[1n,0n];for(;j;j>>=1n,a=u(a,a))if(j&1n)v=u(v,a);return v;};
  return {s,u,n,div:(a,b)=>u(a,inv2(b)),c:a=>[m(a,p),0n],chi:a=>p2(a,(p*p-1n)/3n)};
 }
 function Dtest(E,p){
  const F=F2(p),d=(a,b)=>F.s(a,F.n(b));
  const [x,y,X,Y]=E,A=[m(x,p),m(y,p)],B=[m(X,p),m(Y,p)],L=x+y,M=X+Y;
  const u=x-X,v=y-Y,W=u**3n+v**3n,t=x**3n+y**3n-X**3n-Y**3n;
  if(m(W*t*L*M,p)===0n)return null;
  const r=m(((W-3n*u**3n)*(x+X)-3n*u*v*v*(y+Y))*inv(2n*W,p),p),
        s=m((-3n*u*u*v*(x+X)+(W-3n*v**3n)*(y+Y))*inv(2n*W,p),p);
  if(m(r+s,p)===0n)return null;
  const G=d(A,B),H=F.s(A,B),V0=F.u(G,G),V1=F.u(H,H);
  const ratio=F.div(d(V1,V0),d(V1,F.u(F.c(1n-4n*t*inv(W,p)),V0)));
  const T=trio(E,p), val=T===null?[1n,0n]:F.chi([m(T[1]+12n,p),m(24n,p)]);
  ok(F.chi(ratio)+""===val+"","literal group order-three character equals fresh rational sector");
  const C=F.u(F.c(L),[m(x-y,p),m(-y,p)]),N=F.u(F.c(M),[m(X-Y,p),m(-Y,p)]);
  const Gbar=[m(u-v,p),m(-v,p)];
  const rcheck=F.div(F.n(F.u(G,d(C,N))),F.u(F.c(L-M),Gbar));
  ok(rcheck+""===[r,s]+"","exact Eisenstein Vieta factorization before character");
  const three=add(add(T,T,p),T,p);
  ok(three===null||F.chi([m(three[1]+12n,p),m(24n,p)])+""==="1,0","nontrivial character kills triple");
  return val+"";
 }
 let checks=0;
 const S1=[...A],S2=[...B];
 for(const r of [S1,S2,[28n,109n,55n,71n],[39n,91n,8n,27n]])for(let p=11n;p<307n;p+=2n)if(p%3n===2n&&prime(p)){
  if(Dtest(r,p)!==null)checks++;
 }
 const d1=Dtest(S1,fresh),d2=Dtest(S2,fresh);
 ok(d1===d2&&d1!=="1,0","full-order actual fresh fixture has a nonidentity descent class");
 log("PASS "+checks+" exact character/factorization checks, and the full-order common literal q character "+d1);

 let nModes=0,maxRatio=0;
 const kkey=z=>z===null?"O":z+"";
 for(const p of [23n,41n,59n,83n,101n,137n,167n]){
  const F=F2(p), h=p+1n, a=m(A[0]**3n+A[1]**3n,p),b0=m(A[2]**3n+A[3]**3n,p);
  if(a===0n||b0===0n||a===b0||m(a+b0,p)===0n)continue;
  const good=(P,a,b)=>[F.c(P[0]+P[1]),P,[m(P[0]-P[1],p),m(-P[1],p)]].every(c=>{
   const c3=F.u(F.u(c,c),c);return c3+""!==F.c(4n*b)+""&&F.u(F.c(b*b),c3)+""!==F.c(4n*a**3n)+"";
  });
  const points=(a,b)=>{const r=[];for(let x=0n;x<p;x++){const y=pow(a-x**3n,(2n*p-1n)/3n,p);if(good([x,y],a,b))r.push([x,y]);}return r;};
  const IP=points(a,b0).slice(0,9),IQ=points(b0,a);
  let generator=null;
  outer:for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(m(y*y-x**3n+432n,p)===0n&&order([x,y],p)===h){generator=[x,y];break outer;}
  ok(generator!==null,"cyclic inert group");
  const logs=new Map();let baseO=null;for(let j=0n;j<h;j++){logs.set(kkey(baseO),j);baseO=add(baseO,generator,p);}
  const rows=IP.map(P=>IQ.map(Q=>{try{return logs.get(kkey(trio([...P,...Q],p)));}catch(e){return null;}}));
  for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)for(let psi=1n;psi<h;psi++){
   let re=0,im=0;
   for(let v=0;v<IQ.length;v++)if(rows[i][v]!==null&&rows[j][v]!==null){
    const t=2*Math.PI*Number(m(psi*(rows[i][v]-rows[j][v]),h))/Number(h);
    re+=Math.cos(t);im+=Math.sin(t);
   }
   const rat=Math.hypot(re,im)/Math.sqrt(Number(p));
   ok(rat<15,"relative finite field completed frequency sanity");maxRatio=Math.max(maxRatio,rat);nModes++;
  }
 }
 log("PASS "+nModes+" completed relative actual group modes, max small-field/sqrt(q) "+maxRatio.toFixed(4));

}
run(console.log);
