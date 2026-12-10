'use strict';
const assert=require('node:assert/strict');
const plus=(M,k,a)=>M.set(k,(M.get(k)??0)+a);
const sum=S=>S.reduce((a,b)=>a+b,0);
const norm2=M=>sum([...M.values()].map(k=>k*k));
function addConv(A,B){
 const C=new Map();
 for(const [x,a] of A)for(const [y,b] of B)plus(C,x+y,a*b);
 return C;
}
function checkDriftIdentities(n,poly){
 const A=Array.from({length:n},(_,i)=>i+1), r=new Map();
 for(const a of A)for(const b of A)plus(r,poly(a)+poly(b),1);
 const R=new Map(), profiles=new Map();
 for(const [x,r1] of r)for(const [y,r2] of r){
   const d=y-x;
   plus(R,d,r1*r2);
   if(!profiles.has(d))profiles.set(d,new Map());
   profiles.get(d).set(x,r1*r2);
 }
 const allT=sum([...R.values()].map(x=>x**4));
 let total=0, axis=0, equalTotal=0;
 const t0=R.get(0), row=new Map();
 for(const [d,U] of profiles)for(const [e,V] of profiles){
  const x=norm2(addConv(U,V));total+=x;
  if(d===0)axis+=x;
  if(d+e===0)equalTotal+=x;
  plus(row,d,x);
 }
 assert.equal(total,allT);
 assert.equal(t0,norm2(r));
 assert.equal(sum([...profiles.values()].map(P=>norm2(addConv(r,P)))),sum([...R.values()].map(x=>x**3)));
 for(const e of [0,[...profiles.keys()].find(x=>x!==0)]){
   const P=profiles.get(e);
   let rhs=0;
   for(const [x,a] of P)for(const [y,b] of P)rhs+=a*b*(R.get(x-y)??0)**2;
   assert.equal(rhs,row.get(e));
 }
 return {n,anchorShiftPairs:profiles.size**2,total,axis,equalTotal};
}
const driftChecks=[x=>x**3,x=>x**3+x].map((f,i)=>checkDriftIdentities(6+i,f));
const f=x=>x**3, pairScore=P=>f(P[0])+f(P[1]);
function realRectangle(N){
 const X=Array.from({length:N},(_,i)=>i+1), pairs=new Map();
 for(const x of X)for(const y of X)if(x<y){
   const q=f(x)+f(y);
   if(!pairs.has(q))pairs.set(q,[x,y]);
 }
 for(const u of X.slice(0,12))for(const v of X.slice(0,12))for(const w of X.slice(0,12)){
  if(!(u<v&&v<w))continue;
  const U=[u,v,w], C=sum(U.map(f)), wedges=new Map();
  for(const [s,S] of pairs){
   if(S.some(z=>U.includes(z)))continue;
   const heads=[];
   for(const b of X){
     const t=C+f(b)-s, P=pairs.get(t);
     if(s===t||!P)continue;
     if(new Set([...U,b,...S,...P]).size!==8)continue;
     heads.push({b,t,P});
   }
   for(let i=0;i<heads.length;i++)for(let j=i+1;j<heads.length;j++){
     const p=heads[i], q=heads[j], k=[p.b,q.b].join(',');
     if(new Set([...U,p.b,q.b,...S,...p.P,...q.P]).size!==11)continue;
     const col={s,S,p,q};
     if(!wedges.has(k))wedges.set(k,[]);
     for(const old of wedges.get(k)){
       const labels=[old.s,old.p.t,old.q.t,s,p.t,q.t];
       if(new Set(labels).size!==6)continue;
       const c=f(q.b)-f(p.b),d=old.s-s;
       assert(c!==0&&d!==0);
       const a=old.p.t;
       assert.equal(old.q.t,a+c);assert.equal(p.t,a+d);assert.equal(q.t,a+c+d);
       for(const col of [old,{s,S,p,q}]){
         assert.equal(pairScore(col.S),col.s);
         for(const e of [col.p,col.q]){
           assert.equal(pairScore(e.P),e.t);
           assert.equal(sum([...U,e.b].map(f)),sum([...col.S,...e.P].map(f)));
         }
       }
       const distinctRawInUnion=new Set([...U,p.b,q.b,...old.S,...old.p.P,...old.q.P,...S,...p.P,...q.P]).size;
       if(distinctRawInUnion!==17)continue;
       return {N,U,C,c,d,old,col,distinctRawInUnion};
     }
     wedges.get(k).push(col);
   }
  }
 }
 return null;
}
let rect;
for(const N of [32,48,64,84]){rect=realRectangle(N);if(rect)break;}
assert(rect,'missing genuine physical shifted rectangle');

