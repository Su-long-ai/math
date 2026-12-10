'use strict';
const assert=require('node:assert/strict');
const plus=[0,4,7,11], minus=[1,2,9,10];
const B=x=>BigInt(x);
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,q)=>(a%q+q)%q;
const bm=(a,p)=>(a%p+p)%p;
const isqrt=n=>{
  assert(n>=0n); if(n<2n)return n;
  let x=1n<<B(Math.ceil(n.toString(2).length/2));
  for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}
};
const fac=n=>{
  n=abs(n);assert(n>0n);const out=new Map();
  for(let p=2n;p*p<=n;p+=p===2n?1n:2n){let e=0;while(n%p===0n){n/=p;e++;}if(e)out.set(p,e);}
  if(n>1n)out.set(n,1);return out;
};
const getK=(t,v,c,D=1n)=>{
  const T=fac(t), V=fac(v), big=new Set([...T.keys(),...V.keys()]);
  let q=1n, left=1n, right=1n, d=t*v<0n?-1n:1n;
  for(const p of big){
    const a=T.get(p)||0,b=V.get(p)||0;
    if((a+b)%2===0)continue;
    d*=p;
    if(c*D%p===0n)continue;
    assert((a===0)!==(b===0));q*=p;
    if(a)left*=p;else right*=p;
  }
  assert.equal(left*right,q);
  assert.equal(gcd(left,right),1n);
  assert.equal(t%left,0n);
  assert.equal(v%right,0n);
  assert.equal(t*(t+c)%q,0n);
  const z=isqrt(t*v/d);
  assert.equal(d*z*z,t*v);
  const X=2n*t+c, Y=2n*z;
  assert.equal(X*X-d*Y*Y,c*c);
  return {q,left,right,d,z,X,Y};
};
const pairs=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const cb=[0,1,2,3];
const compare=(I,J)=>I.filter(i=>J.includes(i)).length;
const setRest=I=>cb.filter(i=>!I.includes(i));
const patterns=[];
for(const I of pairs)for(const J of pairs)for(const i of I)for(const ip of setRest(I)){
  const a=I.find(j=>i!==j), b=setRest(I).find(j=>ip!==j), N=setRest(J);
  patterns.push({piv:[plus[i],plus[ip]], U:[plus[a],minus[J[0]],minus[J[1]]],V:[plus[b],minus[N[0]],minus[N[1]]]});
}
const nativeNum=(P,h,k)=>{
  const f=x=>x*x*x+k*x;
  const [b,bp]=P.piv.map(x=>x+h),[a,y,z]=P.U.map(x=>x+h);
  const t=f(b)+f(a)-f(y)-f(z),c=f(bp)-f(b);
  return [t,t+c,c];
};
const local=(P,p)=>{
 const out=[], used=P.U.concat(P.V);
 for(let h=0;h<p;h++)for(let k=0;k<p;k++){
   const [t,v,c]=nativeNum(P,h,k);
   if(c%p===0||(t%p!==0&&v%p!==0))continue;
   const bad=used.map(a=>(3*(a+h)**2+k)%p===0);
   if(!bad.includes(true))continue;
   for(let a=0;a<=1;a++)for(let b=0;b<=1;b++){
     const h2=h+a*p,k2=k+b*p,[t2,v2]=nativeNum(P,h2,k2);
     if((t2%p===0&&t2%(p*p)!==0)||(v2%p===0&&v2%(p*p)!==0))out.push({h:h2,k:k2,bad});
   }
 }
 return out;
};
const crt=(x,p,y,q)=>{
 for(let z=x;z<p*q;z+=p)if(z%q===y)return z;
 throw Error('CRT');
};
let fixture=null;
search: for(const P of patterns){
  for(const [pa,pb] of [[5,7],[5,11],[7,11],[5,13],[7,13],[11,13]]){
    for(const a of local(P,pa))for(const b of local(P,pb)){
      if(a.bad.some((v,i)=>v&&b.bad[i]))continue;
      const h0=crt(a.h,pa*pa,b.h,pb*pb), k=B(crt(a.k,pa*pa,b.k,pb*pb));
      const period=pa*pa*pb*pb;
      for(let j=0;j<3;j++){
        const h=B(h0+j*period+(h0<2?period:0));if(h<2n)continue;
        const f=z=>z*z*z+k*z,fp=z=>3n*z*z+k;
        const Pm=plus.map(z=>B(z)+h),Nm=minus.map(z=>B(z)+h);
        const piv=P.piv.map(z=>B(z)+h),U=P.U.map(z=>B(z)+h),V=P.V.map(z=>B(z)+h);
        const [x,xp]=piv,c=f(xp)-f(x),t=f(x)+f(U[0])-f(U[1])-f(U[2]),v=t+c;
        if(!t||!v||!c)continue;
        if(pairs.some(I=>pairs.some(J=>f(Pm[I[0]])+f(Pm[I[1]])===f(Nm[J[0]])+f(Nm[J[1]]))))continue;
        const K=getK(t,v,c),q=K.q,Z=U.concat(V);
        const gs=Z.map(z=>gcd(q,fp(z))),ge=gs.map(g=>q/g);
        const qall=q/gs.reduce((a,b)=>lcm(a,b),1n);
        const min=ge.reduce((a,b)=>a<b?a:b);
        if(min<=qall+2n)continue;
        const rootM=(min+qall)/2n,M=rootM*rootM;
        if(M<=16n*q+h+12n||!piv.some(z=>q/gcd(q,fp(z))>rootM))continue;
        assert.equal(q%B(pa*pb),0n);
        fixture={f,fp,k,h,Pm,Nm,piv,U,V,c,t,v,K,Z,gs,ge,qall,rootM,M,pa,pb};
        break search;
      }
    }
  }
}
assert(fixture, 'no actual disjoint bad-derivative fixture');
const {f,fp,k,h,Pm,Nm,piv,U,V,c,t,v,K,Z,gs,ge,qall,rootM,M,pa,pb}=fixture;
const q=K.q;
const [b,bp]=piv;
const srcT=(x,y,z)=>f(b)+f(x)-f(y)-f(z);
const dstT=(x,y,z)=>-f(bp)-f(x)+f(y)+f(z);
assert.equal(srcT(...U),t);
assert.equal(dstT(...V),t);
assert.equal(f(bp)+f(U[0])-f(U[1])-f(U[2]),v);
assert.equal(-f(b)-f(V[0])+f(V[1])+f(V[2]),v);
assert.equal(new Set([b,bp,...Z]).size,8);
assert.equal(Pm.reduce((a,z)=>a+f(z),0n),Nm.reduce((a,z)=>a+f(z),0n));
assert(q>rootM && qall<rootM);
assert(ge.every(x=>x>rootM));
assert(gs.filter(z=>z>1n).length>=2);
for(let i=0;i<Z.length;i++){
  const z=Z[i],r=mod(z,q),g=getK(t,v,c,fp(z));
  assert.equal(g.q,ge[i]);
  assert.equal(gcd(q,fp(r)),gs[i]);
}
const TA=(I,J)=>I.reduce((a,i)=>a+f(Pm[i]),0n)-J.reduce((a,j)=>a+f(Nm[j]),0n);
let minQ=null,adjacent=0,negativePell=0,comp=0;
for(const I of pairs)for(const J of pairs){
  const z=TA(I,J);assert(z!==0n);
  assert.equal(z,-TA(setRest(I),setRest(J)));comp++;
  for(const I2 of pairs)for(const J2 of pairs){
    if(!((compare(I,I2)===1&&compare(J,J2)===2)||(compare(I,I2)===2&&compare(J,J2)===1)))continue;
    const w=TA(I2,J2);assert(w!==0n&&w!==z);
    const K2=getK(z,w,w-z);
    if(K2.d<0n)negativePell++;
    if(minQ===null||K2.q<minQ)minQ=K2.q;
    adjacent++;
  }
}
assert(negativePell>0);
const threshold=isqrt(minQ-1n);
const core=t=>[...fac(t)].reduce((a,[p,e])=>e%2?a*p:a,1n);
const above=pairs.map(I=>pairs.map(J=>core(TA(I,J))>threshold));
let aboveCount=0;
for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 if(above[i][j])aboveCount++;
 if(above[i][j])continue;
 for(let k=0;k<6;k++){
    if(compare(pairs[i],pairs[k])===1)assert(above[k][j]);
    if(compare(pairs[j],pairs[k])===1)assert(above[i][k]);
 }
}
assert(aboveCount>=24&&aboveCount%2===0);
const opposing=pairs.map(I=>pairs.findIndex(J=>compare(I,J)===0));
const allowed=[[],...pairs.map((I,i)=>[i]),...pairs.map((I,i)=>[i,opposing[i]]).filter(([i,j])=>i<j)];
let combinatorialMaxLow=0,admissibleMasks=0;
const oppositeRows=cb.concat([4,5]).filter(i=>i<opposing[i]);
for(const A of allowed)for(const B of allowed)for(const C of allowed){
 const rows=Array.from({length:6},()=>[]);
 [A,B,C].forEach((s,j)=>{const i=oppositeRows[j];rows[i]=s;rows[opposing[i]]=s.map(u=>opposing[u]);});
 if(rows.some((s,i)=>rows.some((t,j)=>compare(pairs[i],pairs[j])===1&&s.some(x=>t.includes(x)))))continue;
 const low=rows.reduce((s,row)=>s+row.length,0);
 assert(low<=12&&low%2===0);
 combinatorialMaxLow=Math.max(combinatorialMaxLow,low);
 admissibleMasks++;
}
assert.equal(combinatorialMaxLow,12);

