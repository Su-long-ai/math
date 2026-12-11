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


// Uniform all-divisor companion clock, with the prior slope chart tested
// separately. H is ONE fixed large prime, not a prime selected per edge.
const nativeH=(1n<<89n)-1n;
let ll=4n;
for(let i=0;i<87;++i)ll=(ll*ll-2n)%nativeH;
assert.equal(ll,0n); // Lucas--Lehmer, with 89 prime.
const divRat=(a,b)=>rat(a.n*b.d,a.d*b.n);
function isCongruent(a,b,m){
  assert(gcd(a.d,m)===1n&&gcd(b.d,m)===1n);
  return mod(a.n*b.d-b.n*a.d,m)===0n;
}
const hRaw=v=>sub(sum(v.u),sum(v.l));
function normalized(v,f){
  const [A,B,C,E]=f;
  if(B===0n)return {w:v,poly:f,L:1n,B:0n,cscale:1n};
  const L=3n*A;
  const to=x=>plus(times(rat(L),x),rat(B));
  const w={u:v.u.map(to),l:v.l.map(to)};
  const f0=[1n,0n,9n*A*C-3n*B*B,2n*B**3n-9n*A*B*C+27n*A*A*E];
  return {w,poly:f0,L,B,cscale:27n*A*A};
}
function orderings(v){
  return [v,{u:v.u,l:[v.l[1],v.l[0]]},
    {u:[v.u[1],v.u[0]],l:[v.l[1],v.l[0]]},
    {u:[v.u[1],v.u[0]],l:v.l}];
}
function params(v){
  const [a,b]=v.u,[x,y]=v.l;
  const r=int(sub(a,x)),s=int(sub(b,y)),X=int(plus(a,x)),Y=int(plus(b,y));
  return {r,s,X,Y,Q:r*X*X+s*Y*Y};
}
function slopeResult(params,lambda){
  const {r,s,X,Y}=params;
  const d=plus(rat(r),times(rat(s),times(lambda,lambda)));
  assert(d.n!==0n);
  const U=divRat(neg(plus(rat(r*X),times(rat(s*Y),lambda))),d);
  return {U,V:times(lambda,U)};
}
function atGaps(v,U,V){
  return {u:[plus(v.u[0],U),plus(v.u[1],V)],l:[plus(v.l[0],U),plus(v.l[1],V)]};
}
function primePowers(m){
  m=abs(m);assert(m>0n);
  const powers=[];
  for(let i=2n;i*i<=m;++i){
    if(m%i!==0n)continue;
    let pow=1n;while(m%i===0n){m/=i;pow*=i;}
    powers.push(pow);
  }
  if(m>1n)powers.push(m);
  return powers;
}
function sharedClock(v,f,p=null,tick=1n){
  const c=int(exactGap(v,f));assert(c!==0n&&hRaw(v).n!==0n);
  const n=normalized(v,f);
  const cp=int(exactGap(n.w,n.poly));assert.equal(cp,c*n.cscale);
  assert(abs(cp)<nativeH&&cp!==0n);
  const os=orderings(n.w);
  const P0=params(os[0]),P1=params(os[1]);
  assert.equal(P0.Q-P1.Q,int(hRaw(n.w))*int(sub(n.w.u[0],n.w.u[1]))*int(sub(n.w.l[0],n.w.l[1])));
  const j=os.findIndex(z=>params(z).Q!==0n&&params(z).Y!==0n);
  assert(j>=0,'Q1,Q2 cannot both vanish on this proper integer h');
  const w=os[j], {r,s,X,Y,Q}=params(w), t=rat(cp*tick,nativeH);
  const D=plus(sub(rat(1),times(rat(2n*r*X),t)),times(rat(r*Q),times(t,t)));
  assert(D.n!==0n);
  const U=divRat(times(rat(-s*Y*Y),t),D);
  const V=divRat(times(rat(Y*r),sub(times(rat(X),t),times(rat(Q),times(t,t)))),D);
  const f0=atGaps(w,U,V);
  assert(eq(exactGap(f0,n.poly),rat(cp)));
  assert(addConservation(r,s,X,Y,U,V).n===0n);
  const raw=z=>divRat(sub(z,rat(n.B)),rat(n.L));
  const oldRaw={u:w.u.map(raw),l:w.l.map(raw)};
  const newRaw={u:f0.u.map(raw),l:f0.l.map(raw)};
  const rawU=divRat(U,rat(n.L)),rawV=divRat(V,rat(n.L));
  assert(eq(exactGap(newRaw,f),rat(c)));
  assert(U.n!==0n&&V.n!==0n&&abs(rawU.n)<rawU.d&&abs(rawV.n)<rawV.d);
  assert(all(newRaw).every(x=>x.d>1n));
  assert(all(newRaw).every((a,i)=>abs(sub(a,all(oldRaw)[i]).n)*2n<sub(a,all(oldRaw)[i]).d));
  const shiftScores=scores(newRaw,f).map((b,i)=>sub(b,scores(oldRaw,f)[i]));
  assert(shiftScores.every(a=>abs(a.n)*2n<a.d));
  // Every actual prime-power divisor of old c, including fixed primes
  // in the nonpure depression factor, preserves all four raw labels.
  const powers=primePowers(c);
  for(const q of powers){
    for(let i=0;i<4;++i)assert(isCongruent(all(newRaw)[i],all(oldRaw)[i],q));
    assert(isCongruent(rawU,rat(0),q)&&isCongruent(rawV,rat(0),q));
  }
  if(p!==null){
    assert(c%p===0n&&isCongruent(rawU,rat(0),p)&&isCongruent(rawV,rat(0),p));
    for(let i=0;i<4;++i)assert(isCongruent(value(f,all(newRaw)[i]),value(f,all(oldRaw)[i]),p));
  }
  // The old fixed-direction chart is still an involution with its actual
  // (usually rational) direction, even though the common clock is not.
  const lambda=divRat(V,U), a=slopeResult(params(w),lambda);
  assert(eq(a.U,U)&&eq(a.V,V));
  const undo=slopeResultRational(paramsRational(f0),lambda);
  assert(eq(undo.U,neg(U))&&eq(undo.V,neg(V)));
  return {c,oldRaw,newRaw,U:rawU,V:rawV,lambda,powers,shiftScores,depScale:n.L};
}
function addConservation(r,s,X,Y,U,V){
  return plus(times(rat(r),times(U,plus(U,rat(X)))),times(rat(s),times(V,plus(V,rat(Y)))));
}
function paramsRational(v){
  const [a,b]=v.u,[x,y]=v.l;
  return {r:int(sub(a,x)),s:int(sub(b,y)),X:plus(a,x),Y:plus(b,y)};
}
function slopeResultRational(params,lambda){
  const {r,s,X,Y}=params;
  const d=plus(rat(r),times(rat(s),times(lambda,lambda)));
  const U=divRat(neg(plus(times(rat(r),X),times(times(rat(s),Y),lambda))),d);
  return {U,V:times(lambda,U)};
}

