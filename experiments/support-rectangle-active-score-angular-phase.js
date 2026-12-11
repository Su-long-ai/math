'use strict';
const assert=require('node:assert/strict');
const cube=x=>x*x*x, add=(M,k,v)=>M.set(k,(M.get(k)||0)+v),
  dis=(X,Y)=>X.every(x=>!Y.includes(x)), t0=2*Math.PI;
const mod=(x,q)=>((x%q)+q)%q;
function source(N,bank){
  const all=[];
  for(let a=1;a<=N;++a)for(let b=a+1;b<=N;++b)all.push({x:[a,b],s:cube(a)+cube(b)});
  const sorted=all.sort((a,b)=>a.s-b.s);
  for(const p of bank){
    assert(p>N&&p%3===2);
    assert.equal(new Set(Array.from({length:N},(_,j)=>cube(j+1)%p)).size,N);
    const cMap=new Map();
    for(let i=0;i<sorted.length;++i)for(let j=0;j<i;++j){
      const U=sorted[i],L=sorted[j],c=U.s-L.s;
      if(!c||c%p||!dis(U.x,L.x))continue;
      if(!cMap.has(c))cMap.set(c,[]);
      cMap.get(c).push({U,L,alpha:L.s,raw:[...U.x,...L.x]});
    }
    for(const [c,vs] of [...cMap].sort((x,y)=>y[1].length-x[1].length)){
      for(let i=0;i<vs.length;++i)for(let j=i+1;j<vs.length;++j){
        const a=vs[i],b=vs[j],k=b.alpha-a.alpha;
        if(!k||k%p||!dis(a.raw,b.raw))continue;
        const cols=vs.filter(v=>dis(a.raw,v.raw)&&dis(b.raw,v.raw));
        for(let u=0;u<cols.length;++u)for(let v=u+1;v<cols.length;++v){
          if(!dis(cols[u].raw,cols[v].raw))continue;
          const ss=[a,b].flatMap(r=>[cols[u],cols[v]].map(s=>c+r.alpha+s.alpha));
          if(new Set(ss).size!==4)continue;
          return {N,p,c,k,ss,rows:[a,b],cols:[cols[u],cols[v]],common:cols};
        }
      }
    }
  }
  return null;
}
const found=source(28,[29,41,47,53])||source(36,[41,47,53,59])||source(48,[53,59,71,83]);
assert(found);
const {N,p,c,k,ss,rows,cols,common}=found;
assert.equal(new Set([...rows,...cols].flatMap(x=>x.raw)).size,16);
assert(c%p===0&&k%p===0&&k!==0);
assert(ss[0]+ss[3]===ss[1]+ss[2]&&ss[2]-ss[0]===k&&ss[3]-ss[1]===k);
const D=2,scale=D**3,rho=1/(200*(D*N)**3),period=1/scale;
const pairs=new Map(),quart=new Map();
for(let a=1;a<=N;++a)for(let b=1;b<=N;++b)add(pairs,scale*(cube(a)+cube(b)),1);
for(const [x,n] of pairs)for(const [y,m] of pairs)add(quart,x+y,n*m);
const ws=ss.map(s=>quart.get(s*scale));
assert(ws.every(x=>x>0));
for(let i=0;i<2;++i)for(let j=0;j<2;++j){
  const L=[...rows[i].U.x,...cols[j].L.x],R=[...rows[i].L.x,...cols[j].U.x];
  assert.equal(L.reduce((s,x)=>s+cube(x*D),0),ss[2*i+j]*scale);
  assert.equal(R.reduce((s,x)=>s+cube(x*D),0),ss[2*i+j]*scale);
}
const e=x=>[Math.cos(t0*x),Math.sin(t0*x)];
const plus=(x,y)=>[x[0]+y[0],x[1]+y[1]], conj=x=>[x[0],-x[1]],
      times=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]],
      sqabs=x=>x[0]*x[0]+x[1]*x[1];