// Actual leaves: an occupied high-load residue and test rows of both types are
// retained. A physical far root makes the reported M be the actual height.
const atlas=new Set([...Pm,...Nm,M]);
for(let i=0;i<Z.length;i++)for(let j=1;j<=(i===0?13:2);j++)atlas.add(Z[i]+B(j)*q);
const A=[...atlas].sort((a,b)=>a<b?-1:1);
assert.equal(A[A.length-1],M);
assert.equal(isqrt(M),rootM);
const F=new Map(A.map(x=>[x,f(x)]));
const sum=(A)=>A.reduce((a,b)=>a+b,0n);
const add=(A,k,v=1n)=>{A.set(k,(A.get(k)||0n)+v);};
const leafData=(m)=>{
 const by=new Map();
 for(const x of A){const r=mod(x,m);if(!by.has(r))by.set(r,[]);by.get(r).push(x);}
 return by;
};
const moments=(L,r,m)=>{
 const e=m/gcd(m,fp(r)),g=new Map(),sizes=new Map();
 for(const x of L)for(const y of L)for(const z of L){
  const val=F.get(x)+F.get(y)+F.get(z),w=(x+y+z-3n*r)/m;
  if(g.has(val))assert.equal(mod(w-g.get(val),e),0n);
  else g.set(val,w);
  add(sizes,val);
 }
 return sum([...sizes.values()].map(v=>v*v));
};
const fullLeaves=leafData(q);
const T6used=Z.map(z=>moments(fullLeaves.get(mod(z,q)),mod(z,q),q));
const shortBank=[...new Set([q,q/B(pa),q/B(pb),qall,K.left,K.right])].filter(m=>m>=2n);
let pooledA=0n,pooledB=0n,pooledMasked=0n,finiteActiveLarge=0,finiteActiveSmall=0,deletedLagCopies=0;
let maskChecks=0,originalProper=0n;
const markLedger={};
const exactLabel=(tri,m)=>tri.map(x=>mod(x,m)).join(',');
for(const m of shortBank){
 const leaves=leafData(m), good=new Map([...leaves].filter(([r,L])=>m/gcd(m,fp(r))>rootM));
 const T6=new Map([...good].map(([r,L])=>[r,moments(L,r,m)]));
 const info=[srcT,dstT].map(shore=>{
  const boxes=new Map(), byLag=new Map(), trueByLag=new Map(), bankSeen=new Map();
  const words=[...good.values()].flat();
  for(const x of words)for(const y of words)for(const z of words){
    const t0=shore(x,y,z), polynomial=t0*(t0+c);
    if(polynomial%m!==0n)continue;
    const tri=[x,y,z], lab=exactLabel(tri,m);
    if(!boxes.has(lab))boxes.set(lab,{score:new Map(),alive:0n,full:0n,tuple:tri,max:0});
    const box=boxes.get(lab);
    add(box.score,t0);box.full++;
    if(!polynomial){deletedLagCopies++;continue;}
    box.alive++;
    const name=tri.join(',');
    assert(!bankSeen.has(name));
    bankSeen.set(name,polynomial);
    if(!byLag.has(t0))byLag.set(t0,new Map());
    add(byLag.get(t0),lab);
    if(!trueByLag.has(t0))trueByLag.set(t0,[]);
    trueByLag.get(t0).push({tri,lab});
  }
  let moment=0n,live=0n,activeVolume=0n;
  for(const box of boxes.values()){
   if(!box.alive)continue;
   const labs=box.tuple.map(r=>mod(r,m)), counts=labs.map(r=>B(leaves.get(r).length));
   assert.equal(box.full,counts.reduce((a,b)=>a*b,1n));
   const L2=sum([...box.score.values()].map(v=>v*v));
   assert(L2**3n<=labs.reduce((a,r)=>a*T6.get(r),1n));
   const max=counts.reduce((a,b)=>a>b?a:b);
   if(max>12n){assert(box.alive*2n>=box.full);finiteActiveLarge++;}
   else {assert(box.alive*1728n>=box.full);finiteActiveSmall++;}
   live+=box.alive;activeVolume+=box.full;
   moment+=sum([...box.score].filter(([u])=>u!==0n&&u!==-c).map(([u,v])=>v*v));
  }
  assert.equal(live,B(bankSeen.size));
  assert(activeVolume<=1728n*live);
  for(const polynomial of bankSeen.values())assert.equal(polynomial%m,0n);
  return {moment,live,activeVolume,byLag,trueByLag};
 });
 const [X,Y]=info;
 let masked=0n,nonempty=0,unmaskedAtT=0n;
 for(const [s,x] of X.byLag){
  const y=Y.byLag.get(s); if(!y)continue;
  const As=[...x.keys()].sort(),Bs=[...y.keys()].sort().reverse();
  const e=new Map();
  for(let j=0;j<Math.min(As.length,Bs.length);j++)e.set(As[j]+'|'+Bs[j],j%2?1n:2n);
  const actualNorm=e.size?2n:0n;
  const product=sum([...e].map(([k,w])=>{const [r,s]=k.split('|');return x.get(r)*w*y.get(s);}));
  let byActual=0n;
  for(const a of X.trueByLag.get(s))for(const b0 of Y.trueByLag.get(s)){
    assert.equal(srcT(...a.tri),dstT(...b0.tri));
    assert.equal(srcT(...a.tri),s);
    byActual+=e.get(a.lab+'|'+b0.lab)||0n;
    if(new Set([b,bp,...a.tri,...b0.tri]).size===8)originalProper++;
    if(s===t&&m===q)unmaskedAtT++;
  }
  assert.equal(product,byActual);
  assert(product*product <= actualNorm*actualNorm*
      sum([...x.values()].map(v=>v*v))*sum([...y.values()].map(v=>v*v)));
  if(product)nonempty++;
  masked+=product;
 }
 if(m===q)assert(unmaskedAtT>=4n);
 pooledMasked+=masked;
 pooledA+=X.moment;pooledB+=Y.moment;maskChecks+=nonempty;
 markLedger[m.toString()]={activeQualifiedLeaves:good.size,liveMarks:[X.live,Y.live],masked,nonempty};
}
assert(pooledMasked*pooledMasked<=4n*pooledA*pooledB);
assert(pooledMasked>0n&&maskChecks>0&&originalProper>0n);
assert(finiteActiveLarge>0&&finiteActiveSmall>0&&deletedLagCopies>0);
console.log(JSON.stringify({fixture:{k,h,b,bp,U,V,t,c,tPrime:v,signedD:K.d,PellXY:[K.X,K.Y],actualQ:q,leftFactor:K.left,rightFactor:K.right,pa,pb,actualM:M,sqrtM:rootM,derivativeGcds:gs,effectiveEach:ge,effectiveStripAll:qall,physicalN:A.length,exactLeafSixths:T6used},cuts:{adjacent,negativePell,comp,threshold,aboveCount,aboveUpToSign:aboveCount/2,combinatorialMaxLow,admissibleMasks},bank:{pooledA,pooledB,pooledMasked,finiteActiveLarge,finiteActiveSmall,deletedLagCopies,maskChecks,originalProper,markLedger}},(_,v)=>typeof v==='bigint'?v.toString():v));

