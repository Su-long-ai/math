'use strict';
const assert=require('node:assert/strict');
const cub=x=>x*x*x;
const mod=(x,m)=>(x%m+m)%m;
function row([a,b,x,y]) {
  const [A,B,X,Y]=[a,b,x,y].map(cub);
  return {G:A-B,K:A+B,t:A-B-X+Y,s:A+B-X-Y,r:A-X,d:B-Y,minus:a-b-x+y,plus:a+b-x-y};
}
function isolated(A,R,p) {
  const key=x=>{const z=mod(x,p);return z<p-z?z:p-z;};
  return R.every(x=>key(x)!==0n&&key(cub(x))!==0n&&
    A.every(y=>x===y||(key(x)!==key(y)&&key(cub(x))!==key(cub(y)))));
}
function check() {
  const A=Array.from({length:55},(_,i)=>BigInt(i+1));
  const E=[2n,3n,5n,19n],F=[1n,13n,17n,24n],e=row(E),f=row(F);
  const [p,p1,Q,l,R1,R2]=[6949n,149n,137n,5n,7n,103n];
  assert.equal(new Set([...E,...F]).size,8);
  assert.equal(new Set([p,p1,Q,l,R1,R2]).size,6);
  assert(isolated(A,E,p)&&isolated(A,F,p1)&&isolated(A,[...E,...F],Q));
  assert.equal(e.t,f.t); assert.equal(e.t,6715n);
  assert(e.s!==0n&&f.s!==0n&&e.r!==f.r&&e.G!==f.G&&e.K!==f.K);
  assert.equal(e.s%p,0n);assert.equal(f.s%p1,0n);
  assert.notEqual(e.t%p,0n);assert.notEqual(e.t%p1,0n);
  assert.equal(e.t%l,0n);assert.equal((e.r-f.r)%Q,0n);
  assert.equal((e.G-f.G)%R1,0n);assert.equal((e.K-f.K)%R2,0n);
  const differences=new Set(A.flatMap(x=>A.filter(y=>x!==y).map(y=>cub(x)-cub(y))));
  for(const [d,v,P,W] of [[e.d,-e.r,p,f.d],[f.r,-f.d,p1,e.r]]) {
    const exact=[...differences].filter(s=>mod(s-v,P)===0n&&mod(s-W,Q)===0n);
    assert.deepEqual(exact,[d]);
  }
  assert.equal(e.r-e.d,f.r-f.d);
  // Distinct physical ordinary-sum/gap-zero examples, retaining nonzero cubic score.
  for(const X of [[1n,4n,2n,3n],[2n,1n,4n,3n]]) {
    const [a,b,x,y]=X,{t,minus,plus}=row(X);
    if(plus===0n) {
      let s=a-x;
      assert.equal(4n*t/s,3n*((a+x)**2n+(b+y)**2n)+2n*s*s);
    } else {
      assert.equal(minus,0n);assert.equal(t,3n*(a-b)*(a-x)*(b+x));
    }
  }
  console.log('physical three-superlinear CRT looked up from diagonal crossed scores, plus two transverse axes');
}
check();
