'use strict';
const assert=require('node:assert/strict');
const sgn=i=>i<4?1n:-1n;
const asB=x=>BigInt(x);
const signedMonomialSum=(z,d)=>z.reduce((s,v,i)=>s+sgn(i)*asB(v)**asB(d),0n);
function sum(xs){return xs.reduce((s,x)=>s+x,0n);}
function profiles(z,s0){
  const S=new Set(s0),P=z.map(v=>{
    v=Math.abs(v);const r=new Set();
    for(let p=2;p*p<=v;p++)if(v%p===0){
      if(!S.has(p))r.add(p);while(v%p===0)v/=p;
    }
    if(v>1&&!S.has(v))r.add(v);return r;
  });
  return {P,all:new Set(P.flatMap(x=>[...x]))};
}
function deficit(z,s0,anchors){
  const {P,all}=profiles(z,s0);
  for(const i of anchors)for(const p of P[i])all.delete(p);
  return [...all].reduce((r,p)=>r*asB(p),1n);
}
function subsetPartition(atoms){
  let left=[...atoms],out=[];
  assert.equal(sum(left.map(x=>x.val)),0n);
  while(left.length){
    const top=1<<left.length;
    let pick=(top-1),width=left.length;
    for(let mask=1;mask<top-1;mask++){
      let cnt=0,t=0n;
      for(let i=0;i<left.length;i++)if(mask>>i&1){t+=left[i].val;cnt++;if(cnt>=width)break;}
      if(cnt<width&&t===0n){pick=mask;width=cnt;}
    }
    out.push(left.filter((_,i)=>pick>>i&1));
    left=left.filter((_,i)=>!(pick>>i&1));
  }
  for(const group of out){
    assert(group.length>1);assert.equal(sum(group.map(x=>x.val)),0n);
    for(let mask=1;mask<(1<<group.length)-1;mask++)
      assert.notEqual(sum(group.filter((_,i)=>mask>>i&1).map(x=>x.val)),0n);
  }
  return out;
}
const atom=(z,C,i,e)=>({i,e,val:sgn(i)*C[e]*asB(z[i])**asB(e)});
const byE=(z,C,e)=>z.flatMap((v,i)=>v?[atom(z,C,i,e)]:[]);
function abs(v){return v<0n?-v:v;}
function gcd(a,b){a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t;}return a;}
function ratios(blocks){
  return blocks.map(B=>B.map(a=>{
    const b=B[0].val,g=gcd(a.val,b);
    let x=a.val/g,y=b/g;if(y<0n){x=-x;y=-y;}
    return [a.i,a.e,x.toString(),y.toString()];
  }));
}
function mat(blocks,z,anchors){
  let A=[];
  const free=z.map((v,i)=>v&&!anchors.includes(i)?i:-1).filter(x=>x>=0);
  for(const B of blocks)for(const x of B.slice(1)){
    const b=B[0];
    A.push(free.map(i=>(x.i===i?x.e:0)-(b.i===i?b.e:0)));
  }
  return {A,free:free.length};
}
function rank(A,p){
  A=A.map(row=>row.map(x=>(x+p)%p));
  function pow(x,k){let v=1;while(k){if(k&1)v=v*x%p;x=x*x%p;k>>=1;}return v;}
  let r=0;
  for(let j=0;j<A[0].length;j++){
    const u=A.findIndex((row,i)=>i>=r&&!!row[j]);if(u<0)continue;
    [A[r],A[u]]=[A[u],A[r]];
    const inv=pow(A[r][j],p-2);
    for(let i=r+1;i<A.length;i++){
      const f=A[i][j]*inv%p;
      for(let k=j;k<A[0].length;k++)A[i][k]=(A[i][k]-f*A[r][k]+p*p)%p;
    }
    r++;
  }
  return r;
}
function fullTest(label,z,blocks,expectedFree,ind){
  const no=mat(blocks,z,[]),anch=mat(blocks,z,[ind]);
  assert.equal(no.free,7);assert.equal(anch.free,6);
  if(expectedFree!==null)assert.equal(rank(no.A,1009),expectedFree);assert.equal(rank(anch.A,1009),6);
  let mixed=blocks.filter(B=>new Set(B.map(a=>a.e)).size>1).length;
  console.log(JSON.stringify({label,z,blocks:blocks.map(B=>B.map(a=>[a.i,a.e])),mixed,
    noAnchorRank:rank(no.A,1009),afterActualSecondAnchor:rank(anch.A,1009)}));
  return mixed;
}
const pt=[0,7,9,16,1,4,12,15], C=[0n,7598n,151n,1n]; // f(50+z)-f(50), f=x^3+x^2−2x.
assert.equal(new Set(pt).size,8);
for(let e=1;e<=3;e++)assert.equal(signedMonomialSum(pt,e),0n);
assert.equal(C[1],3n*50n*50n+100n-2n);
const pblocks=[1,2,3].flatMap(e=>subsetPartition(byE(pt,C,e)));
assert.equal(fullTest('true seven-variable one-head scaling',pt,pblocks,6,1),0);
const original=ratios(pblocks);
for(let k=0;k<=6;k++){
  const t=2**k,z=pt.map(d=>t*d);
  const B=pblocks.map(G=>G.map(a=>atom(z,C,a.i,a.e)));
  assert.deepEqual(ratios(B),original);
  const d=deficit(z,[2,3,5,7],[0]);
  assert.equal(d,1n);
}
const X=[22,38,40,44,29,31,35,49], b=22, z=X.map(x=>x-b), K=1000000n;
const D=[0n,3n*asB(b)**2n+K,3n*asB(b),1n];
assert.equal(new Set(X).size,8);
assert.equal(signedMonomialSum(X,1),0n);assert.equal(signedMonomialSum(X,3),0n);
assert.notEqual(signedMonomialSum(z,2),0n);assert.equal(signedMonomialSum(z,1),0n);
assert.equal(sum([1,2,3].map(e=>D[e]*signedMonomialSum(z,e))),0n);
const Mblocks=[...subsetPartition(byE(z,D,1)),...subsetPartition([...byE(z,D,2),...byE(z,D,3)])];
assert(fullTest('same octet with genuinely mixed monomial blocks',z,Mblocks,null,1)>0);
let minDef=null,second=null;
for(let i=1;i<8;i++){
  const d=deficit(z,[2,3,5],[0,i]);if(minDef===null||d<minDef){minDef=d;second=i;}
}
assert(minDef>1n);
console.log(JSON.stringify({label:'actual second-anchor missing radical',minDef:String(minDef),second,physicalSecond:X[second]}));

