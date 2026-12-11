'use strict';
const assert = require('node:assert/strict');
// Immutable mathematics: 7409547c, checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md

// Exact rational arithmetic; no floating-point equality tests enter the
// physical gap, involution, denominator, or integer-score assertions.
const abs = x => x < 0n ? -x : x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,p)=>((a%p)+p)%p;
function rat(n,d=1n){
  n=BigInt(n);d=BigInt(d);assert(d!==0n);
  if(d<0n){n=-n;d=-d;}
  const g=gcd(n,d);return {n:n/g,d:d/g};
}
const plus=(a,b)=>rat(a.n*b.d+b.n*a.d,a.d*b.d);
const neg=a=>rat(-a.n,a.d), sub=(a,b)=>plus(a,neg(b));
const times=(a,b)=>rat(a.n*b.n,a.d*b.d);
const eq=(a,b)=>a.n===b.n&&a.d===b.d;
const fmt=a=>a.d===1n?String(a.n):a.n+'/'+a.d;
const int=a=>{assert.equal(a.d,1n);return a.n;};
const sum=xs=>xs.reduce(plus,rat(0));
function value(poly,x){
  return poly.reduce((y,a)=>plus(times(y,x),rat(a)),rat(0));
}
const pure=[1n,0n,0n,0n], nonpure=[1n,0n,2n,0n];
const scores=(v,poly)=>[sum(v.u.map(x=>value(poly,x))),sum(v.l.map(x=>value(poly,x)))];
const exactGap=(v,poly)=>{const [u,l]=scores(v,poly);return sub(u,l);};
const asRat=v=>({u:v.u.map(x=>rat(x)),l:v.l.map(x=>rat(x))});
const all=v=>[...v.u,...v.l];
const numberMod=(a,p)=>((a%p)+p)%p;
const dis=(a,b)=>a.every(x=>!b.includes(x));
function shiftData(v,poly){
  const S=(xs,degree)=>sum(xs.map(x=>degree===1?x:times(x,x)));
  const h=sub(S(v.u,1),S(v.l,1)), d2=sub(S(v.u,2),S(v.l,2));
  if(h.n===0n)return null;
  const [A,B]=poly;
  const t=sub(neg(rat(d2.n*h.d,d2.d*h.n)),rat(2n*B,3n*A));
  return {h,d2,t,w:{u:v.u.map(x=>plus(x,t)),l:v.l.map(x=>plus(x,t))}};
}
function reducedPairDenominator(v,den,A){
  const bad=abs(2n*A);
  const fac=n=>{
    const ret=new Map();
    for(let i=2n;i*i<=n;++i){
      while(n%i===0n){n/=i;ret.set(i,(ret.get(i)||0)+1);}
    }
    if(n>1n)ret.set(n,(ret.get(n)||0)+1);
    return ret;
  };
  const df=fac(den), bf=fac(bad), vf=fac(v);
  const primes=new Set([...df.keys(),...bf.keys(),...vf.keys()]);
  let candidates=[1n];
  for(const p of primes){
    const c=df.get(p)||0,a=bf.get(p)||0,trueE=vf.get(p)||0;
    let es;
    if(a===0){assert(c%3===0);es=[c/3];}
    else if(c>2*a){assert((c+a)%3===0);es=[(c+a)/3];assert(es[0]>a);}
    else es=Array.from({length:a+1},(_,j)=>j);
    assert(es.includes(trueE));
    candidates=candidates.flatMap(n=>es.map(e=>n*p**BigInt(e)));
  }
  assert(candidates.includes(v));
  assert(candidates.length<=Number(bad)+1);
  return candidates.map(String);
}
function eligible(v,p,poly){
  const d=shiftData(asRat(v),poly);
  if(!d||d.t.d===1n||d.t.d%BigInt(p)===0n||numberMod(v.alpha,p)===0)return null;
  if(scores(d.w,poly).some(x=>x.n===0n))return null;
  return {...v,...d};
}
function rawPairs(A,f){
  const pairs=[];
  for(let i=0;i<A.length;++i)for(let j=i+1;j<A.length;++j){
    const a=A[i],b=A[j];pairs.push({x:[a,b],s:f(a)+f(b)});
  }
  return pairs;
}
function buildStar(N,p,count){
  const A=Array.from({length:N},(_,i)=>i+1);
  assert(p>N&&p%3===2);
  const f=x=>x**3;
  assert.equal(new Set(A.map(x=>numberMod(f(x),p))).size,N);
  const by=new Map(), groups=new Map();
  for(const a of rawPairs(A,f)){
    const r=numberMod(a.s,p);if(!by.has(r))by.set(r,[]);by.get(r).push(a);
  }
  for(const pairs of by.values())for(const u of pairs)for(const l of pairs){
    const c=u.s-l.s;
    if(c<=0||!dis(u.x,l.x))continue;
    if(!groups.has(c))groups.set(c,[]);
    groups.get(c).push({u:u.x,l:l.x,alpha:l.s,raw:[...u.x,...l.x]});
  }
  for(const [c,vs] of [...groups].sort((a,b)=>b[1].length-a[1].length)){
    if(vs.length<2+count)continue;
    const good=vs.map(v=>eligible(v,p,pure)).filter(Boolean);
    if(good.length<count)continue;
    for(let i=0;i<vs.length;++i)for(let j=i+1;j<vs.length;++j){
      const a=vs[i],b=vs[j],k=b.alpha-a.alpha;
      if(!k||k%p||!dis(a.raw,b.raw))continue;
      const Y=good.filter(y=>dis(y.raw,a.raw)&&dis(y.raw,b.raw));
      if(Y.length<count)continue;
      const tryCols=(start,ch,usedOld,usedNew,usedScore)=>{
        if(ch.length===count)return ch;
        for(let t=start;t<Y.length;++t){
          const y=Y[t],phys=all(y.w).map(fmt);
          if(!dis(y.raw,usedOld)||!dis(phys,usedNew))continue;
          const base=plus(rat(c+a.alpha),scores(y.w,pure)[1]);
          const names=[fmt(base),fmt(plus(base,rat(k)))];
          if(!dis(names,usedScore))continue;
          const z=tryCols(t+1,[...ch,y],[...usedOld,...y.raw],[...usedNew,...phys],[...usedScore,...names]);
          if(z)return z;
        }
        return null;
      };
      const cols=tryCols(0,[],[...a.raw,...b.raw],[],[]);
      if(cols)return {A,p,c,k,rows:[a,b],cols};
    }
  }
  return null;
}
const banks=[[28,[29,41,47]],[38,[41,47,53,59]],[50,[53,59,71,83]],[64,[71,83,89,101]],[76,[83,89,101,107,113]]];
let star=null;
for(const count of [3,2]){
  for(const [n,bank] of banks){
    for(const p of bank){star=buildStar(n,p,count);if(star)break;}
    if(star)break;
  }
  if(star)break;
}
assert(star,'no paired native pure-cubic fixture');
const p=BigInt(star.p), c=BigInt(star.c), k=BigInt(star.k);
assert(c!==0n&&k!==0n&&c%p===0n&&k%p===0n);
const old=star.rows.map(asRat);
const oldRoots=[...star.rows,...star.cols].flatMap(x=>x.raw);
assert.equal(new Set(oldRoots.slice(0,16)).size,16);
assert.equal(new Set(oldRoots).size,oldRoots.length);
for(const v of old)assert(eq(exactGap(v,pure),rat(c)));
assert(eq(sub(scores(old[1],pure)[1],scores(old[0],pure)[1]),rat(k)));

