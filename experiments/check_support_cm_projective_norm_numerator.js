// Run: node experiments/check_support_cm_projective_norm_numerator.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const K=(a=0n,b=0n)=>[Q(a),Q(b)];
const kp=(a,b)=>[plus(a[0],b[0]),plus(a[1],b[1])];
const km=(a,b)=>[minus(a[0],b[0]),minus(a[1],b[1])];
const kt=(a,b)=>[plus(times(a[0],b[0]),times(Q(2n),times(a[1],b[1]))),plus(times(a[1],b[0]),times(a[0],b[1]))];
const ks=a=>kt(a,a);
const nn=a=>minus(sq(a[0]),times(Q(2n),sq(a[1])));
const ki=a=>[div(a[0],nn(a)),div(neg(a[1]),nn(a))];
const kd=(a,b)=>kt(a,ki(b));
const ke=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]);
const val=(a,p)=>{if(!a)return Infinity;let j=0;while(a%p===0n){a/=p;j++;}return j;};
const valQ=(a,p)=>val(a[0],p)-val(a[1],p);
const mod=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{a=mod(a,p);if(!a)throw Error("zero native inv");let b=1n;while(a*b%p!==1n)b++;return b;};
const qr=(a,p)=>mod(a[0]*inv(a[1],p),p);
const kr=(a,p,u)=>mod(qr(a[0],p)+u*qr(a[1],p),p);

