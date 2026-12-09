'use strict';
const assert=require('node:assert/strict');
const P=x=>x**3;
const A=Array.from({length:18},(_,i)=>i+1);
const E=A.flatMap(x=>A.filter(y=>(3*x+5*y)%7===0).map(y=>[x,y])).concat([[11,13],[3,15]]);
const pairs=Array.from(new Map(E.map(p=>[p.join(':'),p])).values());
const inc=(M,a,k=1)=>M.set(a,(M.get(a)||0)+k);

function run(u,v,eps) {
  const Q=pairs.filter(([x,y])=>P(x)+eps*P(y)!==0);
  const banks=new Map(),freq=new Map(),diff=new Map(),bd=new Map();
  for(const [x,y] of Q){const h=u*x+v*y, w=P(x)+eps*P(y);
    const rows=banks.get(h)||[];rows.push([x,y,w]);banks.set(h,rows);inc(freq,w);}
  for(const [g,p] of freq) for(const [h,q] of freq) inc(diff,g-h,p*q);
  let atMostTwo=new Map(),trueFixture=0;
  for(const rows of banks.values()) for(const [x,y,g] of rows) for(const [z,w,h] of rows) {
    const t=g-h;inc(bd,t);
    if(!t || Math.abs(u)===Math.abs(v))continue;
    const j=(x-z)/v;assert.notEqual(j,0);assert.equal(Number.isInteger(j),true);
    assert.equal(y-w,-u*j);
    // Number remainder has signed zero for a negative exact multiple; integer divisibility does not.
    assert.equal((t%j)+0,0);
    const S=3*(x+z),V=3*(y+w),norm=v*S*S-eps*u*V*V;
    assert.equal(norm,12*t/j-3*v**3*j*j+3*eps*u**3*j*j);
    if(norm===0 && eps*u*v>0 && Number.isInteger(Math.sqrt(eps*u*v))) {
      inc(atMostTwo,x+':'+y);
      if(u===1&&v===4&&eps===1&&x===11&&y===13&&z===3&&w===15){
        assert.equal(t,126);assert.equal(j,2);trueFixture++;
      }
    }
  }
  for(const e of atMostTwo.values())assert(e<=2);
  if(u===1&&v===4&&eps===1)assert.equal(trueFixture,1);
  const E4=[...diff.values()].reduce((s,v)=>s+v*v,0);
  const rhs=banks.size*[...bd].reduce((s,[t,v])=>s+v*(diff.get(t)||0),0);
  assert(E4<=rhs);  // the exact physical signed pointwise bank inequality after integration
}
for(const [u,v] of [[1,4],[-1,4],[3,2],[1,1],[1,-1]]) for(const e of [1,-1])run(u,v,e);
const H=new Set();for(const [d,h] of [[2,3],[3,2]])for(let j=1;j<=h;j++){H.add(d*j);H.add(-d*j);}
assert.equal(H.size,8);
assert.equal(A.flatMap(x=>A.filter(y=>H.has(x-y))).length,114);
console.log('PASS: actual sparse pair relations, both score signs, split wrong-sign norm t=126, exact merged step-window count.');
