'use strict';
const assert = require('node:assert/strict');
const mod = (x, q) => ((x % q) + q) % q;
const rel = (x, q) => mod(x, q) / q;
const TAU = 2 * Math.PI;
const primes = [5, 7];
const n = 125 * 343;
const d = 42881;
const p = 17;
const eta = 0.004;
const V = 0.65 * n / 5;
const dBig = BigInt(d);
const d3 = dBig ** 3n;
const qMax = 343;
let completeChecks = 0, normalizedArcs = 0, shiftSamples = 0;
for (const r of [5, 7, 11]) {
  const q = r ** 3;
  const res = Array.from({ length: q }, (_, j) => mod(j ** 3, q));
  for (let a = 1; a < q; a++) if (a % r) {
    let re = 0, im = 0;
    for (const j3 of res) {
      const phi = TAU * rel(a * j3, q);
      re += Math.cos(phi); im += Math.sin(phi);
    }
    assert.ok(Math.abs(re-r*r) < 1e-8);
    assert.ok(Math.abs(im) < 1e-8);
    completeChecks++;
  }
}
assert.ok(2 * eta * p * qMax ** 2 / n ** 3 < 1);
assert.notEqual(Number(d3 % BigInt(p)), 0);
const physicalValue = (a, q, eps, jshift) => {
  // True theta=(a/q+eps/n^3)/d^3+jshift/p.  The d^3
  // dilation is used only to evaluate the actual physical d*j roots.
  const uShift = mod(jshift * Number(d3 % BigInt(p)), p);
  const denom = p * q;
  const residues = Array.from({ length: denom }, (_, j) => mod(j ** 3, denom));
  const A = a * p + uShift * q;
  let re = 0, im = 0;
  for (let j = 1; j <= n; j++) {
    const phi = TAU * (rel(A * residues[j % denom], denom) + eps * (j / n) ** 3);
    re += Math.cos(phi); im += Math.sin(phi);
  }
  // Extra physical root 1 makes the raw alphabet primitive.
  const theta = (a / q + eps / n ** 3) / Number(d3) + jshift / p;
  return Math.hypot(re + Math.cos(TAU*theta), im + Math.sin(TAU*theta));
};
let leastHi = Infinity, greatestHi = 0, greatestShift = 0;
for (const r of primes) {
  const q = r ** 3;
  assert.equal(n % q, 0);
  assert.notEqual(d % r, 0);
  for (const a of [1, 2, q - 1]) for (const eps of [-eta, 0, eta]) {
    const hi = physicalValue(a, q, eps, 0);
    leastHi = Math.min(leastHi, hi);
    greatestHi = Math.max(greatestHi, hi);
    assert.ok(hi >= V && hi < 2 * V);
    normalizedArcs++;
    for (let jshift = 1; jshift < p; jshift++) {
      const other = physicalValue(a, q, eps, jshift);
      greatestShift = Math.max(greatestShift, other);
      assert.ok(other < V);
      shiftSamples++;
    }
  }
}
// Separate strict proper same-p and same-r^3 fixture in the exact same
// integer alphabet and physical dyad. This finite fixture only tests
// macroscopically separated chords, not the narrower [1/4,3/4] proof sectors.
const r = 5, scale = BigInt(r*p), raw = [5,56,35,41,33,36,20,22];
const trueX = raw.map(x => BigInt(x)*scale*dBig);
assert.equal(new Set(trueX).size, 8);
for (const x of trueX) assert.ok(x/dBig >= 1n && x/dBig <= BigInt(n));
const sides = [1,1,-1,-1,-1,-1,1,1];
const scores = trueX.map(x => x ** 3n);
const signed = scores.map((v,i) => v*BigInt(sides[i]));
assert.equal(signed.reduce((a,b)=>a+b,0n), 0n);
for (let mask = 1; mask < 255; mask++) {
  let sum = 0n;
  for (let i = 0; i < 8; i++) if (mask & (1<<i)) sum += signed[i];
  assert.notEqual(sum, 0n, 'proper average must not have an exact signed subsum');
}
const b1=scores[0]+scores[1], b3=scores[2]+scores[3];
const b4=scores[4]+scores[5], b2=scores[6]+scores[7];
assert.equal(b1+b2,b3+b4);
const c = b1-b3, k = b3-b2;
assert.equal(c,b4-b2);
for (const h of [c,k]) {
  assert.notEqual(h,0n);
  assert.equal(h % (BigInt(p*r**3)*d3),0n);
}
const lowerGap = trueX.reduce((a,x,i)=> (i%2===0) ? a : (x-trueX[i-1] < a ? x-trueX[i-1] : a), BigInt(n)*dBig);
assert.ok(lowerGap >= BigInt(n)*dBig/300n);
let coeffChecks=0;
const coeff = (physicalH) => {
  assert.equal(physicalH % d3, 0n);
  const h = physicalH / d3;
  let numerator=0, norm=0, bruteRe=0, bruteIm=0;
  for (const r of primes) {
    const q=r**3, hh=Number((h % BigInt(q) + BigInt(q)) % BigInt(q));
    numerator += (hh===0 ? q : 0)-(hh%(r*r)===0 ? r*r : 0);
    norm += q-r*r;
    for (let a = 1; a < q; a++) if(a%r) {
      const v=TAU*rel(a*hh,q); bruteRe+=Math.cos(v); bruteIm+=Math.sin(v);
    }
  }
  assert.ok(Math.abs(numerator-bruteRe)<1e-8);
  assert.ok(Math.abs(bruteIm)<1e-8);
  const x=TAU*eta*Number(h)/n**3, sinc=x===0?1:Math.sin(x)/x;
  coeffChecks++;
  return sinc*numerator/norm;
};
// The same eight physical roots also have simultaneous exact depth one
// at a genuinely different old prime. Sample e=1,2,3 shifts of the same
// high arc points, without asserting a finite all-angle theorem.
const pShallow=29n;
for(const h of [c,k]) {
  assert.equal(h % pShallow,0n);
  assert.notEqual(h % (pShallow*pShallow),0n);
}
let depthSamples=0, greatestDepth=0;
for(const r of primes) for(const power of [1,2,3]) {
  const denomP=pShallow**BigInt(power), b=r**3;
  const numP=Number(denomP), q=b*numP;
  for(const jshift of [1,2,numP-1]) {
    const a=1, uShift=Number((BigInt(jshift)*d3) % denomP);
    const A=a*numP+uShift*b;
    let re=0,im=0;
    for(let j=1;j<=n;j++) {
      const j3=(j**3)%q; // j^3<2^53, and A*j3 remains <2^53.
      const phi=TAU*(rel(A*j3,q)+eta*(j/n)**3);
      re+=Math.cos(phi); im+=Math.sin(phi);
    }
    const theta=(a/b+eta/n**3)/Number(d3)+jshift/numP;
    const abs=Math.hypot(re+Math.cos(TAU*theta),im+Math.sin(TAU*theta));
    assert.ok(abs<V);
    greatestDepth=Math.max(greatestDepth,abs);
    depthSamples++;
  }
}
// Above the separation threshold, the very same two true arc families
// meet at a nonprincipal physical p^8 rotation. The exact inverse and the
// shifted-centre identity are checked as integers, not as float differences.
const invBig=(x,m)=>{
  let [a,b,m1,m2]=[x,m,1n,0n];
  while(b!==0n){const q=a/b;[a,b,m1,m2]=[b,a-q*b,m2,m1-q*m2];}
  assert.equal(a,1n);
  return (m1%m+m)%m;
};
const A1=125n,A2=343n,D=A1*A2,B=pShallow**8n;
const v=invBig(B,D), b=v*invBig(A2,A1)%A1;
const cArc=((-v*invBig(A1,A2))%A2+A2)%A2;
const rawV=b*A2-cArc*A1;
assert.equal((rawV*B-1n)%D,0n);
const a0=((rawV*B-1n)/D %B+B)%B;
const physicalA=a0*invBig(d3,B)%B;
assert.equal((d3*physicalA-a0)%B,0n);
assert.notEqual(physicalA%pShallow,0n);
assert.notEqual(b%5n,0n);
assert.notEqual(cArc%7n,0n);
const halfOffset=Number(BigInt(n)**3n)/Number(2n*B*D);
assert.ok(halfOffset < eta);
const highLater=physicalValue(Number(b),Number(A1),-halfOffset,0);
const highBefore=physicalValue(Number(cArc),Number(A2),halfOffset,0);
for(const x of [highLater,highBefore]) assert.ok(x>=V+2 && x<2*V-2);
const cC=coeff(c), cK=coeff(k);
assert.ok(cC>0 && cK>0);
assert.ok(coeff(25n*d3)<0 && Math.abs(coeff(7n*d3))<1e-12 && coeff(0n)===1);
console.log(JSON.stringify({n,d,p,V,completeChecks,normalizedArcs,shiftSamples,leastHi,greatestHi,greatestShift,
  signedProperSubsets:254,raw:raw.map(x=>String(BigInt(x)*scale*dBig)),c:String(c),k:String(k),cC,cK,
  coeffChecks, depthSamples,greatestDepth,pShallow:Number(pShallow),aboveThreshold:{B:String(B),physicalA:String(physicalA),highBefore,highLater},lowerGap:String(lowerGap)}));
console.log('PASS literal power-midband, unit-shift samples, and proper native signed two-reading coincidence');