function powModLocal(a,k,q){let b=1n;for(a=mod(a,q);k>0n;k/=2n,a=a*a%q)if(k%2n)b=b*a%q;return b;}
const target=[], originalEdgeScores=[], colData=[], rationalRoots=[];
for(const col of star.cols){
  const r=asRat(col), {h,d2,t,w}=col;
  assert(eq(exactGap(r,pure),rat(c))&&eq(exactGap(w,pure),rat(c)));
  assert(eq(sub(shiftData(w,pure).d2,d2),times(times(rat(2),h),t)));
  const back=shiftData(w,pure);
  assert(eq(back.t,neg(t)));
  for(let j=0;j<4;++j)assert(eq(all(back.w)[j],all(r)[j]));
  assert(t.d>1n&&t.d%p!==0n&&h.n%p!==0n&&BigInt(col.alpha)%p!==0n);
  assert(all(w).every(z=>z.d===t.d&&z.d>1n));
  rationalRoots.push(...all(w).map(fmt));
  const [yu,yl]=scores(w,pure);
  assert(eq(sub(yu,yl),rat(c))&&yl.n!==0n&&yu.n!==0n);
  for(const measured of [yl,yu]){
    assert.equal(mod(int(times(rat(t.d**3n),measured)),t.d),mod(2n*t.n**3n,t.d));
  }
  const lowerCandidates=reducedPairDenominator(t.d,yl.d,1n);
  const upperCandidates=reducedPairDenominator(t.d,yu.d,1n);
  assert.deepEqual(lowerCandidates,upperCandidates);

  for(let i=0;i<old.length;++i){
    const row=old[i], left=[...row.u,...w.l], right=[...row.l,...w.u];
    const priorLeft=sum([...row.u,...r.l].map(x=>value(pure,x)));
    const priorRight=sum([...row.l,...r.u].map(x=>value(pure,x)));
    assert(eq(priorLeft,priorRight));
    originalEdgeScores.push(String(int(priorLeft)));
    const S=sum(left.map(x=>value(pure,x))), S2=sum(right.map(x=>value(pure,x)));
    assert(eq(S,S2)&&eq(S,plus(plus(rat(c),scores(row,pure)[1]),yl)));
    target.push({row:i,left,right,S});
  }
  const tp=mod(t.n*powModLocal(t.d,p-2n,p),p);
  colData.push({raw:col.raw,t:fmt(t),shiftResidue:String(tp),lower:fmt(yl),
    denominatorCandidates:lowerCandidates,h:fmt(h)});
}
assert.equal(new Set(rationalRoots).size,rationalRoots.length);
assert.equal(new Set(target.map(x=>fmt(x.S))).size,target.length);
const D=star.cols.reduce((a,v)=>lcm(a,v.t.d),1n), D3=D**3n;
assert(D>1n&&D%p!==0n);
const scale=z=>int(times(rat(D),z));
const augmented=star.A.map(x=>BigInt(x)*D).concat(star.cols.flatMap(z=>all(z.w).map(scale)));
const newRoots=augmented.slice(star.A.length);
assert.equal(new Set(augmented.map(String)).size,star.A.length+4*star.cols.length);
const integerScore=xs=>xs.reduce((v,x)=>v+x**3n,0n);
const reference=integerScore(star.rows[0].raw.map(BigInt));
assert(reference!==0n);
const qBank=[31n,41n,47n,53n,59n,71n,83n,89n,97n,101n].filter(q=>q!==p&&D*reference%q!==0n);
assert(qBank.length>=3);
const powMod=powModLocal;
function qrat(x,q){assert(x.d%q!==0n);return mod(x.n*powMod(x.d,q-2n,q),q);}
for(const edge of target){
  const s=int(times(rat(D3),edge.S));
  assert.equal(s,integerScore(edge.left.map(scale)));
  assert.equal(s,integerScore(edge.right.map(scale)));
  for(const q of qBank)assert.equal(
    mod(s*powMod(D3*reference,q-2n,q),q),
    qrat(times(edge.S,rat(1n,reference)),q));
}
assert((D3*c)%p===0n&&(D3*k)%p===0n);

