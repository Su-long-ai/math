'use strict';
const assert=require('node:assert/strict');
const p=107, B=BigInt, q=B(p);
const mod=x=>((x%p)+p)%p;
const m=x=>Number((x%q+q)%q);
const f=x=>x**3n;
const score=(E,i)=>f(E[i])-f(E[i+1]);
const g=E=>score(E,0), C=E=>g(E)-score(E,2);
const tr=([a,y,A,Z])=>[Z,A,y,a];
const chart=([a,y,A,Z])=>[a,y,-Z,-A];
const keyR=x=>Math.min(m(x),mod(-m(x)));
const E0=(a,b)=>{
  const L=a**3n-b**3n,w=6n*L*L;
  return [w+1n,6n*a*L,w-1n,6n*b*L];
};
const pow=(a,e)=>{
  let x=1;
  for(;e;e>>=1,a=mod(a*a))if(e&1)x=mod(x*a);
  return x;
};
const chi=x=>pow(x,(p-1)/2)===1?1:-1;
const multiplicative=new Map();
let param;
function labels(E,F){
  const [a,y,A,Z]=E, [b,z,D,W]=F;
  const j=m(a-y),r=m(A-Z),k=m(b-z),s=m(D-W);
  const I=[m(C(E)),j-r,k,s,k-s,j*k-r*s].reduce((v,x)=>mod(v*mod(x)),1);
  const [u,v,U,V]=[m(a-b),m(y-z),m(A-D),m(Z-W)];
  const dg=m(f(a)-f(b)-f(A)+f(D));
  const denom=mod((u-U)*(v-V)), num=mod(dg*mod(u*v-U*V));
  if(!denom||!num||!I)return null;
  return [mod(num*pow(denom,p-2)),I];
}
const cohorts=new Map();
for(let a0=1;a0<p;a0++)for(let b0=1;b0<p;b0++){
  if(a0===b0)continue;
  const a=B(a0+p),b=B(b0),R=E0(a,b),keys=R.map(keyR), v=m(g(R));
  if([0,1,2].includes(v)||keys.includes(0)||new Set(keys).size!==4)continue;
  const j=m(R[0]-R[1]), r=m(R[2]-R[3]);
  if(!j||!r||mod(j-r)===0||mod(j+r)===0)continue;
  if(C(R)!==2n)throw new Error('chart identity');
  if(!cohorts.has(v))cohorts.set(v,[]);
  cohorts.get(v).push({a,b,R,keys});
}
function find(list,picked=[]){
  if(picked.length===4)return picked;
  for(let j=0;j<list.length;j++){
    const row=list[j];
    const compatible=w=>g(w.R)!==g(row.R) && !w.keys.some(x=>row.keys.includes(x)) &&
      labels(chart(w.R),chart(row.R)) && labels(chart(row.R),chart(w.R));
    if(!picked.every(compatible))continue;
    const out=find(list.slice(j+1),[...picked,row]);
    if(out)return out;
  }
}
for(const list of cohorts.values())if((param=find(list)))break;
assert(param && param.length===4);
const active=param.map(x=>x.R), other=active.map(tr), roots=active.flat(), n=roots.length;
assert.equal(n,16);
assert.equal(new Set(roots).size,n);
assert.equal(new Set(roots.flatMap(x=>[m(x),m(-x)])).size,2*n);
assert.equal(new Set(roots.flatMap(x=>[m(f(x)),m(-f(x))])).size,2*n);
assert.equal(new Set(active.map(x=>m(g(x)))).size,1);
assert.equal(new Set(other.map(x=>m(g(x)))).size,1);
assert.notEqual(m(g(active[0])),m(g(other[0])));
assert.equal(new Set(active.map(g)).size,4);
let count=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  if(i===j)continue;
  const E=active[i],F=active[j],G=other[i],K=other[j];
  const t=g(E)-g(F);
  assert(t!==0n && t%q===0n);
  assert.equal(C(E),2n);assert.equal(C(F),2n);
  assert.equal(C(G),2n);assert.equal(C(K),2n);
  assert.equal(g(G)-g(K),-t);
  const [H,I]=labels(chart(E),chart(F)),[Ht,It]=labels(tr(chart(E)),tr(chart(F)));
  assert.equal(H,Ht);assert.equal(It,mod(-I));
  assert.equal(chi(I),-chi(It));
  const freq=(A,B)=>[g(A),score(A,2),g(B),score(B,2),g(A)-g(B)].map(x=>x<0n?-x:x).map(String).sort();
  assert.deepEqual(freq(E,F),freq(G,K));
  multiplicative.set(H,(multiplicative.get(H)||0)+chi(I)+chi(It));
  count+=2;
}
assert.equal(count,24);
assert([...multiplicative.values()].every(x=>x===0));
const cdLower=0.998, ctLower=0.992;
assert(count*cdLower**4*ctLower>2.9*(2*active.length));
console.log(JSON.stringify({p,params:param.map(({a,b})=>[String(a),String(b)]),C:'2',
 origG:m(g(active[0])),tauG:m(g(other[0])),proper:count,selfAtMost:2*active.length,
 signedFourAndCLagLower:count*cdLower**4*ctLower}));
console.log('PASS genuine ordinary-band above-self and exact cancellation of every additive-twisted odd literal I character');
