import assert from "node:assert/strict";

const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const row=(a,h)=>[...a].filter(x=>a.has(x-h));
const diff=(a,b)=>{const m=new Map();for(const x of a)for(const y of b)add(m,x-y);return m;};
const dot=(a,b)=>[...a].reduce((s,[k,w])=>s+w*(b.get(k)||0),0);
const f2=n=>n*(n-1);
const lcm=(x,y)=>x/gcd(x,y)*y;
function gcd(x,y){x=Math.abs(x);y=Math.abs(y);while(y)[x,y]=[y,x%y];return x;}
const C=2,D=3,H=45;
const ints=Array.from({length:H},(_,i)=>i+1);
const a=new Set(ints.filter(x=>x%C===0&&x%7!==0));
const d=new Set(ints.filter(x=>x%D===0&&x%11!==0));
const B=new Set(ints.filter(x=>x%3!==0||x%5===0));
const keys=[...Array(2*H+1)].map((_,i)=>i-H).filter(x=>x);
const qA=diff(a,a),qB=diff(B,B);
let marginal=0,records=0,square=0,squareNonzero=0;
for(const h of keys)for(const t of keys){
  const ah=row(a,h),dh=row(d,h),bt=row(B,t);
  const L=diff(ah,bt),R=diff(dh,bt);
  marginal+=[...L.values()].reduce((s,n)=>s+f2(n),0);
  assert.equal(dot(diff(ah,dh),diff(bt,bt)),dot(L,R));
  if(h%(C*D)!==0)continue;
  const M=new Map(),Lset=new Set(ah),Dset=new Set(dh),Tset=new Set(bt);
  let f=0,fStrict=0;
  for(const x of ah)for(const y of dh)for(const w of bt)if(Tset.has(w-x+y))
    add(M,[x-y,x-w].join(","));
  assert.equal([...M.values()].reduce((s,n)=>s+n,0),dot(L,R));
  for(const q of keys){
    const labelGood=q%(C*D)===0;
    const aq=row(Lset,q),dq=row(Dset,q),bq=row(Tset,q);
    const nq=diff(aq,dq),rb=diff(bq,bq);
    if(!labelGood)assert.equal(dot(nq,rb),0);
    f+=dot(nq,rb);
    fStrict+=dot(nq,rb)-(nq.get(0)||0)*(rb.get(0)||0);
  }
  assert.equal(f,[...M.values()].reduce((s,n)=>s+f2(n),0));
  assert.equal(fStrict,[...M].reduce((s,[k,n])=>s+(k.startsWith("0,")?0:f2(n)),0));
  records+=[...M.values()].reduce((s,n)=>s+n,0);
  square+=f;
  squareNonzero+=fStrict;
}
assert.equal(marginal,keys.reduce((s,q)=>s+f2(qA.get(q)||0)*f2(qB.get(q)||0),0));

let shared=0,privateExample=0;
for(let w=20;w<=70;w++)for(let b=-9;b<=9;b++)for(let t=-9;t<=9;t++){
  const J=b*t*(b-t)*(b+t);if(!J)continue;
  const roots=[w,w-b,w-t,w-b-t];
  let L=1;
  for(let i=0;i<4;++i)for(let j=i+1;j<4;++j)L=lcm(L,gcd(roots[i],roots[j]));
  assert.equal(J%L+0,0);
  if(L>1)shared++;
  for(const p of [5,7,11,13,17,19,23,29])if(J%p!==0&&w%p===0){
    assert.ok(roots.slice(1).every(x=>x%p!==0));
    privateExample++;
  }
}
assert.ok(records>0&&squareNonzero>0&&shared>0&&privateExample>0);
console.log({records,square,squareNonzero,marginal,shared,privateExample});