/* Independent original fixture: the first whole lag has no odd prime in its
   squareclass, yet its true full radical is > sqrt(actual raw height). */
const PQ=[15n,19n,22n,26n],NQ=[16n,17n,24n,25n];
const cub=x=>x*x*x, derivative=x=>3n*x*x;
assert.equal(sum(PQ.map(cub)),sum(NQ.map(cub)));
assert.equal(new Set(PQ.concat(NQ)).size,8);
const wholeRad=(x,D=1n)=>[...fac(x)].reduce((s,[p,e])=>D%p?s*p:s,1n);
const oddRad=(x,D=1n)=>[...fac(x)].reduce((s,[p,e])=>D%p&&e%2?s*p:s,1n);
const individualT=PQ.slice(1).map(x=>cub(PQ[0])+cub(x)-cub(NQ[0])-cub(NQ[1]));
const cyclicC=PQ.slice(1).map((x,i)=>cub(PQ[1+((i+1)%3)])-cub(x));
for(let i=0;i<3;i++) assert.equal(individualT[(i+1)%3], individualT[i]+cyclicC[i]);
assert.deepEqual(individualT,[1225n,5014n,11942n]);
assert.equal(cyclicC[0],3789n);
assert.deepEqual([...fac(individualT[0])],[[5n,2],[7n,2]]);
assert.equal(oddRad(individualT[0],cyclicC[0]),1n);
assert.equal(wholeRad(individualT[0],cyclicC[0]),35n);
const uncoupledSecond=wholeRad(individualT[1],cyclicC[0]);
assert.equal(uncoupledSecond,5014n);
const cyclicQ=individualT.map((z,i)=>wholeRad(z,cyclicC[i]));
assert.deepEqual(cyclicQ,[35n,2507n,1706n]);
for(let i=0;i<3;i++) for(let j=i+1;j<3;j++)assert.equal(gcd(cyclicQ[i],cyclicQ[j]),1n);

