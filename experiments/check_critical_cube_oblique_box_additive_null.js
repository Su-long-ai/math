'use strict';
const assert=require('node:assert/strict');
const p=3169,H=3,C=13,mod=x=>(x%p+p)%p;
assert.ok([...Array(Math.floor(Math.sqrt(p))-1)].every((_,i)=>p%(i+2)));
const inv=Array(p).fill(0);inv[1]=1;
for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i]);
const sq=Array(p).fill(-1);
for(let i=1;i<p;i++)sq[mod(i*i)]=i;
const L=sq[2];assert.ok(L>0);
const e=x=>Math.cos(2*Math.PI*mod(x)/p);
const dot=(x,y)=>mod(x[0]*y[0]-x[1]*y[1]);
const T=(u,v)=>[mod(5*u+3*L*v),mod(3*u+5*L*v)];
const sum=(a,b)=>a.map((x,i)=>mod(x+b[i]));
const native=(j,G)=>{
 const w=sq[mod((4*G*inv[j]-j*j)*inv[3])];
 if(w<0)return [];
 return [w,mod(-w)].map(a=>[mod((a+j)*inv[2]),mod((a-j)*inv[2])]);
};
const abs=x=>Math.min(mod(x),p-mod(x)),f=x=>mod(x*x*x);
const all=[], totals=new Map(), seenJ=new Set();
let collisions=0;
const W=Math.floor(p/H),shift=[501,921];
for(let b=0;b<p;b++){
 const G=mod(46*b+98), base=sum(T(H*(b%W),H*Math.floor(b/W)),shift);
 const byRatio=new Map(), marg=[new Set(),new Set(),new Set(),new Set()];
 if(!G||G===C)continue;
 for(let u=1;u<=H;u++)for(let v=1;v<=H;v++){
  const d=T(u,v),j0=sum(base,d),[j,r]=j0;
  assert.ok(!seenJ.has(j+','+r));seenJ.add(j+','+r);
  [j,r,mod(j-r),mod(j+r)].forEach((a,i)=>{assert.ok(!marg[i].has(a));marg[i].add(a);});
  if(!j||!r)continue;
  const R=mod(r*inv[j]);if(R===1||R===p-1)continue;
  const up=native(j,G),down=native(r,mod(G-C));
  const a=up.flatMap(P=>down.map(Q=>P.concat(Q))).find(z=>z.every(Boolean)&&new Set(z.map(abs)).size===4);
  if(!a)continue;
  assert.equal(mod(f(a[0])-f(a[1])),G);
  assert.equal(mod(f(a[2])-f(a[3])),mod(G-C));
  if(byRatio.has(R)){collisions++;continue;}
  byRatio.set(R,{a,j0,d,R});
  totals.set(R,(totals.get(R)??0)+1);
 }
 all.push({G,base,byRatio});
}
const selected=new Set();
for(const [R,n] of totals){const S=inv[R],m=totals.get(S)??0;if(n>m||(n===m&&R<S))selected.add(R);}
let rows=0,nativePairs=0,repeats=0,phase=0;
for(const {G,base,byRatio} of all){
 const rs=[...byRatio.values()].filter(x=>selected.has(x.R));
 rows+=rs.length;
 for(const x of rs)for(const y of rs){
  assert.notEqual(mod(x.R*y.R),1);
  if(new Set([...x.a,...y.a].map(abs)).size!==8){repeats++;continue;}
  const Htrue=dot(x.j0,y.j0), omega=mod(Htrue-dot(base,x.d)-dot(base,y.d)-dot(base,base));
  assert.equal(omega,dot(x.d,y.d));
  assert.ok(e(omega)>.8);
  // This is a true cubic residue octet with original t congruent to zero.
  assert.equal(mod(f(x.a[0])-f(x.a[1])-f(y.a[0])+f(y.a[1])),0);
  assert.equal(mod(f(x.a[2])-f(x.a[3])-f(y.a[2])+f(y.a[3])),0);
  nativePairs++;phase+=e(omega);
 }
}
assert.ok(rows>1000&&nativePairs>100&&phase>.8*nativePairs);
console.log(JSON.stringify({p,H,rows,nativePairs,repeats,collisions,relativeRealPhase:phase/nativePairs}));
