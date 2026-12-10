'use strict';
// Run: node experiments/check_private_native_vector_projection_and_haar.js
// Small exact calibrations only, no asymptotic or signed supplier inference.
const assert=(b,m)=>{if(!b)throw Error(m)};
const key=a=>a.join(',');
const plus=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]);
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],typeof a[0]==='bigint'?0n:0);
const mod=(a,m)=>((a%m)+m)%m;
const bump=(m,k,v=1n)=>m.set(k,(m.get(k)||0n)+v);
const uniq=x=>new Set(x).size===x.length;
const add=(xs)=>xs.reduce((a,b)=>a+b,0n);
const e=[1n,-1n,-1n,1n];
const signed=(xs,f)=>add(xs.map((x,i)=>e[i]*f(x)));
function primitiveTriples(){
 const A=Array.from({length:12},(_,i)=>BigInt(i+1));
 const f=x=>2n*x**3n+5n*x*x-7n*x+11n, X=x=>6n*x+5n, kap=-201n, cc=2068n;
 for(let x of A)assert(108n*f(x)===X(x)**3n+kap*X(x)+cc,'fixed nonpure shift');
 const byT=new Map();let fixedTriples=0,proper=0,maxAnch=0,zeroRejected=0;
 const tris=new Map();
 // Independently index ordered signed triples using their first and third power.
 for(let b of A)for(let c of A)for(let d of A){let z=[-X(b),-X(c),X(d)],S=add(z),K=add(z.map(x=>x**3n));
  let k=key([S,K]);if(!tris.has(k))tris.set(k,[]);tris.get(k).push({xs:[b,c,d],z});
 }
 for(let a of A)for(let b of A)for(let c of A)for(let d of A){
  let xs=[a,b,c,d], t=signed(xs,f),h=signed(xs,x=>x),S=6n*h-X(a),K=108n*t-kap*6n*h-X(a)**3n,
  prod3=(S**3n-K)/3n;
  if(!prod3){assert(!uniq(xs),'zero product always repeats a raw root');zeroRejected++;continue;}
  if(!uniq(xs)||!t)continue;proper++;
  assert((S**3n-K)%3n===0n,'integer triple divisor target');
  let candidates=tris.get(key([S,K])).filter(z=>uniq([a,...z.xs]));
  for(let {xs:ys,z:[r,s,w]} of candidates){
   let A1=r+s,B1=s+w,C1=w+r;
   assert(A1*B1*C1===prod3&&[A1,B1,C1].every(v=>v&&prod3%v===0n),'actual signed factors divide');
   assert((A1+C1-B1)/2n===r&&(A1+B1-C1)/2n===s&&(B1+C1-A1)/2n===w&&signed([a,...ys],f)===t,'divisor inversion and original exact score');
  }
  fixedTriples+=candidates.length;maxAnch=Math.max(maxAnch,candidates.length);
  let v={xs,h,a};if(!byT.has(t))byT.set(t,[]);byT.get(t).push(v);
 }
 // Focus on thick fibres, enumerate the real gated eight-roots and score projections.
 const p=5n,dirs=[
  [1n,0n,0n,0n,0n,0n,0n], [0n,1n,0n,0n,-1n,0n,0n],
  [2n,3n,1n,2n,5n,-6n,4n], [1n,0n,0n,0n,0n,2n,3n]
 ];
 let stock=0,maxRatio=0,projectionAtoms=0,lagAtoms=0,maxLifts=0,maxUnionPerT=0,nonzeroHorizontal=0;
 for(let [t,rows] of byT){if(t%p)continue;
  for(let w of dirs){
   let local=new Map(),all=new Map();
   for(let a of rows)for(let b of rows){
    if(!uniq(a.xs.concat(b.xs)))continue;
    let val=dot([t/p,a.h,a.a,a.a*a.a,b.h,b.a,b.a*b.a],w);
    bump(all,val);bump(local,key([a.xs.join(':'),val]));
    if(w===dirs[0]){stock++;if(a.h!==b.h)nonzeroHorizontal++;}
   }
   if(w===dirs[0]){if(all.size)lagAtoms++;continue;}
   let localMax=Math.max(0,...[...local.values()].map(Number));
   maxLifts=Math.max(maxLifts,localMax);projectionAtoms+=all.size;
   let hCoeff=w[4],gCoeff=[w[5],w[6]];
   if(hCoeff!==0n)assert(localMax<=12*maxAnch,'opposite fixed and nonzero h coefficient');
   else if(gCoeff.some(x=>x!==0n)){
    let maxFix=0;for(let x of A)maxFix=Math.max(maxFix,rows.filter(y=>y.a===x).length);
    assert(localMax<=2*maxFix,'nonconstant marked polynomial');
   }
   if(all.size){maxUnionPerT=Math.max(maxUnionPerT,all.size);
    const total=Number(add([...all.values()])), high=Math.max(...[...all.values()].map(Number));
    maxRatio=Math.max(maxRatio,high/total);
   }
  }
 }
 assert(proper>1000&&zeroRejected>0&&stock>0&&projectionAtoms>0,'nontrivial proper fibres and projections');
 return { polynomial:'2x^3+5x^2-7x+11', chart:'6x+5', roots:A.map(String), tCount:byT.size,
  proper,zeroRejected,fixedTriples,maxAnch,projectionPrime:String(p),stock,lagAtoms,projectionAtoms,maxRatio,maxLifts,maxUnionPerT,nonzeroHorizontal };
}
function physicalJoint(){
 const p=2305843009213693951n, shift=10n**18n;
 // Deterministic seven Miller-Rabin bases on unsigned 64-bit inputs.
 function pow(x,m){let a=1n;while(m){if(m&1n)a=a*x%p;x=x*x%p;m>>=1n;}return a;}
 let m=p-1n,r=0;while((m&1n)===0n){r++;m>>=1n;}
 for(let a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){
   let z=pow(a,m),ok=z===1n;for(let i=0;i<r;i++,z=z*z%p)if(z===p-1n)ok=true;
   assert(ok,'deterministic uint64 native prime test');
 }
 const f=x=>x**3n-3n*x+shift,ones=x=>{let j=0;while(x){j+=x&1;x>>=1;}return j};
 let pos=[],neg=[],raw=[],modscores=[],minC=null;
 for(let j=0;j<16;j++){
  let z=1000n+BigInt(j);
  function quartet(x,y){return [(2n*p+x)*z,(p+y)*z,(p-y)*z,(2n*p-x)*z];}
  let q1=quartet(13n,14n),q2=quartet(11n,10n),a=signed(q1,f),b=signed(q2,f);
  assert(a===b&&a!==0n&&a%p===0n,'same original nonzero prime-marked lag');
  let C=f(q1[0])-f(q1[1])-f(q2[0])+f(q2[1]), h1=signed(q1,x=>x),h2=signed(q2,x=>x);
  assert(h1===2n*p*z&&h2===2n*p*z&&mod(C,p)!==0n,'nonzero real horizontal coordinates and native C gate');
  if(minC===null||mod(C,p)<minC)minC=mod(C,p);
  let scores=e.map((w,i)=>w*f(q1[i])).concat(e.map((w,i)=>-w*f(q2[i])));
  for(let mask=1;mask<255;mask++)assert(add(scores.filter((_,i)=>(mask>>i)&1))!==0n,'proper nonzero signed subsums');
  const xs=[a/p,h1,q1[0],q1[0]**2n,q1[0]**3n,h2,q2[0],q2[0]**2n,q2[0]**3n];
  (ones(j)%2?neg:pos).push(xs);raw.push(...q1,...q2);modscores.push(...q1.concat(q2).map(x=>mod(f(x),p)));
 }
 assert(uniq(raw)&&uniq(raw.map(x=>mod(x,p)))&&uniq(modscores),'all 128 roots and native raw/score names are distinct');
 assert(uniq(modscores.concat(modscores.map(s=>p-s))),'even up-to-sign native score injection');
 let L=pos.reduce(plus),R=neg.reduce(plus);
 assert(key(L)===key(R)&&pos.length===neg.length&&uniq(pos.concat(neg).map(x=>x[0])),'true full joint return with different lags');
 // This special algebraic family has h1=h2 and intentionally is NOT mixed-irreducible.
 return {polynomial:'x^3-3x+10^18',p:String(p), octets:16, rawDistinct:raw.length, scoreAliases:0,
   signedSubsumsPerOctet:254, minimumNativeCResidue:String(minC), horizontalMarksNonzero:true,
   orders:3, plusLags:pos.map(x=>String(x[0])), minusLags:neg.map(x=>String(x[0])), same9Coordinates:L.map(String), mixedIrreducible:false};
}
function haar(){
 // Signed finite Laurent boxes; exact integer orthogonality in actual T^s. The
 // last phase of the second box is shifted by half of one transverse character.
 const a=[[[0,0,0],3n],[[1,0,0],-2n],[[0,1,0],4n],[[3,-2,0],5n],[[1,4,-1],2n]];
 let b=[[[0,0,0],1n],[[1,0,0],2n],[[0,1,0],-2n],[[3,-2,0],4n],[[1,4,-1],3n]];
 b=b.map(([v,c])=>[v,(v[2]&1)?-c:c]);
 const c1=[1,0,2], c2=[7,9,2],v=sub(c2,c1);
 const dif=(s)=>{let d=new Map();for(let [x,m] of s)for(let [y,n] of s)bump(d,key(sub(x,y)),m*n);return d};
 let A=dif(a),B=dif(b);
 // Full frequency embedding after an extra mixed (theta,z) equation.
 let joint=new Map();
 for(let [ex,m] of A){let x=ex.split(',').map(Number);
  for(let [ey,n] of B){let y=ey.split(',').map(Number);bump(joint,key([...plus(x,y),dot(c1,x)+dot(c2,y)]),m*n);}
 }
 let value=joint.get('0,0,0,0'),factor=0n,trivial=A.get('0,0,0')*B.get('0,0,0');
 for(let [ex,m] of A){let x=ex.split(',').map(Number);if(dot(v,x)===0)factor+=m*(B.get(key(x.map(y=>-y)))||0n);}
 assert(value===factor&&value!==trivial,'nontrivial exact Haar factorization on transverse sections');
 const d1=[1,3,4],d2=[2,3,4],v2=sub(d2,d1);let extraFull=0n,extraFactored=0n;
 for(const [ex,m] of A){let x=ex.split(',').map(Number);
  for(const [ey,n] of B){let y=ey.split(',').map(Number);
   if(plus(x,y).some(a=>a)||dot(c1,x)+dot(c2,y)||dot(d1,x)+dot(d2,y))continue;
   extraFull+=m*n;
  }
  if(dot(v,x)===0&&dot(v2,x)===0)extraFactored+=m*(B.get(key(x.map(y=>-y)))||0n);
 }
 assert(extraFull===extraFactored&&extraFull!==value,'second independent mixed auxiliary frequency');
 // Nonprimitive line covering is Haar on the circle, approximate finite grids
 // only if the grid order is coprime to gcd(v)=3.
 function grid(N){let hits=new Set();for(let x=0;x<N;x++)for(let z=0;z<N;z++)hits.add(key([x,(x+3*z)%N]));return hits.size}
 assert(grid(11)===121&&grid(12)===48,'nonprimitive finite alias flag');
 return {direction:v,primitive:[2,3,0],coverDegree:3,exactFull:String(value),exactFactored:String(factor),trivialIndependentTransverse:String(trivial),
   primeGrid11:121,aliasedGrid12:48, secondMixedExact:String(extraFull), secondMixedFactored:String(extraFactored)};
}
for(let [kind,fn] of [['fixed_nonpure_triples_and_projected_fibres',primitiveTriples],['physical_joint_return',physicalJoint],['nonprimitive_Haar',haar]])
  console.log(JSON.stringify({kind,...fn()}));