// Read the actual first-order Fourier alias in the full D^3 preimage of
// a true high-band interval, not only the integer coefficient at zero angle.
const n=star.A.length;
const freq=star.A.map(x=>x**3);
const oldModes=[...new Set(star.rows.flatMap(r=>star.cols.map(col=>BigInt(star.c+r.alpha+col.alpha))))];
const maxFreq=Math.max(...freq,...newRoots.map(b=>Number(abs(b**3n))/Number(D3)),...oldModes.map(Number));
const rho=1/(1000*(maxFreq+1));
const tau=2*Math.PI;
const cis=t=>[Math.cos(tau*t),Math.sin(tau*t)];
const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const cadd=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const cabs=a=>Math.hypot(...a);
function baseAt(t){return freq.reduce((z,m)=>cadd(z,cis(m*t)),[0,0]);}
for(const t of [-rho,0,rho])assert(cabs(baseAt(t))>.99*n);
function smallPrime(a){
  for(let p=2n;p*p<=a;++p)if(a%p===0n)return p;
  return a;
}
function piecesAtOldMode(s){
  // On every period sheet the old exponent is exactly invariant: this
  // computes the old Ghat(s) and the dilated old-only Ghat(D^3 s) via
  // their integral on the actual torus cutoff (using midpoint quadrature).
  let orig=[0,0], oldDilated=[0,0];
  for(let j=0;j<96;++j){
    const t=-rho+(j+.5)*2*rho/96, A=baseAt(t), A2=cmul(A,A), A4=cmul(A2,A2);
    orig=cadd(orig,cmul(A4,cis(-Number(s)*t)));
    let bySheet=[0,0];
    for(let sheet=0;sheet<3;++sheet){
      // Integer parts of the dilated phase are discarded exactly.
      const shifted=star.A.reduce((z,x)=>cadd(z,cis((x**3)*t+Number(mod(BigInt(sheet)*BigInt(x**3),1n)))),[0,0]);
      const P=cmul(shifted,shifted);
      bySheet=cadd(bySheet,cmul(cmul(P,P),cis(-Number(s)*t)));
    }
    oldDilated=cadd(oldDilated,bySheet.map(x=>x/3));
  }
  assert(cabs(cadd(orig,oldDilated.map(x=>-x)))<1e-8*cabs(orig));
  assert(cabs(orig)>.8*96*n**4);
}
for(const s of oldModes)piecesAtOldMode(s);
const aliases=[];
for(const b of newRoots){
  const freqB=b**3n, l=mod(freqB,D3);assert(l!==0n);
  const d=gcd(l,D3), order=D3/d, prime=smallPrime(order), step=order/prime;
  const roots=new Set();
  for(let j=0n;j<prime;++j){
    const x=mod(j*step*l,D3);
    assert(x%(D3/prime)===0n);
    roots.add(x.toString());
  }
  // Each subgroup in the full D^3 preimage traverses every q-th root
  // once. This is an exact vanishing, after multiplying by any old
  // carrier from F_{DA}^3 and demodulating any D^3 s.
  assert.equal(roots.size,Number(prime));
  const orbit=[...roots].map(x=>cis(Number(BigInt(x)/(D3/prime))/Number(prime))).reduce(cadd,[0,0]);
  assert(cabs(orbit)<1e-11*Number(prime));
  assert(oldModes.every(s=>mod(freqB-D3*s,D3)===l));
  // Independent real-cutoff witness: the one-sheet linear integral is
  // nonzero, while the entire periodic-lift integral cancels.
  let one=[0,0];
  for(let h=0;h<64;++h){
    const t=-rho+(h+.5)*2*rho/64,A=baseAt(t),A3=cmul(cmul(A,A),A);
    one=cadd(one,cmul(A3,cis((Number(freqB)/Number(D3)-Number(oldModes[0]))*t)));
  }
  assert(cabs(one)>.8*64*n**3);
  assert(cabs(cmul(one,orbit))<1e-10*Number(prime)*cabs(one));
  aliases.push({root:String(b),rest:String(l),primitiveOrder:String(order),cancellingSubgroup:String(prime)});
}