const F=alpha=>Array.from({length:N},(_,i)=>e(cube(D*(i+1))*alpha)).reduce(plus,[0,0]);
function F4(alpha){const a=F(alpha),b=times(a,a);return times(b,b);}
const intervalKernel=k=>k===0?2*rho:Math.sin(t0*k*rho)/(Math.PI*k);
function Ghat(s){
  // True hard cut E=[-rho,rho] U [period-rho,period+rho].
  assert(s%scale===0);
  return 2*[...quart].reduce((u,[t,r])=>u+r*intervalKernel(t-s),0);
}
const realS=ss.map(x=>x*scale),g=realS.map(Ghat);
assert(g.every(x=>x>0));
const omega=(g[1]/ws[1])**2*(g[3]/ws[3])**2;
const two=g[0]**2*g[2]**2, four=g.reduce((r,x)=>r*x*x,1);
assert(omega>0&&two>0&&four>0);
// In one periodic center |F| is near n, hence both entire arcs use the
// unchanged true high band. A cut-off B0 is then directly integrated.
function midIntegrate(L,R,N,fn){
  let w=[0,0];for(let i=0;i<N;++i)w=plus(w,fn(L+(i+.5)*(R-L)/N));
  return w.map(x=>x*(R-L)/N);
}
function B0(d){
  const L=Math.max(-rho,-rho-d),R=Math.min(rho,rho-d);
  if(L>=R)return [0,0];
  return midIntegrate(L,R,128,x=>times(F4(x),conj(F4(x+d))));
}
const realK=k*scale;
let cK=0,c2K=0;
const NN=256;
for(let i=0;i<NN;++i){
  const d=-2*rho+(i+.5)*4*rho/NN,b=sqabs(B0(d));
  cK+=6*b*Math.cos(t0*realK*d)*4*rho/NN;
  c2K+=18*b*b*Math.cos(t0*2*realK*d)*4*rho/NN;
}
// The three disjoint displacement windows have multipliers (4,1,1)
// for |B|^2 and (16,1,1) for |B|^4; Fourier at K and 2K uses e(K/8)=1.
assert(cK>two&&c2K>four);
// Count many different genuine column scores, never their physical multiplicity.
const distinct=new Map();
for(const v of common){
  if(!distinct.has(v.alpha))distinct.set(v.alpha,v);
}
let terms=0;
for(const b of distinct.values()){
  if(!dis(b.raw,cols[1].raw))continue;
  const [a0,a1]=rows.map(z=>Ghat(scale*(c+z.alpha+b.alpha)));
  terms+=a0*a0*a1*a1;
}
assert(cK>=terms&&terms>=two-1e-10);
const q=p**6, denominator=p*q;
let numerator=Math.round(denominator*period);
if(numerator%p===0)numerator++;
const shift=numerator/denominator, dr=shift-period;
assert(Math.abs(dr)<rho/4&&shift>rho*100&&numerator%p!==0);
const pp=mod(numerator,q);
assert(pp!==0);
for(let i=0;i<p;++i){
  const a=(pp+i*q)/denominator;
  assert(Math.abs(Math.cos(t0*realK*a)-Math.cos(t0*realK*shift))<1e-8);
}
function inE(x){return Math.abs(x)<=rho||Math.abs(x-period)<=rho;}
const theta=[-rho/4,rho/4];
for(const t of theta){
  assert(inE(t)&&inE(t+shift));
  assert(Math.sqrt(sqabs(F(t)))>.99*N&&Math.sqrt(sqabs(F(t+shift)))>.99*N);
}
const corr=B0(dr);
assert(Math.sqrt(sqabs(corr))>rho*N**4);
const anti=2*omega*Math.cos(t0*realK*shift);
assert(anti>omega);
console.log(JSON.stringify({N,p,c:scale*c,k:realK,realS,scoreWeights:ws,actualRows:rows.map(x=>x.raw.map(y=>D*y)),
 actualCols:cols.map(x=>x.raw.map(y=>D*y)),differentCommonColumns:distinct.size,Ghat:g,omega,
 two,weightedMatchedFourScoreProduct:omega*two,four,cK,terms,c2K,q,numerator,denominator,shift,theta,
 signedRectangleValue:anti,actualCutoffCorrelationAtShift:corr,finiteQuadratureNotAsymptotic:true},null,2));