const augmented=[...new Set([...PQ,...NQ,...PQ.concat(NQ).map(z=>z-35n)])];
const tinyM=augmented.reduce((a,z)=>a>abs(z)?a:abs(z),0n);
assert.equal(tinyM,26n);
const goodAll=cyclicQ.map((modulus,i)=>PQ.concat(NQ).map(z=>{
 const derived=modulus/gcd(modulus,derivative(z));
 assert.equal(derived,wholeRad(individualT[i],cyclicC[i]*derivative(z)));
 assert(derived*derived>tinyM);
 return derived;
}));
assert.equal(new Set(augmented.map(z=>cyclicQ.map(q=>mod(z,q)).join(','))).size,augmented.length);
let finiteWholeSixthPairs=0;
for(let i=0;i<3;i++) for(const z of PQ.concat(NQ)){
 const modulus=cyclicQ[i],r=mod(z,modulus),eff=modulus/gcd(modulus,derivative(r));
 const leave=augmented.filter(x=>mod(x,modulus)===r), by=new Map();
 for(const a of leave)for(const b of leave)for(const c of leave){
  const t=cub(a)+cub(b)+cub(c), u=(a+b+c-3n*r)/modulus;
  if(by.has(t)){
    assert.equal((u-by.get(t))%eff,0n);
    finiteWholeSixthPairs++;
  } else by.set(t,u);
 }
}
assert(finiteWholeSixthPairs>0);

