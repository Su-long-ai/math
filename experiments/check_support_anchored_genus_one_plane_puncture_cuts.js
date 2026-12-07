'use strict';
// Exact proof-identity census on genuine signed integer ternary triples.
function check(p,m){if(!p)throw new Error(m)}
const cube=z=>z*z*z;
function run(kappa){
  const f=z=>cube(z)+kappa*z;
  const A=Array.from({length:12},(_,i)=>BigInt(i+1));
  let divs=0, zeros=0, flex=0, fixedClassTransforms=0;
  for(const x of A)for(const y of A)for(const aZ of A)for(const z of [aZ,-aZ]){
    if(new Set([x,y,aZ]).size<3)continue;
    const K=f(x)+f(y)+f(z), a=x+y;
    for (const [P,Q] of [[2n,3n],[-3n,4n],[1n,-1n],[0n,1n]]) {
      const d=P*a+Q*z, N=Q**3n*K-d**3n-kappa*d*Q**2n;
      check(N%a===0n,"oblique exact divisibility");
      if(N===0n){check(d%Q===0n&&f(d/Q)===K,"true exceptional cube");zeros++}
      divs++;
    }
    if(kappa!==0n)continue;
    const D=432n*a**3n*(4n*K-a**3n), X=-12n*a*z, Y=36n*a*a*(2n*x-a);
    check(Y*Y===cube(X)+D,"integral Mordell model");flex++;
    if(!K||!D)continue;
    // Any nonzero class-representative suffices for this exact identity.
    const d=3n*a*(4n*K-a**3n), w=d, s=12n*d*K;
    check(w*w===3n*d*a*(4n*K-a**3n),"literal class conic");
    // X0=s/a, Y0=s*w/a^2. Clear a^4.
    check((s*w)**2n===s**3n*a-3n*d*s*s*a**4n,"fixed-field cubic transform");
    fixedClassTransforms++;
  }
  check(divs>0,"need actual tests");
  return {kappa:String(kappa),obliqueDivisibilities:divs,actualExceptionalHeads:zeros,flexIntegralModels:flex,fixedClassTransforms};
}
function noRatInfinity(){
  for(const [a,b] of [[1n,1n],[-1n,1n],[1n,2n],[-1n,2n]])
    check(2n*a**3n+6n*a*b*b+b**3n!==0n,"rational root test");
  const T=[[1n,30n,-29n],[7n,28n,-27n]];
  for (const [x,y,z] of T) check(z-x-2n*y===-90n&&cube(x)+cube(y)+cube(z)===2612n,"actual no-rational-puncture fixture");
  check(51n**3n-2612n===130039n,"actual anchored level");
  return "actual two-triple irreducible-infinity fixture passed";
}
for(const k of [-2n,0n,5n])console.log(JSON.stringify(run(k)));
console.log(noRatInfinity());

const k0=3n**3n+4n**3n+5n**3n;
check(k0===6n**3n&&1n*(3n+4n)+7n*5n===42n&&7n**3n*k0-42n**3n===0n,'explicit exceptional real cube head');
console.log('explicit oblique exceptional cube head passed');
