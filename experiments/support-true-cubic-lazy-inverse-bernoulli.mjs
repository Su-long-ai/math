import assert from "node:assert/strict";

// Finite exact checks for the actual signed lazy Bernoulli sampling identity.
// The Tao--Vu asymptotic inverse theorem and sampling union bound are not
// numerical claims. This program uses no auxiliary four-root iid stock.
const add=(A,B)=>{const C=new Map(A); for(const [t,c] of B) C.set(t,(C.get(t)||0n)+c);return C;};
const convolve=(A,B)=>{const C=new Map();for(const [s,b] of A)for(const [t,c] of B) C.set(s+t,(C.get(s+t)||0n)+b*c);return C;};
const power=(A,N)=>{let B=new Map([[0,1n]]);for(let i=0;i<N;i++) B=convolve(B,A);return B;};
const mass=A=>[...A.values()].reduce((a,b)=>a+b,0n);
const atom=(v,c)=>add(add(new Map([[0,c[0]]]),new Map([[v,c[1]]])),new Map([[-v,c[1]]]));
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,JSON.stringify({a,b}));
function fixture(name, roots,f,N,q,coins,eta) {
  const scores=roots.map(f), m=scores.length, D=Math.max(...scores)-Math.min(...scores);
  assert.ok(q>N*D,"DFT reference must not alias a nonzero return");
  const C=coins[0]+2n*coins[1];
  let anchored=0n, exhaustive=0n, totalWords=0;
  const pairFactors=new Map();
  let avgPair=new Map();
  for(const y of scores) {
    const factors=scores.map(x=>{
      const A=atom(x-y,coins);
      avgPair=add(avgPair,A);
      return A;
    });
    const averaged=factors.reduce(add,new Map());
    const polynomial=power(averaged,N);
    assert.equal(mass(polynomial),(BigInt(m)*C)**BigInt(N));
    anchored+=polynomial.get(0)||0n;
    const walk=(A,n)=>{
      if(n===0){
        ++totalWords;
        for(const c of A.values()) assert.ok(c<=(A.get(0)||0n), "zero is a largest atom");
        exhaustive+=A.get(0)||0n;
      } else for(const B of factors) walk(convolve(A,B),n-1);
    };
    walk(new Map([[0,1n]]),N);
  }
  assert.equal(totalWords,m**(N+1));
  assert.equal(exhaustive,anchored);
  assert.equal(mass(avgPair),BigInt(m*m)*C);
  const pair=power(avgPair,N).get(0)||0n;
  const common=BigInt(m*m)**BigInt(N)*C**BigInt(N);
  assert.ok(anchored*BigInt(m)**BigInt(N-1)>pair,"strict Jensen expected here");
  const anchorProbability=Number(anchored*BigInt(m)**BigInt(N-1))/Number(common),pairProbability=Number(pair)/Number(common);
  let anchorGrid=0,pairGrid=0,highCount=0,highPairGrid=0;
  for(let a=0;a<q;a++){
    const phases=scores.map(t=>2*Math.PI*((t*a)%q)/q);
    const re=phases.reduce((u,p)=>u+Math.cos(p)/m,0), im=phases.reduce((u,p)=>u+Math.sin(p)/m,0);
    const abs=Math.hypot(re,im), half=Number(coins[0])/Number(C), mu=1-half;
    const g=(half+mu*abs**2)**N;
    pairGrid+=g/q;
    let h=0;
    for(const p of phases)h+=(half+mu*(re*Math.cos(p)+im*Math.sin(p)))**N/m;
    assert.ok(h+1e-12>=g);
    anchorGrid+=h/q;
    if(abs>=1-eta){ ++highCount; highPairGrid+=g/q; }
  }
  close(anchorGrid,anchorProbability); close(pairGrid,pairProbability);
  assert.ok(highCount>1);
  const explicitLower=(highCount/q)*(Number(coins[0])/Number(C)+(1-Number(coins[0])/Number(C))*(1-eta)**2)**N;
  assert.ok(pairProbability>=highPairGrid && highPairGrid+1e-13>=explicitLower);
  const threshold=explicitLower/2;
  assert.ok(anchorProbability-threshold>=explicitLower/2-1e-13);
  console.log(JSON.stringify({name,m,N,q,words:totalWords,coins:coins.map(String),anchorProbability,pairProbability,nearUnitGrid:highCount,explicitLower,gridAliasBound:N*D}));
}
fixture("pure",[-4,-1,0,2,7],x=>x**3,4,4099,[2n,1n],1/8);
fixture("nonpure",[-9,-3,2,4,12],x=>2*x**3-3*x*x+5*x-7,3,32771,[4n,1n],1/10);
// For mu>1/2 this particular pointwise-positive proof is not licensed.
const nonpositive=atom(1,[2n,3n]);
assert.ok(nonpositive.get(1)>nonpositive.get(0));
console.log("PASS exact anchored and iid true-chord lazy normalization; finite no-alias Jensen verified");
