// Run: node experiments/check_support_native_trace_residue_word.js
const chk=(x,m)=>{if(!x)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){x=mod(x,p);chk(x!==0,"nonzero native inverse");for(let j=1;j<p;j++)if(mod(x*j,p)===1)return j;throw Error("not a field");}
function dl(p){for(let g=2;g<p;g++){let v=1,m=new Map();for(let j=0;j<p-1;j++){if(m.has(v))break;m.set(v,j);v=mod(v*g,p);}if(m.size===p-1)return m;}throw Error("cyclic group");}
const root=(a,p)=>Array.from({length:p},(_,x)=>x).find(x=>mod(x*x-a,p)===0);
const phase=(c,s,x,y)=>2*(x+y)*(x*y-s*s)-c*s*(x-y)**2;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const norm=a=>a[0]*a[0]+a[1]*a[1];
function chi(a,z,p,logs){if(!mod(a,p))return z===0?[1,0]:[0,0];const th=2*Math.PI*mod(z*logs.get(mod(a,p)),p-1)/(p-1);return [Math.cos(th),Math.sin(th)];}
let graph=0,sums=0,additive=0,mixedNative=0;
for(const p of [17,41,73,89]){
 const logs=dl(p);
 for(let h=1;h<p-1;h++)for(const xi of [0,1,2])for(let u=0;u<p;u++){
  let z=[0,0];for(let S=1;S<p;S++){const ang=2*Math.PI*mod(2*xi*inv(3,p)*S**3+u*S,p)/p;z=add(z,mul(chi(S,h,p,logs),[Math.cos(ang),Math.sin(ang)]));}
  chk(norm(z)<=(4*Math.sqrt(p)+1e-9)**2,"same native q|s literal mixed Toeplitz and Gauss case");mixedNative++;
 }
 for(const c of [0,1,-1]){
  const alpha=mod(-c+root(c?2:-1,p),p),beta=mod(-c-root(c?2:-1,p),p);
  const M=t=>mod((t-alpha)*inv(t-beta,p),p);
  const L=y=>mod(-y-2*c,p); // involutive first graph, also its inverse
  const R=x=>c?mod(c*x*inv(2*x-c,p),p):inv(x,p);
  let stretch=0;
  for(let x=0;x<p;x++){
   if(x===alpha||x===beta||mod(c?2*x-c:x,p)===0)continue;
   const y=L(R(x));if(y===alpha||y===beta)continue;
   const ratio=mod(M(y)*inv(M(x),p),p);
   if(!stretch)stretch=ratio;
   chk(stretch===ratio,"simultaneous graph linearization");
  }
  chk(stretch!==0&&stretch!==1,"two distinct split graphs");
  let unit=0;
  for(let x=0;x<p;x++)if(x!==beta)for(let y=0;y<p;y++){
   const v=L(y);if(v===beta)continue;
   const z=M(x),w=M(v),A=mod(phase(c,1,x,y),p);
   const B=mod(mod((w-z)*(w-stretch*z),p)*mod((x-beta)**2*(v-beta)**2,p),p);
   chk(!A===!B,"both true graphs including their zero loci");
   if(A){const rat=mod(A*inv(B,p),p);if(!unit)unit=rat;chk(rat===unit,"complete bidegree-two transform with unary gauge");}
   graph++;
  }
  for(let h=1;h<p-1;h++)for(let k=0;k<p-1;k++){
   let S=[0,0];
   for(let w=1;w<p;w++)S=add(S,mul(chi((w-1)*(w-stretch),h,p,logs),chi(w,k,p,logs)));
   chk(norm(S)<=(2*Math.sqrt(p)+1e-9)**2,"every nonprincipal exponent, not just quadratic");
   sums++;
  }
 }
 for(let h=1;h<p-1;h++)for(let k=0;k<p;k++){
  let S=[0,0];for(let x=1;x<p;x++){const t=2*Math.PI*x*k/p;S=add(S,mul(chi(x,h,p,logs),[Math.cos(t),Math.sin(t)]));}
  chk(Math.abs(norm(S)-(k?p:0))<1e-7,"s=0 additive Paley norm for every nonprincipal character");additive++;
 }
}
const primes=[17,41,73],logs=primes.map(dl),cs=[0,1,-1];
let fullOrtho=0,cusp=0;
const code=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)code.push([a,b,(a+b)%4]);
for(let i=0;i<code.length;i++)for(let j=0;j<i;j++)chk(code[i].filter((v,t)=>v!==code[j][t]).length>=2,"nonbinary code distance");
const rec=(R,k)=>{
 const [x,y,u,v]=R,f=z=>z*z*z+k*z,C=(a,b)=>a*a+a*b+b*b+k;
 return [f(x)-f(y)-f(u)+f(v),(u-v)*C(x,y)-(x-y)*C(u,v)];
};
function row(R,T,k){
 const [s,x]=rec(R,k),[u,y]=rec(T,k);if(s!==u||s===0||new Set([...R,...T]).size!==8)return;
 const X=BigInt(x),Y=BigInt(y),S=BigInt(s),a0=2n*(X+Y)*(X*Y-S*S),a1=a0-S*(X-Y)*(X-Y);
 const c3=3n*a0+2n*(X**3n+Y**3n)+6n*S*S*(X+Y);
 const c2=a1-a0+2n*S*(X*X+Y*Y);
 chk(c3===2n*(X+Y)**3n&&c2===S*(X+Y)**2n&&S**3n*c3*c3===4n*c2**3n,"literal true cubic, quadratic and cusp");
 if(c3%73n){const v=Number(((c3/2n)%73n+73n)%73n);chk(Math.abs(chi(v,24,73,logs[2])[0]-1)<1e-9,"genuine gauged cubic-class positive");}
 cusp++;
 const word=primes.map((p,i)=>mod(phase(cs[i],s,x,y),p));
 const ratio=word.map((a,i)=>mod(a*inv(1+mod(R[0]+2*T[0]+T[2],primes[i]-1),primes[i]),primes[i]));
 let extension=[1,0];for(let i=0;i<ratio.length;i++){let l=[0,0];for(let b=0;b<primes[i]-1;b++)l=add(l,chi(ratio[i],b,primes[i],logs[i]));l=l.map(x=>x/(primes[i]-1));extension=mul(extension,l);}
 const truth=ratio.reduce((m,x,i)=>m*(x===1?1:x===0?1/(primes[i]-1):0),1);
 chk(Math.abs(extension[0]-truth)<1e-9&&Math.abs(extension[1])<1e-9,"full character orthogonality with principal at actual zero");fullOrtho++;
 let calculated=[0,0];
 for(const I of code)for(const J of code){
  let F=[1,0];for(let i=0;i<primes.length;i++)F=mul(F,chi(ratio[i],mod(I[i]-J[i],primes[i]-1),primes[i],logs[i]));
  calculated=add(calculated,F);
 }
 let sum=0,ct=0;
 function explicit(v,i){
  if(i===primes.length){let S=[0,0];for(const I of code){let h=[1,0];for(let j=0;j<v.length;j++)h=mul(h,chi(v[j],I[j],primes[j],logs[j]));S=add(S,h);}sum+=norm(S);ct++;return;}
  if(ratio[i])explicit([...v,ratio[i]],i+1);else for(let t=1;t<primes[i];t++)explicit([...v,t],i+1);
 }
 if(!ratio.every(a=>a===0)) {
  explicit([],0);chk(Math.abs(calculated[0]-sum/ct)<1e-7&&Math.abs(calculated[1])<1e-8,"exact actual zeros completed only in positive square, intersections cancel");
  return ratio.some(a=>a===0)?2:1;
 }
}
let rows=0,zeroes=0;
for(const k of [0,2,-3]){
 const m=new Map();for(let x=2;x<15;x++)for(let y=2;y<15;y++)for(let u=2;u<15;u++)for(let v=2;v<15;v++){
  const R=[x,y,u,v];if(new Set(R).size!==4)continue;const [s]=rec(R,k);if(!s)continue;if(!m.has(s))m.set(s,[]);m.get(s).push(R);
 }
 let n=0;outer:for(const S of m.values())for(const R of S)for(const T of S){const a=row(R,T,k);if(a){rows++;if(a===2)zeroes++;if(++n===80)break outer;}}
}
chk(graph>10000&&sums>10000&&additive>1000&&rows>200&&zeroes>0,"substantial full exponent/actual zero regression");
console.log({fieldGraphIdentities:graph,allExponentMellinSums:sums,nativeZeroLevelFourier:additive,trueOctuples:rows,trueZeroCompletions:zeroes,actualFullOrthogonality:fullOrtho,actualCubeCusp:cusp,nativeMixedEigenvalues:mixedNative});
