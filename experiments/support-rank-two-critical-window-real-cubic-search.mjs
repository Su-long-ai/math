import assert from 'node:assert/strict';
// Deterministic targeted search. Every score is evaluated at an actual raw
// integer. For EACH retained coefficient pair, the maximum over all integer
// translates is exact (horizontal heuristic skips are only certified bounds).
const mul=(x,y)=>BigInt(x)*BigInt(y);
const mod=(x,q)=>((x%q)+q)%q;
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function eg(a,b){let x=1n,y=0n;while(b){const d=a/b;[a,b]=[b,a-d*b];[x,y]=[y,x-d*y];}return [a,x];}
function inv(a,q){const [d,x]=eg(mod(a,q),q);assert.equal(d,1n);return mod(x,q);}
let seed=0x56217abc;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const ri=n=>Math.floor(rand()*n),choose=A=>A[ri(A.length)];
const cube=(x,k)=>{const a=BigInt(x);return a*a*a+BigInt(k)*a;};
function logarithm(a,b){return Math.floor(Math.exp(Math.log(a)+rand()*Math.log(b/a)));}
function range(K,n){return Array.from({length:n},(_,i)=>K+i);}
function push(A,k,v){if(!A.has(k))A.set(k,[]);A.get(k).push(v);}
function lower(A,x){let a=0,b=A.length;while(a<b){const m=(a+b)>>1;if(A[m]<x)a=m+1;else b=m;}return a;}
function upper(A,x){let a=0,b=A.length;while(a<b){const m=(a+b)>>1;if(A[m]<=x)a=m+1;else b=m;}return a;}
class Intervals{
  constructor(heights,V){
    this.A=[...new Set(heights)].sort((a,b)=>a-b);
    this.max=new Int32Array(4*this.A.length+8);
    this.lazy=new Int32Array(4*this.A.length+8);
    this.V=V;this.idx=new Map(this.A.map((x,i)=>[x,i]));
  }
  change(y,d) {this.update(1,0,this.A.length-1,lower(this.A,y-this.V+1),this.idx.get(y),d);}
  update(i,l,r,a,b,d){
    if(a>r||b<l)return;
    if(a<=l&&r<=b){this.max[i]+=d;this.lazy[i]+=d;return;}
    const m=(l+r)>>1;
    if(a<=m)this.update(2*i,l,m,a,b,d);
    if(b>m)this.update(2*i+1,m+1,r,a,b,d);
    this.max[i]=this.lazy[i]+Math.max(this.max[2*i],this.max[2*i+1]);
  }
  best(i=1,l=0,r=this.A.length-1){
    if(l===r)return this.A[l];const m=(l+r)>>1;
    return this.max[2*i]>=this.max[2*i+1]?this.best(2*i,l,m):this.best(2*i+1,m+1,r);
  }
}
function exactDigits(group,b,c) {
  const bn=Number(b),cn=Number(c),I=inv(b,c),inN=Number(I),fast=cn<60000000;
  if(fast)return group.map(w=>{
    const S=(Number(w.S)%cn+cn)%cn,r=(inN*S)%cn;
    return {r,y:(Number(w.S)-bn*r)/cn,x:w.x};
  });
  return group.map(w=>{
    const r=mod(I*w.S,c);
    return {r:Number(r),y:Number((w.S-b*r)/c),x:w.x};
  });
}
function maximize(group,b,c,g,r0,U,V,incumbent=0){
  if(!group.length)return {};
  const cn=Number(c),bn=Number(b),A=exactDigits(group,b,c).sort((a,b)=>a.r-b.r||a.x-b.x),n=A.length;
  // Add exactly the possible positive wraps, only those near the seam.
  const R=A.concat(A.filter(p=>p.r<U).map(p=>({r:p.r+cn,y:p.y-bn,x:p.x})));
  let j=0,hor=0;
  for(let i=0;i<n;i++){
    if(i&&R[i].r===R[i-1].r)continue;
    while(j<R.length&&R[j].r<R[i].r+U)j++;
    hor=Math.max(hor,j-i);
  }
  if(hor<incumbent)return {hor,skipped:true};
  const T=new Intervals(R.map(x=>x.y),V);
  let hi=0,best=0,witness=null;
  for(let lo=0;lo<n;){
    const l=R[lo].r;while(hi<R.length&&R[hi].r<l+U)T.change(R[hi++].y,1);
    if(T.max[1]>best) {
      best=T.max[1];witness={l,k:T.best(),lo,hi};
    }
    do T.change(R[lo++].y,-1);while(lo<n&&R[lo].r===l);
  }
  const {l,k,lo,hi:wHi}=witness;
  const A0=r0+g*(b*BigInt(l)+c*BigInt(k));
  const points=R.slice(lo,wHi).filter(p=>k<=p.y&&p.y<k+V).map(p=>[p.x,p.r-l,p.y-k]).sort((a,b)=>a[0]-b[0]);
  assert.equal(points.length,best);
  return {hor,best,points,a:A0,b:g*b,c:g*c,g};
}
function groups(raw,g){
  const table=new Map();
  for(const {x,F} of raw){const r=mod(F,g);push(table,r,{x,S:(F-r)/g});}
  return [...table];
}
function check(box,k,U,V){
  for(const [x,u,v] of box.points){
    assert(u>=0&&u<U&&v>=0&&v<V&&Number.isInteger(u)&&Number.isInteger(v));
    assert.equal(cube(x,k),box.a+mul(box.b,u)+mul(box.c,v));
  }
}
function brute(raw,b,c,U,V){
  const B=new Map();for(const {F} of raw)for(let u=0;u<U;u++)for(let v=0;v<V;v++){
    const a=F-b*BigInt(u)-c*BigInt(v);B.set(a,(B.get(a)||0)+1);
  }
  return Math.max(...B.values());
}
for(const [U,V,b,c,g] of [[3,5,7n,17n,1n],[4,6,5n,37n,1n],[4,4,121n,197n,7n],[6,3,3n,23n,6n],[4,4,13n,47n,12n]]){
  const raw=range(1,21).map(x=>({x,F:cube(x,-7)}));
  const tests=groups(raw,g).map(([r,L])=>maximize(L,b,c,g,r,U,V));
  assert.equal(Math.max(...tests.map(t=>t.best??0)),brute(raw,b*g,c*g,U,V));
  for(const t of tests)if(t.points)check(t,-7,U,V);
}

