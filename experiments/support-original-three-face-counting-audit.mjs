import assert from 'node:assert/strict';
const f=x=>x*x*x;
const sign=[1,-1,-1,1,-1,1,1,-1];
const face=(a,j)=>a.reduce((u,x,i)=>u+(((i>>(2-j))&1)===0?sign[i]*f(x):0),0);
const allScore=a=>a.reduce((u,x,i)=>u+sign[i]*f(x),0);
const allRaw=a=>a.reduce((u,x,i)=>u+sign[i]*x,0);
const proper=a=>{
  if(new Set(a).size!==8)return false;
  const v=a.map((x,i)=>sign[i]*f(x)), cache=[0];
  for(let j=1;j<255;j++){const x=j&-j,k=31-Math.clz32(x);cache[j]=cache[j-x]+v[k];if(cache[j]===0)return false;}
  return true;
};
const add=(map,key,v=1)=>map.set(key,(map.get(key)||0)+v);
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]));
function findFiveAnchors(){
  const A=Array.from({length:63},(_,i)=>i+1).filter(x=>![1,9,10,12].includes(x));
  const targets=new Map();
  for(const a of A)for(const u of A)if(a!==u){
    const t=f(a)+f(u)+1729;
    if(!targets.has(t))targets.set(t,[]);targets.get(t).push([a,u]);
  }
  for(let I=0;I<A.length;I++)for(let J=I+1;J<A.length;J++)
  for(let K=J+1;K<A.length;K++)for(let L=K+1;L<A.length;L++){
    const ns=[A[I],A[J],A[K],A[L]];
    const want=ns.reduce((s,x)=>s+f(x),0);
    if(!targets.has(want))continue;
    for(const [a,u] of targets.get(want))for(const [b,c,d,e] of perms(ns)){
      if(ns.includes(a)||ns.includes(u))continue;
      const x=[a,d,c,1,b,12,u,e],y=[a,d,c,9,b,10,u,e];
      assert.equal(allScore(x),0);assert.equal(allScore(y),0);
      if(allRaw(x)%3!==0||allRaw(x)===0||allRaw(y)===0)continue;
      const fx=[0,1,2].map(i=>face(x,i)),fy=[0,1,2].map(i=>face(y,i));
      const ps=[13,7,5];
      if(fx.some((v,i)=>v===0||v%ps[i]!==0)||fy.some((v,i)=>v===0||v%ps[i]!==0))continue;
      if(!proper(x)||!proper(y))continue;
      assert.equal(allRaw(y)%3,0);
      return {primes:ps,rawPrime:3,trueFiveAnchors:[a,d,c,b,e],x,y,fx,fy,allRaw:[allRaw(x),allRaw(y)]};
    }
  }
  return null;
}
const fx=findFiveAnchors();
assert.ok(fx,"genuine distinct completions for all three faces and raw prime");
console.log(JSON.stringify({fiveAnchorAmbiguity:fx}));
function words(A,k,fn){const walk=u=>{if(u.length===k){fn(u);return;}for(const x of A)walk([...u,x]);};walk([]);}