function realSixGrid(){
 const X=Array.from({length:97},(_,i)=>i-48).filter(x=>x!==0), pairs=new Map();
 for(const x of X)for(const y of X)if(x<y){
   const q=f(x)+f(y);
   if(!pairs.has(q))pairs.set(q,[]);
   pairs.get(q).push([x,y]);
 }
 const seed=[4,8,11,15], firstNeg=[5,6], secondNeg=[13,14];
 const sc=pairScore(firstNeg),H=sum(seed.map(f)), base=pairScore(seed.slice(0,2))-sc;
 assert.equal(H-sc,pairScore(secondNeg));assert.equal(base,235);
 const cuts=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], mods=[47,527,1549,751,197,97];
 const lags=positive=>cuts.map(([i,j])=>f(positive[i])+f(positive[j])-(pairScore(positive.slice(0,2))-base));
 const L0=lags(seed);L0.forEach((v,i)=>assert(v%mods[i]===0));
 const fst=[],snd=[], goodByHeads=new Map();
 const seedAll=new Set([...seed,...firstNeg,...secondNeg]);
 for(const u of X)for(const v of X)if(u<v){
  const s=f(u)+f(v);
  for(const neg of pairs.get(s-base)??[])if(new Set([u,v,...neg]).size===4)fst.push([u,v,neg]);
  for(const neg of pairs.get(s+base)??[])if(new Set([u,v,...neg]).size===4)snd.push([u,v,neg]);
 }
 let originals=0, liveAnyFour=0, full=0, allOtherNew=0, distinctAll16=null;
 for(const [a,b,N1] of fst)for(const [c,d,N2] of snd){
  const X2=[a,b,c,d], all=[...X2,...N1,...N2];
  if(new Set(all).size!==8)continue;
  originals++;
  const L2=lags(X2), xi=X2.map((x,j)=>f(x)-f(seed[j]));
  assert.equal(L2[0],L0[0]);
  assert.deepEqual(L2.slice(1).map((v,j)=>v-L0[j+1]),[xi[2]-xi[1],xi[3]-xi[1],xi[2]-xi[0],xi[3]-xi[0],xi[2]+xi[3]-xi[0]-xi[1]]);
  const match=L2.slice(1).map((v,j)=>v%mods[j+1]===0);
  const num=match.filter(Boolean).length;
  if(num>=4){
   liveAnyFour++;
   if(num===5)full++;
   const key=[a,b,match.join(':')].join(';');
   if(!goodByHeads.has(key))goodByHeads.set(key,new Set());
   goodByHeads.get(key).add([c,d].join(','));
   // At least one unresolved root is fixed by two incident CRT legs.
   assert((match[0]&&match[2])||(match[1]&&match[3]));
  }
  if(L2.slice(1).every((v,j)=>v!==L0[j+1])){
    allOtherNew++;
    if(all.every(z=>!seedAll.has(z))&&!distinctAll16)distinctAll16={positive:X2,N1,N2,lag:L2};
  }
 }
 assert(originals>0&&full>0&&allOtherNew>0&&distinctAll16);
 const maxRawTargetsPerFixedHeads=Math.max(...[...goodByHeads.values()].map(S=>S.size));
 return {seed,firstNeg,secondNeg,L0,mods,originals,liveAnyFour,full,allOtherNew,distinctAll16,maxRawTargetsPerFixedHeads};
}
const sixGrid=realSixGrid();

console.log(JSON.stringify({driftChecks,rect,sixGrid}));