// Beyond this one record, frozen actual two-root straddling anchors and a
// small menu are evaluated on every literal 2+2-by-2+2 row of this alphabet.
// Whole-radical membership implies the prime support is in D times the menu
// word, even though that word need not see valuations. The odd menu differs.
const D=cyclicC[0],menu=new Set([1n,35n,5014n]);
const J1=PQ[1],J2=PQ[2], tinyF=new Map(augmented.map(x=>[x,cub(x)]));
const bank=[new Map(),new Map()];
for(const x of augmented)for(const y of augmented)for(const z of augmented){
 const a=cub(J1)+tinyF.get(x)-tinyF.get(y)-tinyF.get(z);
 const b=-cub(J2)-tinyF.get(x)+tinyF.get(y)+tinyF.get(z);
 add(bank[0],a);add(bank[1],b);
}
let menuWholeMass=0n,menuOddMass=0n,menuLagDisagreements=0;
const lagTally=[];
for(const [t,a] of bank[0]){
 const bb=bank[1].get(t)||0n;if(!t||!bb)continue;
 const R=wholeRad(t,D),O=oddRad(t,D);
 if(menu.has(R)){
   for(const p of fac(t).keys())assert.equal(D*R%p,0n);
   menuWholeMass+=a*bb;
 }
 if (menu.has(O))menuOddMass+=a*bb;
 if(menu.has(R)!==menu.has(O))menuLagDisagreements++;
 if(t===individualT[0]){
   assert(menu.has(R)&&menu.has(O));  // both words are in this diagnostic menu
   assert(R!==O&&R===35n&&O===1n);
   lagTally.push({t,full:R,odd:O,actualMass:a*bb});
 }
}
assert(lagTally.length===1&&menuWholeMass>0n&&menuOddMass>0n);
const oneWord=new Set([1n]);
let fullWord=0n,oddWord=0n;
for(const [t,a] of bank[0]){
 const b=bank[1].get(t)||0n;if(!t||!b)continue;
 if(oneWord.has(wholeRad(t,D)))fullWord+=a*b;
 if(oneWord.has(oddRad(t,D)))oddWord+=a*b;
}
assert(oddWord>fullWord); // true finite mask now distinguishes by counts
console.log(JSON.stringify({wholeSupportFixture:{positive:PQ,negative:NQ,actualM:tinyM,adjacentLags:individualT,cyclicDifferences:cyclicC,firstKernel1:oddRad(individualT[0],cyclicC[0]),firstRad35:wholeRad(individualT[0],cyclicC[0]),uncoupledSecond,cyclicQ,effectiveAll8:goodAll,finiteWholeSixthPairs},wholeVsOddFiniteMenu:{lagTally,menuLagDisagreements,menuWholeMass,menuOddMass,fullWord,oddWord}},(_,v)=>typeof v==='bigint'?v.toString():v));