function euInv(a,p){a=mod(a,p);if(!a)throw Error("zero inverse");let d=p,x=1n,y=0n;while(d){const q=a/d;[a,d]=[d,a-q*d];[x,y]=[y,x-q*y];}check(a===1n,"coprime CRT");return mod(x,p);}
function prime(p){if(p<2n)return false;for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return true;}
const polAt=(f,z)=>f.reduceRight((a,b)=>plus(times(a,z),b),Q(0n));
function prod(A,B){const C=Array.from({length:A.length+B.length-1},()=>Q(0n));for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=plus(C[i+j],times(A[i],B[j]));return C;}
const negvar=P=>P.map((x,i)=>i%2?neg(x):x);
const pbig=(P,L)=>polAt(P.map((a,i)=>i%2?Q(0n):times(a,Q(2n**BigInt(i/2)))),Q(L));
const subfield=(a,b,c,d)=>[times(a,c),plus(times(a,d),times(b,c)),times(b,d)];
function sqrt2(p){for(let t=1n;t<p;t++)if(t*t%p===2n)return t;return 0n;}
const ps=Array.from({length:161},(_,i)=>BigInt(i)).filter(p=>prime(p));
const late=Array.from({length:543},(_,i)=>BigInt(i+200)).filter(p=>p%8n===7n&&prime(p));
function lev(raw,k){
 const [x,y,u,v]=raw,f=(a)=>a*a*a+k*a, c=(a,b)=>a*a+a*b+b*b+k;
 const s=f(x)-f(y)-f(u)+f(v), n1=(u-v)*c(x,y)-(x-y)*c(u,v),
 n2=(y-v)*c(x,u)-(x-u)*c(y,v);
 return [s,n1,n2];
}
function setup(R,T,k){
 const [s,n1,n2]=lev(R,k),[s2,m1,m2]=lev(T,k);if(!s||s!==s2||new Set([...R,...T]).size!==8)return;
 if(!n1||!n2||!m1||!m2||n1===-m1||n1===m1||n2===m2)return;
 const x=Q(n1,s),y=Q(n2,s),u=Q(m1,s),v=Q(m2,s),a=times(x,y),b=times(u,v),
   alpha=plus(a,b),d=minus(a,b),sx=plus(x,u),dx=minus(x,u);
 if(!alpha[0]||!d[0])return;
 const tN=div(neg(sx),alpha),tD=div(neg(dx),d), X=[x,a],Y=[u,b],
 T0=[sx,alpha],L0=[dx,d], P0=subfield(x,a,u,b);P0[0]=minus(P0[0],Q(1n));
 const w=polAt(X,tN),wD=polAt(X,tD), branch=q=>[0n,-1n,1n].some(j=>eq(q,Q(j)));
 if(branch(w)||branch(wD))return;
 if(!polAt(T0,neg(tN))[0]||!polAt(P0,neg(tN))[0]||!polAt(L0,neg(tN))[0])return;
 if(!polAt(T0,neg(tD))[0]||!polAt(P0,neg(tD))[0]||!polAt(L0,neg(tD))[0])return;
 const e=times(Q(2n),w), e2=sq(e), beta=P0[2],g=P0[1],
 q=div(plus(g,times(Q(2n),times(beta,tN))),beta),r=div(polAt(P0,tN),beta),
 A=minus(sq(q),times(Q(4n),r)),B=minus(times(Q(8n),sq(q)),times(Q(16n),r)),C=times(Q(4n),q);
 if(!A[0]||!q[0])return;
 check(eq(polAt(Y,tN),neg(w))&&eq(polAt(Y,tD),wD),"two actual rational calibration centres");
 check(eq(e2,times(Q(-4n),plus(Q(1n),times(beta,r)))),"constant quadratic difference");
 check(eq(times(times(Q(2n),d),e),times(Q(-4n),times(beta,q))),"linear quadratic difference");
 check(eq(sq(d),minus(sq(alpha),times(Q(4n),beta))),"leading quadratic difference");
 const z=times(times(Q(2n),times(r,e)),alpha);
 check(eq(sq(z),times(plus(e2,Q(4n)),plus(times(A,e2),sq(times(Q(2n),q))))),"projective quartic on actual ratios");
 const w0=div(plus(z,C),e2),X0=times(times(Q(2n),C),w0),Y0=times(times(Q(2n),C),times(minus(sq(w0),A),e));
 const quadratic=minus(sq(X0),times(Q(4n),times(sq(C),A)));
 check(eq(sq(Y0),times(quadratic,plus(X0,B))),"exact rational 2-torsion cubic model");
 check(eq(div(Y0,times(times(Q(2n),C),minus(sq(w0),A))),e),"recover actual e");
 const N=prod(T0,P0).map(j=>times(Q(2n*s**6n),j)),L=L0.map(j=>times(Q(s*s),j));
 const Nnorm=prod(N,negvar(N)),Lnorm=prod(L,negvar(L)),Dnorm=prod(Lnorm,Lnorm).map(j=>times(Q(s**4n),j));
 const bad=ps.filter(p=>[...Nnorm,...Dnorm].some(a=>a[1]%p===0n));
 check(!bad.length,"literal integer norm polynomials");
 return {s,x,y,u,v,a,b,T0,L0,P0,w,wD,tN,tD,Nnorm,Dnorm,X0,Y0};
}
let count=0,dual=0,checkG=0,nontrivial=0,witness=null;
function knownRationalUnit(x,p){return x[0]%p!==0n&&x[1]%p!==0n;}
function hit(F,p,branch){
 const t=branch==="N"?F.tN:F.tD, W=branch==="N"?F.w:F.wD, th=sqrt2(p);
 if(!th||F.s%p===0n||!knownRationalUnit(t,p)||[-1n,0n,1n].some(i=>!knownRationalUnit(minus(W,Q(i)),p)))return;
 const polArray=branch==="N"?[polAt(F.L0,t),polAt(F.P0,t),polAt(F.T0,neg(t)),polAt(F.P0,neg(t)),polAt(F.L0,neg(t))]:[polAt(F.T0,t),polAt(F.P0,t),polAt(F.T0,neg(t)),polAt(F.P0,neg(t)),polAt(F.L0,neg(t))];
 if(polArray.some(a=>!knownRationalUnit(a,p)))return;
 const z=mod(qr(t,p)*euInv(th,p),p);
 for(let j=0n;j<2n;j++){
  const L=z+j*p, n=pbig(F.Nnorm,L),d=pbig(F.Dnorm,L);
  const v=valQ(div(n,d),p);
  if(v===(branch==="N"?1:-2))return L;
 }
}
function go(R,T,k,keep){
 const F=setup(R,T,k);if(!F)return;
 count++;
 const G0=gcd(F.Nnorm.reduce((g,p)=>gcd(g,p[0]),0n),F.Dnorm.reduce((g,p)=>gcd(g,p[0]),0n));
 for(const L of [1n,2n,3n,7n]){
  const n=pbig(F.Nnorm,L),d=pbig(F.Dnorm,L);
  if(!n[0]||!d[0])continue;
  const G=gcd(n[0],d[0]);
  check(G%G0===0n,"true full gcd includes exact Gauss base");
  if(G>G0)nontrivial++;
  checkG++;
 }
 let p=223n,n=hit(F,p,"D");
 if(n===undefined)return true;
 for(const q of late){
  if(p===q)continue;
  const m=hit(F,q,"N");if(m===undefined)continue;
  const p2=p*p,q2=q*q;
  const L=mod(n+p2*mod((m-n)*euInv(p2,q2),q2),p2*q2)+p2*q2*10n**90n;
  const a=pbig(F.Nnorm,L),b=pbig(F.Dnorm,L),nu=div(a,b);
  check(valQ(nu,p)===-2&&valQ(nu,q)===1,"exact opposite numerator/denominator late valuations at same calibration");
  check(nu[0]%q===0n&&nu[0]%(q*q)!==0n&&nu[1]%(p*p)===0n&&nu[1]%(p*p*p)!==0n,"literal reduced numerator and denominator");
  const ZE=[F.x,times(Q(L),F.a)],ZF=[F.u,times(Q(L),F.b)];
  check(mod(kr(ZE,q,sqrt2(q))+kr(ZF,q,sqrt2(q)),q)===0n&&kr(ZE,p,sqrt2(p))===kr(ZF,p,sqrt2(p)),"real CM involution and equality at the respective places");
  dual++;if(keep)witness={k:String(k),s:String(F.s),R:R.map(String),T:T.map(String),denPrime:String(p),numPrime:String(q),lambdaClass:String(mod(L,p2*q2)),lambdaDigits:String(L).length};
  break;
 }
 return true;
}
for(const k of [0n,2n,-3n]){
 const b=new Map();let stop=0;
 for(let x=2n;x<=14n;x++)for(let y=2n;y<=14n;y++)for(let u=2n;u<=14n;u++)for(let v=2n;v<=14n;v++){
  const r=[x,y,u,v];if(new Set(r).size!==4)continue;
  const [s]=lev(r,k);if(!s)continue;if(!b.has(s))b.set(s,[]);b.get(s).push(r);
 }
 outer:for(const [s,B] of b)for(const R of B)for(const T of B)if(go(R,T,k,false)&&++stop===70)break outer;
}
go([8n,6n,5n,17n],[15n,3n,16n,18n],0n,true);
check(count>200&&dual>50&&checkG>800&&nontrivial>0&&witness,"meaningful physical projective-before-norm regression");
console.log({trueOctuples:count,dualContacts:dual,exactContGcds:checkG,nontrivial,witness});
