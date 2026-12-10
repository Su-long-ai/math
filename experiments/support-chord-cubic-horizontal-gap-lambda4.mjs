import assert from 'node:assert/strict';
// Exact algebraic output classes for arbitrary signed/complex chord weights.
// For irrational alpha the second output is stored as its (integer part,
// irrational coefficient) pair. Rational coordinates are stored as BigInts.
const rootLarge=[-9,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,9];
const rootSmall=[-3,-2,-1,0,1,2,3];
const f=(x,k)=>x*x*x+k*x;
const norm=(x,y)=>x*x+y*y;
const add=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return {kind:'r',a:a/g,b:b/g,name:a+'/'+b};};
const irrational={kind:'i',name:'sqrt(2)'};
const phi=(alpha,h,J)=>alpha.kind==='i'?h+','+J:String(alpha.b*BigInt(h)+alpha.a*BigInt(J));
const intValue=(alpha,j)=>Number(alpha.b*BigInt(j*j*j)+alpha.a*BigInt(j));
const origWeights=([x,y],i)=>[(i*97+x*7-y*11)%19-9,(i*37-y*5+x*3)%17-8];
function chords(A,k) {
  const C=[];
  for(const x of A)for(const y of A)if(x!==y){
    const [a,b]=origWeights([x,y],C.length),j=x-y,X=x+y,d=f(x,k)-f(y,k);
    assert(4*d===j**3+3*j*X*X+4*k*j);
    C.push({x,y,a,b,j,X,d});
  }
  assert(C.some(z=>z.a<0)&&C.some(z=>z.a>0)&&C.some(z=>z.b!==0));
  return C;
}
const score=(m)=>{
  let ans=0n;
  for(const [a,b] of m.values())ans+=BigInt(a)**2n+BigInt(b)**2n;
  return ans;
};
const put=(map,key,a,b)=>{
  const [x,y]=map.get(key)||[0,0];
  map.set(key,[a+x,b+y]);
};
function exhaustive(A,k,alpha,ledger=true) {
  const C=chords(A,k), alls=new Map(), categories=Array.from({length:4},()=>new Map());
  const gapKeys=new Map(), headKeys=new Map(), gd=Array.from({length:C.length},()=>[0,0]);
  const midReflect=new Map(), gStats={zeroExceptJ0:0,zeroJ0:0,nonzeroB:0,singleNull:0,doubleReflection:0,zeroU:0,zeroScoreChord:C.filter(z=>z.d===0).length};
  let countCollision=0;
  for(let i=0;i<C.length;i++)for(let l=0;l<C.length;l++) {
    const x=C[i],y=C[l],u=x.d+y.d,J=x.j+y.j,h=x.j**3+y.j**3,
      G=phi(alpha,h,J),key=u+'|'+G,el=x.j*x.X*x.X+y.j*y.X*y.X;
    assert(3*el===4*u-h-4*k*J);
    const a=x.a*y.a-x.b*y.b,b=x.a*y.b+x.b*y.a;
    put(alls,key,a,b);countCollision++;
    if(!ledger)continue;
    let cls;
    if(!u) {cls=0;gd[i][0]++;gStats.zeroU++;}
    else if(el) {cls=1;gStats.nonzeroB++;}
    else if(x.X||y.X) {
      cls=2;gd[i][1]++;gStats.singleNull++;
      assert(x.X&&y.X && (x.j*x.X*x.X)%y.j===0);
    } else {
      cls=3;gStats.doubleReflection++;
      assert(x.x===-x.y&&y.x===-y.y);
      assert(x.d===2*f(x.x,k));assert(y.d===2*f(y.x,k));
      put(midReflect,u,Math.hypot(x.a,x.b)*Math.hypot(y.a,y.b),0);
    }
    put(categories[cls],key,a,b);
    if(u){
      const isG0 = G === phi(alpha,0,0);
      if(isG0&&J){
        gStats.zeroExceptJ0++;
        assert(alpha.kind==='r'&&alpha.b===1n);
        assert.equal(BigInt(x.j*x.j-x.j*y.j+y.j*y.j),-alpha.a);
      }
      if(isG0&&!J) {gStats.zeroJ0++;assert((4*u)%x.j===0);}
      if(!gapKeys.has(key))gapKeys.set(key,new Map());
      gapKeys.get(key).set(x.j+','+y.j,[x.j,y.j]);
      for(const slot of ['x','y']){
        const hdKey=key+'|'+slot+'|'+x[slot];
        headKeys.set(hdKey,(headKeys.get(hdKey)||0)+1);
      }
    }
  }
  const energy=score(alls);
  const E=C.reduce((sum,{a,b})=>sum+norm(a,b),0);
  if(ledger){
    const sumC=categories.map(score);
    assert(energy<=4n*sumC.reduce((s,v)=>s+v,0n));
    let twoJ=0;
    for(const [key,m] of gapKeys) {
      const G=key.slice(key.indexOf('|')+1), Js=new Set([...m.values()].map(([j,k])=>j+k));
      if(alpha.kind==='i')assert.equal(Js.size,1);
      if(alpha.kind==='r'&&G!=='0'){
        for(const J of Js) {
          assert(J);assert.equal(BigInt(G)%BigInt(J),0n);
        }
        if(Js.size>1) {
          twoJ++;
          assert(alpha.b<=BigInt(4*Math.max(...A.map(Math.abs))));
        }
      }
    }
    for(const [hk,c] of headKeys){
      const k=hk.split('|').slice(0,2).join('|');
      assert(c<=2*gapKeys.get(k).size);
    }
    const d0=Math.max(...gd.map(r=>r[0])),d2=Math.max(...gd.map(r=>r[1]));
    const qpower=BigInt(E)**2n;
    assert(sumC[0]<=BigInt(d0)**2n*qpower);
    assert(sumC[2]<=BigInt(d2)**2n*qpower);
    const reflecting=[...midReflect.values()].reduce((s,[w])=>s+w*w,0);
    assert(Number(sumC[3])<=reflecting+1e-8*Math.max(reflecting,1));
    const sizes=[...gapKeys.values()].map(m=>m.size);
    console.log(JSON.stringify({cubic:'x^3'+(k?'+('+k+')x':''),n:A.length,alpha:alpha.name,nonzeroChords:C.length,liftBins:alls.size,orderedPairCount:countCollision,realAndImagWeights:true,energy:String(energy),energyOverL2Squared:Number(energy)/(E*E),componentEnergy:sumC.map(String),maxZeroTargetRow:d0,maxGlobalNullNormRow:d2,maxGapPairFibre:Math.max(...sizes),maxRawHeadFibre:[...headKeys.values()].reduce((max,v)=>Math.max(max,v),0),multipleJNonzeroGCells:twoJ,degenerateCases:gStats}));
    return {energy,stats:gStats,C};
  }
  return {energy,C};
}
// Independent finite 2-D discrete Fourier diagonal, with complete no-alias:
// frequencies of a fourth-moment term are signed sums of four input frequencies.
function fourier(A,k,alpha) {
  const exact=exhaustive(A,k,alpha,false), C=exact.C;
  const group=new Map();for(const z of C)add(group,z.j,z);
  const J=[...group.keys()],
    p=4*Math.max(...C.map(z=>Math.abs(z.d)))+1,
    q=4*Math.max(...J.map(j=>Math.abs(intValue(alpha,j))))+1;
  const psRe=J.map(()=>new Float64Array(q)),psIm=J.map(()=>new Float64Array(q));
  for(let l=0;l<J.length;l++)for(let b=0;b<q;b++){
    const phi=2*Math.PI*((intValue(alpha,J[l])*b)%q)/q;
    psRe[l][b]=Math.cos(phi);psIm[l][b]=Math.sin(phi);
  }
  const aRe=new Float64Array(J.length),aIm=new Float64Array(J.length);
  let moment=0;
  for(let a=0;a<p;a++){
    for(let l=0;l<J.length;l++){
      aRe[l]=0;aIm[l]=0;
      for(const z of group.get(J[l])){
        const th=2*Math.PI*((z.d*a)%p)/p,c=Math.cos(th),s=Math.sin(th);
        aRe[l]+=z.a*c-z.b*s; aIm[l]+=z.a*s+z.b*c;
      }
    }
    for(let b=0;b<q;b++){
      let r=0,i=0;
      for(let l=0;l<J.length;l++){
        r+=aRe[l]*psRe[l][b]-aIm[l]*psIm[l][b];
        i+=aRe[l]*psIm[l][b]+aIm[l]*psRe[l][b];
      }
      moment+=(r*r+i*i)**2;
    }
  }
  moment/=p*q;
  const expected=Number(exact.energy);
  assert(Math.abs(moment-expected)<1e-9*expected);
  console.log(JSON.stringify({fourierGrid:[p,q],cubic:'x^3'+(k?'+('+k+')x':''),alpha:alpha.name,weightedExact:expected,weightedGridMoment:moment,absoluteError:Math.abs(moment-expected)}));
}

