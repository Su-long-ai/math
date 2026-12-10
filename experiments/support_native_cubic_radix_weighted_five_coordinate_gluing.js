'use strict';
const assert=require('node:assert/strict');
const sig=i=>i<4?1n:-1n, ig=(a,k)=>a.get(k)||0, add=(a,k,v)=>a.set(k,ig(a,k)+v);
const f=(x,kap)=>x*x*x+kap*x,constMax=a=>a.reduce((m,x)=>x>m?x:m,0n);
const mod=(a,p)=>((a%p)+p)%p;
function sigKey(vals){return vals.join(':');}
function audit(Q,kap,R){
  const A=[], leafW=new Map();
  let H=0n,U=0n,R0=0n;
  for(const [r,ys] of R){
    assert(3n*r*r+kap>0n);
    const unique=[...new Set(ys)],lo=unique[0],hi=unique.at(-1),t=(hi+lo)/2n,h=hi-t>t-lo?hi-t:t-lo;
    H=H>h?H:h;const u=t<0n?-t:t;U=U>u?U:u;R0=R0>r?R0:r;
    for(let i=0;i<unique.length;i++){
      const y=unique[i],x=r+Q*y,w=(1+(Number(r%3n)+i)%3)**5;
      A.push({r,y,x,a:f(x,kap),w});add(leafW,r,w**(8/5));
    }
  }
  assert.equal(new Set(A.map(o=>o.x)).size,A.length);
  const rows=new Map(),Rrows=new Map(),outs=new Map();
  for(const a of A)for(const b of A)for(const c of A)for(const d of A){
    const v=[a,b,c,d],K=a.a+b.a+c.a+d.a;
    if(!rows.has(K))rows.set(K,[]);
    rows.get(K).push(v);
  }
  const rList=R.map(a=>a[0]);
  for(const a of rList)for(const b of rList)for(const c of rList)for(const d of rList)
    add(Rrows,mod(f(a,kap)+f(b,kap)+f(c,kap)+f(d,kap),Q),[a,b,c,d].reduce((v,r)=>v*leafW.get(r)**(5/8),1));
  let unweighted=0,weight=0,outerWeight=0,threeFibre=0,nonzeroCarries=0;
  for(const z of Rrows.values())outerWeight+=z*z;
  for(const L of rows.values())for(const a of L)for(const b of L){
    const v=a.concat(b),rs=v.map(o=>o.r),ys=v.map(o=>o.y);
    const E=[v.reduce((s,o,i)=>s+sig(i)*f(o.r,kap),0n),
      v.reduce((s,o,i)=>s+sig(i)*(3n*o.r*o.r+kap)*o.y,0n),
      v.reduce((s,o,i)=>s+sig(i)*3n*o.r*o.y*o.y,0n),
      v.reduce((s,o,i)=>s+sig(i)*o.y**3n,0n)];
    assert.equal(E[0]%Q,0n);const c0=E[0]/Q;
    assert.equal((E[1]+c0)%Q,0n);const c1=(E[1]+c0)/Q;
    assert.equal((E[2]+c1)%Q,0n);const c2=(E[2]+c1)/Q;
    assert.equal(E[3]+c2,0n);if(c1||c2)nonzeroCarries++;
    const key=sigKey(rs),f0=sigKey([c1,c2]);
    if(!outs.has(key))outs.set(key,{c1:new Map(),f:new Map()});
    const o=outs.get(key);if(!o.c1.has(c1))o.c1.set(c1,new Set());o.c1.get(c1).add(c2);
    for(let j=0;j<8;j++){
      const v=ys.filter((_,i)=>i===j||(j<4?i>=4:i<4));
      assert.equal(v.length,5);
      const k=sigKey([f0,j,...v]);add(o.f,k,1);
      const m=o.f.get(k);assert(m<=6);threeFibre=Math.max(threeFibre,m);
    }
    unweighted++;weight+=v.reduce((s,o)=>s*o.w,1);
  }
  let C1max=0,C2max=0;
  for(const o of outs.values()){
    C1max=Math.max(C1max,o.c1.size);for(const e of o.c1.values())C2max=Math.max(C2max,e.size);
  }
  const A1=Number(1n+16n*(3n*R0*R0+(kap<0n?-kap:kap))*H/Q),A2=Number(1n+96n*R0*H*(U+H)/Q);
  assert(C1max<=A1&&C2max<=A2);assert(weight<=6*A1*A2*outerWeight*(1+1e-9));
  return {Q:String(Q),kap:String(kap),roots:A.length,unweighted,C1max,C2max,threeFibre,nonzeroCarries};
}
const levels=[];
for(const kap of [-19n,0n,11n]){
  levels.push(audit(10007n,kap,[[5n,[19n,20n,21n,19n]],[6n,[-3n,-2n,-1n]],[7n,[5n,6n,7n,6n]]]));
  levels.push(audit(7n,kap,[[4n,[1n,2n,3n]],[5n,[2n,3n,4n]],[6n,[0n,1n,2n]]]));
}
// The same physical eight roots have nontrivial first and second carries
// in some genuine low radix; overlap of two declared windows is not a multiplicity.
let explicit=0,maxCarry=0n;
for(const Q of [4n,5n,7n,9n,11n])for(const offset of [1n,2n,5n,10001n]){
 const v=[0n,6n,7n,13n,1n,3n,10n,12n].map(r=>r+offset),kap=11n;
 assert.equal(v.reduce((s,o,i)=>s+sig(i)*f(o,kap),0n),0n);
 const rs=v.map(x=>mod(x-1n,Q)+1n),ys=v.map((x,i)=>(x-rs[i])/Q),E=[
    rs.reduce((s,r,i)=>s+sig(i)*f(r,kap),0n),
    rs.reduce((s,r,i)=>s+sig(i)*(3n*r*r+kap)*ys[i],0n),
    rs.reduce((s,r,i)=>s+sig(i)*3n*r*ys[i]*ys[i],0n),
    ys.reduce((s,y,i)=>s+sig(i)*y**3n,0n)];
 assert.equal(E[0]%Q,0n);const q0=E[0]/Q;
 assert.equal((E[1]+q0)%Q,0n);const q1=(E[1]+q0)/Q;
 assert.equal((E[2]+q1)%Q,0n);const q2=(E[2]+q1)/Q;
 assert.equal(E[3]+q2,0n);
 if(q1||q2)explicit++;
 for(const q of [q1,q2])if((q<0n?-q:q)>maxCarry)maxCarry=q<0n?-q:q;
}
const k=42n,s=3n,Q=500n*k**4n*s*s,kap=-21n,vals=[],first=[];
for(let h=0n;h<k/14n;h++){
 const t=100n*s*(k*k*h+h*h);
 for(let i=1n;i<=s;i++){
   const roots=[0n,6n,7n,13n,1n,3n,10n,12n].map(j=>k+14n*h+j+Q*(t+10n*s*j+i));
   assert.equal(new Set(roots).size,8);
   assert.equal(roots.reduce((v,r,k)=>v+sig(k)*f(r,kap),0n),0n);vals.push(...roots);
 }
 first.push(Array.from({length:Number(s)},(_,i)=>k+14n*h+Q*(t+1n+BigInt(i))));
}
const dif=new Set();
for(let i=0;i<first.length;i++)for(let j=0;j<first.length;j++)if(i!==j)
 for(const a of first[i])for(const b of first[j])dif.add(a-b);
assert.equal(dif.size,first.length*(first.length-1)*(2*Number(s)-1));
assert(explicit>0&&maxCarry>10n);
console.log(JSON.stringify({levels,explicitNonzeroCarry:explicit,maxCarry:String(maxCarry),physicalFarCrossOctets:vals.length/8,farRawDifferences:dif.size}));
