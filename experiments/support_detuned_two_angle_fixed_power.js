'use strict';
const assert=require('node:assert/strict');
const P0=2305843009213693951n, a=37n, K=5n, epsden=P0**3n;
const abs=x=>x<0n?-x:x;
const md=(x,p)=>((x%p)+p)%p;
const f=x=>x**3n;
const epserr=(v,p)=>{const d=p**3n,s=md(a*v,d);return Number(s>d/2n?d-s:s)/Number(d);};
function pow(a,b,m){let y=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)y=y*a%m;return y;}
function prime(n){
  let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++;}
  return [2n,325n,9375n,28178n,450775n,9780504n,1795265022n].every(a=>{
    a%=n;if(!a)return true;let x=pow(a,d,n);if(x===1n||x===n-1n)return true;
    for(let i=1;i<s;i++){x=x*x%n;if(x===n-1n)return true;}return false;
  });
}
const ps=[P0];for(let q=P0+2n;ps.length<3;q+=2n)if(prime(q))ps.push(q);
const forms=[x=>32n*x+1n,x=>104n*x+12n,x=>47n*x+2n,x=>74n*x+24n,
             x=>32n*x+9n,x=>104n*x+10n,x=>47n*x+18n,x=>74n*x+20n];
function root3(n){
  let lo=0n,hi=1n;while(hi**3n<=n)hi*=2n;
  while(lo+1n<hi){let m=(lo+hi)/2n;if(m**3n<=n)lo=m;else hi=m;}return lo;
}
function proper(S){
  if(new Set(S.map(abs)).size!==8||S.reduce((x,y)=>x+y,0n)!==0n)return false;
  for(let m=1;m<255;m++)if(S.reduce((s,x,j)=>s+(m>>j&1?x:0n),0n)===0n)return false;
  return true;
}
const plant=[];
for(const p of ps)for(let k=K;k<K+3n;k++){
  const X=forms.map(g=>g(p*k)),Y=X.map(f);
  const S=Y.map((x,i)=>i<4?x:-x);
  assert(proper(S));plant.push(...X);
  const t=Y[4]+Y[5]-Y[0]-Y[1];
  assert.equal(t,-2016n*p*k*(20n*p*k+3n));
  assert(t%p===0n&&t%(p*p)!==0n);
  assert.equal(new Set(Y.map(y=>md(y,p))).size,8);
  const z=X.map(x=>x-X[0]);
  assert(z.slice(1).every(u=>u>0n&&u%p!==0n));
}
// Physically selected roots with cube phases near an actual prescribed shift.
const back=[];
for(let j=1n;j<=24n;j++){
  const v=20000n+137n*j;
  back.push(root3(v*epsden/a));
}
const A=[...new Set([...plant,...back])],scores=A.map(f), n=A.length;
const phase=(X,d)=>2*Math.PI*Number(md(X,d))/Number(d);
function amp(num,den){
  let c=0,s=0;for(const x of scores){const t=phase(num*x,den);c+=Math.cos(t);s+=Math.sin(t);}
  return Math.hypot(c,s)/n;
}
const thetaNum=123n*a;
const same=[];
for(const p of ps){
  const ph=p**3n, worst=Math.max(...scores.map(v=>epserr(v,p)));
  assert(worst<1e-7);
  const v0=amp(thetaNum,epsden), v1=amp(thetaNum*ph+a*epsden,epsden*ph);
  assert(v0>.999&&v1>.999);
  // Exact *whole* proper native ledger. A complete four-root lag is
  // enumerated through its true two pair-score residues; t=0 removed first.
  const buckets=new Map(),byT=new Map();
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const sum=scores[i]+scores[j],u=md(sum,p);
    if(!buckets.has(u))buckets.set(u,[]);
    buckets.get(u).push({i,j,sum});
  }
  for(const L of buckets.values())for(const z of L)for(const w of L){
    const t=z.sum-w.sum;
    if(!t||new Set([z.i,z.j,w.i,w.j]).size!==4)continue;
    if(!byT.has(t))byT.set(t,[]);
    byT.get(t).push([z.i,z.j,w.i,w.j]);
  }
  let oct=0,mixed=0;const plantSet=new Set(plant);
  for(const [t,L] of byT)for(const U of L)for(const V of L){
    const ids=[...U,...V];if(new Set(ids).size!==8)continue;
    const s=ids.map((u,h)=>(h%4<2?1n:-1n)*(h<4?1n:-1n)*scores[u]);
    if(!proper(s))continue;
    assert(Math.cos(phase(a*t,ph))>.999);
    if(ids.some(i=>!plantSet.has(A[i])))mixed++;
    oct++;
  }
  assert(oct>=3);
  same.push({p:String(p),worstPhaseError:worst,theta0:v0,theta1:v1,wholeUnmaskedProper:oct,withBackgroundRoot:mixed});
}
console.log(JSON.stringify({n,rootsPlanted:plant.length,background:back.length,a:String(a),same}));
console.log('PASS: actual same-prime two high angles and the full proper physical Fourier ledger, with genuine planted valuations.');