/* Native frequency regression on the full fixed-pivot true stock: each actual
   t remains in W until after readback of its two native moduli. */
const fullPivot=new Map();
for(const [t,v0] of bank[0]){
 if(!t||t===-D)continue;
 const mass=v0*(bank[1].get(t)||0n);
 if(mass)fullPivot.set(t,mass);
}
const active=new Map(),deg1=new Map(),deg2=new Map();
const floorQ=7n;
for(const [t,mass] of fullPivot){
 const p1=wholeRad(t,D),p2=wholeRad(t+D,D);
 if(p1<=floorQ||p2<=floorQ)continue;
 assert.equal(gcd(p1,p2),1n);
 const key=p1+'|'+p2;
 if(!active.has(key)){
   active.set(key,{p1,p2,assigned:0n});
   add(deg1,p1);add(deg2,p2);
 }
 active.get(key).assigned+=mass;
}
const fpMemo=new Map(),dsMemo=new Map();
const primesFor=q=>{if(!fpMemo.has(q))fpMemo.set(q,[...fac(q).keys()]);return fpMemo.get(q);};
const ds=q=>{if(!dsMemo.has(q))dsMemo.set(q,primesFor(q).reduce((s,p)=>s.concat(s.map(d=>p*d)),[1n]));return dsMemo.get(q);};
const ram=(d,t)=>primesFor(d).reduce((s,p)=>s*(t%p===0n?p-1n:-1n),1n);
const low=(q,t,L0)=>sum(ds(q).filter(d=>d<=L0).map(d=>ram(d,t)));
const whole=(q,t)=>t%q===0n?q:0n;
const Tbig=sum([...fullPivot.values()]);
let activeMass=0n,massH=0n,ramHH=0,absLow1=0,absLow2=0,absLowBoth=0,badH=0n;
let bothNonNativeNonzero=0,reported=null,gcdPartitions=0;
const maxDeg=[...deg1.values(),...deg2.values()].reduce((a,b)=>a>b?a:b,0n);
for(const C of active.values()){
 const {p1,p2,assigned}=C;
 let H=0n,S1=0n,S2=0n,S12=0n,high=0n;
 const L1=p1/5n, L2=p2/5n;
 for(const [t,W] of fullPivot){
  const F1=whole(p1,t),F2=whole(p2,t+D);
  const R1=low(p1,t,L1),R2=low(p2,t+D,L2);
  if(F1&&F2)H+=W;
  S1+=W*R1*F2;S2+=W*F1*R2;S12+=W*R1*R2;
  high+=W*(F1-R1)*(F2-R2);
  if(!F1&&!F2&&R1&&R2)bothNonNativeNonzero++;
 }
 assert(H>=assigned);
 const den=p1*p2;
 assert.equal(high,H*den-S1-S2+S12);
 massH+=H;activeMass+=assigned;
 ramHH+=Number(high)/Number(den);
 absLow1+=Number(abs(S1))/Number(den);absLow2+=Number(abs(S2))/Number(den);
 absLowBoth+=Number(abs(S12))/Number(den);
 if(2n*high<H*den)badH+=H;
 if(p1===35n&&p2===5014n){
   // Do not call Ramanujan formulas in the route below: sum literal roots
   // of unity, explicitly testing the multiplicative order of each frequency.
   const roots=(q,n,L0,cut)=>{
    let r=0,im=0;
    for(let a=0;a<Number(q);a++){
     if(cut&&q/gcd(q,B(a))>L0)continue;
     const arg=2*Math.PI*Number(mod(B(a)*n,q))/Number(q);
     r+=Math.cos(arg);im+=Math.sin(arg);
    }
    return {r,im};
   };
   let hDirect=0,aDirect=0,bDirect=0,llDirect=0,hhDirect=0;
   for(const [t,W] of fullPivot){
    const U=roots(p1,t,L1,false),V=roots(p2,t+D,L2,false),
          U0=roots(p1,t,L1,true),V0=roots(p2,t+D,L2,true);
    assert(Math.abs(U.im)+Math.abs(V.im)+Math.abs(U0.im)+Math.abs(V0.im)<1e-7);
    const w=Number(W),den0=Number(p1*p2);
    hDirect+=w*U.r*V.r/den0;
    aDirect+=w*U0.r*V.r/den0;
    bDirect+=w*U.r*V0.r/den0;
    llDirect+=w*U0.r*V0.r/den0;
    hhDirect+=w*(U.r-U0.r)*(V.r-V0.r)/den0;
   }
   const close=(u,v)=>assert(Math.abs(u-v)<1e-7,[u,v].join(' '));
   close(hDirect,Number(H));
   close(aDirect,Number(S1)/Number(den));
   close(bDirect,Number(S2)/Number(den));
   close(llDirect,Number(S12)/Number(den));
   close(hhDirect,Number(high)/Number(den));
   // Primitive common running index on this observed cell: each literal CRT
   // pair occurs once over the period.
   const hits=new Set();
   for(let a=0n;a<den;a++)hits.add(mod(a,p1)+','+mod(a,p2));
   assert.equal(B(hits.size),den);
   reported={p1,p2,L1,L2,assigned,H,hDirect,LLNumerator:S12,HHNumerator:high,hhDirect,CRTIndexPairs:hits.size};
 }
}
assert(reported&&bothNonNativeNonzero>0&&Tbig>=activeMass);
assert(Number(badH)<=2*(absLow1+absLow2+absLowBoth)+1e-7);
let maximumLLFixedT=0;
for(const [t] of fullPivot){
 const gMemo=new Map();
 for(const {p1,p2} of active.values()){
  const g1=gcd(p1,t),g2=gcd(p2,t+D),key=g1+','+g2;
  if(!gMemo.has(key))gMemo.set(key,{qa:new Set(),qb:new Set()});
  gMemo.get(key).qa.add(p1);gMemo.get(key).qb.add(p2);
 }
 gcdPartitions+=gMemo.size;
 let e=0;
 for(const {p1,p2} of active.values())e+=Math.abs(Number(low(p1,t,p1/5n)*low(p2,t+D,p2/5n))/Number(p1*p2));
 maximumLLFixedT=Math.max(maximumLLFixedT,e);
}
console.log(JSON.stringify({fullPivotFourier:{trueStock:Tbig,lagSupport:fullPivot.size,activeCells:active.size,activeAssigned:activeMass,unfilteredMassSummed:massH,ramHH,maxDeg,absLow1,absLow2,absLowBoth,badH,bothNonNativeNonzero,gcdPartitions,maximumLLFixedT,reported}},(_,v)=>typeof v==='bigint'?v.toString():v));

