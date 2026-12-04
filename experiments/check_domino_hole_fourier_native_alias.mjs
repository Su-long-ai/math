// Run with: node experiments/check_domino_hole_fourier_native_alias.mjs
import assert from 'node:assert/strict';

const f = x => x*x*x - 3*x;
const p = 2281, mod = x => ((x % p) + p) % p;
for (let i=2; i*i<=p; ++i) assert.notEqual(p % i, 0);
const X = [3,21,26], rootsExtra = [4429,5404];
const rows = [
  { t:-53100, Y:[29,5,42], w:[[47,51],[39,46],[12,40],[87,90],[34,33],[37,31]] },
  { t: 19892, Y:[29,5,10], w:[[38,22],[56,52],[32,28],[14,6], [34,33],[37,31]] },
];
const leavesLeak = [2,7,8,18,19,25,43,49,50,54];
const cells = [[0,0],[1,0],[1,1],[2,1],[2,2],[0,2]];
const holes = [[0,1],[2,0],[1,2]];
const priv = rows.flatMap(row => row.w.slice(0,4).flat());
const ambient = [...new Set([...X,...rows.flatMap(row => [...row.Y,...row.w.flat()]),...rootsExtra,...leavesLeak])];
const bank = [...priv,3,21,...rootsExtra];
assert.equal(new Set(priv).size,16);
assert.equal(new Set(bank).size,bank.length);
for (const F of [x=>x,f])
  assert.equal(new Set(bank.flatMap(x=>[mod(F(x)),mod(-F(x))])).size,2*bank.length);
function differenceSet(A) {
  const R = new Map();
  for(const x of A) for(const y of A) if (x!==y) {
    const s=f(x)-f(y); R.set(s,(R.get(s)??0)+1);
  }
  return R;
}
const ambientR=differenceSet(ambient);
const [a,b,c]=[-9180,-24192,-8300], delta=72992;
const starts = [];
for (const row of rows) {
  const full=[...X,...row.Y,...row.w.flat()];
  assert.equal(new Set(full).size,18);
  const at = (i,j) => row.t-f(X[i])+f(row.Y[j]);
  const d=cells.map(([i,j],k)=>{
    const [u,v]=row.w[k], s=at(i,j);
    assert(s && ambientR.has(s)); assert.equal(f(u)-f(v),s);
    return s;
  });
  assert.deepEqual(d.slice(1,4).map((s,k)=>s-d[k]),[a,b,c]);
  assert.equal(at(0,1),d[0]+b);
  assert.equal(at(2,0),d[0]+a+c);
  for (const [i,j] of holes) assert(at(i,j) && !ambientR.has(at(i,j)));
  starts.push(d[0]);
}
assert.deepEqual(starts,[-28816,44176]);
assert.equal(starts[1]-starts[0],delta);
assert.equal(delta,32*p);

function fold(W) {
  const fill=new Map();
  for (const [d,v] of W) fill.set(mod(d),(fill.get(mod(d))??0)+v);
  return fill;
}
function dif(W,e) {
  const D=new Map(W);
  for (const [d,v] of W) D.set(d-e,(D.get(d-e)??0)-v);
  return D;
}
const val=(V,s)=>V.get(s)??0;
const corr=(W,h)=>[...W].reduce((t,[d,v])=>t+v*val(W,d+h),0);

for(const A of [ambient,bank]) {
  const r=differenceSet(A), W=new Map();
  for (const [d,n] of r) if (r.has(d+a)) W.set(d,n*r.get(d+a));
  const D=dif(W,b), DD=dif(D,c);
  for (const d of starts) {
    assert.equal(val(W,d),1);
    assert.equal(val(W,d+b),0);
    assert.equal(val(W,d+c),0);
    assert.equal(val(D,d),1);
    assert.equal(val(DD,d),1+val(W,d+b+c));
    assert.equal(mod(d),837);
    assert.equal(mod(d+b),1736);
  }
  assert.deepEqual([...W].filter(([s])=>mod(s)===1736).sort((x,y)=>x[0]-y[0]),
    [[-157814153854,1],[86879432284,1]]);
  const R=fold(W), FR=fold(D);
  assert.equal(val(R,837),2);
  assert.equal(val(R,1736),2);
  assert.equal(val(FR,837),0);
  assert.equal(val(D,starts[0])*val(D,starts[1]),1);

  const coat = s=>corr(W,s);
  if(A===ambient) {
    assert.deepEqual([delta,delta+b,delta-b,delta+c,delta-c,delta+b+c,delta+b-c,delta-b+c,delta-b-c].map(coat),
       [4,8,2,0,2,4,0,0,0]);
    assert.equal(corr(D,delta),-2);
    assert.equal(corr(DD,delta),-4);
    assert.equal(val(DD,starts[0])*val(DD,starts[1]),1);
  }
  for (const s of [0,delta,-delta,b,c,b+c,12,3*p]) {
    assert.equal(corr(D,s),2*coat(s)-coat(s+b)-coat(s-b));
    let rhs=4*coat(s);
    for(const e of [b,-b,c,-c]) rhs-=2*coat(s+e);
    for(const x of [-1,1]) for(const y of [-1,1]) rhs+=coat(s+x*b+y*c);
    assert.equal(corr(DD,s),rhs);
  }
  const Aij=[[0,3],[7,0]];
  for(const Z of [D,DD]) {
    let tagged=0;
    for(let i=0;i<2;++i) for(let j=0;j<2;++j)
      tagged+=val(Z,starts[i])*(Aij[i][j]/(val(Z,starts[i])*val(Z,starts[j])))*val(Z,starts[j]);
    assert.equal(tagged,10);
  }
}
console.log('PASS: genuine two private induced C6, 16 distinct witness roots, native p|Delta, both exact-score covariance expansions, exact fold alias in clean bank and full support.');
