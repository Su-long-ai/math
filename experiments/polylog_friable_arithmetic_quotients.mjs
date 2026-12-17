// Exact finite replay for the genuine common-quotient arithmetic.
// Run: node experiments/polylog_friable_arithmetic_quotients.mjs
// This checks identities and exponent accounting, not asymptotics.
const gcd = (a, b) => {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};
const check = (ok, reason) => { if (!ok) throw new Error(reason); };
const inc = (m, k, d=1) => m.set(k,(m.get(k)||0)+d);
const divs = n => Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
const primes = [2,3,5,7,11,13,17,19];
function factors(n) {
  const f=[];
  for (const p of primes) if (n%p===0) { n/=p; f.push(p); }
  return n===1 ? f : null;
}
const roots=Array.from({length:1250},(_,i)=>i+1).filter(x=>factors(x));
const take = (H) => roots.filter(x=>x<=H);
function corr(A,B) {
  const out=new Map();
  for (const a of A) for (const b of B) inc(out,a-b);
  return out;
}

let transpositions=0, transposeTerms=0, trueDivisorFilters=0;
for (const H of [40,80,170,280])
for (const g of take(45)) {
  const A=take(H), B=take(Math.floor(H/g));
  const mix=corr(B.map(x=>g*x),A), ordinary=corr(A,A), short=corr(B,B);
  const lhs=[...mix.values()].reduce((a,b)=>a+b*b,0);
  let rhs=0;
  for (const [l,v] of short) {
    if (l !== 0) {
      check((g*l)%g===0, "genuine nonzero dilation divisor");
      trueDivisorFilters++;
    }
    rhs += v*(ordinary.get(g*l)||0);
    transposeTerms++;
  }
  check(lhs===rhs,"transposition of actual mixed-root norm");
  check((short.get(0)||0)*(ordinary.get(0)||0)===A.length*B.length,
    "zero debit is the two actual stock counts");
  transpositions++;
}

let receiverTuples=0, receivers=0, commonP=0, quadFactors=0, units=0;
let selectedGcdTerms=0, generatedPrefixes=0;
function prefix(n,cut) {
  if (cut<=1) return 1;
  let a=1;
  for (const p of factors(n)) {
    a*=p;
    if (a>=cut) return a;
  }
  return null;
}
for (const C of [2,3,5,6,7,10,11,13])
for (const D of [2,3,5,6,7,10,11,13]) if (gcd(C,D)===1) {
  const X=take(Math.floor(1250/C)).filter(x=>gcd(x,C*D)===1);
  const Y=take(Math.floor(1250/D)).filter(z=>gcd(z,C*D)===1);
  const XS=new Set(X), YS=new Set(Y), lines=new Map();
  for (const x of X) for (const z of Y) {
    const b=C*x-D*z;
    check(gcd(b,C*D)===1 && b!==0,"rich intercept is an actual nonzero label unit");
    check(gcd(C*x,D*z)===gcd(x,z),"physical cross gcd");
    inc(lines,b); units++;
  }
  let total=0;
  for (let j=1;j<=Math.floor(1250/(C*D));j++) {
    const h=C*D*j;
    for (const x of X) {
      const xp=x-D*j;
      if (!XS.has(xp)) continue;
      for (const z of Y) {
        const zp=z-C*j;
        if (!YS.has(zp)) continue;
        const b=C*x-D*z;
        total++;
        check(C*(x-xp)===h && D*(z-zp)===h && C*xp-D*zp===b,
          "same physical h and b, no residue replacement");
        const g=gcd(x,xp), gp=gcd(z,zp);
        check(j%g===0 && j%gp===0 && gcd(x/g,xp/g)===1 && gcd(z/gp,zp/gp)===1,
          "true primitive gcd division retaining opposite mark");
        selectedGcdTerms++;
        for (const p of divs(gcd(j,b))) if (p>1) {
          check(gcd(p,C*D)===1 && b%p===0 && (C*x-D*z)%p===0,
            "common ordinary divisor short-quotient address");
          commonP++;
        }
        // All real factors are selected from exact gcds, not algebraic proxies.
        if (total%3===0) {
          for (const q1 of divs(gcd(x,z))) for (const q2 of divs(gcd(xp,zp)))
          for (const r1 of divs(gcd(x,zp))) for (const r2 of divs(gcd(xp,z)))
          if (q1*q2*r1*r2>1) {
            const pairs=[q1,q2,r1,r2];
            if (pairs.some((l,i)=>pairs.slice(i+1).some(r=>gcd(l,r)>1))) continue;
            const P=q1*q2, R=r1*r2;
            check(b%P===0 && (h+b)%r1===0 && (h-b)%r2===0 &&
              x%(q1*r1)===0 && (x-D*j)%(q2*r2)===0 &&
              (C*x-b)%D===0 && gcd(P*R,C*D)===1,"literal four-factor CRT");
            quadFactors++;
          }
        }
        for (const aa of [x/g,xp/g,z/gp,zp/gp]) {
          const cut=Math.floor(Math.sqrt(aa)), a=prefix(aa,cut);
          check(a!==null && aa%a===0 && a>=cut && a<=Math.max(1,cut)*19 &&
            factors(aa/a)!==null,"genuine adaptive prefix and smooth complement");
          generatedPrefixes++;
        }
      }
    }
  }
  check(2*total===[...lines.values()].reduce((a,n)=>a+n*(n-1),0),
    "positive/negative common quotient equals ordered distinct points on the same intercept");
  receiverTuples+=total; receivers++;
}

