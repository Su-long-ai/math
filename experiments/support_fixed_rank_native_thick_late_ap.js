'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
const gcd=(x,y)=>{x=Math.abs(x);y=Math.abs(y);while(y)[x,y]=[y,x%y];return x;};
const sum=a=>a.reduce((x,y)=>x+y,0);
const mul=a=>a.reduce((x,y)=>x*y,1);
function histogram(A,kappa=0) {
  const f=x=>x*x*x+kappa*x, pairs=new Map(), out=new Map();
  for(const x of A) for(const y of A){
    const a=f(x)+f(y); pairs.set(a,(pairs.get(a)||0)+1);
  }
  for(const [a,r] of pairs) for(const [b,s] of pairs) {
    const t=a-b;
    out.set(t,(out.get(t)||0)+r*s);
  }
  assert.equal(sum([...out.values()]),A.length**4);
  return out;
}
function rank(a) {
  const k=a[0].length, m=a.map(v=>v.map(BigInt));
  let r=0;
  for(let j=0;j<k;j++){
    const i=m.findIndex((row,i)=>i>=r&&row[j]!==0n);
    if(i<0) continue;
    [m[r],m[i]]=[m[i],m[r]];
    for(let t=r+1;t<m.length;t++) if(m[t][j]) {
      const c=m[t][j], b=m[r][j];
      for(let v=j;v<k;v++) m[t][v]=b*m[t][v]-c*m[r][v];
    }
    r++;
  }
  return r;
}
const affineRank=z=>rank(z.map(x=>x.map((v,i)=>v-z[0][i])));
const dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
function digits(t,H) {
  const z=[];
  for(const h of H){z.push(t%h); t=Math.floor(t/h);}
  assert.equal(t,0);
  return z;
}
function arrangementCount(js,k) {
  let answer=0;
  for(let mask=0;mask<(1<<js.length);mask++){
    const A=js.filter((_,i)=>(mask>>i)&1);
    if(A.length<=k)answer+=mul(A.map(v=>v-1));
  }
  return answer;
}
function prime(p) {
  for(let d=2;d*d<=p;d++)if(!(p%d))return false;
  return p>=2;
}
const results=[];
for(const [r,base] of [[2,23],[3,11],[4,7]]) {
  const H=Array(r).fill(base), W=H.map((_,i)=>base**i), V=mul(H);
  const A=Array.from({length:Math.floor((V/2.01)**(1/3))},(_,i)=>i+1);
  const hist=histogram(A), real=[...hist.keys()].filter(x=>x>0&&x<V).sort((x,y)=>x-y);
  const t=real.filter(x=>!(x%base)), k=r-1, m=t.length;
  const z=t.map(x=>digits(x,H));
  assert.equal(affineRank(z),k);
  const J=H.map(h=>Math.min(h,Math.max(1,Math.floor((m/2**r)**(1/k)))));
  const cellKey=x=>x.map((v,i)=>Math.floor(v*J[i]/H[i])).join(',');
  const grid=new Map();
  let u;
  for(let j=0;j<z.length;j++){
    const a=z[j], key=cellKey(a);
    if(grid.has(key)){
      const l=grid.get(key), b=z[l];
      u=a.map((v,i)=>v-b[i]);
      assert.equal(dot(W,u),t[j]-t[l]);
      assert.notEqual(dot(W,u),0);
      assert.equal(mod(dot(W,u),base),0);
      for(let i=0;i<r;i++)assert(Math.abs(u[i])<=Math.ceil(H[i]/J[i]));
    } else grid.set(key,j);
  }
  const arrangement=arrangementCount(J,k);
  assert(grid.size<=arrangement);
  assert(u);
  const p2=Array.from({length:base+25},(_,i)=>i+2).find(p=>{
    if(!prime(p)||p===base)return false;
    const e=real.filter(t=>!(t%p)).map(t=>digits(t,H));
    return e.length>r&&affineRank(e)===r;
  });
  assert(p2);
  const z2=real.filter(t=>!(t%p2)).map(t=>digits(t,H));
  const H2=Math.floor(V/p2), Sigma=Math.max(...W.map((v,i)=>v*H[i]));
  const thinSlab=Math.min(base,p2*H2/W[r-1]);
  assert(thinSlab>0);
  assert(z2.length<= (2*(r+1))**r * (V/p2)*Math.min(1,p2*H2/Sigma));
  results.push({r,roots:A.length,physicalOccurrence:sum(t.map(x=>hist.get(x))),base,
    distinct:m,k,gridCells:grid.size,arrangement,step:dot(W,u),
    fullRankPrime:p2,fullRankDistinct:z2.length});
}
// Shifted raw scores, a short digit frozen in an actual 3D lag box,
// and a modular inverse on the same true positive occurrence law.
const A=Array.from({length:14},(_,i)=>i-4);
const C=A.filter((_,i)=>i%3!==2);
const ra=histogram(A,2), rc=histogram(C,2);
const Hs=[7,11,31], w=[1,7,77], V=mul(Hs), p=5, apStep=3, g=7;
const bins=new Map();
for(const [t,z] of rc) if(t>0&&t<V&&!mod(t,p)&&mod(t/p,apStep)===0) {
  const a=digits(t,Hs), b=a[0];
  if(!bins.has(b)) bins.set(b,[]);
  bins.get(b).push({t,z,a});
}
const b=[...bins.entries()].filter(([b,z])=>b!==0&&z.length>=2).sort((a,b)=>b[1].length-a[1].length)[0];
assert(b);
const nstep=p*apStep/gcd(g,apStep), normalized=b[1].map(({t,a})=>{
  const v=(t-b[0])/g;
  assert.equal(v,a[1]+11*a[2]);
  return v;
});
for(const v of normalized)assert.equal(mod(v-normalized[0],nstep),0);
const law=hist=>new Map([...hist].filter(([t])=>t&&!(t%p)).map(([t,v])=>[t/p,v]));
const la=law(ra), lc=law(rc), UA=sum([...la.values()]), UC=sum([...lc.values()]);
assert(UA>=UC&&UC>0);
for(const [u,v] of lc)assert(v<=la.get(u));
const q=31, a=7, center=9;
const moment=hist=>sum([...hist].map(([u,v])=>{
  const s=mod(a*u-center,q); return v*Math.min(s,q-s)**2;
}));
assert(moment(lc)/UC<=(UA/UC)*(moment(la)/UA)+1e-10);

