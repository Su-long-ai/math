'use strict';
const assert=require('node:assert/strict');
const BN=BigInt, ab=n=>n<0n?-n:n;
const gd=(a,b)=>{a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;};
const floor=(a,d)=>a>=0n?a/d:-((-a+d-1n)/d);
const rat=(x,d=1n)=>{x=BN(x);d=BN(d);assert(d>0n);const g=gd(x,d);return [x/g,d/g];};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const times=(a,b)=>rat(a[0]*b,a[1]);
const div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const eq=(a,b)=>!lt(a,b)&&!lt(b,a);
const fl=a=>floor(a[0],a[1]);
const fr=a=>sub(a,rat(fl(a)));
const num=a=>Number(a[0])/Number(a[1]);
const min=(a,b)=>lt(a,b)?a:b;
const sumR=A=>A.reduce(add,rat(0));
const m=1_000_000, n=m+3, d=210n*(BN(m)/210n),D=d**3n;
const width=rat(1n,200n*BN(m)**3n), eta=rat(1n,BN(n)**2n);
const pList=[17,19,23,29];
const arcs=pList.map(p=>{
  const q=BN(p)**3n,result=[];
  for(let a=1n;a<q;++a)if(a%BN(p)!==0n){
    const at=rat(a,q); result.push([sub(at,width),add(at,width)]);
  }
  return result;
});
const total=times(width,2n*BN(arcs.reduce((a,b)=>a+b.length,0)));
function cumulative(z,l){
  return add(times(l,fl(z)),min(fr(z),l));
}
function liftedMask(q,gamma){
  const g=gd(q,D),r=D/g,v=q/g,
    twice=times(eta,2n*r),a=fl(twice),rem=fr(twice),
    off=times(sub(eta,gamma),r);
  const given=arcs.map(J=>{
    let s=rat(0);
    for(const [L,R] of J){
      const integral=rat(a*(R[0]*L[1]-L[0]*R[1]),R[1]*L[1]);
      const interval=sub(cumulative(add(times(R,v),off),rem),cumulative(add(times(L,v),off),rem));
      s=add(s,add(integral,rat(interval[0],interval[1]*v)));
    }
    return rat(s[0],s[1]*r);
  });
  assert(!lt(total,sumR(given)));
  return {q:String(q),gamma:num(gamma),r:String(r),v:String(v),exact:given,frac:num(div(sumR(given),total))};
}
const byP=pList.map(p=>BN(p)**3n);
const probes=[
 liftedMask(1n,rat(0)),liftedMask(D,rat(0)),liftedMask(D*byP[0],rat(0)),
 liftedMask(D*byP[0]*byP[1],rat(0)),liftedMask(D*byP.reduce((a,b)=>a*b,1n),rat(0)),
 liftedMask(D*BN(m)**2n,rat(1,13)),liftedMask(D**2n+123n,rat(1,7)),
 liftedMask(D*(1n<<100n),rat(1,8)),
];
assert(Math.abs(probes[0].frac-2*num(eta))<=2/Number(D));
assert(probes[1].frac===0);
assert(eq(probes[2].exact[0],times(width,2n*BN(arcs[0].length))));
assert(probes[2].exact.slice(1).every(x=>x[0]===0n));
assert(probes[3].exact.slice(0,2).every((x,i)=>eq(x,times(width,2n*BN(arcs[i].length)))));
assert(probes[3].exact.slice(2).every(x=>x[0]===0n));
assert(probes[4].frac<probes[3].frac/1000);
assert(probes[5].frac<0.01&&probes[6].frac<0.01&&probes[7].frac<0.01);
const tau=2*Math.PI;
const e=z=>[Math.cos(tau*z),Math.sin(tau*z)];
function complete(p,a){
  const q=p**3;let rr=0,ii=0;
  for(let x=0;x<q;++x){const [u,v]=e(((a*((x*x*x)%q))%q)/q);rr+=u;ii+=v;}
  return [rr,ii];
}
function base(p,a,g){
  const q=p**3,phase=0.005*g;let r=0,s=0;
  // beta=a/p^3 + (g/200)*m^{-3}, without rounding away the latter.
  for(let j=1;j<=m;++j){
    const k=j%q, ang=((a*((k*k*k)%q))%q)/q+phase*(j/m)**3;
    r+=Math.cos(tau*ang);s+=Math.sin(tau*ang);
  }
  return [r,s];
}
function original(betaCore,alpha){
  let [r,i]=betaCore;
  for(const y of [1,2,3]){const [u,v]=e(alpha*y**3);r+=u;i+=v;}
  return [r,i];
}
const amph=[];
const histories=[];
for(const p of pList){
  for(const a of [1,2,p**3-1]){
    const [r,s]=complete(p,a);
    assert(Math.abs(r-p*p)<1e-6&&Math.abs(s)<1e-6);
  }
  for(const g of [-1,1]){
    const beta=rat(1n,BN(p)**3n),betaCoord=add(beta,times(width,BN(g))),c=base(p,1,g),alpha=num(rat(betaCoord[0],betaCoord[1]*D));
    const v0=original(c,alpha),v1=original(c,alpha+1/8+1/27),mag=Math.hypot(...v0);
    assert(Math.hypot(v1[0]-v0[0],v1[1]-v0[1])<=6+1e-7);
    assert(Math.abs(mag*p/m-1)<0.035);
    amph.push({p,g,ratio:mag*p/m});
    histories.push({p,g,c,alpha,betaCoord});
  }
}
assert(D%8n===0n&&D%27n===0n&&D%125n===0n);
// Weighted quadrature on actual physical angular points. Proposed periodic
// native shifts preserve a q-phase; a separate micro-jitter stays in an arc.
const state=[],index=(j,k)=>8*j+k;
for(const a of histories)for(let k=0;k<8;++k)
  state.push({weight:Math.hypot(...original(a.c,a.alpha+k/8))**8,phase:a.betaCoord});