// The ordinary d=0 p-slope chart is a separate, authentic check.
function originalNativeSlope(v,f,p,largerPrecision=false){
  const n=normalized(v,f), candidates=orderings(n.w);
  const w=candidates.find(z=>{
    const {Q,Y}=params(z);
    return Y%p!==0n&&Q!==0n&&(largerPrecision||Q%p!==0n);
  });
  assert(w);
  const d=params(w), e=primeValuation(d.Q,p);
  const pmod=p**BigInt(e+1);
  const alpha=mod(-d.r*d.X*invMod(d.s*d.Y,pmod),pmod);
  const trial=rat(alpha+pmod*100n);
  const {U,V}=slopeResult(d,trial);
  assert(isCongruent(U,rat(0),p)&&isCongruent(V,rat(0),p));
  assert(eq(exactGap(atGaps(w,U,V),n.poly),exactGap(w,n.poly)));
  return {valQ:e,lambdaResidue:String(alpha),rawU:fmt(divRat(U,rat(n.L))),rawV:fmt(divRat(V,rat(n.L)))};
}
function primeValuation(x,p){x=abs(x);assert(x>0n);let n=0;while(x%p===0n){x/=p;++n;}return n;}
function invMod(x,m){
  let [a,b,u,v]=[mod(x,m),m,1n,0n];
  while(b){const t=a/b;[a,b,u,v]=[b,a%b,v,u-t*v];}
  assert.equal(a,1n);return mod(u,m);
}
function moreNativeNonpure(){
  const f=[2n,3n,5n,7n], numeric=x=>2*x*x*x+3*x*x+5*x+7;
  const primes=[53,59,71,83,101,113,127,137,149,173,191];
  for(const count of [2,1])for(const top of [42,56,72,96,120,144])for(const p0 of primes){
    if(p0<=top)continue;
    const byScore=new Map();
    for(let a=1;a<=top;++a){
      const r=numberMod(numeric(a),p0);
      if(!byScore.has(r))byScore.set(r,[]);
      byScore.get(r).push(a);
    }
    const A=[...byScore.values()].filter(ns=>ns.length===1).map(ns=>ns[0]).sort((a,b)=>a-b);
    const p=BigInt(p0), center=qrat(times(rat(2),value(f,rat(-3,6))),p);
    const prs=new Map(), gs=new Map();
    for(const z of rawPairs(A,numeric)){
      const res=numberMod(z.s,p0);
      if(!prs.has(res))prs.set(res,[]);
      prs.get(res).push(z);
    }
    for(const zs of prs.values())for(const u of zs)for(const l of zs){
      const c=u.s-l.s;
      if(c<=0||!dis(u.x,l.x))continue;
      if(!gs.has(c))gs.set(c,[]);
      gs.get(c).push({u:u.x,l:l.x,alpha:l.s,raw:[...u.x,...l.x]});
    }
    for(const [c,vs] of [...gs].sort((a,b)=>b[1].length-a[1].length)){
      if(vs.length<2+count)continue;
      const good=vs.filter(z=>mod(BigInt(z.alpha),p)!==center&&
        hRaw(asRat(z)).n!==0n&&hRaw(asRat(z)).n%p!==0n);
      if(good.length<count)continue;
      for(const a of vs)for(const b of vs){
        const k=b.alpha-a.alpha;
        if(!k||k%p0||!dis(a.raw,b.raw))continue;
        const y=good.filter(z=>dis(z.raw,a.raw)&&dis(z.raw,b.raw));
        if(count===1&&y.length)return {p:p0,A,c,k,rows:[a,b],cols:[y[0]],f};
        for(let i=0;i<y.length;++i)for(let j=i+1;j<y.length;++j){
          if(!dis(y[i].raw,y[j].raw))continue;
          if(new Set([a,b].flatMap(r=>[y[i],y[j]].map(c0=>c+r.alpha+c0.alpha))).size!==4)continue;
          return {p:p0,A,c,k,rows:[a,b],cols:[y[i],y[j]],f};
        }
      }
    }
  }
  return null;
}
const npNative=moreNativeNonpure();assert(npNative);
function exerciseClock(s,f,integerize){
  const p=BigInt(s.p),c=BigInt(s.c),k=BigInt(s.k);
  assert(c!==0n&&k!==0n&&c%p===0n&&k%p===0n);
  assert.equal(new Set(s.A.map(a=>String(qrat(value(f,rat(a)),p)))).size,s.A.length);
  const allOld=[...s.rows,...s.cols].flatMap(z=>z.raw);
  assert.equal(new Set(allOld).size,allOld.length);
  const rows=s.rows.map(asRat), cols=s.cols.map(z=>sharedClock(asRat(z),f,p));
  const oldSlope=s.cols.map(z=>originalNativeSlope(asRat(z),f,p));
  const crs=[], originalScores=[];
  const news=cols.flatMap(z=>all(z.newRaw));
  assert.equal(new Set(news.map(fmt)).size,4*s.cols.length);
  for(const row of rows){
    assert(eq(exactGap(row,f),rat(c)));
    for(const col of cols){
      const a=[...row.u,...col.newRaw.l], b=[...row.l,...col.newRaw.u];
      const S0=sumF(f,[...row.u,...col.oldRaw.l]), T0=sumF(f,[...row.l,...col.oldRaw.u]);
      const S=sumF(f,a),T=sumF(f,b);
      assert(eq(S,T)&&eq(S0,T0)&&isCongruent(S,S0,p));
      crs.push({a,b,S,S0});originalScores.push(fmt(S0));
    }
  }
  let integer=null;
  if(integerize){
    assert(f.every((x,i)=>x===pure[i]));
    const D0=news.reduce((a,x)=>lcm(a,x.d),1n);
    const modulus=abs(c), w=modulus===1n?1n:invMod(D0,modulus), D=D0*w, cubeD=D**3n;
    assert.equal(D%p,1n);
    assert.equal(mod(D-1n,modulus),0n);
    const integerRoots=news.map(x=>int(times(x,rat(D))));
    const base=s.A.map(BigInt), full=base.map(x=>D*x).concat(integerRoots);
    assert.equal(new Set(full.map(String)).size,base.length+news.length);
    for(let j=0;j<base.length;++j)assert.equal(mod(full[j],p),mod(base[j],p));
    const oldColumnRaw=cols.flatMap(z=>all(z.oldRaw));
    for(const q of primePowers(c))for(let j=0;j<news.length;++j)
      assert.equal(mod(integerRoots[j],q),mod(int(oldColumnRaw[j]),q));
    let nAlias=0;
    for(const e of crs){
      const x=e.a.map(z=>int(times(z,rat(D)))),y=e.b.map(z=>int(times(z,rat(D))));
      assert.equal(integerScore(x),integerScore(y));
      assert.equal(integerScore(x),int(times(e.S,rat(cubeD))));
      assert.equal(mod(integerScore(x),p),mod(int(e.S0),p));
      const target=cubeD*int(e.S0);
      for(const z of integerRoots){
        // The old measured comb mode is on the multiple-D^3 grid. The
        // 1-new-root terms have this nonzero residue on all old carriers,
        // so the full D^3 preimage root-of-unity sum vanishes exactly.
        const alias=mod(z**3n-target,cubeD);
        assert(alias!==0n&&mod(alias*cubeD,cubeD)===0n);
        const order=cubeD/gcd(cubeD,alias);
        assert(order>1n);++nAlias;
      }
    }
    // θ/D^3 is evaluated without rounded large integers: f(Dz)θ/D^3
    // is literally f(z)θ for pure cubes.
    const th=1/(1000*Math.max(...s.A.map(x=>x**3)));
    const phaseVal=x=>cis(Number(x.n)/Number(x.d)*th);
    const oldSum=s.A.map(x=>phaseVal(rat(BigInt(x)**3n))).reduce(cadd,[0,0]);
    const newSum=cadd(oldSum,news.map(z=>phaseVal(value(f,z))).reduce(cadd,[0,0]));
    const delta=cabs(cadd(newSum,oldSum.map(x=>-x)));
    assert(cabs(oldSum)>.99*s.A.length&&delta<=news.length+1e-10);
    integer={DmodP:String(D%p),DmodFullGap:String(D%modulus),Dbits:D.toString(2).length,aliasChecks:nAlias,
      trueHighAngleOriginalAbs:cabs(oldSum),sameScaledAnglePerturbation:delta,
      enlargedAlphabet:full.length};
  }
  return {oldPrime:s.p,alphabet:s.A.length,oldRows:s.rows.map(z=>z.raw),
    oldColumns:s.cols.map(z=>z.raw),originalPrivateRoots:allOld.length,
    c:String(c),k:String(k),conservedEdges:crs.length,originalScores,
    newScoreDenominatorBits:crs.map(e=>e.S.d.toString(2).length),oldSlope,
    divisorPowersChecked:[...new Set(cols.flatMap(z=>z.powers.map(String)))],
    integer};
}
const pureClock=exerciseClock(star,pure,true);
const npClock=exerciseClock(npNative,npNative.f,false);
// Old p|h (but h != 0 integer), and actually p^2 | c. The naive
// one-digit slope chart may fail; the common clock and lifted chart do not.
const lifted={u:[rat(288),rat(40)],l:[rat(43),rat(39)]};
const pLift=41n, cLift=int(exactGap(lifted,pure));
assert(int(hRaw(lifted))!==0n&&int(hRaw(lifted))%pLift===0n&&cLift%pLift**2n===0n);
assert.equal(new Set(all(lifted).map(x=>String(mod(int(x),pLift)))).size,4);
const liftedClock=sharedClock(lifted,pure,pLift);
const liftedSlope=originalNativeSlope(lifted,pure,pLift,true);
assert(liftedSlope.valQ>0);
const dLift=params(lifted);
const lam0=mod(-dLift.r*dLift.X*invMod(dLift.s*dLift.Y,pLift),pLift);
let naiveFail=false;
for(let j=0n;j<pLift;++j){
  const L0=lam0+j*pLift;
  if(dLift.r+dLift.s*L0*L0===0n)continue;
  const {U}=slopeResult(dLift,rat(L0));
  if(U.d%pLift===0n||U.n%pLift!==0n){naiveFail=true;break;}
}
assert(naiveFail);
console.log(JSON.stringify({
  scope:'finite physical checks only, not an asymptotic upper or supply',
  commonPrimeClock:String(nativeH),constantT:1,
  pureClock,nonpureClock:npClock,
  olderPrimeBadH:{rows:all(lifted).map(fmt),gap:String(cLift),rawH:fmt(hRaw(lifted)),
    prime:String(pLift),checkedPrimePowers:liftedClock.powers.map(String),
    naiveSingleDigitFailsOnSomeLifts:naiveFail,liftedSlope}
},null,2));

