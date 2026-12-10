'use strict';
const assert=require('node:assert/strict');
const tally=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const sum=xs=>[...xs].reduce((a,b)=>a+b,0);
const sq=xs=>sum([...xs].map(x=>x*x));

function verify(A,f,Q){
 const B=A.map(f),n=A.length,D=new Map(),actualEdges=new Map(),scorePairs=new Map();
 assert.equal(new Set(B).size,n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const d=B[i]-B[j];
   tally(D,d);
   if(!actualEdges.has(d))actualEdges.set(d,[A[i],A[j]]);
   tally(scorePairs,B[i]+B[j]);
 }
 const chords=[...D.keys()].filter(x=>x!==0);
 const r4=new Map();
 for(const [d,m] of D)for(const [e,k] of D)tally(r4,d+e,m*k);
 const viaSums=new Map();
 for(const [d,m] of scorePairs)for(const [e,k] of scorePairs)tally(viaSums,d-e,m*k);
 assert.equal(viaSums.size,r4.size);
 for(const [d,m] of r4)assert.equal(viaSums.get(d),m);
 const u=new Map();
 for(const [d,m] of D)for(const x of B)tally(u,d+x,m);
 let X=0, offHS=0, offL1=0, r2max=0, diagonalContrib=0;
 for(const d of chords){
  let lifts=0;
  for(const x of B)lifts+=u.get(d+x)||0;
  assert.equal(lifts,r4.get(d));
  X+=lifts*lifts;
  r2max=Math.max(r2max,D.get(d));
  let represented=2*n*D.get(d);
  for(const e of chords){
   if(e===d)continue;
   const w=D.get(d-e)||0;
   offHS+=w*w;
   offL1+=w;
   represented+=w*D.get(e);
  }
  assert.equal(represented,lifts);
  diagonalContrib+=(2*n*D.get(d))**2;
 }
 const T4=r4.get(0),T6=sum([...D].map(([d,v])=>v*r4.get(d))),T8=sq(r4.values());
 assert.equal(sq(u.values()),T6);
 assert(offL1<=T6);
 assert(offHS<=r2max*T6);
 assert(X<=(n+Math.sqrt(offHS))*T6+1e-8);
 assert(X<=T8);
 const weighted=T6-n*T4;
 assert(X*chords.length*r2max*r2max>=weighted*weighted);

 const joint=new Map(), allRows=new Map(), chordSet=new Set(chords);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++){
   const d=B[i]+B[j]-B[k]-B[l];
   const h=Q(A[i])+Q(A[j])-Q(A[k])-Q(A[l]);
   if(!joint.has(d))joint.set(d,new Map());
   tally(joint.get(d),h);
   if(!chordSet.has(d))continue;
   if(!allRows.has(d))allRows.set(d,[]);
   allRows.get(d).push([A[i],A[j],A[k],A[l]]);
 }
 const jointE8=sum([...joint.values()].map(m=>sq(m.values())));
 let one=0,both=0,proper10=0,oneColliding=0,sharedUnknown=0,maxBadPerLag=0;
 for(const d of chords){
   const pivot=actualEdges.get(d),rows=allRows.get(d);
   assert.equal(rows.length,r4.get(d));
   const h=Q(pivot[0])-Q(pivot[1]),set=new Set([h,-h]);
   const n0=sum([...joint.get(d)].filter(([h])=>set.has(h)).map(([h,v])=>v));
   one+=n0*rows.length;
   both+=n0*n0;
   const good=rows.filter(a=>new Set([...pivot,...a]).size===6);
   maxBadPerLag=Math.max(maxBadPerLag,rows.length-good.length);
   oneColliding+=rows.length**2-good.length**2;
   const keyed=good.map(a=>new Set(a));
   for(let i=0;i<good.length;i++)for(let j=0;j<good.length;j++){
      if(good[j].some(q=>keyed[i].has(q)))sharedUnknown++;
      else proper10++;
   }
 }
 assert.equal(X,proper10+oneColliding+sharedUnknown);
 assert(both<=2*jointE8);
 assert(one*one<=2*jointE8*T8);
 return {n,M:Math.max(...A.map(Math.abs)),X,T4,T6,T8,offHS,offL1,r2max,diagonalContrib,proper10,oneColliding,sharedUnknown,maxBadPerLag,jointE8,one,both};
}
const A=[...new Set(Array.from({length:12},(_,i)=>i+1).flatMap(i=>[19*i,20*i]))];
const nonpureA=[-47,-36,-21,-13,-8,-4,-1,0,1,3,7,11,19,29,38,57];
const actual=[verify(A,x=>x*x*x,x=>x*x),verify(nonpureA,x=>x*x*x+x,x=>x*x)];
assert(actual.every(t=>t.diagonalContrib>0&&t.one>0));

function exactSidon(p){
 const B=Array.from({length:p},(_,i)=>2*p*i+i*i%p),D=new Map();
 for(const x of B)for(const y of B)tally(D,x-y);
 assert([...D].every(([d,w])=>d===0?w===p:w===1));
 const R=new Map();
 for(const [d,m] of D)for(const [e,k] of D)tally(R,d+e,m*k);
 const n=p,T4=R.get(0),T6=sum([...D].map(([d,v])=>v*R.get(d))),T8=sq(R.values());
 const X=sum([...D.keys()].filter(d=>d!==0).map(d=>R.get(d)**2));
 assert((T6-p*T4)**2<=X*(D.size-1));
 assert(T6>=n**4/6);
 assert(X>=n**6/100);
 return {p,span:B[B.length-1],T4,T6,T8,X};
}
console.log(JSON.stringify({actual,sidon:[exactSidon(23),exactSidon(31),exactSidon(47)]}));