// Direct single-angle Gram on the same actual two-column rectangle.
// A different, asymmetric sub-band preserves the same true F and makes
// the original edge coefficients genuinely complex.
const arcs=[[-.63*rho,.86*rho],[period-.44*rho,period+.23*rho]];
const inAsym=t=>arcs.some(([a,b])=>a<=t&&t<=b);
const integrateAsym=fn=>arcs.map(([a,b])=>midIntegrate(a,b,384,fn)).reduce(plus,[0,0]);
for(const [a,b] of arcs)for(const t of [a,(a+b)/2,b]){
  assert(inAsym(t)&&Math.sqrt(sqabs(F(t)))>.99*N);
}
const gg=s=>integrateAsym(t=>times(F4(t),e(-s*t)));
const hh=k=>integrateAsym(t=>e(-k*t).map(x=>x*sqabs(F(t))**2));
const DD=hh(0)[0];assert(DD>0);
const gMat=realS.map(gg);
assert(gMat.every(z=>sqabs(z)>0));
assert(gMat.some(z=>Math.abs(z[1])>1e-6*Math.sqrt(sqabs(z))));
const alpha=rows.map(x=>x.alpha*scale);
const ww=[1,3].map(i=>sqabs(gMat[i])/ws[i]**2);
const eta=[0,2].map(i=>gMat[i].map(v=>v/Math.sqrt(sqabs(gMat[i]))));
const phase=(i,j)=>times(conj(eta[i]),eta[j]);
let gram=[0,0],gramOff=[0,0];
for(let i=0;i<2;++i)for(let j=0;j<2;++j){
  const g=times(phase(i,j),hh(alpha[i]-alpha[j])).map(x=>x*ww[i]*ww[j]);
  gram=plus(gram,g);if(i!==j)gramOff=plus(gramOff,g);
}
const direct=integrateAsym(t=>{
  const q=alpha.map((a,j)=>times(eta[j],e(a*t)).map(v=>v*ww[j])).reduce(plus,[0,0]);
  return [sqabs(q)*sqabs(F(t))**2,0];
})[0];
const cross=ww.reduce((y,w,j)=>y+w*Math.sqrt(sqabs(gMat[2*j])),0)**2/DD;
assert(Math.abs(gram[0]-direct)<=1e-10*direct&&Math.abs(gram[1])<=1e-10*direct);
assert(gram[0]+1e-10*direct>=cross);
assert(gramOff[0]>0);
const rowSigned1=scale*(rows[1].L.s-rows[0].L.s);
const rowSigned2=scale*(rows[1].U.s-rows[0].U.s);
assert.equal(rowSigned1,realK);assert.equal(rowSigned2,realK);
assert(new Set(rows.flatMap(row=>row.raw)).size===8);

const ppairs=[],bb=new Map(),trueV=new Map(),qr=new Map();
for(let a=1;a<=N;++a)for(let b=a+1;b<=N;++b){
  const s=scale*(cube(a)+cube(b));ppairs.push(s);add(bb,s,1);
}
for(const a of ppairs)for(const b of ppairs)if((b-a)%p===0 && b!==a){
  if(!trueV.has(b-a))trueV.set(b-a,new Map());
  add(trueV.get(b-a),a,1);
}
let checkedSwitched=0,maxMarked=0,selectedUndefined=true;
const ks=new Set();
for(const a of ppairs)for(const b of ppairs)if((b-a)%p===0 && b!==a)ks.add(b-a);
for(const ell of ks){
  qr.clear();let trivial=0;
  for(const [u,a] of bb){
    const w=a*(bb.get(u+ell)||0);
    if(w){add(qr,mod(u,p),w);trivial+=w*w;}
  }
  const right=[...qr.values()].reduce((a,b)=>a+b*b,0)-trivial;
  let left=0;
  for(const ar of trueV.values())for(const [u,a] of ar)left+=a*(ar.get(u+ell)||0);
  assert.equal(left,right);
  if(ell===realK){assert(left>0);selectedUndefined=false;}
  maxMarked=Math.max(maxMarked,left);++checkedSwitched;
}
assert(!selectedUndefined&&checkedSwitched>10);
console.log(JSON.stringify({sameNativeDirectGram:{
  sameOriginalAngularBand:true,nonRealFirstEdge:gMat[0],gMat,DD,gram,direct,cauchy:cross,
  signedPrivateOffDiagonal:gramOff,rowSigned1,rowSigned2,checkedSwitched,maxMarked,
  finiteQuadratureNotAsymptotic:true
}},null,2));