// The arbitrary common rational reservoir bound: compare direct sums
// against independent signed-divisor reconstruction on finite actual
// targets. Small denominators here are a fixture convenience only.
const commonBMap=new Map();
const addB=x=>commonBMap.set(fmt(x),x);
for(const z of star.cols)for(const x of all(z.w))addB(x);
const seed=asRat(star.cols[0]),seedP=params(seed);
const seedShift=slopeResult(seedP,rat(3));
const seedComp=atGaps(seed,seedShift.U,seedShift.V);
assert(eq(exactGap(seed,pure),exactGap(seedComp,pure)));
for(const x of all(seedComp))addB(x);
for(const x of [rat(17,7),rat(38,13),rat(-24,11)])addB(x);
const commonB=[...commonBMap.values()], byFrac=new Map();
const frac=x=>fmt(rat(mod(x.n,x.d),x.d));
for(const x of commonB){
  const w=frac(x);if(!byFrac.has(w))byFrac.set(w,[]);
  byFrac.get(w).push(x);
}
const As=new Set(star.A.map(String));
function arc(a0,x0,r){
  if(r===0n)return null;
  const b0=a0+r,y0=plus(x0,rat(r));
  if(!As.has(String(a0))||!As.has(String(b0))||!commonBMap.has(fmt(x0))||!commonBMap.has(fmt(y0)))return null;
  const A=[String(a0),String(b0)], B=[fmt(x0),fmt(y0)];
  const delta=sub(sub(value(pure,y0),value(pure,x0)),rat(b0**3n-a0**3n));
  return delta.n===0n?null:{A,B,delta,frac:frac(x0)};
}
const directArcs=[];
for(const xs of byFrac.values())for(const x of xs)for(const y of xs){
  const r=int(sub(y,x));if(r===0n)continue;
  for(const a of star.A){const e=arc(BigInt(a),x,r);if(e)directArcs.push(e);}
}
function keyPair(a,b){return a.A.join(',')+'|'+a.B.join(',')+'|'+b.A.join(',')+'|'+b.B.join(',');}
const direct=new Set(), factored=new Set(), byDelta=new Map();
for(const a of directArcs){
  const q=fmt(a.delta);if(!byDelta.has(q))byDelta.set(q,[]);
  byDelta.get(q).push(a);
}
let acrossClasses=0;
for(const a of directArcs)for(const b of byDelta.get(fmt(neg(a.delta)))||[]){
  if(!dis(a.A,b.A)||!dis(a.B,b.B))continue;
  direct.add(keyPair(a,b));if(a.frac!==b.frac)++acrossClasses;
}
assert(acrossClasses>0);
const cachedSigned=new Map();
function signedDivisors(n){
  n=abs(n);assert(n>0n);const k=String(n);
  if(!cachedSigned.has(k)){
    const x=[];
    for(let t=1n;t*t<=n;++t)if(n%t===0n){
      x.push(t,-t);if(t*t!==n)x.push(n/t,-n/t);
    }
    cachedSigned.set(k,x);
  }
  return cachedSigned.get(k);
}
for(const a of directArcs)for(const [targetFrac,values] of byFrac){
  const v=values[0].d,N=times(neg(a.delta),rat(v*v));
  if(N.d!==1n||N.n===0n)continue;
  for(const r2 of signedDivisors(N.n)){
    for(const diff of signedDivisors(N.n/r2)){
      const third=N.n/(r2*diff);
      // 3v(y+y'+r2) = 6v*y + 3diff + 3v*r2.
      const yrNum=third-3n*diff-3n*v*r2, den=6n*v;
      if(yrNum%den!==0n)continue;
      const y=yrNum/den, yPrime=rat(v*y+diff,v);
      if(frac(yPrime)!==targetFrac)continue;
      const b=arc(y,yPrime,r2);
      if(!b||!eq(b.delta,neg(a.delta))||!dis(a.A,b.A)||!dis(a.B,b.B))continue;
      factored.add(keyPair(a,b));
    }
  }
}
assert.deepEqual([...factored].sort(),[...direct].sort());
const counts=[...byFrac.values()].map(z=>z.length);
let minBudget=0;
for(const a of counts)for(const b of counts)minBudget+=Math.min(a*a,b*b);
assert(minBudget<=commonB.length**2);
console.log(JSON.stringify({
  finiteArbitraryCommonRationalReservoir:{
    rawOldSize:star.A.length,rationalBSize:commonB.length,actualFractionalClasses:counts,
    orderedConservedVertexPairs:direct.size,crossClassActualPairs:acrossClasses,
    independentlyReconstructedBySignedFactors:factored.size,minBudget,
    scope:'finite exact enumeration, not a general bound from the sample'
  }
},null,2));


