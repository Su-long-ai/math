#!/usr/bin/env node
// Exact six-word and null counts for support-native-hks-six-word-null.md.
"use strict";
const ck=(t,s)=>{if(!t)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
function pow(x,n,p){let r=1n;x=mod(x,p);while(n){if(n&1n)r=r*x%p;x=x*x%p;n>>=1n}return r}
const inv=(x,p)=>{ck(x%p!==0n,"zero inverse");return pow(x,p-2n,p)};
const prime=p=>{if(p<2n)return false;for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return true};
const pos=n=>Array.from({length:Number(n)},(_,i)=>BigInt(i));
const f=x=>x*x*x-2730n*x,G=t=>f(t)-f(9n*t),poles=t=>[t,9n*t,10n*t+36n,12n*t+25n],lag=-1001n;
const first=t=>-8n*t,second=t=>11n-2n*t;
let flat=0,deleted=0,force=0,other=0,words=0;
for(let p=7n;p<32n;p+=2n)if(prime(p)){
 const F=pos(p), candidates=[[],[2n,3n,4n],[p-1n,p-2n,p-3n],[2n,p-1n,p-2n]];
 for(const S of candidates){
  const k=BigInt(S.length),t=p-1n-k,succ=t*t-t+1n,eps=BigInt(S.flatMap(s=>S.filter(y=>S.includes(mod((s-1n)*y*inv(y-1n,p),p)))).length);
  const xset=F.filter(x=>x&&!S.includes(x)),yset=F.filter(y=>y&&y!==1n&&!S.includes(y)).concat([p]);
  const zset=F.filter(z=>z!==1n&&!S.includes(z));
  let W=0n,N=0n;
  for(const x of xset)for(const y of yset)for(const z of zset){
    if(x===y||x===z||y===z)continue;W++;
    const Y=y===p?1n:y,Ym=y===p?1n:y-1n;
    if(mod(Y*(z-1n)-Ym*x,p)===0n)N++;
  }
  ck(W===t*succ-2n*(t-1n)**2n,"complete live six-word");
  ck(N===succ-k*t+k*k-eps,"complete return");
  ck((p-1n)*N-W===2n*(t-1n)**2n-k*t+k+k*k*k-(t+k)*eps,"Haar correction");
  if(k)deleted++;else flat++;
 }
}
for(let p=13n;p<220n;p++)if(prime(p)&&lag%p){
 const m=new Map();
 for(let a=1n;a<p;a++){
  if(!(first(a)%p)||!(second(a)%p))continue;
  const z=mod(second(a)*inv(first(a),p),p);
  if(!z||z===1n||z===p-1n)continue;
  const g=mod(G(a),p);
  if(!m.has(g))m.set(g,[]);
  m.get(g).push(a);
 }
 const S=[...m.values()].find(S=>S.length===3&&S.every((a,i)=>S.every((b,j)=>i===j||mod(second(a)*second(b)-first(a)*first(b),p))));
 if(!S)continue;
 for(const off of [0,2]){
  const U=[...S,...S.map((_,i)=>S[(i+off)%3])].map((a,i)=>a+p*25n**BigInt(i+2));
  ck(new Set(U.flatMap(poles)).size===24,"genuine disjoint six physical rows");
  const E=Array.from({length:3},(_,i)=>[i,(i+1)%3]).flatMap(([a,b],i)=>[[a,i+3,1n],[b,i+3,-1n]]);
  let phi=1n,curl=0n;
  for(const [i,l,e] of E){
   const a=U[i],b=U[l],j=first(a),r=second(a),k=first(b),s=second(b);
   const [x,y,X,Y]=poles(a),[u,v,V,W]=poles(b),t=f(x)-f(y)-f(u)+f(v);
   ck(t&&t%p===0n&&t===f(X)-f(Y)-f(V)+f(W),"native old marked p,t");
   const H=mod(lag*(j*k-r*s)*inv(j-r,p)*inv(k-s,p),p);
   const mult=mod(H*k*s,p);ck(mult,"live old Hks");
   curl=mod(curl+e*H,p);phi=mod(phi*(e===1n?mult:inv(mult,p)),p);
  }
  ck(curl===0n,"literal additive six curl");
  if(off===2){ck(phi===1n,"genuine symmetric cyclic repeated-set return");force++;}
  else if(phi!==1n)other++;
  words++;
 }
}
ck(flat&&deleted&&force>10&&other>10,"nonvacuous true six words");
console.log({flat,deleted,force,other,words});