function findMaskedFiveAnchors(){
  const A=Array.from({length:99},(_,i)=>i+1).filter(x=>![1,9,10,12].includes(x));
  const targets=new Map();
  for(const a of A)for(const u of A)if(a!==u){
    const t=f(a)+f(u)+1729;
    if(!targets.has(t))targets.set(t,[]);targets.get(t).push([a,u]);
  }
  for(let I=0;I<A.length;I++)for(let J=I+1;J<A.length;J++)
  for(let K=J+1;K<A.length;K++)for(let L=K+1;L<A.length;L++){
    const ns=[A[I],A[J],A[K],A[L]], want=ns.reduce((s,x)=>s+f(x),0);
    if(!targets.has(want))continue;
    for(const [a,u] of targets.get(want)){
      if(ns.includes(a)||ns.includes(u))continue;
      if((a+u+1+12-ns.reduce((s,x)=>s+x,0))%3!==0)continue;
      for(const [b,c,d,e] of perms(ns)){
        const x=[a,d,c,u,b,1,12,e],y=[a,d,c,u,b,9,10,e];
        const fx=[0,1,2].map(i=>face(x,i)),fy=[0,1,2].map(i=>face(y,i));
        if(fx[1]%13!==0||fx[2]%7!==0||[...fx,...fy].includes(0))continue;
        if(allRaw(x)===0||allRaw(y)===0||!proper(x)||!proper(y))continue;
        const genuineRaw=[...new Set(x.concat(y))];
        for(const p of [17,23,29,41,47,53,59,71,83,89,101]){
          if(fx[0]%p!==0||fy[0]%p!==0)continue;
          if(new Set(genuineRaw.map(v=>f(v)%p)).size!==genuineRaw.length)continue;
          assert.equal(allScore(x),0);assert.equal(allScore(y),0);
          assert.deepEqual(fy.map((v,i)=>v%[p,13,7][i]),[0,0,0].map((v,i)=>Object.is(fy[i]%[p,13,7][i],-0)?-0:0));
          assert.equal(allRaw(y)%3===0,true);
          return {superlinear:p,globalPInjective:true,pairSmallPrimes:[13,7],rawPrime:3,trueFiveAnchors:[a,d,c,b,e],x,y,fx,fy,allRaw:[allRaw(x),allRaw(y)]};
        }
      }
    }
  }
  return null;
}
const maskedFx=findMaskedFiveAnchors();
assert.ok(maskedFx,"genuine ambiguity surviving superlinear global score-mod-p injection");
console.log(JSON.stringify({maskedFiveAnchorAmbiguity:maskedFx}));
function exactReceivers(A){
  const bucket=new Map(), chord=new Map(), sums=new Map();
  words(A,2,([x,y])=>{
    let w=f(x)-f(y),v=f(x)+f(y);
    if(!chord.has(w))chord.set(w,[]);chord.get(w).push([x,y]);
    if(!sums.has(v))sums.set(v,[]);sums.get(v).push([x,y]);
  });
  words(A,4,u=>{
    let t=f(u[0])-f(u[1])-f(u[2])+f(u[3]);
    if(!bucket.has(t))bucket.set(t,[]);bucket.get(t).push(u);
  });
  const triple=new Map(),pair=new Map();
  let total=0,clean=0;
  for(const G of bucket.values())for(const u of G)for(const v of G){
    const a=u.concat(v),fs=[0,1,2].map(i=>face(a,i));
    add(triple,fs.join(','));total++;
    if(proper(a)){add(pair,fs.slice(0,2).join(','));clean++;}
  }
  let exceptions=0;
  for(const [key,n] of triple){
    const [t1,t2,t3]=key.split(',').map(Number);
    let N=0;
    for(const C0 of sums.keys()){
      const lambda=t1+t2+t3-C0;
      const v=[C0,t1-lambda,t2-lambda,t3-lambda];
      if(v.includes(0))exceptions++;
      if(!v.every(x=>sums.has(x)))continue;
      for(const a of sums.get(v[0]))for(const b of sums.get(v[1]))
      for(const c of sums.get(v[2]))for(const d of sums.get(v[3])){
        const u=[a[0],d[0],c[0],b[1],b[0],c[1],d[1],a[1]];
        if(allScore(u)!==0)continue;
        assert.equal([0,1,2].map(i=>face(u,i)).join(','),key);
        N++;
      }
    }
    assert.equal(N,n);
  }
  for(const [key,n] of pair){
    const [t1,t2]=key.split(',').map(Number);
    let N=0;
    for(const z of chord.keys()){
      const v=[z,z-t1,z-t2,z-t1-t2];
      if(v.includes(0)||!v.every(x=>chord.has(x)))continue;
      for(const a of chord.get(v[0]))for(const b of chord.get(v[1]))
      for(const c of chord.get(v[2]))for(const d of chord.get(v[3])){
        const u=a.concat(b,c,d);
        if(!proper(u))continue;
        assert.equal(allScore(u),0);
        assert.equal([0,1].map(i=>face(u,i)).join(','),key);
        N++;
      }
    }
    assert.equal(N,n);
  }
  console.log(JSON.stringify({actualN:A.length,exactTripleNames:triple.size,allTrueWords:total,exactProperPairNames:pair.size,allProperWords:clean,exceptionalZeroPairCases:exceptions}));
}
exactReceivers([-4,-2,0,2,4]);
exactReceivers(fx.x);
function scaledExceptionalTuple(n){
  const A=Array.from({length:n},(_,j)=>j+1), small=[3,5], q=7,d=105;
  const bank=[29,31,37,41,43];
  for(const p of bank){
    const bucket=new Map();
    words(A,4,u=>{
      const t=f(u[0])-f(u[1])-f(u[2])+f(u[3]);
      if(t===0||t%p!==0)return;
      if(!bucket.has(t))bucket.set(t,[]);bucket.get(t).push(u);
    });
    let raw=0,clean=0,physical=0;
    for(const G of bucket.values()){
      raw+=G.length;clean+=G.length**2;
      for(const u of G)for(const v of G){
        const a=u.concat(v);
        if(!proper(a)||[1,2].some(j=>face(a,j)===0)||allRaw(a)===0)continue;
        const x=a.map(z=>d*z);
        assert.equal(allScore(x),0);
        assert.ok(face(x,0)!==0&&face(x,0)%p===0&&face(x,1)%small[0]===0&&face(x,2)%small[1]===0);
        assert.ok(allRaw(x)!==0&&allRaw(x)%q===0);
        physical++;
      }
    }
    assert.ok(raw*raw<=bucket.size*clean);
    assert.ok(physical>0);
    console.log(JSON.stringify({scaledN:n,rawHeight:d*n,superlinearPrime:p,pairSmallPrimes:small,globalPrime:q,faceRawTuples:raw,matchedNonzero:clean,originalProperAllFaces:physical,normalizedCount:p*d*physical,unconditionedTarget:n**5}));
  }
}
scaledExceptionalTuple(22);
console.log('PASS true all-face CRT ambiguity, exact antipodal and adjacent reconstruction, and fixed-tuple exception');
