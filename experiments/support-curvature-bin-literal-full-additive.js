'use strict';

const assert=(test,name)=>{if(!test)throw new Error(name||'failed');};
const mod=(x,p)=>((x%p)+p)%p;
const pow=(a,n,p)=>{let r=1;for(a=mod(a,p);n>0;n>>=1,a=mod(a*a,p))if(n&1)r=mod(r*a,p);return r;};
const inv=(a,p)=>{assert(mod(a,p)!==0,'inverse');return pow(a,p-2,p);};

function polynomials(p){
 const n=5;
 const cap=a=>Array.from({length:n},(_,i)=>mod(a[i]||0,p));
 const plus=(a,b)=>cap(a.map((v,i)=>v+(b[i]||0)));
 const mul=(a,b)=>{const out=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;i+j<n;j++)out[i+j]+=a[i]*b[j];return cap(out);};
 const scale=(a,c)=>cap(a.map(v=>v*c));const shift=(a,h)=>cap(Array(h).fill(0).concat(a));
 return {cap,plus,mul,scale,shift,n};
}
function evaluate(j,k,tau,mu,p){
 const b=mod(k-j,p),m=j*k,ib=inv(b,p),xi=mod(tau*k*ib-mu,p);
 const {cap,plus,mul,scale,shift,n}=polynomials(p);
 const sm=z=>{
  const f1=plus(cap([m]),scale(z,-1));
  const f2=plus(shift(z,2),cap([-1]));
  const f3=plus(cap([k]),scale(shift(z,1),-1));
  const first=scale(mul(mul(cap([1,j]),f1),f2),b);
  const second=scale(shift(mul(plus(scale(shift(z,2),k),cap([-j])),f3),1),tau);
  const third=scale(shift(mul(f2,f3),1),-mu*b);
  return plus(plus(first,second),third);
 };
 const lg=z=>{
  const A=cap([-1,-j,m-tau-xi,j*m+xi*k]),B=cap([0,0,1,j,xi]);
  return plus(plus(mul(A,z),scale(mul(mul(B,z),z),-1)),cap([-tau,tau*k]));
 };
 const solve=(fn,den)=>{
   const z=Array(n).fill(0);
   for(let i=0;i<n;i++) z[i]=mod(-fn(z)[i]*inv(den,p),p);
   assert(fn(z).every(x=>x===0),'formal residual by independent root solver');
   return z;
 };
 const Zs=solve(sm,b),Zl=solve(lg,-1),B=mod(tau*m*ib-mu*k,p),S=mod(j+k,p),C=mod(-j*j-2*m+xi,p);
 assert(Zs[0]===mod(m,p)&&Zs[1]===B&&Zs[2]===mod(-2*j*B,p),'small leading and two corrections');
 if(B===0)assert(Zs[3]===mod(-tau*m*k,p),'small B=0 next coefficient');
 const T=mod(-2*S*C+2*S*j*j-(3*S*S+tau)*j+tau*S,p);
 assert(Zl[0]===mod(-tau,p)&&Zl[1]===mod(tau*S,p)&&Zl[2]===mod(tau*C,p)&&Zl[3]===mod(tau*T,p),'large four corrections');
 return {B,S,sm:Zs.slice(0,4).join(','),lg:Zl.slice(0,4).join(',')};
}
function P(j,k,r,s,tau,mu,p){
 const b=k-j,m=j*k;
 return mod(b*(r+j)*(m-r*s)*(s-r)+tau*(k*s-j*r)*(k-s)-mu*b*(s-r)*(k-s),p);
}

