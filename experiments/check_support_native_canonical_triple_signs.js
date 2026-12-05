"use strict";
const assert=(p,m)=>{if(!p)throw Error(m)};
const I=[0,1,2,3,4,5,6,7];
const sets=(ls,r)=>r===0?[[]]:ls.flatMap((x,i)=>sets(ls.slice(i+1),r-1).map(J=>[x,...J]));
const cut=sets(I,3), edges=sets(I,2), masks=sets(I,4);
const minus=(L,R)=>L.filter(x=>!R.includes(x)), inter=(L,R)=>L.filter(x=>R.includes(x));
function split(A,B){
  const common=inter(A,B), O=minus(I,[...A,...B]);
  return common.length===0?[A[0],B[0],O[0]]:common.length===1?[common[0],...O.slice(0,2)]:[...common,O[0]];
}
function triplePair(A,B){
  const common=inter(A,B),O=minus(I,[...A,...B]);
  return common.length?[common[0],...O.slice(0,2)]:[A[0],B[0],O[0]];
}
let allSplits=0, edgeSplits=0, forms=0;
const f=(x,k)=>x*x*x+k*x, mod=(x,q)=>((x%q)+q)%q;
for(let i=0;i<cut.length;i++)for(let j=i+1;j<cut.length;j++){
  let A=cut[i],B=cut[j],T=split(A,B),SA=minus(A,T),SB=minus(B,T),ov=inter(A,B).length;
  assert(new Set(T).size===3 && SA.length===(ov===2?1:2) &&
   SB.length===SA.length && !inter(SA,SB).length,"paired triple split");
  if(ov===2)assert(inter(A,T).join()===inter(B,T).join()&&minus(T,A).length===1,"shared pair read");
  for(const mask of masks)for(const k of [0,7,-3]){
    const v=I.map(i=>(mask.includes(i)?1:-1)*f(i+5,k)), sum=L=>L.reduce((a,i)=>a+v[i],0);
    assert(sum(A)===sum(SA)+sum(inter(A,T))&&sum(B)===sum(SB)+sum(inter(B,T)),"exact signed cut");
    if(ov===2)assert(sum(T)-sum(inter(A,T))===v[minus(T,A)[0]],"exact tester complement");
    forms++;
  }
  allSplits++;
}
for(let A of cut)for(let B of edges){
  const T=triplePair(A,B),SA=minus(A,T),SB=minus(B,T);
  assert(new Set(T).size===3&&SA.length===2&&SB.length===1,"triple/pair split");
  assert(SA.includes(SB[0])===B.every(i=>A.includes(i)),"contained single source");
  edgeSplits++;
}
function data(k,q,N){
  const raw=Array.from({length:N},(_,i)=>i+3);
  const A=raw.filter(x=>f(x,k)>0&&mod(f(x,k),q)&&!raw.some(y=>y!==x&&
  (mod(f(x,k)-f(y,k),q)===0||mod(f(x,k)+f(y,k),q)===0)));
  assert(new Set(A.map(x=>mod(f(x,k),q))).size===A.length && 2*Math.max(...A)<q,"injectivity");
  return A;
}
function pairs(A,eps,k,q){
  let row=new Map(),map=new Map();
  for(let x of A)for(let y of A)if(x!==y){
    let c=eps[0]*f(x,k)+eps[1]*f(y,k),res=mod(c,q);
    assert(c!==0,"binary nonzero");
    row.set(c,(row.get(c)||0)+1);
    if(!map.has(res))map.set(res,new Set());
    map.get(res).add(c);
  }
  return {row,map,cap:Math.max(...row.values())};
}
let aliases=0, physical=0, refinements=0, noZero=0, purePrincipal=0, localTypes=0, convolution=0;
for(const [k,q,N] of [[0,47,18],[7,61,24],[-3,83,30]]) {
  const A=data(k,q,N);
  assert(A.length>=8,"physical dictionary");
  for(let eps of [[1,1,1,-1,-1],[-1,1,-1,1,1],[1,-1,-1,-1,1]]) {
    const X=pairs(A,eps.slice(0,2),k,q), Y=pairs(A,eps.slice(2,4),k,q);
    for(const h of X.map.values())if(h.size>1)aliases++;
    const a=A.slice(0,5).map((x,i)=>eps[i]*f(x,k)), S=a.reduce((x,y)=>x+y,0);
    const ix=new Map(A.map(x=>[f(x,k),x])), ir=new Map(A.map(x=>[mod(f(x,k),q),x]));
    const buckets=new Map(), mixed=new Map(), contained=new Map();
    for(const x of A)for(const y of A)for(const z of A)for(const w of A){
      if(new Set([x,y,z,w]).size!==4)continue;
      let a0=eps[0]*f(x,k)+eps[1]*f(y,k), a1=eps[2]*f(z,k)+eps[3]*f(w,k),
        rr=S-a0-a1, v=ix.get(eps[4]*rr);
      if(v===undefined||[x,y,z,w].includes(v))continue;
      assert(a0+a1+eps[4]*f(v,k)===S,"true exact fibre");
      let u=mod(a0,q), l=mod(a1,q), key=[u,l].join();
      if(!buckets.has(key))buckets.set(key,{v,n:0,c:new Set()});
      let B=buckets.get(key);
      B.n++;B.c.add(a0);
      assert(B.v===v&&ir.get(mod(eps[4]*(S-u-l),q))===v,"both residues pin fifth physical endpoint");
      const mKey=[u,mod(z,q)].join(), tKey=[u,mod(x,q)].join();
      mixed.set(mKey,(mixed.get(mKey)||0)+1);
      contained.set(tKey,(contained.get(tKey)||0)+1);
      assert(ir.get(mod(eps[1]*(u-eps[0]*f(x,k)),q))===y,"contained raw and pair residue pin both true roots");
      physical++;
    }
    for(const [key,B] of buckets){
      let [u,l]=key.split(",").map(Number);
      let predicted=0;
      for(const c of X.map.get(u)) {
        let d=S-eps[4]*f(B.v,k)-c;
        assert(mod(d,q)===l,"actual remaining pair score but not residue shortcut");
        predicted+=(X.row.get(c)||0)*(Y.row.get(d)||0);
      }
      assert(B.n<=predicted && predicted<=X.map.get(u).size*X.cap*Y.cap,"non-squared cold lift");
      if(B.c.size>1)refinements++;
    }
    const D=pairs(A,eps.slice(3,5),k,q).cap;
    for(const [key,num] of mixed)assert(num<=X.map.get(Number(key.split(",")[0])).size*X.cap*D,"one group + disjoint raw lift");
    for(const num of contained.values())assert(num<=A.length*D,"contained raw fiber");
    for(const [c,v] of X.row){assert(c!==0&&v<=X.cap,"signed exact divisor dictionary");noZero++;}
  }
}
assert(aliases>0&&physical>100&&refinements>0,"exercise actual residue aliases");
const ts=[3,2,4]; // modulo six: quadratic, and both nontrivial cubic types
for(const a of ts)for(const b of ts){
  assert((3+a+b)%6!==0,"one mandatory quadratic in the threefold stationary tensor");
  localTypes++;
}
for(const [q,k] of [[29,0],[41,0],[47,7],[61,-3]]){
  const X=Array.from({length:q},(_,i)=>i), square=new Set(X.slice(1).map(i=>i*i%q));
  const chi=x=>mod(x,q)===0?0:square.has(mod(x,q))?1:-1;
  let c=2;
  while(c<q-1&&Math.abs(X.reduce((s,u)=>s+chi(u*(u-1)*(u-c)),0))<Math.sqrt(q)/2)c++;
  assert(c<q-1,"non-negligible principal example");
  const h=u=>chi(u*(u-1)*(u-c)), ww=(i,x)=>i===0?chi(x-5):chi(f(x,k)+f(7,k));
  for (const kind of [0,1,2,3]) {
    const A=new Map(),B=new Map(),F=(i,x)=>(kind&(1<<i))?ww(i,x):1;
    for(const x of X){let a=mod(f(x,k),q),b=mod(-f(x,k),q);A.set(a,(A.get(a)||0)+F(0,x));B.set(b,(B.get(b)||0)+F(1,x));}
    const raw=X.reduce((s,x)=>s+X.reduce((r,y)=>r+h(mod(f(x,k)-f(y,k),q))*F(0,x)*F(1,y),0),0);
    const crt=X.reduce((s,x)=>s+X.reduce((r,y)=>r+h(mod(x+y,q))*(A.get(x)||0)*(B.get(y)||0),0),0);
    assert(raw===crt,"signed raw complete convolution");
    if(kind===0&&k===0&&q%3===2){
      assert(raw===q*X.reduce((s,x)=>s+h(x),0)&&Math.abs(raw)>=q**1.5/2,"zero-frequency q^1.5 floor");
      purePrincipal++;
    }
    convolution++;
  }
}
console.log(JSON.stringify({allSplits,edgeSplits,forms,physical,aliases,refinements,noZero,purePrincipal,localTypes,convolution}));
