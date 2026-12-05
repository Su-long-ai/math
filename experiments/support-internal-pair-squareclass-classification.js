/* Actual 15 internal-pair parity words, quadratic splitting, and physical Gram ledger. */
const req=(v,m)=>{if(!v)throw Error(m)},bit=(m,i)=>(m>>i)&1;
function sf(x){let y=Math.abs(x),d=Math.sign(x);for(let p=2;p*p<=y;p++){let j=0;while(y%p===0){y/=p;j^=1}if(j)d*=p}return d*y}
function data(x,y,k){const f=z=>z**3+k*z;return {raw:[x-y,x+y],fac:[x*x+x*y+y*y+k,x*x-x*y+y*y+k],cub:[f(x)-f(y),f(x)+f(y)]}}
const mtypes=Array.from({length:15},(_,i)=>i+1).map(m=>{
 const r0=bit(m,0)^bit(m,2),r1=bit(m,1)^bit(m,3),q0=bit(m,2),q1=bit(m,3),degree=r0+r1+2*(q0+q1);
 return {m,r0,r1,q0,q1,degree,paid:degree>1};
});
req(mtypes.filter(q=>q.paid).length===13,'exact parity classification');
const prime=10007,mod=x=>(x%prime+prime)%prime;
const polyMul=(a,b)=>{const o=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>o[i+j]=mod(o[i+j]+x*y)));return o;};
function pPow(x,k){let y=1;for(;k;k>>=1,x=x*x%prime)if(k&1)y=y*x%prime;return y}
function trim(x){while(x.length&&x[x.length-1]===0)x.pop();return x}
function gcd(a,b){a=trim([...a]);b=trim([...b]);while(b.length){const inv=pPow(b[b.length-1],prime-2);while(a.length>=b.length){
  const q=a[a.length-1]*inv%prime,j=a.length-b.length;for(let i=0;i<b.length;i++)a[j+i]=mod(a[j+i]-q*b[i]);trim(a);
 }[a,b]=[b,a];}return a;}
