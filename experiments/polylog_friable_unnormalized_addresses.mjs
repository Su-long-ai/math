// Exact finite check of unnormalized genuine address weights.
import assert from 'node:assert/strict';
let state=88421;
const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state;};
const ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
function sf(n){if(n<1)return false;for(const p of ps)if(n%p===0){n/=p;if(n%p===0)return false;}return n===1;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function add(M,k,v){if(!M.has(k))M.set(k,[]);M.get(k).push(v);}
function pick(S,K){const A=S.slice(); for(let i=0;i<K;i++){const j=i+rnd()%(A.length-i);[A[i],A[j]]=[A[j],A[i]];}return A.slice(0,K);}
const T=1750,S=Array.from({length:T},(_,i)=>i+1).filter(sf);
let words=0,addressPoints=0,proofLines=0,axisCases=0,energyChecks=0,varianceCases=0;
for(let rep=0;rep<24;rep++){
 const labels=rep%2?[[3,5],[5,7],[7,11]]:[[2,5],[3,7],[5,11]];
 const K=3+rep%3, raw=new Map(), lifted=new Map(), direct=new Map(),truth=new Map();
 const timeDiagonal=[];
 for(const [C,D] of labels){
  const h=C*D*(1+rep%4),BG=S.filter(u=>u%C&&u%D),bs=new Set(BG), rows=new Map();
  const X=S.filter(x=>x%C===0&&x%D&&sf(x-h)).slice(0,19);
  const Y=S.filter(y=>y%D===0&&y%C&&sf(y-h)).slice(0,19);
  for(const x of X)for(const y of Y){
   const b=x-y;
   if(!rows.has(b)){
    const possible=BG.filter(w=>bs.has(w-b));
    if(possible.length>=K)rows.set(b,pick(possible,K));
    else rows.set(b,[]);
   }
   const selected=rows.get(b);if(selected.length!==K)continue;
   const f=[C,D,h,x,y].join(':');
   const Rt=new Map();
   for(const W of selected)for(const Z of selected)if(W!==Z){
    const t=W-Z,V=W-b, U=Z-b;
    assert(bs.has(V)&&bs.has(U)&&V-U===t);
    Rt.set(t,(Rt.get(t)??0)+1);
    const a=h*x,d=t*y,L=h*W-t*x,M=h*V-t*y;
    assert.equal(L-M,(h-t)*b);
    assert.equal(h*V-M,d);
    add(raw,a+':'+d,[C,D,h,x,y,t,W]);
    add(lifted,a+':'+d,[f,t]);
    if(h!==t)add(direct,[h,L,M].join(':'),[C,D,x,y,t,W]);
    else timeDiagonal.push(f);
    words++;
   }
   assert.equal([...Rt.values()].reduce((a,b)=>a+b,0),K*(K-1));
   for(const [s,n] of Rt)truth.set(f+':'+s,n);
  }
 }
 let csq=0,rsq=0,mac=1;
 for(const [k,list] of raw){
  const [a,d]=k.split(':').map(Number), fibers=new Map();
  for(const [C,D,h,x,y,t,W]of list){
   assert.equal(a%x,0);assert.equal(d%y,0);assert.equal(a/x,h);assert.equal(d/y,t);assert(t!==0&&h!==0);
   const key=[C,D,h,x,y,t].join(':');
   fibers.set(key,(fibers.get(key)??0)+1);
  }
  csq+=list.length**2;
  rsq += [...fibers.values()].reduce((s,n)=>s+n*n,0);
  mac=Math.max(mac,fibers.size);
  assert.equal(lifted.get(k).length,list.length);
  addressPoints++;
 }
 assert(csq<=mac*rsq);energyChecks++;
 for(const [k,list]of direct){
  const [h,L,M]=k.split(':').map(Number),diff=L-M,bins=new Map();
  assert(diff!==0);
  for(const v of list){
   const [C,D,x,y,t,W]=v,b=x-y,g=gcd(h/(C*D),t);
   assert.equal(diff/(h-t),b);
   const key=[C,D,b,t].join(':');add(bins,key,[x,W,g,h/(C*D),C,D,t]);
  }
  for(const row of bins.values())for(const [x,W,g,j,C,D,t]of row){
   const [x0,W0]=row[0];
   assert.equal(h*(W-W0),t*(x-x0));
   assert.equal((W-W0)%(Math.abs(t)/g),0);
   assert.equal((x-x0)%(Math.abs(j)/g*C*D),0);
   proofLines++;
  }
 }
 const dmap=new Map();
 for(const k of timeDiagonal)dmap.set(k,(dmap.get(k)??0)+1);
 for(const n of dmap.values())assert(n<=K);
 for(const [p,q]of [[11,13],[13,17],[17,19]]){
  const hist=Array(p*q).fill(0),col=Array(p).fill(0),row=Array(q).fill(0),mod=(n,p)=>((n%p)+p)%p;
  let n=0;
  for(const [s,r]of raw){
   const [u,v]=s.split(':').map(Number),w=r.length,a=mod(u,p),b=mod(v,q);
   hist[a*q+b]+=w;col[a]+=w;row[b]+=w;n+=w;
  }
  const both=hist.reduce((s,x,i)=>s+(x-col[Math.floor(i/q)]/q-row[i%q]/p+n/(p*q))**2,0);
  const u=col.reduce((s,x)=>s+(x-n/p)**2,0)/q;
  const v=row.reduce((s,x)=>s+(x-n/q)**2,0)/p;
  const direct=hist.reduce((s,x)=>s+(x-n/(p*q))**2,0);
  assert(Math.abs(direct-both-u-v)<1e-6*Math.max(1,direct));
  varianceCases++;axisCases+=p+q;
 }
}
assert(words>0&&proofLines>0&&addressPoints>0);
console.log(JSON.stringify({words,addressPoints,proofLines,axisCases,energyChecks,varianceCases}));
