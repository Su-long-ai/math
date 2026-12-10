'use strict';
const assert = require('node:assert/strict');
const F=x=>x*x*x+x;
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const rem=(x,q)=>((x%q)+q)%q;
const add=(A,k,n=1)=>A.set(k,(A.get(k)||0)+n);
const score = u => u.map(F);
const p=17,q=23,M0=p*q;
const lo=30, m=6;
const grid=[];
for(let i=0;i<m;i++) for(let j=0;j<m;j++) grid.push(lo+i*p+j*q);
assert.equal(new Set(grid).size,m*m);
let sh=30, x0,y0, actual;
for(;;sh++){
  const u=[0,4,7,11,1,2,9,10].map(k=>k+sh);
  if (!u.every(x=>x%p!==0&&x%q!==0)) continue;
  [x0,y0]=[u[0],u[4]];
  actual=[1,2,3].map(i=>[u[i],u[i+4]]);
  break;
}
const A=[...new Set(grid.concat([x0,y0,...actual.flat()]))];
assert(A.every(x=>(3*x*x+1)%p!==0&&(3*x*x+1)%q!==0));
const c=F(x0)-F(y0);
assert(c!==0);
const u=actual.map(([x,y])=>F(x)-F(y));
assert.equal(c+sum(u),0);
const d=u.map((s,i)=>s-M0*[1,2,-3][i]);
assert(d.every((r,i)=>r!==0&&u[i]!==r));
assert.equal(c+sum(d),0);
const bank=[p,q,p*q,29,31,p*p];
const byChord=new Map();
for(const x of A) for(const y of A) {
  if(x===y) continue;
  const s=F(x)-F(y);
  if(!byChord.has(s)) byChord.set(s,[]);
  byChord.get(s).push([x,y]);
}
let allMark=0, nZero=0, countDistinct=0, sameRegular=0, sixSet=new Set(), differentExact=0;
const receip={};
for(const z of bank){
  const str=d.map(a=>new Map()), whole=d.map(a=>new Map()), pairs=d.map(a=>[]);
  for(let i=0;i<3;i++) for(const [s,v] of byChord) {
    if ((s-d[i])%z!==0) continue;
    add(whole[i],(s-d[i])/z,v.length);
    if(s===d[i]) {differentExact+=v.length; continue;}
    add(str[i],(s-d[i])/z,v.length);
    pairs[i].push(...v.map(([x,y])=>({x,y,s})));
  }
  const coeff=(C,z)=> {
    let t=0;
    for(const [a,x] of C[0]) for(const [b,y] of C[1]) t+=x*y*(C[2].get(-a-b)||0);
    return t;
  };
  const r=coeff(str,z), original=coeff(whole,z);
  assert(original>=r);
  nZero+=original-r;
  let direct=0, proper=0;
  for(const a of pairs[0]) for(const b of pairs[1]){
    const s=-c-a.s-b.s;
    if(s===0||s===d[2]||rem(s-d[2],z)!==0) continue;
    const vec=byChord.get(s)||[];
    direct+=vec.length;
    for(const [x,y] of vec){
      const v=[x0,y0,a.x,a.y,b.x,b.y,x,y];
      const phys=[a.s,b.s,s];
      assert.equal(c+sum(phys),0);
      assert.equal(sum(phys.map((r,i)=>(r-d[i])/z)),0);
      if(new Set(v).size!==8) continue;
      proper++; sixSet.add(v.join(','));
      if(v.join(',')===[x0,y0,...actual.flat()].join(',')) sameRegular++;
    }
  }
  assert.equal(direct,r);
  for(let i=0;i<3;i++){
    assert(!str[i].has(0));
    const rho=[...str[i].values()];
    const s2=sum(rho.map(m=>m*m));
    const independent=sum(pairs[i].map(data=>(byChord.get(data.s)||[]).length));
    assert.equal(s2,independent);
  }
  receip[z]={pairSizes:pairs.map(z=>z.length), original, regular:r, proper};
  allMark+=r; countDistinct+=proper;
}
assert(sameRegular>=3);
assert(countDistinct>=sameRegular);
assert(sixSet.size<countDistinct);
// The same actual pivot and eight physically distinct roots also witness the
// exact-residual branch at every modulus when d_i are their exact three chords.
const exactD=u.slice();
assert.equal(c+sum(exactD),0);
for(const z of bank) assert(u.every((v,i)=>(v-exactD[i])%z===0));

const rowcol=new Map();
for(const x of A){
  const a=rem(x,p),b=rem(x,q);
  if(!rowcol.has(a)) rowcol.set(a,new Map());
  assert(!rowcol.get(a).has(b));
  rowcol.get(a).set(b,x);
}
const rows=[...rowcol.keys()].sort((a,b)=>a-b);
let rectangles=0, pureGrid=0;
const gridSet=new Set(grid);
for(let i=0;i<rows.length;i++) for(let j=i+1;j<rows.length;j++){
  const r=rowcol.get(rows[i]),s=rowcol.get(rows[j]);
  const cols=[...r.keys()].filter(a=>s.has(a)).sort((a,b)=>a-b);
  for(let k=0;k<cols.length;k++) for(let l=k+1;l<cols.length;l++){
    const a=r.get(cols[k]),b=r.get(cols[l]),c=s.get(cols[l]),d=s.get(cols[k]);
    assert.equal(new Set([a,b,c,d]).size,4);
    assert.equal(a-b+c-d,0);
    assert((a-b)%p===0&&(a-d)%q===0);
    if([a,b,c,d].every(x=>gridSet.has(x))) pureGrid++;
    rectangles++;
  }
}
assert.equal(pureGrid,225);
console.log(JSON.stringify({physicalN:A.length, fixedPivot:[x0,y0], c, offsets:d, actual, markedExactRegular:allMark, distinctMarked:countDistinct, distinctUnmarked:sixSet.size, atLeastThreeWitnessesForOneLiteralOctet:sameRegular, exactBranchEveryModulus:bank.length, perModulus:receip, rectangles, pureGrid, actualRawInterval:Math.max(...A)-Math.min(...A)}));