let models=0;
for(const k of [0,5,-12,-3])for(let x=-15;x<=15;x++){
 const bad=x*(3*x*x+4*k)*(x*x+k)*(3*x*x+k);
 if(mod(bad)===0)continue;
 const A=x*x+k,B=x*x+2*k;
 const q0=[A,x,1],q1=[A,-x,1],w=polyMul(q0,q1);
 req(w.every((u,i)=>u===mod([A*A,0,B,0,1][i])),'even quartic descent');
 const full=[[-x,1],[x,1],q0,q1].reduce((P,a)=>polyMul(P,a),[1]);
 const d=full.slice(1).map((v,i)=>mod((i+1)*v));
 req(gcd(full,d).length===1,'all six finite port factors jointly simple outside stated gate');
 for(const a of [q0,q1]){
  req(mod(a[1]**2-4*a[0])===mod(-3*x*x-4*k),'two paired quadratic splits same exact field');
 }
 for(const lin of [[x,-1],[x,1]]){
  const P=polyMul(lin,w);
  req(P.length===6&&gcd(P,P.slice(1).map((v,i)=>mod((i+1)*v))).length===1,'both true genus-2 words');
 }
 models++;
}
function counts(k){
 const N=20,A=Array.from({length:N},(_,i)=>i+8),f=x=>x**3+k*x,delta=new Map();
 for(const x of A)for(const y of A)if(x!==y){const t=f(x)-f(y);delta.set(t,(delta.get(t)??0)+1);}
 const D=Math.max(...delta.values()),ledger=[];
 for(const word of mtypes){const R=new Map(),bins=new Map(),nd=new Map();
  for(const x of A)for(const y of A)if(x!==y){
   const {raw,fac,cub}=data(x,y,k),fs=[...raw,...cub],W=fs.reduce((p,a,j)=>p*(bit(word.m,j)?a:1),1);
   const V=raw[0]**word.r0*raw[1]**word.r1*fac[0]**word.q0*fac[1]**word.q1;
   const c0=raw[0]**(bit(word.m,0)&bit(word.m,2))*raw[1]**(bit(word.m,1)&bit(word.m,3));
   req(Number.isSafeInteger(W)&&W===V*c0*c0,'known exact square factor all parity words');
   if(!W)continue;
   const d=sf(V),g=f(x)+f(y),key=d+':'+g;
   bins.set(key,(bins.get(key)??0)+1);nd.set(d,(nd.get(d)??0)+1);
   for(const z of A)if(z!==x&&z!==y){const s=g-f(z),K=s+':'+d;R.set(K,(R.get(K)??0)+1);}
  }
  const square=m=>[...m.values()].reduce((a,c)=>a+c*c,0);
  const exact=square(R),rhs=N*square(bins)+D*square(nd);
  req(exact<=rhs,'weighted missing-side exact Gram upper incl same z and unequal z');
  ledger.push([word.m,word.degree,nd.size,exact,rhs]);
 }
 return {k,N,ledger};
}
const cube=x=>x*x*x;
function fam(v,plus){
 const t=3n*v*v;
 if(plus)return [6n*t*t*t+1n,6n*t*t*t-1n,6n*t*t];
 return [9n*t*t*t*t,9n*t*t*t*t-3n*t,9n*t*t*t-1n];
}
for(const plus of [false,true]){
 const prime=plus?37n:7n,[a,b]=plus?[52n,34n]:[7n,1n],s=plus?2n:1n;
 const target=cube(a)-cube(b);req(target===s*(cube(prime)-1n),'actual anchor pair score');
 for(let i=0n;i<9n;i++)for(let j=1n;j<4n;j++){
  const v=1n+prime*i,U=fam(v,plus),V=fam(j,plus).map(x=>x*prime);
  req(new Set([...U,...V,a,b]).size===8,'actual eight physical raw roots distinct');
  req(cube(U[0])-cube(U[1])-cube(U[2])===s&&-cube(V[0])+cube(V[1])+cube(V[2])+target===-s,'two actual 3+5 sums');
  req((plus?U[0]+U[1]:U[0]-U[1])===(plus?18n*v*v*v:3n*v)**2n,'two true raw-only counterfamilies');
 }
}
const witness=[4,12],w=data(...witness,0);
console.log(JSON.stringify({models,paid:13,genusTwoWords:mtypes.filter(t=>t.degree===5).map(t=>({mask:t.m,leadingPolynomialValue:w.raw[0]**t.r0*w.raw[1]**t.r1*w.fac[0]*w.fac[1]})),tables:[0,5,-12].map(counts),realRawCounterfamilies:2}));
function rawAggregate(N,sg){
 const X=Array.from({length:N},(_,i)=>i+2), nd=new Map(), yclass=new Map(), cx=new Map();let live=0,sq=0;
 for(const y of X){
  const A=[];
  for(const x of X)if(x!==y&&x+sg*y){const d=sf(x+sg*y);nd.set(d,(nd.get(d)??0)+1);const k=y+':'+d;yclass.set(k,(yclass.get(k)??0)+1);A.push([x,d]);live++;}
  for(const [x,d] of A)for(const [x1,d1] of A)if(x!==x1&&d===d1){
   const u=Math.sqrt((x+sg*y)*(x1+sg*y)),a=x+x1+2*sg*y-2*u,b=x+x1+2*sg*y+2*u;
   req(Number.isInteger(u)&&a*b===(x-x1)**2&&((a+b)/2-x-x1)/(2*sg)===y,'read actual common neighbor despite arbitrary df');
   const k=x+':'+x1;cx.set(k,(cx.get(k)??0)+1);sq++;
  }
 }
 const s=m=>[...m.values()].reduce((a,b)=>a+b*b,0);
 req(s(yclass)===live+sq,'aggregate shape includes precisely every class and literal diagonal');
 req(s(nd)<=N*s(yclass),'lower word aggregate Cauchy');
 return {N,sg,live,allClassOff:sq,maximumAcrossClassesPerDistinctPair:Math.max(...cx.values()),sumNd2:s(nd)};
}
console.log(JSON.stringify({rawAggregate:[-1,1].map(v=>rawAggregate(37,v))}));