const W=state.reduce((s,x)=>s+x.weight,0),flow=new Map(),Ncells=10000;
for(let j=0;j<histories.length;++j)for(let k=0;k<8;++k){
  const u=index(j,k),v=index(j,(k+1)%8),micro=index(j^1,k);
  for(const [a,b,rate] of [[u,v,0.2],[u,micro,0.02]]){
    const top=Math.min(state[a].weight,state[b].weight)*rate/W;
    flow.set(a+':'+b,top);flow.set(b+':'+a,top);
  }
}
const hist=new Map();
for(let u=0;u<state.length;++u){
  const stateMass=state[u].weight/W;
  let leave=0;for(let v=0;v<state.length;++v)leave+=flow.get(u+':'+v)||0;
  assert(leave<stateMass);
  flow.set(u+':'+u,stateMass-leave);
  const bin=fl(times(state[u].phase,BN(Ncells)));
  hist.set(bin,(hist.get(bin)||0)+stateMass);
}
let drift=0,flux=0;
for(const [k,v] of flow){
  const [a,b]=k.split(':').map(Number);
  assert.equal(v,flow.get(b+':'+a));
  const phase=fr(sub(state[a].phase,state[b].phase)),gap=num(min(phase,sub(rat(1),phase)));
  drift+=v*gap;
  if(fl(times(state[a].phase,BN(Ncells)))!==fl(times(state[b].phase,BN(Ncells))))flux+=v;
}
assert(hist.size>1&&drift>0&&flux<=Ncells*drift+1e-16);
// The sub-double q-phase jitter is kept as an explicit exact rational.
const actualRationalDrift=num(times(width,2n));
assert(actualRationalDrift>0);
const C=x=>x*x*x,C3=x=>x**3n;
const quartets=new Map();let witness=null;
scan:for(let a=1;a<=28;++a)for(let b=a+1;b<=28;++b)
for(let c=b+1;c<=28;++c)for(let v=c+1;v<=28;++v){
  const q=[a,b,c,v],s=q.reduce((acc,x)=>acc+C(x),0);
  if(!quartets.has(s))quartets.set(s,[]);
  for(const other of quartets.get(s))if(new Set([...q,...other]).size===8){
    const lag=C(a)+C(b)-C(other[0])-C(other[1]);
    if(!lag)continue;
    const left=q.map(x=>BN(x)*d),right=other.map(x=>BN(x)*d);
    const realLag=C3(left[0])+C3(left[1])-C3(right[0])-C3(right[1]);
    assert.equal(left.reduce((w,x)=>w+C3(x),0n),right.reduce((w,x)=>w+C3(x),0n));
    assert.equal(realLag,BN(lag)*D);
    assert(realLag%8n===0n&&realLag%27n===0n&&realLag%125n===0n);
    witness={left:left.map(String),right:right.map(String),realLag:String(realLag),sameActualScalarScore:true};
    break scan;
  }
  quartets.get(s).push(q);
}
assert(witness);
function bandwidthAudit(){
  const A=[1,2,3,4,6,8,11],f=x=>x*x*x,rt=new Map(),T=new Map();
  for(const a of A)for(const b of A)for(const c of A)for(const d of A){
    const s=f(a)+f(b)+f(c)+f(d);rt.set(s,(rt.get(s)||0)+1);
  }
  for(const [s,u] of rt)for(const [r,v] of rt)T.set(s-r,(T.get(s-r)||0)+u*v);
  const B=Math.max(...T.keys()),E=T.get(0),h=.01;
  const stripIntegral=(q,g)=>{
    let w=2*h*E;
    for(let j=1;j*q<=B;++j){
      const osc=Math.sin(2*Math.PI*j*h)*Math.cos(2*Math.PI*j*g)/(Math.PI*j);
      w+=2*osc*(T.get(j*q)||0);
    }
    return w;
  };
  const firstHeights=[5**2,7**2],primitive=[5**3,7**3];
  const qlow=firstHeights[0]*firstHeights[1],qhigh=primitive[0]*primitive[1];
  assert(qlow<=B&&qhigh>B);
  for(const q of [1,5,17,qlow,qhigh,2*qhigh])for(const gamma of [0,0.1,0.3]){
    const j=stripIntegral(q,gamma);
    assert(j>=-1e-7&&j<=2*h*E*(1+2*B/q)+1e-7);
    if(q>B)assert.equal(j,2*h*E);
  }
  const P=17,AA=Array.from({length:P*P-1},(_,i)=>i+1),k=BigInt(P)**3n;
  const get=q=>AA.filter(a=>Array.from({length:P},(_,i)=>i).some(i=>{
    const x=(BigInt(q)*BigInt(a+i*P*P))%k;
    // h=1/100, counting actual primitive or first lower active lifts.
    return 100n*(x<k-x?x:k-x)<=k;
  }));
  const aperture=[];
  for(const q of [35,qlow]){
    const shift=.237156, F=new Map();
    let total=0;
    for(const x of A){
      const [u,v]=e(f(x)*shift),k=f(x)%q,old=F.get(k)||[0,0];
      F.set(k,[old[0]+u,old[1]+v,(old[2]||0)+1]);
    }
    for(let j=0;j<q;++j){
      let r=0,s=0;
      for(const x of A){const [u,v]=e(f(x)*(shift+j/q));r+=u;s+=v;}
      total+=(r*r+s*s)/q;
    }
    const expected=[...F.values()].reduce((z,[a,b])=>z+a*a+b*b,0),
         maxBucket=Math.max(...[...F.values()].map(x=>x[2]));
    assert(Math.abs(total-expected)<1e-7&&maxBucket<=9&&total<=9*A.length);
    if(q===35)assert(maxBucket>1);
    aperture.push({q,maxBucket,actualGridMeanSquare:total,groupedMeanSquare:expected});
  }
  const v0=get(7),v1=get(7*P),v2=get(7*P*P);
  assert(v0.length<=2*Math.floor(P**3*h)+1);
  assert(v1.length<=2*Math.floor(P**2*h)+1&&v1.length>0);
  assert(v2.every(x=>x%P===0)&&v2.length>0);
  return {B,E,qlow,qhigh,haarAboveBandwidth:stripIntegral(qhigh,.123),actualLiftNames:[v0.length,v1.length,v2.length],aperture};
}
console.log(JSON.stringify({bandwidth:bandwidthAudit(),m,d:String(d),D:String(D),arcCount:arcs.reduce((a,b)=>a+b.length,0),
  amplitudes:amph,geometry:probes.map(({exact,...o})=>o),
  stationarity:{states:state.length,phaseBins:hist.size,flux,weightedTruePhaseDrift:drift,actualRationalDrift},
  genuineEightRoots:witness,notAnExcessClaim:true},null,2));