// Fixed native p source, now retain the actual physical pair objects in (7).
const primitivePairs=[];
for(let a=1;a<=N;++a)for(let b=a+1;b<=N;++b)
  primitivePairs.push({x:[a,b],s:scale*(cube(a)+cube(b))});
const trueNative=new Map();
for(const lo of primitivePairs)for(const up of primitivePairs){
  const c0=up.s-lo.s;
  if(!c0||c0%p||!dis(lo.x,up.x))continue;
  if(!trueNative.has(c0))trueNative.set(c0,[]);
  trueNative.get(c0).push({lo,up});
}
const fixedPGroups=new Map();
let trueMarkedRows=0;
for(const [c0,vs] of trueNative)for(const a of vs)for(const b of vs){
  const k0=b.lo.s-a.lo.s;
  if(!k0||k0%p||k0===c0||k0===-c0)continue;
  const raw=[...a.lo.x,...a.up.x,...b.lo.x,...b.up.x];
  if(new Set(raw).size!==8)continue;
  assert([a.lo.s,a.up.s,b.lo.s,b.up.s].every(s=>s%p===a.lo.s%p));
  assert.equal(a.lo.s+b.up.s,a.up.s+b.lo.s);
  ++trueMarkedRows;
  for(const [i,j] of [[0,1],[0,2],[0,4],[0,6]]){
    const t=(i+':'+j+':'+raw[i]+':'+raw[j]);
    if(!fixedPGroups.has(t))fixedPGroups.set(t,[]);
    fixedPGroups.get(t).push({c:c0,k:k0,alpha:a.lo.s});
  }
}
assert(trueMarkedRows>0);
const diffCaps=new Map();
for(let a=1;a<=N;++a)for(let b=1;b<=N;++b)if(a!==b)
  add(diffCaps,scale*(cube(a)-cube(b)),1);
const dmax=Math.max(...diffCaps.values()),bmax=Math.max(...bb.values());
const lineCap=N*dmax*bmax**4;
const testBank=[3,5,7,11,13,17,19,23,31];
const det=(a,b,c)=>BigInt(b.c-a.c)*BigInt(c.k-a.k)-BigInt(b.k-a.k)*BigInt(c.c-a.c);
let groupN=0,realLineMax=0,exactPointMax=0,lateChoiceCount=0,nonzeroCollapsed=0;
for(const grp of fixedPGroups.values()){
  ++groupN;
  const howMany=new Map();
  for(const x of grp)add(howMany,x.c+','+x.k,1);
  const pm=Math.max(...howMany.values());
  assert(pm<=dmax*bmax**4);
  exactPointMax=Math.max(exactPointMax,pm);
  for(let i=0;i<grp.length;++i)for(let j=i+1;j<grp.length;++j){
    if(grp[i].c===grp[j].c&&grp[i].k===grp[j].k)continue;
    let occ=0;for(const t of grp)if(det(grp[i],grp[j],t)===0n)++occ;
    assert(occ<=lineCap);realLineMax=Math.max(realLineMax,occ);
  }
  for(const q0 of testBank){
    if(q0===p)continue;
    let best=[];
    for(let A0=0;A0<q0;++A0)for(let B0=0;B0<q0;++B0){
      if(A0+B0===0)continue;
      const by=new Map();
      for(const g of grp){
        const k0=mod(A0*g.c+B0*g.k,q0);
        if(!by.has(k0))by.set(k0,[]);
        by.get(k0).push(g);
        if(by.get(k0).length>best.length)best=by.get(k0).slice();
      }
    }
    ++lateChoiceCount;
    for(let i=0;i<best.length;++i)for(let j=i+1;j<best.length;++j)
      for(let k0=j+1;k0<best.length;++k0){
        const d=det(best[i],best[j],best[k0]);
        if(d===0n)continue;
        assert.equal(d%BigInt(q0),0n);++nonzeroCollapsed;
      }
  }
}
assert(groupN>10&&lateChoiceCount>10);
console.log(JSON.stringify({actualFixedNativeFreshLateBank:{
  p,trueMarkedRows,groupN,exactPointMax,realLineMax,lateChoiceCount,
  nonzeroCollapsed,finiteRegressionsAreNotAsymptotic:true
}},null,2));