function stats(box,N,H,U,V,k) {
  const t=box.points,m=t.length,W=U*V,raw=t.map(p=>p[0]),R=raw.at(-1)-raw[0];
  const dif=new Map(),sum=new Set(),slopes=Array.from({length:4},()=>new Set());
  for(const x of raw)for(const y of raw){
    const h=x-y;dif.set(h,(dif.get(h)||0)+1);sum.add(x+y);
    const zz=[x-2*y,2*x-y,x+2*y,2*x+y];for(let j=0;j<4;j++)slopes[j].add(zz[j]);
  }
  let line=1;
  for(const z of t){
    const L=new Map();for(const w of t)if(w!==z){
      const x=BigInt(w[1]-z[1]),y=BigInt(w[2]-z[2]),g=gcd(x,y);
      assert(g>0n);
      const s=x<0n||x===0n&&y<0n?-1n:1n,v=String(x*s/g)+','+String(y*s/g);
      const n=(L.get(v)||0)+1;L.set(v,n);line=Math.max(line,n+1);
    }
  }
  let rawGcd=0n,scoreGcd=0n,index=0n;
  for(const x of raw){rawGcd=gcd(rawGcd,BigInt(x-raw[0]));scoreGcd=gcd(scoreGcd,cube(x,k)-cube(raw[0],k));}
  for(let i=1;i<m-1;i++)for(let j=i+1;j<m;j++)
    index=gcd(index,BigInt(t[i][1]-t[0][1])*BigInt(t[j][2]-t[0][2])-BigInt(t[i][2]-t[0][2])*BigInt(t[j][1]-t[0][1]));
  assert((line===m)===(index===0n));
  const first=raw[0],K=Math.max(Number(box.b)/V,Number(box.c)/U),G=Number(box.g),Eraw=[...dif.values()].reduce((s,v)=>s+v*v,0),D=Math.min(dif.size,sum.size,...slopes.map(s=>s.size)),pitches=t.slice(1).map((q,i)=>q[0]-t[i][0]);
  return {m,W,U,V,k,a:String(box.a),b:String(box.b),c:String(box.c),g:String(box.g),actualN:first,actualH:R,plannedN:N,plannedH:H,K,scoreBoxRank:line===m?1:2,largestCoordinateLine:line,
     WthirdRatio:m/Math.cbrt(W),rawSpanPerRoot:R/m,rawDiff:dif.size,rawSum:sum.size,mixedMinRawProjection:D,rawGcd:String(rawGcd),scoreGcd:String(scoreGcd),occupiedLatticeIndex:String(index),rawEnergyRatio:Eraw/m**3,
     physicalScaling:{H_over_m2:R/m**2,N_over_m2:first/m**2,N_over_H2:R?first/(R*R):null,highTiltNecessaryRatio:K/(first*Math.pow(Math.max(1,R/m),3)),primitiveRankOneSpanRatio:K/G,rawProjectionNecessaryRatio:D*W/m**4},
     averageGap:R/Math.max(1,m-1),medianGap:pitches.sort((x,y)=>x-y)[pitches.length>>1],points:t,seedFamily:box.family};
}
function exactEnergy(t,k){
  const A=t.points.map(([x])=>Number(cube(x,k))),d=new Map(),q=new Map();
  for(const x of A)for(const y of A)d.set(x-y,(d.get(x-y)||0)+1);
  for(const [u,r] of d)for(const [v,s] of d)q.set(u+v,(q.get(u+v)||0)+r*s);
  let T=0;for(const n of q.values())T+=n*n;
  assert(Number.isSafeInteger(T));
  const m=t.m,bin2=n=>n*(n-1)/2,bin4=n=>n*(n-1)*(n-2)*(n-3)/24;
  const perm=m+16*m*(m-1)+36*bin2(m)+144*m*bin2(m-1)+576*bin4(m);
  assert(T>=perm);
  let allEightDistinct=0;
  if(m>=8&&m<=22){
    const S=new Map();
    for(let a=0;a<m-3;a++)for(let b=a+1;b<m-2;b++)for(let c=b+1;c<m-1;c++)for(let e=c+1;e<m;e++)
      push(S,A[a]+A[b]+A[c]+A[e],(1<<a)|(1<<b)|(1<<c)|(1<<e));
    for(const J of S.values())for(const A of J)for(const B of J)if((A&B)===0)allEightDistinct+=576;
  }
  return {T4:[...d.values()].reduce((s,v)=>s+v*v,0),T8:T,permutationDiagonal:perm,abovePermutation:T-perm,allEightDistinct:m<=22?allEightDistinct:null,T8overM5:T/m**5,T8overCauchyLower:T*t.W/m**8};
}
const primitiveMenu=[1n,1n,1n,1n,2n,3n,4n,5n,7n,9n,13n,16n,27n,64n];
function tune(L,k,hExp,nExp,id){
  const U=L,V=L,W=L*L,m0=W**(1/3),N=Math.max(10,Math.ceil(W**nExp)),H=Math.min(N-1,Math.ceil(W**hExp)),raw=range(N,H+1).map(x=>({x,F:cube(x,k)}));
  const cache=new Map(),candidates=new Map(),counters={};
  const gg=g=>{if(!cache.has(g))cache.set(g,groups(raw,g));return cache.get(g);};
  function add(b,c,g,family){
    if(b<=0n||c<=0n)return;
    if(b>c)[b,c]=[c,b];
    if(c<=BigInt(U)||gcd(b,c)!==1n)return;
    const D=Number(g*c),K=D/U;
    // Search only scales relevant to the non-dense window, with fixed
    // finite margins on both necessary score span and high-tilt limits.
    if(D< N*N*Math.max(m0,H/9)/(8*L) || K>16*N*(Math.max(1,H/m0)**3))return;
    if(D>Number.MAX_SAFE_INTEGER/8)return;
    const key=String(g)+','+String(b)+','+String(c);
    if(!candidates.has(key)){candidates.set(key,{b,c,g,family});counters[family]=(counters[family]||0)+1;}
  }
  const budget=L<=80?940:L<=192?700:510;
  function pickGroup(g){
    const G=gg(g);
    for(let tries=0;tries<8;tries++){
      const t=choose(G);if(t[1].length>=5)return t[1];
    }
    return G.reduce((a,b)=>a[1].length>b[1].length?a:b)[1];
  }
  function modularB(c,u,d,g,family){
    if(c<=BigInt(L))return;
    if(gcd(u,c)===1n){const b=mod(d*inv(u,c),c);add(b,c,g,family);}
    else {
      const h=gcd(u,c);if(d%h!==0n||h>12n||c/h===1n)return;
      const v=c/h,b0=mod((d/h)*inv(u/h,v),v);
      for(let i=0n;i<h;i++)add(b0+i*v,c,g,family);
    }
  }
  for(let it=0;it<budget*9 && candidates.size<budget;it++){
    const g=choose(primitiveMenu),A=pickGroup(g);if(A.length<5)continue;
    const mode=it%5;
    if(mode===0||mode===1) {
      // Actual three or four raw anchors, true modular determinants.
      const S=[...new Set([ri(A.length),ri(A.length),ri(A.length),ri(A.length)])].sort((a,b)=>a-b).map(i=>A[i]);
      if(S.length<3)continue;
      const d1=S[1].S-S[0].S,d2=S[2].S-S[0].S,u1=BigInt(1+ri(Math.min(11,L-1))),u2=BigInt(ri(Math.min(17,L))-3);
      let D=abs(d1*u2-d2*u1);
      if(mode===1&&S.length===4){
        const d3=S[3].S-S[0].S,u3=BigInt(ri(Math.min(17,L))-3);
        D=gcd(D,abs(d1*u3-d3*u1));if(!D)continue;
      }
      const a=1n+BigInt(ri(1+Math.min(4*L,150)));const B=[1n,a,a+1n,2n*a];
      for(const r of B)if(D%r===0n)modularB(D/r,u1,d1,g,mode?'four-real-anchors':'three-real-anchors');
    } else if(mode===2) {
      // Exact short-direction equation r*b-s*c=q0, including real local
      // score pitches not limited to the centered mixed-radix endpoint.
      const r=BigInt(2+ri(Math.max(1,L-2))),z=BigInt(1+ri(Number(r)-1));
      if(gcd(r,z)!==1n)continue;
      const lo=Math.max(L+1,Math.floor(N*N*H/(18*L*Number(g)))),
            hi=Math.max(lo+1,Math.floor(8*L*N*(Math.max(1,H/m0)**3)/Number(g)));
      let c=BigInt(logarithm(lo,hi));
      const i=ri(A.length-1),j=Math.min(A.length-1,i+1+ri(8));
      const D=abs(A[j].S-A[i].S),q0=choose([1n,7n,D,D/(1n+BigInt(ri(12))),D%r**3n]);
      c+=mod(-q0*inv(z,r)-c,r);
      const b=(z*c+q0)/r;
      assert.equal(r*b-z*c,q0);add(b,c,g,'near-kernel');
    } else if(mode===3) {
      // Centered exact three-term differences, no fictitious raw roots.
      const i=ri(A.length-2),j=Math.min(A.length-2,i+1+ri(Math.max(2,Math.floor(A.length/3)))),l=Math.min(A.length-1,j+1+ri(Math.max(2,Math.floor(A.length/3))));
      const d1=abs(A[j].S-A[i].S),d2=abs(A[l].S-A[j].S);
      for(const det of [1n,2n,3n,5n,7n,11n]) {
        if(d1%det===0n&&d2%det===0n)add(d1/det,d2/det,g,'real-difference-basis');
        const c=abs(d2-d1);if(c%det===0n)modularB(c/det,1n+BigInt(ri(Math.min(7,L-1))),d1,g,'real-difference-basis');
      }
    } else {
      // Small-prime powers or exact chord moduli, conditioned on an
      // observed real chord and an integer small digit difference.
      const i=ri(A.length-1),j=Math.min(A.length-1,i+1+ri(Math.max(2,Math.floor(A.length/2)))),D=abs(A[j].S-A[i].S);
      const p=BigInt(choose([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53]));
      const root=Math.max(2,Math.round(Math.log(Math.max(2,Number(D)/L))/Math.log(Number(p))));
      const base=p**BigInt(root);
      for(const q of [base,base/p,base*p,D/(1n+BigInt(ri(65)))])modularB(q,BigInt(1+ri(Math.min(L-1,13))),D,g,'ramified-modular');
    }
  }
  let best=0,total=0,skipped=0,rawLifts=0,maxHor=0,hist=new Map(),elite=[];
  for(const C of candidates.values())for(const [r,A] of gg(C.g)){
    if(A.length<3)continue;
    total++;rawLifts+=A.length;
    const z=maximize(A,C.b,C.c,C.g,r,U,V,Math.max(1,Math.min(best+1,Math.max(3,best-2))));
    maxHor=Math.max(maxHor,z.hor);
    if(z.skipped){skipped++;continue;}
    z.family=C.family;
    check(z,k,U,V);
    best=Math.max(best,z.best);hist.set(z.best,(hist.get(z.best)||0)+1);
    if(z.best>=4)elite.push(stats(z,N,H,U,V,k));
  }
  const sorted=elite.sort((a,b)=>b.m-a.m||b.mixedMinRawProjection/b.m-a.mixedMinRawProjection/a.m||a.largestCoordinateLine/a.m-b.largestCoordinateLine/b.m);
  const diverse=sorted.filter(t=>t.scoreBoxRank===2&&t.largestCoordinateLine<=0.8*t.m&&t.rawSpanPerRoot>=2.5&&t.mixedMinRawProjection>=Math.max(2.2*t.m,t.m**1.18));
  const fairlyCritical=diverse.filter(t=>t.physicalScaling.N_over_m2<=28&&t.physicalScaling.H_over_m2<=6&&t.physicalScaling.N_over_H2<=2&&t.physicalScaling.highTiltNecessaryRatio<20);
  const row={id,L,k,N,H,expectedWthird:m0,candidatePairs:candidates.size,actualCandidateResidueGroups:total,actualRawDigitLifts:rawLifts,certainHorizontalSkips:skipped,maxHorizontalOccupancy:maxHor,exactBest:best,families:counters,computedHistogram:[...hist].sort((a,b)=>a[0]-b[0]),nonDenseCountAtEvaluatedLevels:diverse.length,criticalCountAtEvaluatedLevels:fairlyCritical.length};
  const cut=t=>{if(!t)return null;return {m:t.m,ratio:t.WthirdRatio,rawDiff:t.rawDiff,actualH:t.actualH,largestCoordinateLine:t.largestCoordinateLine,kind:t.seedFamily};};
  console.log(JSON.stringify({scenario:row,best:cut(sorted[0]),bestNonDense:cut(diverse[0]),bestFiniteCritical:cut(fairlyCritical[0])}));
  return {row,best:sorted[0],diverse:diverse[0],critical:fairlyCritical[0]};
}