/* The same Tarry–Escott family supplies a genuinely larger six-modulus
   fixture, using real negative quartets and a fixed four-positive anchor. */
let six=null;
for(let h=2n;h<=300n;h++){
 const P=plus.map(x=>B(x)+h),N=minus.map(x=>B(x)+h);
 const hs=pairs.map(I=>cub(P[I[0]])+cub(P[I[1]])),s0=cub(N[0])+cub(N[1]);
 if(new Set(hs).size!==6)continue;
 const fixedD=hs.reduce((l,x,i)=>l*hs.slice(i+1).reduce((a,y)=>a*(x-y),1n),1n);
 const ts=hs.map(u=>u-s0);
 if(ts.some(t=>!t))continue;
 const mods=ts.map(t=>wholeRad(t,fixedD)),M=h+11n,prod=mods.reduce((a,b)=>a*b,1n);
 if(mods.some(q=>q*q<=M)||prod<=4n*M**3n)continue;
 for(let j=0;j<6;j++)for(let k=j+1;k<6;k++)assert.equal(gcd(mods[j],mods[k]),1n);
 six={P,N,hs,s0,fixedD,ts,mods,M,prod};
 break;
}
assert(six,'no six-modulus real fixture');
const A6=Array.from({length:12},(_,j)=>six.P[0]+B(j));
const totalP=sum(six.P.map(cub));
assert.equal(totalP,sum(six.N.map(cub)));
const rawNegPairs=new Map();
for(const a of A6)for(const b of A6)add(rawNegPairs,cub(a)+cub(b));
const bySdirect=new Map();
for(const a of A6)for(const b of A6)for(const c of A6)for(const d of A6){
 const s=cub(a)+cub(b);
 if(s+cub(c)+cub(d)===totalP&&!six.hs.includes(s))add(bySdirect,s);
}
const bySpairs=new Map();
for(const [s,n] of rawNegPairs){
 const p=rawNegPairs.get(totalP-s)||0n;
 if(p&&!six.hs.includes(s))bySpairs.set(s,n*p);
}
assert.equal(bySpairs.size,bySdirect.size);
for(const [s,v] of bySdirect)assert.equal(v,bySpairs.get(s));
assert(bySdirect.size>=6&&bySdirect.has(six.s0));
const eg=(a,b)=>{
 if(b===0n)return [a,1n,0n];
 const [d,x,y]=eg(b,a%b);return [d,y,x-(a/b)*y];
};
let readSix=0n,N6=1n;
for(let i=0;i<6;i++){
 const q=six.mods[i],[d,u,v]=eg(N6,q);
 assert.equal(d,1n);
 readSix+=N6*mod((six.hs[i]-readSix)*u,q);N6*=q;
}
assert.equal(N6,six.prod);
assert.equal(readSix,six.s0);
let actualH=0n,filled=0,sixHH=0,sixFull=0;
for(const [s,v] of bySdirect){
 const fs=six.mods.map((q,i)=>whole(q,six.hs[i]-s));
 let rom=1;
 for(let i=0;i<6;i++){
   const q=six.mods[i],r=low(q,six.hs[i]-s,q/5n);
   rom*=Number(fs[i]-r)/Number(q);
 }
 sixHH+=Number(v)*rom;
 if(fs.every(x=>x>0n)){actualH+=v;filled++;assert.equal(s,six.s0);}
 sixFull+=Number(v)*fs.reduce((a,b,i)=>a*Number(b)/Number(six.mods[i]),1);
}
assert.equal(actualH,bySdirect.get(six.s0));assert.equal(filled,1);assert.equal(sixFull,Number(actualH));
console.log(JSON.stringify({sixReal:{positive:six.P,negative:six.N,M:six.M,actualShifts:six.ts,moduli:six.mods,product:six.prod,fullWCount:sum([...bySdirect.values()]),fullSLags:bySdirect.size,crtExactly:readSix,assignedMass:actualH,sixHH,sixFull}},(_,v)=>typeof v==='bigint'?v.toString():v));