// On the very same authentic 12-root prefix, keep the final actual row bank.
const usedTwelve=[...rows[0].raw,...cols[0].raw,...cols[1].raw];
assert(new Set(usedTwelve).size===12);
const actualLast=(trueNative.get(scale*c)||[]).filter(z=>
  mod(z.lo.s,p)===mod(scale*rows[0].alpha,p)&&
  dis([...z.lo.x,...z.up.x],usedTwelve));
assert(actualLast.some(z=>z.lo.s===scale*rows[1].alpha&&z.up.s===scale*(rows[1].alpha+c)));
for(const z of actualLast){
  assert.equal(z.up.s-z.lo.s,scale*c);
  assert.equal(z.lo.s%p,(scale*rows[0].alpha)%p);
  for(const [a,b] of [z.lo.x,z.up.x]){
    const target=mod(z.lo.s-cube(a*D),p);
    const mates=[];
    for(let ax=1;ax<=N;++ax)if(mod(cube(ax*D),p)===target)mates.push(ax);
    assert.deepEqual(mates,[b]);
  }
}

let fieldLines=0,fieldConics=0,fieldMaxLine=0,fieldMaxConic=0,criticalSeen=0;
for(const kap of [0,2,-3]){
  const f=x=>x*x*x+kap*x;
  const fibres=Array.from({length:p},()=>[]);
  const singular=new Set();
  for(let a=0;a<p;++a)for(let b=0;b<p;++b){
    const r=mod(f(a)+f(b),p);fibres[r].push([a,b]);
    if(mod(3*a*a+kap,p)===0&&mod(3*b*b+kap,p)===0)singular.add(r);
  }
  for(let r=0;r<p;++r){
    const bad=(r===0||mod(27*r*r+16*kap**3,p)===0);
    if(singular.has(r)){assert(bad);++criticalSeen;}
    if(bad)continue;
    const points=fibres[r];
    for(let m=0;m<=p;++m)for(let d=0;d<p;++d){
      const n=points.filter(([a,b])=>m===p?a===d:mod(b-m*a,p)===d).length;
      assert(n<=3);fieldMaxLine=Math.max(fieldMaxLine,n);++fieldLines;
    }
    for(let j=0;j<2*p**2;++j){
      const A0=j%p,B0=Math.floor(j/p)%p,C0=(3*j+1)%p;
      const D0=(j*j+5)%p,E0=(j*j*j+7)%p,F0=(j+13)%p;
      if(![A0,B0,C0,D0,E0].some(x=>x!==0))continue;
      const n=points.filter(([a,b])=>mod(A0*a*a+B0*a*b+C0*b*b+D0*a+E0*b+F0,p)===0).length;
      assert(n<=6);fieldMaxConic=Math.max(fieldMaxConic,n);++fieldConics;
    }
  }
}
assert(fieldLines>1000&&fieldConics>1000&&criticalSeen>1);
console.log(JSON.stringify({actualTwelveRootFreshRawReceivers:{
  p,actualLast:actualLast.length,fieldLines,fieldConics,fieldMaxLine,fieldMaxConic,criticalSeen,
  boundedFixtureNotAnAsymptoticProof:true
}},null,2));