for(const k of [0,-7]){
  const I=exhaustive(rootLarge,k,irrational);
  const B=10n**80n+118n;
  const huge=exhaustive(rootLarge,k,R(B+1n,B));
  assert.equal(I.energy,huge.energy);
  const j0=exhaustive(rootLarge,k,R(0));
  const jn=exhaustive(rootLarge,k,R(-7));
  assert(jn.stats.zeroExceptJ0&&j0.stats.zeroJ0&&j0.stats.singleNull&&j0.stats.doubleReflection&&j0.stats.zeroU);
  if(k)assert(j0.stats.zeroScoreChord>0);
  fourier(rootSmall,k,R(0));
  fourier(rootSmall,k,R(5,3));
}


// Independent finite conic forecast audit: all true proper four-root completions
// at fixed score u and one designated exposed first raw root.
function conics(kappa) {
  const C=chords(rootLarge,kappa), groups=new Map();
  let total=0,jZero=0;
  for(const a of C)for(const b of C) {
    const roots=[a.x,a.y,b.x,b.y];
    if(new Set(roots).size!==4)continue;
    const zz=[f(a.x,kappa),-f(a.y,kappa),f(b.x,kappa),-f(b.y,kappa)];
    if(zz.some(v=>v===0))continue;
    if(zz.some((v,i)=>zz.some((w,l)=>l>i&&v+w===0)))continue;
    const u=a.d+b.d; if(!u)continue;
    const J=a.j+b.j,R=a.j**3+b.j**3,K=a.j*a.j-a.j*b.j+b.j*b.j,Y=a.j-b.j;
    assert(R===J*K && 4*K===J*J+3*Y*Y && K>0);
    const A=J-a.x,z=[-a.y,b.x,-b.y],T=A**3-(u-a.x**3-kappa*J);
    assert(T===3*(z[0]+z[1])*(z[0]+z[2])*(z[1]+z[2]) && T!==0);
    if(!J){jZero++;assert((4*u)%a.j===0);}
    add(groups,u+','+a.x,{a,b,u,J,R,K,Y});
    total++;
  }
  let maxHit=0,nTests=0,alZero=0,nonzeroConstant=0,gcdRoot=0,gcdGeneral=0,remainingNorm=0,vert=0;
  for(const L of groups.values()){
    const z=L.find(r=>r.J!==0); if(!z)continue;
    const other=L.find(r=>r.K!==z.K && r.J!==0)||z;
    // All equations below really contain at least one actual old/right-head cell.
    const C0=z.R*z.R,B0=z.K+z.J*(z.K*z.K+1),C1=other.J*(other.K+1),C2=2*z.K+z.J;
    const K=[0,0,0,0,0];
    for(const q of L){
      if(q.R*q.R===C0){
        assert(q.J!==0&&C0%q.J===0);K[0]++;nonzeroConstant++;
      }
      if(q.J===z.J){K[1]++;vert++;}
      if(q.J*(q.K*q.K+1)+(q.K-B0)===0) {
        assert((B0*B0+1)%(q.K*q.K+1)===0);K[2]++;alZero++;
      }
      if((q.K-z.K)*(q.J*(q.K+1)-C1)===0) {
        if(q.K===z.K)gcdRoot++;else {assert(C1%(q.K+1)===0);gcdGeneral++;}
        K[3]++;
      }
      if(q.J+2*q.K-C2===0) {
        assert((2*q.J+2)**2+12*q.Y*q.Y===8*C2+4);K[4]++;remainingNorm++;
      }
    }
    assert(K.every(r=>r>0));
    maxHit=Math.max(maxHit,...K);nTests+=5;
  }
  assert(jZero&&alZero&&nonzeroConstant&&gcdRoot&&gcdGeneral&&remainingNorm&&vert);
  console.log(JSON.stringify({conicForecast:{cubic:kappa?'x^3-7x':'x^3',properRawQuartets:total,actualScoreAndHeadCells:groups.size,conicChecks:nTests,maxHit,Jzero:jZero,nonzeroConstant,resultantHits:alZero,gcdRoot,gcdGeneral,remainingNorm,vertical:vert}}));
}
conics(0);
conics(-7);