const f=x=>x*x*x;
const Q=(x,y)=>x*x+x*y+y*y;
const g=([x,y])=>f(x)-f(y);
const gap=([x,y])=>x-y;
const N=([x,y],[z,w])=>(x-y)*Q(z,w)-(z-w)*Q(x,y);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const valuation=(x,p)=>{assert(x!==0,'nonzero exact value');let c=0;while(x%p===0){x/=p;c++;}return c;};
const nativeK=([x,y],p)=>mod(Q(x,y)*inv(x-y,p),p);
const phiVal=(a,b,p)=>valuation(f(b[0])-f(a[0]),p)+valuation(N(a,b),p)-valuation(D(a,b),p);
const VVal=(e,i,c,d,p)=>phiVal(e,c,p)+phiVal(i,d,p)-phiVal(e,i,p)-phiVal(c,d,p);
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const signed=(raw,p,fun)=>raw.every(a=>mod(fun(a),p)!==0)&&new Set(raw.flatMap(a=>[mod(fun(a),p),mod(-fun(a),p)])).size===2*raw.length;
function fraction(a,b){
 a=BigInt(a);b=BigInt(b);assert(b!==0n);
 const d=gcd(a,b);a/=d;b/=d;
 return b<0n?[-a,-b]:[a,b];
}
function addFrac(A,B){return fraction(A[0]*B[1]+B[0]*A[1],A[1]*B[1]);}
function witness(e,i,c,d,q,pE,pF,wantDepth,wantResidue,wantV){
 const raw=[...e,...i,...c,...d],t=g(e)-g(i),delta=g(e)-g(c);
 const [j,k,r,s]=[e,i,c,d].map(gap),a=nativeK(e,q);
 assert(new Set(raw).size===8&&t===g(c)-g(d)&&delta===g(i)-g(d));
 assert(delta%q!==0&&a===nativeK(c,q)&&nativeK(i,q)!==nativeK(d,q));
 for(const p of [q,pE,pF]){
   assert(signed(raw,p,x=>x)&&signed(raw,p,f),'actual ambient injection');
   assert(t%p!==0);
 }
 assert(D(e,c)%q!==0&&D(i,d)%q!==0&&phiVal(e,i,q)===0&&phiVal(c,d,q)===0);
 assert(phiVal(e,c,q)===wantV&&phiVal(i,d,q)===0);
 assert(VVal(e,i,c,d,q)===wantV&&VVal(e,i,c,d,pE)<0&&VVal(e,i,c,d,pF)<0);
 assert([j-r,k-j,s-r].every(x=>mod(x,q)));
 const F=addFrac(fraction(delta*(j*k-r*s),(j-r)*(k-s)),fraction(t*(k*s-j*r),(k-j)*(s-r)));
 const Hlit=[fraction(delta*r,j-r),fraction(delta*k,k-s),fraction(t*k,k-j),fraction(t*r,s-r)].reduce(addFrac);
 assert(F[0]===Hlit[0]&&F[1]===Hlit[1]&&F[0]!==0n,'literal rational exact word');
 const bv=z=>{let count=0;while(z%BigInt(q)===0n){z/=BigInt(q);count++;}return count;};
 const actualDepth=bv(F[0])-bv(F[1]);
 assert(actualDepth===wantDepth,'specified exact depth');
 const residue=F[1]%BigInt(q)===0n?null:mod(Number(F[0]%BigInt(q))*inv(Number(F[1]%BigInt(q)),q),q);
 assert(residue===wantResidue);
 if(residue!==null)assert(P(j,k,r,s,mod(t*inv(a,q),q),mod(residue*inv(a,q),q),q)===0);
 return {q,pE,pF,t,delta,H:F.map(String).join('/'),actualDepth,residue,VDepth:wantV,gaps:[j,k,r,s]};
}
function main(){
 const counts={cases:0,zeroB:0,zeroS:0,vertical:0,algebra:0,maxSmall:0,maxLarge:0};
 for(const p of [7,13,19])for(const tau of [1,2,p-1]){
  const sMap=new Map(),lMap=new Map();
  for(let j=1;j<p;j++)for(let k=1;k<p;k++)if(j!==k)for(let mu=0;mu<p;mu++){
   for(let r=1;r<p;r++){
    const isVert=[0,1,2].every(s=>P(j,k,r,s,tau,mu,p)===0);
    assert(isVert===(r===k&&mod(tau-j*j+k*k,p)===0&&mu===0),'all nonzero vertical options');
    counts.vertical++;
   }
   if(mod(tau-j*j+k*k,p)===0)continue;
   counts.cases++;
   const a=evaluate(j,k,tau,mu,p);
   if(a.B===0)counts.zeroB++;
   if(a.S===0)counts.zeroS++;
   sMap.set(a.sm,1+(sMap.get(a.sm)||0));lMap.set(a.lg,1+(lMap.get(a.lg)||0));
   // Check the cleared polynomial against the actual full additive formula
   // for a rotating true field receiver on its live chart (a=1).
   const r=mod(j+3*k+mu,p),s=mod(2*j+3*mu+4,p);
   if(r&&s&&mod(j-r,p)&&mod(k-s,p)&&mod(s-r,p)){
    const delta=mod(j*j-r*r,p),l=mod(delta*(j*k-r*s)*inv((j-r)*(k-s),p)+tau*(k*s-j*r)*inv((k-j)*(s-r),p),p);
    assert((P(j,k,r,s,tau,mu,p)===0)===(l===mu),'full additive clearing, varying row forecast');
    counts.algebra++;
   }
  }
  counts.maxSmall=Math.max(counts.maxSmall,...sMap.values());counts.maxLarge=Math.max(counts.maxLarge,...lMap.values());
 }
 assert(counts.maxSmall===1&&counts.maxLarge===2&&counts.zeroB>500&&counts.zeroS>500&&counts.algebra>7000);
 const fixtures=[
  witness([35,20],[1,21],[62,56],[28,15],23,509,433,0,19,2),
  witness([73,36],[1,21],[66,9],[57,63],23,557,101,1,0,1),
  witness([18,42],[1,21],[55,72],[10,53],23,1907,116201,-1,null,1)
 ];
 return {counts,fixtures,pass:true};
}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
