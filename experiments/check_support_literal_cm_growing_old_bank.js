// Run: node experiments/check_support_literal_cm_growing_old_bank.js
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

function det(A,p){if(A.length===1)return mod(A[0][0],p);return mod(A[0].reduce((s,c,j)=>s+(j%2?-1n:1n)*c*det(A.slice(1).map(x=>x.filter((_,i)=>i!==j)),p),0n),p);}
const J=366n,K=407n,j=42n,k=95n, W=J**3n+K**3n,W2=j**3n+k**3n;
const E0=[62n,114n],F0=[102n,823n],ctr=[-428n,114n,102n,823n];
const Q2=w=>3n*(J*w[0]**2n+K*w[1]**2n-j*w[2]**2n-k*w[3]**2n);
const qL=w=>3n*(J*(2n*ctr[0]+J)*w[0]+K*(2n*ctr[1]+K)*w[1]-j*(2n*ctr[2]+j)*w[2]-k*(2n*ctr[3]+k)*w[3]);
function pseed(p){
 if(!(W*W2*J*K*j*k%p))return null;
 const key=(u,v,x,y,w)=>String([mod(f(u,v),p),mod((x*v-y*u)*inv(w,p),p)]);
 const d=new Map();
 for(let u=0n;u<p;u++)for(let v=0n;v<p;v++){
  if(f(u+J,v+K)%p!==f(u,v)%p||f(u,v)%p===0n)continue;
  const id=key(u,v,J,K,W);if(!d.has(id))d.set(id,[]);d.get(id).push([u,v]);
 }
 for(let U=0n;U<p;U++)for(let V=0n;V<p;V++){
  if(f(U+j,V+k)%p!==f(U,V)%p||f(U,V)%p===0n)continue;
  const id=key(U,V,j,k,W2);
  for(const [u,v] of d.get(id)||[]){
   const a=[u+J,v+K,u,v,U+j,V+k,U,V].map(x=>mod(x,p));
   if(new Set(a.flatMap(x=>[x,mod(-x,p)])).size!==16||a.includes(0n))continue;
   const v0=[u,v,U,V];
   const A=3n*J*(2n*u+J),B=3n*K*(2n*v+K),C=3n*j*(2n*U+j),D=3n*k*(2n*V+k);
   const M=[[A,B,0n,0n],[0n,0n,C,D],[3n*(u+J)**2n,3n*(v+K)**2n,-3n*(U+j)**2n,-3n*(V+k)**2n],[-K*W2,J*W2,k*W,-j*W]];
   if(mod(B*D,p)===0n||det(M,p)===0n)continue;
   const diff=v0.map((x,i)=>mod(x-ctr[i],p));if(diff[0]===0n)continue;
   const w=diff.map(x=>mod(x*inv(diff[0],p),p));if(mod(Q2(w),p)===0n)continue;
   return [v0,w.slice(1),det(M,p)];
  }
 }
 return null;
}
const old=[23n,47n,107n,113n,197n],q=7691n;
const fresh=new Map([[227n,49n],[509n,417n],[7691n,0n]]);
const A1=3n*j*(2n*F0[0]+j),B1=3n*k*(2n*F0[1]+k);
function fm(m,N){
 const q0=-A1+B1*m,D=3n*j*B1*B1+3n*k*q0*q0,I=inv(D,N);
 const u=mod(F0[0]-B1**3n*m*I,N),v=mod(F0[1]-B1*B1*q0*m*I,N);
 return [[mod(u+j,N),mod(v+k,N)],[u,v]];
}
function cmAffine(L,p,N){
 const [A,B,C]=vpt(L,p,N);return sumAffine(sumAffine(A,B,N),C,N);
}
const qN=q*q;
const C0=cmAffine(fm(0n,qN),q,qN),C1=cmAffine(fm(q,qN),q,qN);
check(String(C0)==="6412264,3486691"&&String(C1)==="43913580,53955033"&&mod((C1[0]-C0[0])/q,q)===4876n,"simple exact q² full-point derivative");
const witnesses=[13n,11n,59n,31n],torsion=[5n,11n,17n,23n,29n,41n,47n,53n,59n,71n];
const aux=[...new Set([...witnesses,...torsion,q])].filter(p=>!old.includes(p)&&!fresh.has(p));
const seeds=new Map();
for(const p of old){
 const s=pseed(p);check(s,"actual good modular coexistence");seeds.set(p,s);
}
check(seeds.get(23n)[2]===19n&&seeds.get(47n)[2]===2n,"genuine simple finite seed Jacobians");
function sqrtLinear(u,v,x,y,p,N){
 let m=p,v0=v;
 const eq=Y=>f(u+x,Y+y)-f(u,Y)-p;
 check(eq(v0)%p===0n,"fixed exact p-level midpoint seed");
 while(m<N){
  const d=3n*y*(v0+v0+y),e=mod((-eq(v0)/m)*inv(d,p),p);
  v0+=m*e;m*=p;check(eq(v0)%m===0n,"real quadratic digit");
 }
 return v0;
}
function fibre(U,V,y0,z0,p,N){
 return [U,sqrtLinear(U,y0,J,K,p,N),V,sqrtLinear(V,z0,j,k,p,N)];
}
function G(U,V,y0,z0,p,d){
 const N=p**BigInt(d+5),[u,v,a,b]=fibre(U,V,y0,z0,p,N);
 const E=[[u+J,v+K],[u,v]],F=[[a+j,b+k],[a,b]];
 const z=param(cmJacob(E,p,N),p,d+5)-param(cmJacob(F,p,N),p,d+5);
 check(z%p**2n===0n,"actual chart double-contact");return mod(z/(p*p),p**BigInt(d));
}
function local(p,h){
 const [[a,y0,b,z0]]=seeds.get(p);
 let U=a,V=b,step=p;
 check(G(U,V,y0,z0,p,1)===0n,"common actual first nontrivial native digit");
 for(let r=1;r<=h;r++){
  const z=G(U,V,y0,z0,p,r+1);check(z%step===0n,"current normalized digit");
  const dx=mod((G(U+step,V,y0,z0,p,r+1)-z)/step,p);
  const dy=mod((G(U,V+step,y0,z0,p,r+1)-z)/step,p);
  check(dx||dy,"true normalized derivative nonzero at exact t");
  const j0=mod(-z/step*inv(dx||dy,p)+(r===h?1n:0n),p);
  if(dx)U+=j0*step;else V+=j0*step;
  step*=p;
 }
 check(val(G(U,V,y0,z0,p,h+1),p)===h,"target locally exact normalized order");
 const Z=fibre(U,V,y0,z0,p,step);
 return [step,Z.slice(1).map((x,i)=>mod((x-ctr[i+1])*inv(Z[0]-ctr[0],step),step))];
}
function crt(a,m,b,n){return a+m*mod((b-a)*inv(m,n),n);}
function coordinates(phi,d){
 const w=[d,...phi],D=Q2(w),g=qL(w);
 return [D,ctr.map((x,i)=>x*D-g*w[i])];
}
function actual(h){
 let Z=[0n,0n,0n],R=1n;
 for(const p of old){
  const [m,phi]=local(p,h);
  Z=Z.map((x,i)=>crt(x,R,phi[i],m));R*=m;
 }
 for(const [p,m] of fresh){
  const [u,v]=fm(m,p)[1],I=inv(E0[0]-ctr[0],p);
  const a=[0n,mod((u-ctr[2])*I,p),mod((v-ctr[3])*I,p)];
  Z=Z.map((x,i)=>crt(x,R,a[i],p));R*=p;
 }
 for(const p of aux){
  const m=p**BigInt(2*val(Q2([1n,0n,0n,0n]),p)+4);
  Z=Z.map(x=>crt(x,R,0n,m));R*=m;
 }
 const [D,U]=coordinates(Z,1000000000n*R+1n);
 check(D!==0n,"bounded quadric rational chart");
 const g=U.reduce(gcd,abs(D)),H=abs(D)/g,[a,b,c,d]=U.map(x=>(D>0n?1n:-1n)*x/g);
 const E=[[a+J*H,b+K*H],[a,b]],F=[[c+j*H,d+k*H],[c,d]],all=[...E,...F];
 const flat=all.flat(),s=all.map(P=>f(...P)),t=s[0]-s[1];
 check(flat.every(x=>x>0n)&&new Set(flat).size===8,"real positive private eight roots");
 check(t!==0n&&t===s[2]-s[3]&&t%q!==0n,"one literal exact integer lag and fresh mark");
 check([...old,...aux,...fresh.keys()].every(p=>H%p!==0n),"no artificial marked factor in clearing scale");
 for(const [i,p] of witnesses.entries()){
  check(val(s[i],p)===1&&s.every((a,j)=>i===j||val(a,p)===0),"four independent actual score classes");
  nontorsion(...all[i]);
 }
 for(const p of old){
  check(val(t,p)===1&&s.every(a=>mod(a,p)===mod(s[0],p)&&a%p!==0n),"real common unit score and exact t depth");
  check(new Set(flat.flatMap(x=>[mod(x,p),mod(-x,p)])).size===16,"true full raw signed privacy");
  const d=h+7,N=p**BigInt(d),z1=param(cmJacob(E,p,N),p,d),z2=param(cmJacob(F,p,N),p,d);
  check(val(mod(z1-z2,p**BigInt(d)),p)===h+2,"literal true old formal order on cleared roots");
 }
 for(const [p,expected] of [[227n,"150,101"],[509n,"305,64"],[7691n,"5661,2668"]]){
  check(t%p!==0n&&String(cmField(E,p))===expected&&String(cmField(F,p))===expected,"whole literal fresh E1 on same eight roots");
  check(new Set(flat.flatMap(x=>[mod(x,p),mod(-x,p)])).size===16,"true fresh raw signed privacy");
 }
 console.log("PASS literal integer co-contact "+(h+2)+" at "+old+"; actual common lag and full fresh 227,509,7691; "+H.toString().length+"-digit unit clearing factor");
}
for(const h of [1,3,6])actual(h);