const sq=hist=>sum([...hist.values()].map(v=>v*v));
const fn=x=>x*x*x+2*x, s0=Math.min(...C.map(fn));
const rootCells=new Map();
for(const x of C){
  const short=mod(fn(x)-s0,g);
  if(!rootCells.has(short))rootCells.set(short,[]);
  rootCells.get(short).push(x);
}
const energies=[...rootCells.entries()].map(([short,B])=>({
  short,B,T:sq(histogram(B,2))
}));
const TC=sq(rc);
assert(TC>=C.length**8/rc.size);
assert(sum(energies.map(s=>s.T**.125))>=TC**.125-1e-8);
const strong=energies.sort((a,b)=>b.T-a.T)[0];
assert(strong.T>=TC/rootCells.size**8);
assert(strong.B.every(x=>mod(fn(x)-s0,g)===strong.short));
const dist2=u=>{const x=mod(a*u-center,q);return Math.min(x,q-x)**2;};
const matched=sq(la), weighted4=sum([...la].map(([u,v])=>v*v*dist2(u)**2))/matched;
assert(moment(lc)/UC<=Math.sqrt(lc.size*matched)/UC *Math.sqrt(weighted4)+1e-9);
console.log(JSON.stringify({compactEnergy:{T:TC,rootCells:rootCells.size,bestSliceT:strong.T,
    rootCell:strong.short,lagCell:b[0]}, weighted4, results, shifted:{b:b[0],normalized,APstep:nstep,UA,UC},
  rms:{A:moment(la)/UA,C:moment(lc)/UC}}));
