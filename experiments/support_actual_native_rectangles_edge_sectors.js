// Actual monochrome edge sectors before choosing any signed rectangle gauge.
'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x,TWOPI=2*Math.PI, mod=(x,q)=>((x%q)+q)%q;
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], conj=a=>[a[0],-a[1]],
  times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
  e=x=>[Math.cos(TWOPI*x),Math.sin(TWOPI*x)];
const abs=z=>Math.hypot(...z), unit=z=>z.map(y=>y/abs(z));
const dis=(x,y)=>x.every(a=>!y.includes(a));
const prime=x=>x>1&&Array.from({length:Math.floor(Math.sqrt(x))-1},(_,i)=>i+2).every(a=>x%a!==0);
const numer=(a,b)=>a.raw.concat(b.raw);
function geometry(N){
  let p=N+1;while(p%3!==2||!prime(p))p++;
  assert.equal(new Set(Array.from({length:N},(_,i)=>mod(f(i+1),p))).size,N);
  const pair=Array.from({length:p},()=>[]), groups=new Map();
  for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++){
    const s=f(a)+f(b);pair[s%p].push({s,raw:[a,b]});
  }
  for(const B of pair)for(const x of B)for(const y of B){
    const c=y.s-x.s;if(c<=0||!dis(x.raw,y.raw))continue;
    const v={raw:numer(x,y),s:x.s,L:x,U:y};
    if(!groups.has(c))groups.set(c,[]);groups.get(c).push(v);
  }
  const cells=[];
  for(const [c,V] of groups)if(V.length>=4){
    const M=new Map();
    for(const x of V){const r=x.s%p;if(!M.has(r))M.set(r,[]);M.get(r).push(x);}
    for(const X of M.values())if(X.length>=2)cells.push({c,X,V});
  }
  cells.sort((a,b)=>b.X.length*b.V.length-a.X.length*a.V.length);
  let monoAnchor=false;
  const actual=[];
  for(const C of cells) {
    const {c,X,V}=C, rectangles=[];
    for(let x=0;x<X.length;x++)for(let t=x+1;t<X.length;t++){
      const a=X[x],b=X[t], k=a.s-b.s;
      if(!k||!dis(a.raw,b.raw))continue;
      for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
        const g=V[i],h=V[j], ss=[a,b].flatMap(R=>[g,h].map(Y=>c+R.s+Y.s));
        const L=[...a.raw,...b.raw,...g.raw,...h.raw];
        if(new Set(L).size!==16||new Set(ss).size!==4)continue;
        assert(k%p===0&&c%p===0);
        rectangles.push({a,b,g,h,ss,k,raw:L});
        if(ss.every(s=>mod(s,7)===mod(ss[0],7)))monoAnchor=true;
      }
    }
    if(rectangles.length)actual.push({...C,rectangles});
    if(actual.length>250 && monoAnchor)break;
  }
  return monoAnchor?{N,p,actual}:null;
}
const source=[96,128,160,192].reduce((x,n)=>x||geometry(n),null);
assert(source,'no actual monochromatic candidate');
const {N,p,actual}=source, rho=1/(512*N**3), angles=[1/7,-1/7];
const E=[[-rho,rho],[angles[0]-rho/1e5,angles[0]+rho/1e5],[angles[1]-2*rho/1e5,angles[1]+2*rho/1e5]];
const F=t=>Array.from({length:N},(_,i)=>e(f(i+1)*t)).reduce(plus,[0,0]);
for(const [l,r] of E)for(const t of [l,(l+r)/2,r])assert(abs(F(t))>=0.6*N&&abs(F(t))<1.2*N);
const F4=t=>{const z=F(t),w=times(z,z);return times(w,w);};
const quadr=[];
for(const [l,r] of E)for(let i=0;i<128;i++){
  const t=l+(i+.5)*(r-l)/128;
  quadr.push([t,F4(t).map(z=>z*(r-l)/128)]);
}
const eta=new Map();
function gHat(s) {
  if(!eta.has(s)){
    const z=quadr.reduce((t,[a,w])=>plus(t,times(w,e(-s*a))),[0,0]);
    assert(z[0]>rho*N**4);
    // Analytically the two tiny arcs perturb the positive real central term
    // by at most 6e-5 rho*N^4, independent of midpoint quadrature.
    assert(Math.abs(z[1]/z[0])<7e-5);
    eta.set(s,unit(z));
  }
  return eta.get(s);
}
const W=(s,t)=>times(e(-s*t),conj(gHat(s)));
const Z=(s,t)=>times(unit(F4(t)),W(s,t));
const sector=(W,J)=>Math.floor(J*(Math.atan2(W[1],W[0])/TWOPI+1+1/(14*J))%J);
function phases(r,t){
  const s=r.ss.map(x=>Z(x,t)), eta=r.ss.map(gHat), rowK=r.a.s-r.b.s,colK=r.g.s-r.h.s;
  const row=[0,1].map(i=>times(times(conj(eta[i]),eta[i+2]),e(-rowK*t)));
  const col=[0,2].map(i=>times(times(conj(eta[i]),eta[i+1]),e(-colK*t)));
  for(let i=0;i<2;i++){
    const x=times(s[i],conj(s[i+2])), y=times(s[2*i],conj(s[2*i+1]));
    assert(abs(plus(x,row[i].map(z=>-z)))<1e-8);
    assert(abs(plus(y,col[i].map(z=>-z)))<1e-8);
  }
  return [row[0][0],row[1][0],col[0][0],col[1][0],times(row[0],conj(row[1]))[0]];
}
function homogeneousCount(C,J) {
  const Eij=C.X.map(x=>C.V.map(y=>dis(x.raw,y.raw)?sector(W(C.c+x.s+y.s,angles[0]),J):-1));
  let e=0,H=0;
  for(const x of Eij) e+=x.filter(y=>y>=0).length;
  for(let aa=0;aa<Eij.length;aa++)for(let bb=0;bb<Eij.length;bb++){
    const m=Array(J).fill(0);
    for(let j=0;j<C.V.length;j++)if(Eij[aa][j]>=0&&Eij[aa][j]===Eij[bb][j])m[Eij[aa][j]]++;
    H+=m.reduce((s,x)=>s+x*x,0);
  }
  assert(BigInt(H)*BigInt(J)**3n*BigInt(C.X.length*C.V.length)**2n>=BigInt(e)**4n);
  return H;
}
let full=0,neg=0,mono=0,two=0,fine=0,minimum=1,totalSigned=0,negCell=null,one=null;
const pool=Array(12).fill(0), window=rho/1e6;
for(const C of actual){
  const H=homogeneousCount(C,12);
  let S=0,M=0;
  for(const r of C.rectangles){
    full++;
    const [x,...other]=phases(r,angles[0]);
    if(x<0)neg++;
    S+=x;totalSigned+=x;
    const labels=r.ss.map(s=>sector(W(s,angles[0]),12));
    if(!labels.every(x=>x===labels[0]))continue;
    M++;mono++;pool[labels[0]]++;
    minimum=Math.min(minimum,x,...other);
    assert(x>.85&&other.every(x=>x>.85));
    if(r.ss.map(s=>sector(W(s,angles[0]),84)).every((x,_,a)=>x===a[0]))fine++;
    if(r.ss.map(s=>sector(W(s,angles[1]),12)).every((x,_,a)=>x===a[0])){
      two++;assert(phases(r,angles[1]).every(x=>x>.85));
    }
    assert([angles[0]-window,angles[0]+window].every(t=>phases(r,t).every(x=>x>.85)));
    if(!one)one={trueRaw:r.raw,nativeRowK:r.k,exactFourScores:r.ss,monoSector:labels[0],scores:r.ss.map(gHat)};
  }
  assert(4*M<=H);
  if(S<0&&(!negCell||(!negCell.mono&&M)))negCell={c:C.c,physical:C.rectangles.length,bulk:S,mono:M};
}
assert(mono>0&&fine>0&&two>0&&neg>0);
assert(pool.reduce((a,b)=>a+b,0)===mono);
assert(Math.max(...pool)*pool.length>=mono);
assert([...eta.values()].some(z=>Math.abs(z[1])>1e-8));
console.log(JSON.stringify({N,p,angles,amplitudes:angles.map(t=>abs(F(t))),sectorWindow:window,
  actualCells:actual.length,fullPrivate:full,negativeOriginalRectangles:neg,bulkSigned:totalSigned,
  mono,monoFine:fine,monoAtBothAngles:two,minimumTwoDirectionsAndCurl:minimum,
  monochromeByGlobalColor:pool,strongestOneGlobalColor:Math.max(...pool),negativeWholeCell:negCell,one,
  sameFiniteActualWeightNote:'Unit-count law is a common bounded positive subweight of each original omega, not the uncut Gram'}));
