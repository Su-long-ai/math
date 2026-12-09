'use strict';

const assert = require('node:assert/strict');
const B = BigInt;
const abs = (x) => x < 0n ? -x : x;
const gcd = (x, y) => y === 0n ? abs(x) : gcd(y, x % y);
const sigma = [1n, -1n, -1n, 1n];
const f = (x, k = 0n) => x ** 3n + k * x;
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0n);
const sum = a => a.reduce((s, x) => s + x, 0n);
const scaled = (r, k = 0n) => r.map((x, i) => sigma[i] * f(x, k));
const tail = (lo, hi) => Array.from({length: hi - lo + 1}, (_, i) => B(lo + i));
const div = (x, y) => y !== 0n && x % y === 0n;
const det = ([[a,b,c],[d,e,f],[g,h,i]]) => a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);

{
  const a = 2n, b = 5n, x = 2n, y = 3n, K = a*a*b, U = a*x;
  const rhs = a*x**3n + b*y**3n;
  assert.equal(det([[U,0n,K*y],[y,U,0n],[0n,y,U]]), a*a*rhs);
  assert.equal(a*a*rhs, 604n);
  const u = 2n*x, v = 3n*y, t = 8n*x**3n + 27n*y**3n;
  assert.equal((u+v)*(u*u-u*v+v*v), t);
  assert.equal(t, 793n);
  console.log('PASS: exact irreducible cubic multiplication norm and reducible binary factorization');
}

{
  const R1 = [2n,30n,40n,21n], R2 = [2n,42n,51n,50n];
  const A = scaled(R1), B0 = scaled(R2), C = sum(A);
  assert.equal(sum(B0), C);
  assert.equal(new Set([...R1, ...R2]).size, 7);
  const q = A.slice(1), w = B0.slice(1).map((z, i) => z - q[i]);
  assert.equal(sum(w), 0n);
  assert(w.every(d => d !== 0n));
  const pair = (i, j) => [-w[j], w[i], w[i]*q[j]-w[j]*q[i]];
  const pairs = [[0,1],[0,2],[1,2]];
  const content = w.reduce(gcd,0n), primitive = w.map(x=>x/content);
  assert.equal(primitive.reduce(gcd,0n),1n);
  assert(pairs.every(([i,j])=>gcd(primitive[i],primitive[j])===1n));
  const [i, j] = pairs.find(([j,k]) => pair(j,k)[2] !== 0n);
  const [u,v,d] = pair(i,j);
  assert(u !== 0n && v !== 0n && d !== 0n);
  const c = [w[1]-w[2],w[2]-w[0],w[0]-w[1]];
  const prediction = dot(c, q);
  assert.equal(dot(c, B0.slice(1)), prediction);
  const trueLine = p => pairs.every(([i,j]) => {
    const [u,v,d] = pair(i,j);
    return u*p[i]+v*p[j] === d;
  });
  let checks = 0, onLine = 0;
  const roots = [...new Set([...R1, ...R2, ...tail(1,10)])];
  for (const x of roots) for (const y of roots) for (const z of roots) {
    const p = [-f(x),-f(y),f(z)];
    if (sum(p) !== C-A[0]) continue;
    if (new Set([R1[0],x,y,z]).size !== 4) continue;
    checks++;
    const selected = dot(c,p) === prediction;
    assert.equal(selected,trueLine(p));
    if (selected) {
      assert.equal(u*p[i]+v*p[j],d);
      assert(p.every((a,j)=>div(a-q[j],primitive[j])));
      onLine++;
    }
  }
  assert(checks >= 2 && onLine >= 2);
  const homogeneous = [[2n,3n,-5n],[4n,6n,-10n]];
  assert(homogeneous.every(v => sum(v) === 0n));
  assert.equal(det([[1n,1n,1n],homogeneous[0],homogeneous[1]]),0n);
  console.log('PASS: two proper pure quadruples on the same source-and-observed-head affine line; nonzero projected intercept; zero-plane criterion separate');
}

{
  const k0 = 29n, R = [2n,3n,5n,11n], X = scaled(R,k0), C = sum(X);
  const AP = [0n,1n,2n,7n], target = dot(AP,X), duplicate = [0n,4n,4n,7n];
  const H = dot(duplicate,X), F = X[3];
  assert.equal(AP[0]+AP[2],2n*AP[1]);
  const delta = target - AP[1]*C - (AP[3]-AP[1])*F;
  assert.equal(delta,X[2]-X[0]);
  assert.notEqual(delta,0n);
  const readSingleton = (H - duplicate[1]*C - (duplicate[0]-duplicate[1])*X[0])/(duplicate[3]-duplicate[1]);
  assert.equal(readSingleton,X[3]);
  let apCandidates = 0, repeatCandidates = 0;
  const roots = tail(1,12);
  for (const a of roots) for (const b of roots) for (const c of roots) for (const d of roots) {
    if (new Set([a,b,c,d]).size !== 4) continue;
    const Y = scaled([a,b,c,d],k0);
    if (sum(Y)!==C) continue;
    if (d===R[3] && dot(AP,Y)===target) {
      assert.equal(Y[2]-Y[0],delta); apCandidates++;
    }
    if (a===R[0] && dot(duplicate,Y)===H) {
      assert.equal(Y[3],readSingleton);
      assert.equal(Y[1]+Y[2], C-Y[0]-Y[3]); repeatCandidates++;
    }
  }
  assert(apCandidates>0 && repeatCandidates>0);
  assert.equal(f(2n,k0)+f(3n,k0),f(4n,k0));
  console.log('PASS: nonpure repeated slopes and four distinct normalized slopes with AP; adaptive last three after one true head');
}