function everyAtLeast(group,b,c,g,r0,U,V,target){
  const cn=Number(c),bn=Number(b),A=exactDigits(group,b,c).sort((a,b)=>a.r-b.r||a.x-b.x);
  const n=A.length,R=A.concat(A.filter(p=>p.r<U).map(p=>({r:p.r+cn,y:p.y-bn,x:p.x})));
  let hi=0,out=[];
  for(let lo=0;lo<n;){
    const l=R[lo].r;while(hi<R.length&&R[hi].r<l+U)hi++;
    if(hi-lo>=target){
      const here=R.slice(lo,hi),keys=[...new Set(here.map(P=>P.y))];
      for(const k of keys){
        const P=here.filter(p=>k<=p.y&&p.y<k+V).map(p=>[p.x,p.r-l,p.y-k]).sort((a,b)=>a[0]-b[0]);
        if(P.length>=target)out.push({points:P,a:r0+g*(b*BigInt(l)+c*BigInt(k)),b:g*b,c:g*c,g,family:'complete-all-translates-at-cut'});
      }
    }
    do lo++;while(lo<n&&R[lo].r===l);
  }
  return out;
}

function im(a,q){return ((a%q)+q)%q;}
function en(a,b){let x=1,y=0;while(b){const d=Math.floor(a/b);[a,b]=[b,a-d*b];[x,y]=[y,x-d*y];}return [a,x];}

