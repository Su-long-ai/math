'use strict';
const assert=require('node:assert/strict');
const N=64, NN=76, primes=[31,37,43,61,67,73];
const pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2],[1,2,0,3],[1,3,0,2],[2,3,0,1]];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const cj=a=>[a[0],-a[1]];
const norm=a=>Math.hypot(...a);
const scale=(a,b)=>[a[0]*b,a[1]*b];
const sum=a=>a.reduce(add,[0,0]);
const e=t=>[Math.cos(2*Math.PI*t),Math.sin(2*Math.PI*t)];
const w=[e(0),e(1/3),e(2/3)];
const near=(a,b,ep=1e-8)=>assert(norm(add(a,scale(b,-1)))<ep,'complex mismatch '+JSON.stringify([a,b]));
const md=(a,p)=>((a%p)+p)%p;
const score=(a,b)=>a*a*a+b*a;
const slots=(a,ix)=>ix.map(j=>a[j]);
const vals=a=>a.reduce((s,t)=>s+t,0);
const id=(a,b,c,d)=>((a*65+b)*65+c)*65+d;
const unpack=z=>{const o=[]; for(let j=0;j<4;j++){o.unshift(z%65);z=Math.floor(z/65);}return o;};
const sig=(a)=>a.slice().sort((x,y)=>x-y).join(',');
function findCollisions(f) {
  const bank=new Map(), out=[];
  for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)for(let c=b+1;c<=N;c++)for(let d=c+1;d<=N;d++){
    const s=f[a]+f[b]+f[c]+f[d], q=id(a,b,c,d), prev=bank.get(s);
    if(prev===undefined){bank.set(s,q);continue;}
    const row=[a,b,c,d];
    for(const r of (typeof prev==='number'?[prev]:prev)){
      const t=unpack(r); if(t.every(x=>!row.includes(x))) out.push({s,row,t});
    }
    if(typeof prev==='number') bank.set(s,[prev,q]); else prev.push(q);
  }
  return out;
}
function fixture(f,coll,p) {
  const edges=[], owners=new Map(), distinct=new Set(), b=f[1]-1;
  const dp=x=>3*x*x+b;
  const goodBinary=(a,d)=>md(a**3+d**3,p)&&
    md(pow(md(dp(d),p),3,p)-pow(md(dp(a),p),3,p),p)&&
    md(3*(a*md(dp(d),p)**2+d*md(dp(a),p)**2),p);
  for(const {s,row,t} of coll){
    if(new Set(row.concat(t).map(x=>md(f[x],p))).size!==8)continue;
    for(const l of pairs)for(const r of pairs){
      const x=slots(row,l),y=slots(t,r),g=x.map(z=>f[z]),h=y.map(z=>f[z]);
      const k=g[0]+g[1]-h[0]-h[1],c=g[0]+g[1]-h[2]-h[3];
      if(!k||md(k,p)||!c||!md(c,p))continue;
      const t0=md(g[0]+g[1],p),s0=md(-h[2]-h[3],p), c0=md(c,p);
      if(!t0||!s0||t0===s0||md(t0+s0,p)===0)continue;
      if(!md(27*t0*t0+16*b**3,p)||!md(27*s0*s0+16*b**3,p)||
         !md(27*c0*c0+16*b**3,p)||!md(27*c0*c0+64*b**3,p))continue;
      const X=[x[0],x[1],-y[2],-y[3]],Y=[y[0],y[1],-x[2],-x[3]];
      if(![X.slice(0,2),X.slice(2),Y.slice(0,2),Y.slice(2)].every(t=>goodBinary(...t)))continue;
      const dd=X.map((u,i)=>Y[i]-u), A=vals(dd.map(u=>u**3));
      const C=vals(dd.map((u,i)=>dp(X[i])*u));
      if(!md(A,p)||!md(C,p)||!md(C-A,p))continue;
      const lambda=md(md(C,p)*pow(md(A,p),p-2,p),p);
      const R=X.map((u,i)=>md(u+lambda*dd[i],p));
      const first=md(score(R[0],b)+score(R[1],b),p), second=md(score(R[2],b)+score(R[3],b),p);
      if(first===t0||second===s0)continue;
      assert.equal(md(first+second,p),c0);
      const E={x,y,g,h,k,c,s,geometry:{t0,s0,c0,lambda,R,first,second},U:[x[0],x[1],y[2],y[3]],V:[y[0],y[1],x[2],x[3]],D:g.map((a,i)=>a-h[i]),key:s+':'+row+':'+t};
      edges.push(E); distinct.add(E.key);const lease=owners.get(E.U.join(','))||[];lease.push(E);owners.set(E.U.join(','),lease);
    }
  }
  return {edges,owners,distinct};
}
const pow=(x,k,p)=>{let n=1;for(;k;k>>=1,x=x*x%p)if(k&1)n=n*x%p;return n;};
function test(b){
  const f=Array.from({length:NN+1},(_,x)=>score(x,b));
  const coll=findCollisions(f); assert(coll.length>100);
  let choice;
  for(const p of primes){
    const F=fixture(f,coll,p);
    if(F.distinct.size<12)continue;
    const anchorPool=[];
    for(let a=N+1;a<=NN;a++)for(let b=N+1;b<=NN;b++)if(a!==b)anchorPool.push({a,b,z:f[a]-f[b]});
    const signedDigits=Array.from({length:9},(_,i)=>[Math.floor(i/3)-1,i%3-1]);
    const isUnit=(edge,zz)=>edge.g.concat(edge.h).every(t=>!zz.includes(md(t,p)));
    outer: for(const a of anchorPool)for(const d of anchorPool){
      if(new Set([a.a,a.b,d.a,d.b]).size!==4)continue;
      const anchors=[a,d], zz=anchors.map(x=>md(x.z,p));
      const shift=signedDigits.map(v=>md(v[0]*zz[0]+v[1]*zz[1],p)); if(new Set(shift).size!==9)continue;
      const kept=new Map();
      for(const E of F.edges) if(!kept.has(E.key)&&isUnit(E,zz)) kept.set(E.key,E);
      if(kept.size<12) continue;
      for(const E of kept.values()){
        const r=F.owners.get(E.U.join(','));
        const E1=r.find(T=>T.key!==E.key && sig(T.V.map(x=>md(f[x],p)))!==sig(E.V.map(x=>md(f[x],p))) &&
          T.D.some((u,i)=>md(u-E.D[i],p)!==0)&&isUnit(T,zz));
        if(E1){choice={...F,p,anchors,zz,kept,shift,signedDigits,E,E1,r:r.filter(T=>isUnit(T,[zz[1]]))};break outer;}
      }
    }
    if(choice)break;
  }
  assert(choice,'No same-owner distinct-target physical fixture for b='+b);
  const {p,anchors,zz,kept,signedDigits,shift,E,E1,r}=choice;
  const zr=Array.from({length:p-1},(_,i)=>i+1).map(x=>pow(x,(p-1)/3,p)).find(x=>x!==1);
  const chi=x=>{const v=md(x,p);if(!v)return null;return [1,zr,zr*zr%p].indexOf(pow(v,(p-1)/3,p));};
  const ratio=(x,y)=>md(x*pow(md(y,p),p-2,p),p);
  const word=edge=>anchors.flatMap(({z})=>edge.g.map((g,i)=>chi(ratio(g-z,edge.h[i]-z))));
  const source=[...E.U.map(x=>md(f[x],p))], target=E.V.map(x=>md(f[x],p)), target1=E1.V.map(x=>md(f[x],p));
  const signs=[-1,-1,1,1], exponent=Array(p).fill(0);
  for(let i=0;i<4;i++){exponent[target[i]]+=signs[i];exponent[target1[i]]-=signs[i];}
  assert.deepEqual(E.U,E1.U);
  assert(exponent.some(x=>md(x,3)!==0),'target quotient became a cube');
  const slot=E.D.findIndex((x,i)=>md(x-E1.D[i],p)!==0);assert(slot>=0);
  const diff=E.D[slot]-E1.D[slot]; assert(md(diff,p)!==0 && md(E.k-E1.k,p)===0);
  const pairUniform=[], zeroSource=[];
  for(let z=0;z<p;z++){
    const fullUnit=E.g.concat(E.h,E1.g,E1.h).every(s=>md(s-z,p)!==0);
    if(!fullUnit){if(source.includes(z))zeroSource.push(z);continue;}
    const a=vals(E.g.map((x,i)=>chi(x-z)-chi(E.h[i]-z)));
    const a1=vals(E1.g.map((x,i)=>chi(x-z)-chi(E1.h[i]-z)));
    const rebuilt=vals(exponent.map((ord,x)=>ord?ord*chi(x-z):0));
    assert.equal(md(a-a1,3),md(rebuilt,3));
    pairUniform.push(mul(w[md(rebuilt,3)],e(z*diff/p)));
  }
  assert.equal(zeroSource.length,4);
  assert(pairUniform.length>=p-12);
  assert(norm(sum(pairUniform))<pairUniform.length-0.01);
  const sigmaCount=Array(p).fill(0), ordinaryScoreCount=Array(p).fill(0);
  for(let a=1;a<=NN;a++){
    ordinaryScoreCount[md(f[a],p)]++;
    for(let b=1;b<=NN;b++)sigmaCount[md(f[a]-f[b],p)]++;
  }
  assert.equal(vals(sigmaCount),NN**2);
  const sigma=sigmaCount.map(x=>x/NN**2);
  let fourierCollision=0;
  for(let j=0;j<p;j++){
    const a=sum(sigma.map((x,r)=>scale(e(j*r/p),x)));
    const b=sum(ordinaryScoreCount.map((x,r)=>scale(e(j*r/p),x/NN)));
    near(a,[norm(b)**2,0]); fourierCollision+=norm(a)**2/p;
  }
  const sigmaCollision=vals(sigma.map(s=>s*s));
  assert(Math.abs(sigmaCollision-fourierCollision)<1e-10);
  const holes=new Set(E.g.concat(E.h).map(x=>md(x,p)));
  assert.equal(holes.size,8);
  const badMass=vals([...holes].map(z=>sigmaCount[z]));
  let direct=0;
  for(let a=1;a<=NN;a++)for(let b=1;b<=NN;b++)direct+=Number(holes.has(md(f[a]-f[b],p)));
  assert.equal(badMass,direct);assert(badMass>0&&badMass<NN**2);
  // Verify complete mixed coefficients and the exact change of measure on actual same-owner rows.
  const active=Array.from({length:p},(_,z)=>{
    const summands=r.map(T=>{
      if(T.g.concat(T.h).some(x=>md(x-z,p)===0))return [0,0];
      const chiWord=md(vals(T.g.map((x,i)=>chi(x-z)-chi(T.h[i]-z)))+
         vals(T.g.map((x,i)=>chi(x-zz[1])-chi(T.h[i]-zz[1]))),3);
      return mul(w[chiWord],e((z*T.D[slot])/p+T.D[slot]/(p*p)));
    });
    return scale(sum(summands),1/r.length);
  });
  const weightedL1=vals(active.map((x,z)=>norm(x)*sigma[z]));
  const uniformSecond=vals(active.map(x=>norm(x)**2))/p;
  assert(weightedL1<=Math.sqrt(p*sigmaCollision*uniformSecond)+1e-10);
  const selected=[E,E1,...[...kept.values()].filter(T=>T.key!==E.key&&T.key!==E1.key).slice(0,20)];
  const words=new Set();
  for(const T of selected){
    assert.equal(vals(T.g),T.s);assert.equal(vals(T.h),T.s);
    assert.equal(new Set(T.x.concat(T.y)).size,8);
    assert.equal(new Set(T.g.concat(T.h).map(x=>md(x,p))).size,8);
    assert.equal(md(T.k,p),0);assert.notEqual(T.k,0);
    assert(T.geometry&&T.geometry.lambda!==0&&T.geometry.lambda!==1);
    assert.notEqual(T.geometry.first,T.geometry.t0);assert.notEqual(T.geometry.second,T.geometry.s0);
    assert.equal(T.D[0]+T.D[1],T.k);assert.equal(T.D[2]+T.D[3],-T.k);
    assert(T.D.every(x=>md(x,p)!==0));
    assert(anchors.every(({a,b})=>!T.x.concat(T.y).includes(a)&&!T.x.concat(T.y).includes(b)));
    const o=word(T);words.add(o.join(''));
    assert(o.every(k=>[0,1,2].includes(k)));
    anchors.forEach(({z},j)=>T.g.forEach((x,i)=>assert.equal(o[4*j+i],md(chi(x-z)-chi(T.h[i]-z),3))));
    shift.forEach((s,j)=>{
      assert.equal(s,md(signedDigits[j][0]*anchors[0].z+signedDigits[j][1]*anchors[1].z,p));
      near(e(s*T.k/p),[1,0]);
      for(const x of T.D)if(s){
        assert.notEqual(md(s*x,p),0);
        near(e((1/(p*p)+s/p)*x),mul(e(x/(p*p)),e(s*x/p)));
      }
    });
  }
  assert(selected.length>=12&&words.size>1);
  // Full Fourier inversion versus direct use of a word-dependent physical weight.
  const J=3**8, targetWord=word(E);
  for(const s of shift){
    let reconstruction=[0,0], directWord=[0,0];
    for(const T of selected){
      const ww=word(T), ph=e((1/(p*p)+s/p)*T.D[slot]);
      if(ww.join('')===targetWord.join('')) directWord=add(directWord,ph);
      let C=[0,0];
      for(let m=0;m<J;m++){
        let o=m,k=0;for(let j=0;j<8;j++,o=Math.floor(o/3)) k+=(o%3)*(ww[j]-targetWord[j]);
        C=add(C,w[md(k,3)]);
      }
      reconstruction=add(reconstruction,mul(scale(C,1/J),ph));
    }
    near(reconstruction,directWord,1e-7);
  }
  return {b,p,collisions:coll.length,fullMarkedOrdered:choice.edges.length,acceptedAfterAnchorDistinct:kept.size,testedDistinctOctets:selected.length,words:words.size,anchors,orderedPairs:NN**2,sigmaCollision,pSigmaCollision:p*sigmaCollision,holes:badMass,mixedPairUnitZ:pairUniform.length,mixedPairMagnitude:norm(sum(pairUniform)),sameOwner:E.U,slot:slot+1,targetPair:[E.V,E1.V],examples:[E,E1],lifts:shift,uniformSecond,weightedL1,limits:'Finite identity/calibration only; no asymptotic equidistribution or prescribed lower threshold on this alphabet.'};
}
[0,5].forEach(b=>console.log(JSON.stringify(test(b))));
