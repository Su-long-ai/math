// True raw six-slot affine rank, including the collectively primitive mod-6 obstruction.
'use strict';
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const P = 1000000007n, independentPrime = (1n<<61n)-1n;
const mod = (x,p) => ((x%p)+p)%p;
function pow(a,j,p) {
  let b=1n;
  for(a=mod(a,p);j>0n;j>>=1n,a=a*a%p) if(j&1n) b=b*a%p;
  return b;
}
function lucasLehmer(p,k) {
  assert.equal(p,(1n<<BigInt(k))-1n);
  let r=4n;
  for(let j=0;j<k-2;j++) r=mod(r*r-2n,p);
  return r===0n;
}
assert(lucasLehmer(independentPrime,61));
const abs = x=>x<0n?-x:x;
const gcd = (a,b)=>b?gcd(b,a%b):abs(a);
const feature = six=>six.flatMap(a=>{const x=BigInt(a);return [x,x*x,x*x*x];}).slice(0,17);
// The raw-power lattice already has universal binomial denominators. These
// coordinates project the primitive integer score kernel isomorphically to
// Z^17: omit the last slot's linear coordinate (kappa=0) or its third
// binomial coefficient (kappa=5), where the normalized equation has a unit.
function saturated(six, kappa){
  const q=six.flatMap(a=>{const x=BigInt(a);return [x,x*(x-1n)/2n,x*(x-1n)*(x-2n)/6n];});
  assert(kappa===0 || kappa===5);
  q.splice(kappa===0?15:17,1);
  return q;
}
function insertion(pivots, v, p) {
  v=v.map(x=>mod(x,p));
  for(let j=0;j<17;j++){
    if(!v[j]) continue;
    if(!pivots.has(j)){
      const inv=pow(v[j],p-2n,p), row=v.map(x=>x*inv%p);
      assert.equal(row[j],1n);
      return [j,row];
    }
    const x=v[j], g=pivots.get(j);
    v=v.map((z,i)=>mod(z-x*g[i],p));
  }
  return null;
}
function determinant(A) {
  const B=A.map(row=>row.slice()), n=B.length;
  let old=1n, sign=1n;
  for(let j=0;j<n-1;j++){
    if(B[j][j]===0n){
      const k=B.findIndex((row,i)=>i>j && row[j]!==0n);
      if(k<0) return 0n;
      [B[j],B[k]]=[B[k],B[j]]; sign=-sign;
    }
    const pivot=B[j][j]; assert(pivot!==0n);
    for(let k=j+1;k<n;k++) {
      for(let l=j+1;l<n;l++){
        const c=B[k][l]*pivot-B[k][j]*B[j][l];
        assert.equal(c%old,0n);
        B[k][l]=c/old;
      }
      B[k][j]=0n;
    }
    old=pivot;
  }
  return sign*B[n-1][n-1];
}
const anchors=[1,2];
const normal=Array(17).fill(0n); normal[0]=2n; normal[12]=3n;
assert(normal.every(c=>gcd(c,6n)>1n)); // EACH entry is a nonunit.
assert.equal(normal.reduce(gcd,6n),1n); // COLLECTIVELY primitive.
const level = six=>Number(mod(2n*BigInt(six[0])+3n*BigInt(six[4]),6n));
const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0n);
function exactWitness(records, constantLevel, f, kappa) {
  for(let attempt=0;attempt<13;attempt++){
    const live=new Set(anchors), chosen=[], pivots=new Map(), sat2=new Map(), sat3=new Map();
    let first, firstSat;
    // Coprime index strides give deterministic different initial greedy choices.
    let order=1+attempt*29;
    while(gcd(BigInt(order),BigInt(records.length))!==1n) order++;
    const skip=attempt*4231%records.length;
    for(let k=0;k<records.length && chosen.length<18;k++){
      const six=records[(skip+k*order)%records.length];
      if(six.some(x=>live.has(x))) continue;
      const q=feature(six), sn=saturated(six,kappa);
      if(first){
        const ordinary=insertion(pivots,q.map((x,i)=>x-first[i]),P);
        if(!ordinary) continue;
        if(constantLevel===null){
          const v=sn.map((x,i)=>x-firstSat[i]);
          const p2=insertion(sat2,v,2n), p3=insertion(sat3,v,3n);
          if(!p2||!p3) continue;
          sat2.set(...p2); sat3.set(...p3);
        }
        pivots.set(...ordinary);
      } else {first=q;firstSat=sn;}
      chosen.push(six); six.forEach(x=>live.add(x));
    }
    if(chosen.length!==18) continue;
    assert.equal(pivots.size,17);
    assert.equal(live.size,110);
    const rows=chosen.map(feature), A=rows.slice(1).map(row=>row.map((x,i)=>x-rows[0][i]));
    let D=determinant(A);
    assert.notEqual(D,0n);
    if(D<0n){
      [A[15],A[16]]=[A[16],A[15]];
      [chosen[16],chosen[17]]=[chosen[17],chosen[16]];
      D=determinant(A);
    }
    assert(D>0n && D%P!==0n);
    assert(D%independentPrime!==0n);
    const sat=chosen.map(row=>saturated(row,kappa));
    const satA=sat.slice(1).map(row=>row.map((z,i)=>z-sat[0][i]));
    const E=abs(determinant(satA));
    assert(E>0n);
    assert.equal(D,E*2n**6n*6n**(kappa===0?6n:5n));
    assert(E%independentPrime!==0n);
    if(constantLevel===null) { assert.equal(sat2.size,17); assert.equal(sat3.size,17); assert.equal(gcd(E,6n),1n); }
    else { assert(satA.every(row=>mod(dot(row,normal),6n)===0n)); assert.equal(E%6n,0n); }
    chosen.forEach(six=>{
      assert.equal(new Set(six).size,6);
      assert(f(1)+f(six[0])+f(six[1])+f(six[2])===f(2)+f(six[3])+f(six[4])+f(six[5]));
    });
    if(constantLevel!==null) {
      assert(chosen.every(six=>level(six)===constantLevel));
      assert(A.every(row=>mod(dot(row,normal),6n)===0n));
      const witness2=normal.map(x=>mod(x,2n)), witness3=normal.map(x=>mod(x,3n));
      assert(witness2.some(Boolean)&&witness3.some(Boolean));
      assert(A.every(row=>mod(dot(row,witness2),2n)===0n && mod(dot(row,witness3),3n)===0n));
      assert.equal(D%6n,0n);
    }
    return {level:constantLevel,selected:chosen,distinctRawRoots:live.size,rank:pivots.size,
      positiveDeterminant:String(D), detMod6:String(D%6n),
      independentPrime:String(independentPrime), detModIndependentPrime:String(D%independentPrime),
      detModRankPrime:String(D%P), saturatedDeterminant:String(E), saturatedDetMod6:String(E%6n),
      certificateHash:createHash('sha256').update(JSON.stringify(chosen)).digest('hex')};
  }
  throw Error('No 18 disjoint affine-basis sextuples in this genuine bank');
}
function run(κ,seed) {
  const f=x=>x*x*x+κ*x, D=f(2)-f(1);
  const roots=Array.from({length:401},(_,i)=>i-200).filter(x=>x!==1 && x!==2);
  let state=seed>>>0;
  const next=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;};
  function triple(){
    while(true) {
      const A=roots[next()%roots.length], B=roots[next()%roots.length], C=roots[next()%roots.length];
      if(A!==B && A!==C && B!==C) return [A,B,C];
    }
  }
  const score=t=>f(t[0])+f(t[1])+f(t[2]);
  const pre=new Map(), probes=360000, bank=350000;
  for(let i=0;i<bank;i++){
    const t=triple(), s=score(t);
    const q=pre.get(s);
    if(!q) pre.set(s,[t]); else if(q.length<5) q.push(t);
  }
  const records=[], bins=Array.from({length:6},()=>[]), done=new Set();
  for(let i=0;i<probes;i++){
    const U=triple(), s=score(U);
    for(const V of pre.get(s-D)||[]){
      if(U.some(x=>V.includes(x))) continue;
      const six=U.concat(V), key=six.join(',');
      if(done.has(key)) continue;
      done.add(key);
      assert.equal(score(U)-score(V),D);
      records.push(six); bins[level(six)].push(six);
    }
  }
  assert(records.length>500);
  const largest=bins.findIndex(z=>z.length===Math.max(...bins.map(w=>w.length)));
  const full=exactWitness(records,null,f,κ), collective=exactWitness(bins[largest],largest,f,κ);
  const log={polynomial:'x^3+'+κ+'x',anchors,anchorScoreDifference:D,bank,probes,
    scoredBankSize:pre.size,physicalSextuples:records.length,levelCounts:bins.map(c=>c.length),
    mod6NormalNonzero:[['slot1 raw',2],['slot5 raw',3]], full,collective};
  console.log(JSON.stringify(log));
}
run(0,0x217eb491);
run(5,0x51ddb9a3);
