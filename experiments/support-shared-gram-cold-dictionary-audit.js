#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(a,m)=>((a%m)+m)%m;
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function divkey(a,b){const g=gcd(a,b);a/=g;b/=g;if(b<0n){a=-a;b=-b;}return a+"/"+b;}
function edge(s,u,v,raw=null){
 s=BigInt(s);u=BigInt(u);v=BigInt(v);
 const D=s*(u-v),P=u*v+s*s;
 if(!s||!D||!P||!u||!v||u*u===s*s||v*v===s*s)return null;
 const c=s*(u+v)*(u*v-s*s),d=D*D;
 return {s,u,v,D,P,c,d,raw,key:divkey(P,D)+":"+divkey(c,d)};
}
function arm(r,k,t){r=BigInt(r);k=BigInt(k);t=BigInt(t);const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=v-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};}
function invtab(m){
 const I=new Int32Array(m);
 for(let i=1;i<m;i++){let a=m,b=i,c=0,d=1;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[c,d]=[d,c-q*d];}if(a===1)I[i]=md(c,m);}
 return I;
}
function goodRootChart(z,c,p){
 const roots=[]; for(let t=0;t<p;t++)if(md(t*t-2*c*t+z*z,p)===0)roots.push(t);
 return roots.length===2&&roots.every(t=>t!==0&&t!==1&&t!==p-1);
}
function bankOne(list,p,r){
 const m=p**r,I=invtab(m),A=new Map(),B=new Map(),C=new Map(),D=new Map(),g=new Map(),rawBuckets=new Map();
 let live=0,max=0;
 const plus=(M,k)=>M.set(k,1+(M.get(k)||0));
 for(const w of list){
  const a=Number(md(w.s,BigInt(m))),u=Number(md(w.u,BigInt(m))),v=Number(md(w.v,BigInt(m)));
  if(!I[a]||!md(u*u-a*a,p)||!md(v*v-a*a,p)||!md(u,p)||!md(v,p))continue;
  const d=md(a*(u-v),m),b=md(u*v+a*a,m);
  if(!I[d]||!I[b])continue;
  const z=md(b*I[d],m),c=md(md(a*(u+v),m)*md(u*v-a*a,m)*I[md(d*d,m)],m),k=z*m+c;
  // Cache live ordinate/nonbranch tests on the two-dimensional mod-p state.
  const kg=md(z,p)*p+md(c,p);
  if(!g.has(kg))g.set(kg,goodRootChart(md(z,p),md(c,p),p));
  if(!g.get(kg))continue;
  const dh=md(d*d,p);
  plus(A,k);plus(B,String(k)+":"+dh);
  plus(C,w.key);plus(D,w.key+":"+dh);if(w.raw)plus(rawBuckets,w.raw.map(x=>String(md(BigInt(x),BigInt(m)))).join(','));live++;
 }
 const sumsq=M=>[...M.values()].reduce((a,b)=>a+b*b,0);
 for(const k of A.values())max=Math.max(max,k);
 return {p,r,live,occupied:A.size,max,
     collision:sumsq(A),rawCollision:sumsq(rawBuckets),generic:sumsq(A)-sumsq(B),
     genericNonexact:sumsq(A)-sumsq(B)-sumsq(C)+sumsq(D)};
}
function interval(n,K){
 const ps=[];
 for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++)ps.push([a,b,a*a*a+b*b*b]);
 ps.sort((a,b)=>a[2]-b[2]);
 const counts=new Int32Array(2*n**3+1), valid=(a,b)=>a[0]!==b[0]&&a[0]!==b[1]&&a[1]!==b[0]&&a[1]!==b[1];
 for(let i=1;i<ps.length;i++)for(let j=0;j<i;j++){const a=ps[i],b=ps[j],s=a[2]-b[2];if(s&&valid(a,b))counts[s]++;}
 const top=Array.from(counts,(v,s)=>[s,v]).filter(d=>d[1]).sort((a,b)=>b[1]-a[1]).slice(0,K);
 const reg=new Map(top.map(([s])=>[s,[]]));
 for(let i=1;i<ps.length;i++)for(let j=0;j<i;j++){
  const a=ps[i],b=ps[j],s=a[2]-b[2],loc=reg.get(s);if(!loc||!valid(a,b))continue;
  const [x,v]=a,[y,u]=b,h=x-y,k=u-v,H=x*x+x*y+y*y,Q=u*u+u*v+v*v;
  assert.equal(h*H-k*Q,s);loc.push({raw:[x,v,y,u],N:k*H-h*Q});
 }
 const list=[];
 for(const [s,rows] of reg){
  for(const a of rows)for(const b of rows){
   if(new Set([...a.raw,...b.raw]).size!==8)continue;
   const w=edge(s,a.N,b.N,[...a.raw,...b.raw]);if(w)list.push(w);
  }
 }
 return {name:"true_interval_top_score_dyads",n,K,top:top.slice(0,8),list};
}
function mahler(primes,k){
 const l=[];const s=4097n,oldE=arm(16,1,113),oldF=arm(1,2,187),trueScales=new Set,primary=new Map,rawUnion=new Set;
 function pack(q,kind){
  const j=BigInt(kind),c=BigInt(q)*100000n*j+1n; let b=2n;
  while(md(b**12n,BigInt(q))===1n)b++;
  const e=BigInt(q)*(100000n*j+405n)+b;
  const scalars=[c,e], m=BigInt(q)**2n;
  const es=[],fs=[];
  for(let i=0;i<k;i++){es.push(arm(16,1,113n+m*BigInt(i+1)));fs.push(arm(1,2,187n+m*BigInt(i+1)));}
  for(const a of es)for(const z of fs)assert.equal(new Set([...a.raw,...z.raw]).size,8);
  for(const scale of scalars){
   const h=scale**3n;
   assert.ok(!trueScales.has(String(h*s)));trueScales.add(String(h*s));
   for(const a of es)for(const z of fs){const raw=[...a.raw,...z.raw].map(x=>scale*x);for(const x of raw)rawUnion.add(String(x));const w=edge(h*s,h*a.N,h*z.N,raw),w2=edge(h*s,h*z.N,h*a.N,[...raw.slice(4),...raw.slice(0,4)]);if(w)l.push(w);if(w2)l.push(w2);}
  }
  primary.set(q,4*k*k);
 }
 let kind=0;
 for(const p of primes){
  const ready=bankOne([edge(s,oldE.N,oldF.N)],p,2).live;
  if(ready)pack(p,++kind);
 }
 return {name:"physically_scaled_mahler_many_hot_primes",k,distinctRawRoots:rawUnion.size,trueScores:trueScales.size,primary:[...primary],list:l};
}
function go(data,bank){
 const list=data.list, exact=new Map();
 for(const w of list)exact.set(w.key,1+(exact.get(w.key)||0));
 const stats=bank.map(p=>bankOne(list,p,2));const tally=stats.reduce((a,b)=>a+b.genericNonexact,0);
 const G=list.length,avgP=bank.reduce((a,b)=>a+b,0)/bank.length;
 const {list:drop,...info}=data;
 console.log(JSON.stringify({...info,G,exactShapeDistinct:exact.size,exactShapeRepeats:[...exact.values()].reduce((a,b)=>a+b*(b-1),0),
   totalGenericNonexactS2:tally,relativeToG2OverP2:tally*avgP**2/G**2,stats}));
}
const bank=[19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127];
go(interval(52,48),bank);
const mh=mahler(bank,26);go(mh,mh.primary.map(x=>x[0]));