// Actual new score cosets, following the finite avoidance claims of
// f6d98a3b. Select tiny independent clock ticks before reading the new
// target scores. The period is accounted for by exact residue selection;
// no loop over the (possibly huge) common score lattice is used.
function cosetCandidate(rows,cols,A,f,p,ticks){
  const changed=cols.map((col,i)=>sharedClock(asRat(col),f,p,BigInt(ticks[i])));
  const firstRow=asRat(rows[0]), rowScores=scores(firstRow,f);
  const oldScores=A.map(x=>value(f,rat(x)));
  const into=changed.flatMap(z=>all(z.newRaw)), newScores=into.map(x=>value(f,x));
  const scoreDen=[...oldScores,...newScores].reduce((a,x)=>lcm(a,x.d),1n);
  const scaled=x=>int(times(rat(scoreDen),x));
  const newF=newScores.map(scaled), oldF=oldScores.map(scaled);
  if(new Set(into.map(fmt)).size!==into.length)return null;
  const targets=changed.map((z,i)=>{
    // all() orders upper, upper, lower, lower
    const yl=scaled(scores(z.newRaw,f)[1]),S=yl+scaled(rowScores[0]);
    assert.equal(mod(newF[4*i]+newF[4*i+1],scoreDen),mod(yl,scoreDen));
    assert.equal(mod(newF[4*i+2]+newF[4*i+3],scoreDen),mod(yl,scoreDen));
    return {target:S,res:mod(S,scoreDen),i};
  });
  if(new Set(targets.map(z=>String(z.res))).size!==targets.length||
     targets.some(z=>z.res===0n))return null;
  // Enumerate all positive multisets of 1..4 new slots; adding arbitrary
  // old slots cannot change their residue. Repeated new roots are included.
  let partial=0,bad=false;
  function find(start,curr,total){
    if(bad)return;
    if(curr.length){
      ++partial;
      const r=mod(total,scoreDen);
      if(r===0n){bad=true;return;}
      for(const z of targets)if(r===z.res){
        if(curr.length!==2||!(curr[0]===4*z.i&&curr[1]===4*z.i+1||
                            curr[0]===4*z.i+2&&curr[1]===4*z.i+3)){
          bad=true;return;
        }
      }
    }
    if(curr.length===4)return;
    for(let i=start;i<newF.length;++i)find(i,[...curr,i],total+newF[i]);
  }
  find(0,[],0n);
  if(bad)return null;
  return {changed,targets,newF,oldF,scoreDen,partial,rowScores,ticks};
}
function newReadouts(s,f,howMany){
  const p=BigInt(s.p), C=s.cols.slice(0,howMany);
  let R=null;
  const choices=[1,2,3,4,5,7,11,13,17,19];
  for(const j of choices){
    if(C.length===1)R=cosetCandidate(s.rows,C,s.A,f,p,[j]);
    else for(const k of choices){
      if(k===j)continue;
      R=cosetCandidate(s.rows,C,s.A,f,p,[j,k]);if(R)break;
    }
    if(R)break;
  }
  assert(R);
  const {changed,targets,newF,oldF,scoreDen,partial,rowScores,ticks}=R;
  const F=[...oldF,...newF], n=oldF.length;
  const xScale=1_000_000_000_000n;
  const toNumber=(a,b)=>Number((a*xScale)/b)/Number(xScale);
  const maxRoot=Math.max(...F.map(h=>Math.abs(toNumber(h,scoreDen))),1);
  const rho=1/(700*maxRoot), left=rho/3,right=2*rho;
  const fA=theta=>oldF.map(x=>cis(Number(x/scoreDen)*theta)).reduce(cadd,[0,0]);
  assert(cabs(fA(left))>.99*n&&cabs(fA(right))>.99*n);
  function integral(k){
    if(k===0n)return [right-left,0];
    const x=Number(k);
    // ∫ exp(2π i k θ) dθ on the same genuinely nonsymmetric E.
    const r=cis(x*right),l=cis(x*left);
    return [(r[1]-l[1])/(tau*x),-(r[0]-l[0])/(tau*x)];
  }
  function r2(v){let cnt=0;for(const x of oldF)for(const y of oldF)if(x+y===v)++cnt;return cnt;}
  function g2(v){
    let z=[0,0];for(const x of oldF)for(const y of oldF){
      const d=x+y-v;assert(d%scoreDen===0n);z=cadd(z,integral(d/scoreDen));
    }return z;
  }
  const u=int(times(rat(scoreDen),rowScores[1])),u2=int(times(rat(scoreDen),rowScores[0]));
  const expectedCount=12*(r2(u)+r2(u2)),expectedComplex=cadd(g2(u),g2(u2)).map(x=>12*x);
  assert(expectedCount>0);
  // Compare against a full sorted-multiset physical quartet enumeration.
  // Filtering a residue is exact BigInt arithmetic, not numerical sampling.
  let actualNewQuadruples=0, nonintegralQuadruples=0,cont=[...targets].map(()=>({r4:0,g4:[0,0],surviving:0}));
  for(let i=0;i<F.length;++i)for(let j=i;j<F.length;++j)
    for(let k=j;k<F.length;++k)for(let l=Math.max(k,n);l<F.length;++l){
      ++actualNewQuadruples;
      const s0=F[i]+F[j]+F[k]+F[l],res=mod(s0,scoreDen);
      assert(res!==0n);++nonintegralQuadruples;
      const t=targets.findIndex(z=>z.res===res);
      if(t<0)continue;
      const key=[i,j,k,l], fresh=key.filter(a=>a>=n).map(a=>a-n),z=targets[t];
      assert(fresh.length===2&&(fresh[0]===4*z.i&&fresh[1]===4*z.i+1||
                               fresh[0]===4*z.i+2&&fresh[1]===4*z.i+3));
      const counts=new Map();for(const a of key)counts.set(a,(counts.get(a)||0)+1);
      const fac=[1,1,2,6,24], mult=24/[...counts.values()].reduce((v,x)=>v*fac[x],1);
      const d=s0-z.target;assert(d%scoreDen===0n);
      if(d===0n)cont[t].r4+=mult;
      cont[t].g4=cadd(cont[t].g4,integral(d/scoreDen).map(x=>x*mult));
      cont[t].surviving+=mult;
    }
  assert(actualNewQuadruples>0&&nonintegralQuadruples===actualNewQuadruples);
  assert(cont.every(e=>e.r4===expectedCount&&e.surviving>0));
  for(const z of cont)assert(cabs(cadd(z.g4,expectedComplex.map(x=>-x)))<1e-8*cabs(expectedComplex));
  return {ticks,columns:changed.length,rawNewRoots:newF.length,scoreDenBits:scoreDen.toString(2).length,
    checkedPurelyNewMultisetsUpTo4:partial,checkedAllPhysicalFourRootMultisetsWithNew:actualNewQuadruples,
    noNewAliasAtAnyOldIntegerMode:true,trueNewModes:cont,expectedCount,expectedComplex,
    originalCutoff:[left,right],f:f.map(String)};
}
const pureCosets=newReadouts(star,pure,2),nonpureCosets=newReadouts(npNative,npNative.f,1);
console.log(JSON.stringify({actualGenericNewReadoutFourierCosets:{
  pure:pureCosets,nonpure:nonpureCosets,scope:'finite raw quartet enumeration; not a positive lower or asymptotic bound'
}},null,2));