// Complete coefficient-domain enumeration for a finite small shell. Any
// noncollinear coordinate triple has a minimal-u anchor; then Cramer's
// determinant shows c | d_1 u_2 - d_2 u_1. We try all those determinants
// and every resulting acceptable b, and independently maximize all a.
function complete(L,k,nexp,hexp){
  const W=L*L,N=Math.ceil(W**nexp),H=Math.min(N-1,Math.ceil(W**hexp)),m0=W**(1/3);
  const raw=range(N,H+1).map(x=>({x,F:cube(x,k)}));

  const maxD=2*(L-1)*Number(raw.at(-1).F-raw[0].F),spf=new Int32Array(maxD+1);
  for(let p=2;p*p<=maxD;p++)if(!spf[p])for(let i=p*p;i<=maxD;i+=p)if(!spf[i])spf[i]=p;
  function smallDivisors(n,bound){
    const A=[1];
    while(n>1){
      const p=spf[n]||n;let pe=1,len=A.length;
      do {
        n/=p;pe*=p;
        if(pe<=bound)for(let i=0;i<len;i++){const t=pe*A[i];if(t<=bound)A.push(t);}
      } while(n%p===0);
    }
    return A;
  }
  let total=0,bruteValues=0,rows=0,skipped=0,triangleSkips=0,best=0,coeffByG=[],elite=[],tripleChecks=0,detChecks=0;
  const tieCensus=new Map();
  for(const g of [1n,2n,3n,7n,9n]){
    const Cmin=Math.max(L+1,Math.floor(N*N*Math.max(m0,H/2)/(4*L*Number(g)))),
          Cmax=Math.max(Cmin,Math.floor(5*L*N*Math.max(1,H/m0)**3/Number(g)));
    const originalR=groups(raw,g);
    const C=new Map();const shiftCheck=[];
    function put(num,u1,u2,d1,d2){
      const D=Math.abs(num);if(!D)return;
      const maxV=Math.min(2*(L-1)**2,Math.floor(D/Cmin));
      const minV=Math.max(1,Math.ceil(D/Cmax));
      if(minV>maxV)return;
      for(const R of smallDivisors(D,maxV)){
        if(R<minV)continue;
        detChecks++;
        const c=D/R;
        const [h,iv]=en(u1,c);if(d1%h!==0)continue;
        if(c/h===1)continue;
        const off=im((d1/h)*iv,c/h);
        for(let b=off;b<c;b+=c/h){
          if(b<=0||im(d2-b*u2,c)!==0||en(b,c)[0]!==1)continue;
          const v1=(d1-b*u1)/c,v2=(d2-b*u2)/c;
          if(Math.max(0,v1,v2)-Math.min(0,v1,v2)>=L)continue;
          const key=b+','+c;if(!C.has(key)){C.set(key,[BigInt(b),BigInt(c),1]);}else C.get(key)[2]++;
        }
      }
    }
    for(const [,B] of originalR){
      if(B.length<3)continue;
      const F=B.map(p=>Number(p.S));
      for(let i=0;i<F.length-2;i++)for(let j=i+1;j<F.length-1;j++)for(let l=j+1;l<F.length;l++){
        tripleChecks++;
        const d1=F[j]-F[i],d2=F[l]-F[i];
        for(const [h1,h2] of [[d1,d2],[-d1,d2-d1],[-d2,d1-d2]]){
          // Other two anchors may tie at the minimum-u digit.
          for(let u=1;u<L;u++)for(let v=0;v<L;v++){
            put(h1*v-h2*u,u,v,h1,h2);
            if(v===0)put(h2*v-h1*u,u,v,h2,h1);
          }
        }
      }
    }
    coeffByG.push([String(g),Cmin,Cmax,C.size]);total+=C.size;
    const ordered=[...C.values()].sort((a,b)=>b[2]-a[2]);
    for(const [b,c,votes] of ordered){
      if(L===8&&k===-7&&votes>=6)for(const [r,B] of originalR){
        if(B.length<5)continue;
        for(const box of everyAtLeast(B,b,c,g,r,L,L,5)){
          check(box,k,L,L);const t=stats(box,N,H,L,L,k);if(t.scoreBoxRank!==2)continue;
          const key=t.points.map(p=>p[0]).join(',');
          if(!tieCensus.has(key))tieCensus.set(key,{one:t,representations:0,latticeIndices:new Set()});
          const E=tieCensus.get(key);E.representations++;E.latticeIndices.add(t.occupiedLatticeIndex);
        }
      }
      // Any noncollinear m-point set has at least binom(m-1,2)
      // noncollinear triples; each contributes at least one exact vote.
      if(votes<best*(best-1)/2){triangleSkips++;continue;}
      for(const [r,B] of originalR){
      if(B.length<3)continue;
      rows++;
      const z=maximize(B,b,c,g,r,L,L,Math.max(3,best-2));
      if(z.skipped){skipped++;continue;}
      bruteValues+=z.hor;
      z.family='complete-three-anchor-domain';check(z,k,L,L);
      best=Math.max(best,z.best);if(z.best>=4)elite.push(stats(z,N,H,L,L,k));
      }
    }
  }
  const largest=elite.sort((a,b)=>b.m-a.m||b.mixedMinRawProjection/b.m-a.mixedMinRawProjection/a.m||a.largestCoordinateLine/a.m-b.largestCoordinateLine/b.m),distinct=largest.filter(x=>x.scoreBoxRank===2&&x.rawSpanPerRoot>=2.5&&x.mixedMinRawProjection>=2.2*x.m&&x.largestCoordinateLine<=.8*x.m);
  const top=largest.length?{...largest[0],energy:exactEnergy(largest[0],k)}:null;
  const nonDense=distinct.length?{...distinct[0],energy:exactEnergy(distinct[0],k)}:null;
  if(L===8&&k===-7){
    const ties=[...tieCensus].map(([raw,o])=>({raw,representations:o.representations,latticeIndices:[...o.latticeIndices],minRawProjection:o.one.mixedMinRawProjection,actualH:o.one.actualH,commonScoreStride:o.one.scoreGcd,maxLine:o.one.largestCoordinateLine,energy:exactEnergy(o.one,k)}));
    const byEnergy=[...ties].sort((a,b)=>b.energy.abovePermutation-a.energy.abovePermutation);
    console.log(JSON.stringify({tieCensus:{L,k,target:5,allDistinctActualRawSets:ties.length,totalGenuineRankTwoRepresentations:ties.reduce((s,t)=>s+t.representations,0),primitiveIndexOneSets:ties.filter(t=>t.latticeIndices.includes('1')).length,withAnyAbovePermutation:ties.filter(t=>t.energy.abovePermutation>0).length,highestRawSpan:Math.max(...ties.map(x=>x.actualH)),highestRawProjection:Math.max(...ties.map(x=>x.minRawProjection)),allRawSets:ties.slice(0,15),leadingNonPermutation:byEnergy.slice(0,8)}}));
  }
  console.log(JSON.stringify({complete:{L,k,W,N,H,coeffByG,m0,exactCoefficientPairs:total,triples:tripleChecks,retainedDeterminants:detChecks,allResidueGroups:rows,horizontalCertifiedSkips:skipped,triangleCertifiedSkips:triangleSkips,best,bruteValues,
    scope:'all b,c in the stated primitive positive sorted domain for boxes with a noncollinear coordinate triple; ties use one exact maximizing translate per residue group'},top,nonDense}));
}