const T=baseAt(rho/4);
const actualAugAtSame=augmented.map(x=>cis((Number(x**3n)/Number(D3))*rho/4)).reduce(cadd,[0,0]);
const perturbationAtSameAngle=cabs(cadd(actualAugAtSame,T.map(z=>-z)));
assert(perturbationAtSameAngle<=newRoots.length+1e-10);
const taggedRoots=augmented.map((x,i)=>[x**3n,i<star.A.length?0:1]);
const pairTags=[new Map(),new Map(),new Map()];
for(const [x,i] of taggedRoots)for(const [y,j] of taggedRoots){
  const b=pairTags[i+j],k=x+y;b.set(k,(b.get(k)||0)+1);
}
function coeff(target,a,b){
  let cnt=0;for(const [k,v] of a)cnt+=v*(b.get(target-k)||0);return cnt;
}
const oldFrequencyRepresentationLayers=[];
for(const s of oldModes){
  const original=coeff(D3*s,pairTags[0],pairTags[0]);
  const exactlyOneNew=2*coeff(D3*s,pairTags[0],pairTags[1]);
  const twoOrMore=2*coeff(D3*s,pairTags[0],pairTags[2])+coeff(D3*s,pairTags[1],pairTags[1])+
    2*coeff(D3*s,pairTags[1],pairTags[2])+coeff(D3*s,pairTags[2],pairTags[2]);
  assert(original>0&&exactlyOneNew===0);
  oldFrequencyRepresentationLayers.push({oldScore:String(s),original,exactlyOneNew,twoOrMore});
}

