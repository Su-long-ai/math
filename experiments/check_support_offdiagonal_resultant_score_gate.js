'use strict';
const assert = require('node:assert/strict');
const mod = (x,p) => ((x%p)+p)%p;
const bmod=(x,p)=>((x%p)+p)%p;
function inverse(x,p) {
  for (let y=1;y<p;y++) if (mod(x*y,p)===1) return y;
  throw Error('not invertible');
}
function solve(A,b,p) {
  A=A.map((row,i)=>[...row,b[i]].map(x=>mod(x,p)));
  for (let i=0;i<3;i++) {
    const j=A.findIndex((row,k)=>k>=i && row[i]!==0);
    if (j<0) return null;
    [A[i],A[j]]=[A[j],A[i]];
    const x=inverse(A[i][i],p);
    A[i]=A[i].map(z=>mod(z*x,p));
    for (let j=0;j<3;j++) if(j!==i) {
      const q=A[j][i];
      A[j]=A[j].map((v,k)=>mod(v-q*A[i][k],p));
    }
  }
  return A.map(row=>row[3]);
}
function values([x,y,z,w], k) {
  const P=v=>v*v*v+k*v;
  return [P(x)-P(y),P(w)-P(z),(x-y)*(x-w)*(z-y)*(z-w)];
}
function rows([x,y,z,w],k,p) {
  const d=[x-y,x-w,z-y,z-w];
  const q=d.map((x,i)=>d.reduce((acc,y,j)=>i===j?acc:mod(acc*y,p),1));
  const fp=v=>mod(3*v*v+k,p);
  return [[fp(x),-fp(y),0,0],[0,0,-fp(z),fp(w)],
    [q[0]+q[1],-q[0]-q[2],q[2]+q[3],-q[1]-q[3]]];
}
function pivot(rows,p) {
  for(let skip=0;skip<4;skip++){
    const cols=[0,1,2,3].filter(i=>i!==skip);
    const M=rows.map(row=>cols.map(i=>row[i]));
    if(solve(M,[0,0,0],p)) return [cols,M];
  }
  return null;
}
function seed(p,k) {
  const P=x=>mod(x*x*x+k*x,p), pair=Array.from({length:p},()=>[]);
  for(let x=0;x<p;x++)for(let z=0;z<p;z++) if(x!==z)pair[mod(P(x)+P(z),p)].push([x,z]);
  const by=new Map();
  let counts=0,good=0;
  for(const bin of pair)for(const [x,z] of bin)for(const [y,w] of bin) {
    if(new Set([x,y,z,w]).size!==4)continue;
    const v=[x,y,z,w], [a,b,K]=values(v,k).map(x=>mod(x,p));
    if(K!==1||a===0||mod(x-y+z-w,p)===0)continue;
    assert.equal(a,b);
    counts++;
    if(!pivot(rows(v,k,p),p))continue;
    good++;
    if(!by.has(a))by.set(a,[]);
    by.get(a).push(v);
  }
  let witnesses;
  for(const [a,list] of by)for(const [c,other] of by)if(!witnesses&&a!==c){
    for(const x of list)for(const y of other)if(!witnesses&&new Set([...x,...y]).size===8) witnesses=[a,c,x,y];
  }
  assert.ok(witnesses && good>p*p/3 && by.size>p/3);
  return {witnesses,counts,good,scoreRows:by.size};
}
function lift(x,k,p,target) {
  const choice=pivot(rows(x,k,p),p);
  assert.ok(choice);
  const [cols,M]=choice;
  const P=BigInt(p), K=BigInt(k);
  let r=x.map(BigInt), pow=P;
  for(let stage=1;stage<3;stage++) {
    const diff=values(r,K).map((y,i)=>target[i]-y);
    assert.ok(diff.every(y=>y%pow===0n));
    const dig=solve(M,diff.map(y=>Number(bmod(y/pow,P))),p);
    cols.forEach((j,i)=>r[j]+=BigInt(dig[i])*pow);
    pow*=P;
  }
  values(r,K).forEach((v,i)=>assert.equal(bmod(v-target[i],pow),0n));
  return r;
}
function smoothNative(p,k) {
  const {witnesses:[a,c,x,y],counts,good,scoreRows}=seed(p,k);
  const pn=BigInt(p), t=pn**2n, K=1n+pn, K2=K+t;
  const A=BigInt(a)+2n*pn,C=BigInt(c)+3n*pn;
  const x2=lift(x,k,p,[A,A-t,K]), y2=lift(y,k,p,[C,C-t,K2]);
  assert.equal(new Set([...x2,...y2].map(z=>Number(z%pn))).size,8);
  assert.notEqual(K,K2);
  console.log(JSON.stringify({p,k,counts,good,scoreRows,modulus:Number(pn**3n),
    roots:[...x2,...y2].map(Number), targets:[A,A-t,C,C-t,K,K2].map(Number)}));
}
function markedNorm() {
  const p=17, e=(x,y)=>mod(x*inverse(y,p),p);
  const source=[93,63,16,82], target=[45,39,20,32];
  const marks=v=>{
    const [x,y,z,w]=v,[a,b,K]=values(v,0);
    const L=x-y, N=w-z, S=x+y, V=w+z;
    const r=e(N,L), h=e(S-V,L), k=e(r*(h*h-(1-r)*(1-r)),4);
    assert.ok(mod(L,p) && k && mod(K,p));
    assert.equal(mod(L**4*k-K,p),0);
    const A=z=>e(1+3*z*z,4);
    const R=Array.from({length:p},(_,z)=>z).filter(z=>A(z) && mod(A(z)-e(r*(r*r+3*(z-h)**2),4),p)===0);
    assert.ok(R.includes(e(S,L)));
    return {a,b,K,k,A,R};
  };
  const x=marks(source), y=marks(target);
  assert.equal(x.a-x.b,y.a-y.b); assert.ok((x.a-x.b)%p===0);
  assert.notEqual(x.K,y.K);
  const beta=mod(e(y.K*x.k,x.K*y.k)**3,p);
  const evalH=(A,C)=>x.R.reduce((z,a)=>y.R.reduce((z,b)=>mod(z*(x.A(a)**4*(C%p)**4-beta*y.A(b)**4*(A%p)**4),p),z),1);
  assert.equal(evalH(x.a,y.a),0);
  assert.ok(evalH(0,1)!==0);
  console.log(JSON.stringify({p,exactScores:[x.a,x.b,y.a,y.b],exactResultants:[x.K,y.K],profileRootCounts:[x.R.length,y.R.length],nonzeroTest:evalH(0,1)}));
}
smoothNative(59,0);
smoothNative(61,7);
markedNorm();
