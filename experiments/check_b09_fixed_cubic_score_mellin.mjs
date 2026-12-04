// Run: node experiments/check_b09_fixed_cubic_score_mellin.mjs
import assert from 'node:assert/strict';

let equal=0, unequal=0, competitors=0, fibreTests=0, knownNonsplit=0;
const primes=[5,7,11,13,17,19,23,29,31,37,43], alphas=[-8,-3,-1,0,1,5,11];
let maxFibre=0,maxExceptions=0,equalScoreRationalChecks=0,nonTranslationZeroSamples=0;
for (const p of primes) {
  const md=x=>(x%p+p)%p;
  const pow=(x,n)=>{let r=1; for(;n;n>>=1,x=md(x*x)) if(n&1)r=md(r*x);return r;};
  for (const kappa of alphas) {
    const q=(x,y)=>md(x*x+x*y+y*y+kappa);
    const f=x=>md(x*x*x+kappa*x), df=x=>md(3*x*x+kappa);
    const R=Array.from({length:p},(_,x)=>x);
    const pre=Array.from({length:p},()=>[]), C=Array.from({length:p},()=>[]);
    for(const x of R){pre[f(x)].push(x);for(const y of R) C[md(f(x)-f(y))].push([x,y]);}
    const B=(x,y,z,w)=>md((z-x)*q(w,y)-(w-y)*q(z,x));
    const N=(x,y,z,w)=>md((x-y)*q(z,w)-(z-w)*q(x,y));
    for(let T=1;T<p;++T) for(const [X,Y] of C[T]) {
      // Check the rationally cancelled same-score expression, including some
      // live-denominator zeroes on the opposite-gap correspondence.
      for(const [z,w] of C[T]){
        const J=md(X-Y), h0=md(z-w), sd=md(z+w-X-Y);
        const bb=B(X,Y,z,w), dx=md(z-X),dy=md(w-Y),v=md(f(z)-f(X));
        if(bb&&sd&&dx&&dy&&v){
          assert.equal(md(N(X,Y,z,w)*v*J*h0*sd),md(-T*(J+h0)*dx*dy*bb));
          ++equalScoreRationalChecks;
          if(md(J+h0)===0 && (df(z)||df(w))) ++nonTranslationZeroSamples;
        }
      }
      for(let S=1;S<p;++S) {
        if((X+7*Y+11*S+13*T)%5===0) {
          const h=new Map();
          for(const [z,w] of C[S]){
            const bb=B(X,Y,z,w), nn=N(X,Y,z,w), rr=md(f(z)-f(X));
            if(bb===0||nn===0||rr===0)continue;
            const t=md(nn*rr*pow(md(T*bb),p-2)); h.set(t,(h.get(t)??0)+1);
          }
          for(const v of h.values()){assert(v<=15); maxFibre=Math.max(maxFibre,v);}
          ++fibreTests;
        }
        if(df(X)===0||md(3*X*X+4*kappa)===0 || S===T&&df(Y)===0)continue;
        let selectedW;
        if(S===T) selectedW=[Y];
        else {
          const mu=md(f(X)-S);
          if(R.some(x=>df(x)===0&&f(x)===mu))continue;
          selectedW=pre[mu];  
          if(selectedW.length!==3){++knownNonsplit;continue;}
        }
        const A=R.filter(z=>q(z,X)===0);
        if(A.length!==2){++knownNonsplit;continue;}
        const choice=A.flatMap(z=>selectedW.map(w=>[z,w])).find(([z,w])=>N(X,Y,z,w)!==0);
        assert(choice,JSON.stringify({p,kappa,T,S,X,Y}));
        const [z,w]=choice;
        assert(z!==X&&z!==w&&df(z)!==0&&df(w)!==0);
        assert.equal(f(z),f(X));
        assert.equal(md(f(z)-f(w)),S);
        assert.notEqual(B(X,Y,z,w),0);
        assert.notEqual(N(X,Y,z,w),0);
        assert.equal(B(X,Y,z,w),md((z-X)*q(w,Y)));
        if(S===T)++equal;else++unequal;
        for(const TT of new Set([T,1+md(T+S+2)%(p-1)])) {
          let exceptions=0;
          for(const [xu,yu] of C[TT]){
            if(f(xu)===f(z)||B(xu,yu,z,w)===0||N(xu,yu,z,w)===0)++exceptions;
            else {
              assert(md(N(xu,yu,z,w)*md(f(z)-f(xu)))!==0);
              assert.notEqual(B(xu,yu,z,w),0);
            }
            ++competitors;
          }
          assert(exceptions<=22);
          maxExceptions=Math.max(maxExceptions,exceptions);
        }
      }
    }
  }
}
assert(equal>500&&unequal>500&&knownNonsplit>500&&nonTranslationZeroSamples>500);
console.log({equal,unequal,explicitGeometricWitnessChecks:equal+unequal,
  nonsplitDeferredToBoundaryProof:knownNonsplit,competitors,fibreTests,maxExceptions,maxFibre,equalScoreRationalChecks,nonTranslationZeroSamples});

// Source/receiver identity with genuine old paired prefix starts plus additional weights
// on different residue classes, including the last (third-color) class.
for(const p of [17,31,2281]) {
  const md=x=>(x%p+p)%p;
  let b=md(-24192)||1;
  const colors=new Map;for(let z=0;z<p;++z)colors.set(md(z*b),z===p-1?2:z%2);
  for(let z=0;z<p;++z)assert.notEqual(colors.get(z),colors.get(md(z+b)));
  const atoms=[[-28816,1.4],[44176,0.75],[-10,-0.6],[3*p-10,0.005],[-b,1]];
  const weights=new Map;
  for(const [d,w] of atoms){const r=md(d);weights.set(r,(weights.get(r)??0)+w);}
  let rhs=0;
  for(let e=0;e<3;++e) for(let xi=1;xi<p;++xi){
    let re=0,im=0;
    for(const [r,v] of weights)if(colors.get(r)===e){
      const angle=2*Math.PI*md(xi*r)/p;re+=v*Math.cos(angle);im+=v*Math.sin(angle);
    }
    rhs+=(2-2*Math.cos(2*Math.PI*md(xi*b)/p))*(re*re+im*im)/(2*p);
  }
  const lhs=[...weights.values()].reduce((s,t)=>s+t*t,0);
  assert(Math.abs(lhs-rhs)<1e-10);
}
console.log('PASS: boundary order witnesses, score-slice competitor bounds, native three-color identity.');