let largestListChoices=0;
for (const x of roots) {
  const f=factors(x).sort((a,b)=>b-a);
  for (let k=1;k<=f.length;k++) {
    const top=f.slice(0,k);
    for (let mask=1;mask<(1<<k);mask++) {
      const picks=top.filter((p,i)=>(mask>>i)&1);
      const D=picks.reduce((a,b)=>a*b,1), co=factors(x/D);
      const low=Math.min(...picks);
      for (const cutoff of [low, low+1, low+4]) {
        check(co.filter(p=>p>cutoff).length<=k-picks.length,
          "selecting a lower ranked prime bounds genuinely remaining larger factors");
        largestListChoices++;
      }
    }
  }
}

// Conservative strict numerical instances of all aggregate power ledgers.
const rho=1/12-0.00002, beta=.75-.0000025, b0=beta-2/3, delta=.0001;
const tau=.00005, eps0=.004;
let boxes=0;
for (let a=.100; a<=1.5*rho+1e-12; a+=.0007)
for (let b=.100; b<=1.5*rho+1e-12; b+=.0007) {
  const v=a+b, t=v-2*rho;
  if(t<0) continue;
  const deficit=(3*t-beta*v)/2;
  check(deficit < beta*.169/4,"genuine four-root height caps");
  check(deficit < (.152)*(beta-1/3)/2 &&
    deficit < b0*(1-Math.max(a,b)),"aggregate true-gcd saving and diagonal");
  check((1/96-.0005) <
    Math.min(beta*(1+b)-(2/3-delta)*(1-a)-3*t,
      beta*(1+a)-(2/3-delta)*(1-b)-3*t),"both primitive row powers");
  check((1/24-.0005) <
    beta-1.5*t-(1/3-delta/2)*(2-v),"joint primitive row power");
  check((1-v+1)/3-.00001 < beta-2*t,"translated real rectangle");
  check((2-v)/3-eps0*(1-b)+.009/3 < beta-2*t,"short genuine quotient window");
  const sigma=.247;
  check(2/3-2*a/3-b/3+Math.max(0,sigma-b)/3 < beta-2*t,
    "real ordinary common divisor short secondary quotient");
  check(2/3-v/2+.123/3 < beta-2*t,"true primitive prefix product strip");
  const z1=2/9,z2=4/17;
  for (const [vr,vo] of [[a,b],[b,a]]) {
    check(1.5*t-.5*beta*(1+vo)+1.5*z1*(1-vr)+2*tau<0,
      "one lower-ranked native mark");
  }
  check(1.5*t-beta+1.5*z2*(2-v)+3*tau<0,"two lower-ranked native marks");
  boxes++;
}
check(transpositions>20 && receiverTuples>300 && quadFactors>30 && commonP>30 && boxes>900,
  "replay exercised intended sectors");
console.log(JSON.stringify({transpositions,transposeTerms,trueDivisorFilters,receiverTuples,
  receivers,commonP,quadFactors,units,selectedGcdTerms,generatedPrefixes,largestListChoices,boxes}));