{
  const g = 1n, u = 2n, v = 3n, k = 29n, a = 19n, b = -11n;
  const P = a*u**3n+b*v**3n, Q=a*u+b*v;
  assert.equal(a*f(g*u,k)+b*f(g*v,k),0n);
  assert.equal(g*g*P,-k*Q);
  assert(div(k*b*(b*b-a*a)*v**3n,P));
  assert(div(k*a*(a*a-b*b)*u**3n,P));
  assert(div(k*a*b*(a*a-b*b),P));
  console.log('PASS: nonpure homogeneous mixed slope zero paid by a nonzero fixed divisor');
}

{
  const k = -3n, s = 1n, t = 1n, a = 5n, b = -1n, x = 2n, y = 3n, eps = t/s;
  assert.equal(3n*s*s,-k);
  const D = a*f(s,k)+b*f(t,k);
  assert(D!==0n && x!==y);
  assert.equal(a*f(x,k)+b*f(y,k),D);
  const g=gcd(x-s,y-t),u=(x-s)/g,v=(y-t)/g,G=3n*s;
  const P=a*u**3n+b*v**3n,Q2=3n*a*s*u*u+3n*b*t*v*v;
  assert.equal(g*P,-Q2);
  assert(div(G*b*b*(a+eps*b)*v**6n,P));
  assert(div(G*a*a*(b+eps*a)*u**6n,P));
  assert(div(G*a*a*b*b*(a+eps*b),P));
  console.log('PASS: genuine smooth-tail roots on a rational singular nonpure mixed cubic, with explicit divisor');
}

{
  const k=7n,a=3n,b=-2n,x=120n,y=300n,M=400n;
  const D=a*f(x,k)+b*f(y,k),g=gcd(x,y),u=x/g,v=y/g,P=a*u**3n+b*v**3n;
  assert(D!==0n && div(D,g));
  assert(g**3n>=2n*abs(k)*(abs(a)+abs(b))*M);
  assert(abs(P*g**3n-D)<=abs(k)*(abs(a)+abs(b))*M);
  console.log('PASS: nonzero nonpure mixed RHS, high common divisor and exact nearest-integer pure reduction');
}

{
  const valuation = (a,p) => {
    assert(a!==0n);
    let e=0;
    while (a%p===0n) {a/=p;e++;}
    return e;
  };
  const disc = (b,k,D) => -4n*b**4n*k**3n-27n*b*b*D*D;
  const covers = (p,k,b,c,D) => {
    const d = disc(b,c,D), m = p**B(k);
    let ex = Math.ceil(k/3), regular = false;
    if (d!==0n) {
      const v=valuation(d,p);
      if (k>2*v) {ex=Math.max(ex,k-v);regular=v>0;}
    }
    const R=p**B(ex), seen = new Set();
    for (let y=0n;y<m;y++) if ((b*f(y,c)-D)%m===0n) seen.add(y%R);
    assert(seen.size<=3);
    return {ex, regular, seen};
  };
  const deep = covers(5n,5,1n,-3n,73n);
  assert(deep.regular && deep.ex===3 && deep.seen.size===3);
  const singular = covers(5n,6,1n,0n,0n);
  assert.equal(singular.ex,2); assert.equal(singular.seen.size,1);
  for (const p of [2n,3n,5n,7n]) for (let e=1;e<=5;e++) {
    for (const D of [0n,1n,2n,73n,112n]) covers(p,e,1n,29n,D);
  }
  const a=5n**5n,k=-3n,x0=17n,y0=15n,D=a*f(x0,k)+f(y0,k);
  const gate=covers(5n,5,1n,k,D);
  assert(gate.ex===5);
  let trueSolutions=0;
  for (const y of tail(1,100)) {
    if (gate.seen.has(y%a)) for (const x of tail(1,100)) {
      if (a*f(x,k)+f(y,k)===D) trueSolutions++;
    }
  }
  assert(trueSolutions>0 && trueSolutions<=3);
  console.log('PASS: prime-power cubic covering, discriminant-sharpened bad-prime lifts, primitive-direction moduli and a smooth nonpure gate');
}