function upTo(n){return Array.from({length:n-2},(_,i)=>i+3).filter(q=>{
  for(let p=2;p*p<=q;p++)if(q%p===0)return false;
  return true;
});}
function proper(X,f){
  if(new Set(X).size!==8)return false;
  const V=X.map((v,i)=>(i<4?1:-1)*f(v));
  if(V.reduce((a,b)=>a+b,0)!==0)return false;
  for(let m=1;m<255;m++){
    let t=0;for(let i=0;i<8;i++)if(m>>i&1)t+=V[i];
    if(t===0)return false;
  }
  return true;
}
const P=upTo(233),H=new Map();
let witness=null;
outer: for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)
 for(let k=j+1;k<P.length;k++)for(let l=k+1;l<P.length;l++){
  const roots=[P[i],P[j],P[k],P[l]],s=roots.reduce((a,b)=>a+b**3,0);
  const prev=H.get(s)||[];
  for(const earlier of prev)if(proper([...roots,...earlier],x=>x**3)){
    witness=[...roots,...earlier];break outer;
  }
  if(prev.length<5){prev.push(roots);H.set(s,prev);}
}
assert(witness);
let minFive=null;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++){
  const anchors=witness.map((_,l)=>l).filter(l=>l!==i&&l!==j&&l!==k);
  const d=deficit(witness,[],anchors);assert.equal(d,asB(witness[i])*asB(witness[j])*asB(witness[k]));
  if(minFive===null||d<minFive)minFive=d;
}
console.log(JSON.stringify({label:'true proper pure prime octet with 8 private supports',witness,minFive:String(minFive)}));
console.log('PASS: original private cubic octets, adaptive real minimum, exact logarithmic rigidity diagnostics, and physical radical deficits.');