// Finite nonpure comparison with an independent, exact raw fixture.
// Changing f to x^3+2D^2 x rescues homogeneity; keeping f fixed does not.
function nonpureFixture(){
  const f=x=>x**3+2*x;
  for(const N of [16,24,32,42]){
    const pairs=rawPairs(Array.from({length:N},(_,j)=>j+1),f), groups=new Map();
    for(const u of pairs)for(const l of pairs){
      const c0=u.s-l.s;
      if(c0<=0||!dis(u.x,l.x))continue;
      const v={u:u.x,l:l.x,alpha:l.s,raw:[...u.x,...l.x]}, d=shiftData(asRat(v),nonpure);
      if(!groups.has(c0))groups.set(c0,[]);
      const others=groups.get(c0);
      if(d&&d.t.d>1n&&scores(d.w,nonpure).every(s=>s.n!==0n)){
        for(const r of others){
          const er=shiftData(asRat(r),nonpure);
          if(er&& !eq(er.h,d.h)&&dis(v.raw,r.raw))return {r,v,er,d,c0};
        }
      }
      others.push(v);
    }
  }
  return null;
}
const np=nonpureFixture();assert(np);
const rn=asRat(np.r), cn=np.d.w, dn=np.d.t.d;
assert.equal(new Set([...np.r.raw,...np.v.raw]).size,8);
assert(eq(exactGap(rn,nonpure),rat(np.c0))&&eq(exactGap(cn,nonpure),rat(np.c0)));
assert(eq(shiftData(cn,nonpure).t,neg(np.d.t)));
const s1=[...rn.u,...cn.l],s2=[...rn.l,...cn.u];
const sumF=(poly,xs)=>sum(xs.map(x=>value(poly,x)));
assert(eq(sumF(nonpure,s1),sumF(nonpure,s2)));
const Dilate=xs=>xs.map(x=>rat(int(times(x,rat(dn)))));
const fail=sub(sumF(nonpure,Dilate(s1)),sumF(nonpure,Dilate(s2)));
const predicted=times(rat(2n*(dn-dn**3n)),sub(np.er.h,np.d.h));
assert(eq(fail,predicted)&&fail.n!==0n);
const adjusted=[1n,0n,2n*dn*dn,0n];
assert(eq(sumF(adjusted,Dilate(s1)),sumF(adjusted,Dilate(s2))));
// Quadratic-term check: same geometry in an affine coordinate translate.
const shift=3n;
const translated=[1n,3n*shift,3n*shift**2n+2n,shift**3n+2n*shift];
const moved=(v)=>({u:v.u.map(x=>sub(x,rat(shift))),l:v.l.map(x=>sub(x,rat(shift)))});
assert(eq(shiftData(moved(asRat(np.v)),translated).t,np.d.t));
assert(eq(exactGap(shiftData(moved(asRat(np.v)),translated).w,translated),rat(np.c0)));

console.log(JSON.stringify({
  scope:'finite physical identity regression, not an asymptotic supply or upper bound',
  originalNative:{alphabetSize:n,p:star.p,c:String(c),k:String(k),privateRootCount:oldRoots.length,
    rows:star.rows.map(x=>x.raw),originalEdgeScores,columnCount:star.cols.length,columns:colData},
  conservedPure:{D:String(D),D3:String(D3),edges:target.map(x=>({
    row:x.row,rational:fmt(x.S),integer:String(int(times(rat(D3),x.S)))})),
    trueFreshProjectivePrimes:qBank.map(String),reference:String(reference),
    originalActualModes:oldModes.map(String),cutoffRadius:rho,aliasChecks:aliases,
    perturbationAtSameAngle,oldFrequencyRepresentationLayers},
  nonpure:{coefficient:2,row:np.r.raw,column:np.v.raw,c:np.c0,shift:fmt(np.d.t),
    scale:String(dn),sameFixedCubicFailure:fmt(fail),coefficientChangeRescues:true}
},null,2));