function pheight(a,p){let e=0;while(a!==0&&a%p===0){a/=p;e++;}return e;}
function mathWindowCubicCosets(k){
  let checks=0,rootRecords=0,tightExample=[];
  for(const q of [125,128,256,625,1024,2187,2401,3125,6561,49*125,16*27*49]){
    let n=q,qd=1,allowed=1,del=[];
    for(let p=2;p<=n;p++)if(n%p===0){
      let e=0;while(n%p===0){n/=p;e++;}
      if(k===0){qd*=p**Math.ceil(e/3);allowed*=3;del.push([p,e,'cube']);}
      else if(3*k%p!==0){
        qd*=p**Math.ceil(e/2);allowed*=6;del.push([p,e,'good']);
      } else {
        const B=1+pheight(3,p)+Math.ceil(pheight(k,p)/2),z=Math.max(0,Math.ceil((e-B+1)/2));
        qd*=p**z;allowed*=2*p**B;del.push([p,e,'bad',B]);
      }
    }
    const R=Array.from({length:q},(_,x)=>im(x**3+k*x,q));
    for(const x0 of [0,1,2,3,5,7,11,13,27,111,153,197]){
      const r=im(x0**3+k*x0,q),roots=[];
      for(let x=0;x<q;x++)if(R[x]===r)roots.push(x);
      const classes=new Set(roots.map(x=>x%qd));assert(classes.size<=allowed);
      for(const [p,e,mode,B] of del){
        const pe=p**e,depth=mode==='cube'?Math.ceil(e/3):mode==='good'?Math.ceil(e/2):Math.max(0,Math.ceil((e-B+1)/2));
        const local=new Set();for(let X=0;X<pe;X++)if(im(X**3+k*X-r,pe)===0)local.add(X%(p**depth));
        assert(local.size<=(mode==='cube'?3:mode==='good'?6:2*p**B));
      }
      if(k===-3&&q===625&&x0===1 || k===0&&q===3125&&x0===0)tightExample.push([q,r,roots.length,qd,classes.size]);
      checks++;rootRecords+=roots.length;
    }
  }
  console.log(JSON.stringify({centeredScoreCosets:{cubicKappa:k,checks,rootRecords,tightExample}}));
}
for(const k of [0,-3,-7])mathWindowCubicCosets(k);
if(process.env.RANK2_MODE==='small'){
  for(const L of [8,12,16])for(const k of [0,-7])complete(L,k,.66,.56);
} else {
const result=[];
const full=process.env.EXPAND_RANK2==='1';
for(const L of (full?[16,28,44,72,112,176,256,352]:[16,28,44,72,112,176,256,352])){
  const grid=full?[[.42,.57],[.52,.63],[.60,.68]]:[[.48,.62],[.59,.67]];
  for(const k of (full?[0,-7,-47]:[0,-7]))for(const [h,n] of grid)result.push(tune(L,k,h,n,result.length));
}
for(const mode of ['best','diverse','critical']){
  const T=result.flatMap(x=>x[mode]?[x[mode]]:[]).sort((a,b)=>b.WthirdRatio-a.WthirdRatio);
  const elite=T.slice(0,4).map(t=>({...t,energy:exactEnergy(t,t.k)}));
  const last=T.filter(t=>t.U>=112).slice(0,3).map(t=>({...t,energy:exactEnergy(t,t.k)}));
  console.log(JSON.stringify({summary:mode,topExact:elite,topLGe112:last}));
}
console.log(JSON.stringify({searchTotals:{scenarios:result.length,coefficientPairs:result.reduce((s,x)=>s+x.row.candidatePairs,0),actualCandidateResidueGroups:result.reduce((s,x)=>s+x.row.actualCandidateResidueGroups,0),rawDigitLifts:result.reduce((s,x)=>s+x.row.actualRawDigitLifts,0),maxExactOccupancy:Math.max(...result.map(x=>x.row.exactBest))}}));

}
