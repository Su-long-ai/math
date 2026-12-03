"use strict";
// Run: node experiments/check_support_c08_cross_partition_phase.js
function regression() {
  const assert=(x,msg)=>{ if (!x) throw Error(msg); };
  const f=(x,k=0)=>x**3+k*x, R=(x,y,k=0)=>x*x+x*y+y*y+k;
  const Sum=(a,pow)=>a.reduce((s,x)=>s+x**pow,0);
  function mod(a,p){return (a%p+p)%p;}
  function power(a,t,p) {
    a=mod(a,p); let z=1;
    for(;t;t=Math.floor(t/2),a=mod(a*a,p))if(t%2)z=mod(z*a,p);
    return z;
  }
  function thetaData(x,y,a,v,p,k=0){
    const m=z=>mod(z,p), j=x-y,q=a-v,r=a-x,s=v-y,h=j-q,
      G=m(f(x,k)-f(y,k)),D=m(f(a,k)-f(v,k)),t=m(G-D);
    const den=m(m(j*G)*m(r*R(v,y,k)-s*R(a,x,k))),
      num=m(m(f(a,k)-f(x,k))*m(j*j*R(a,v,k)-G*q));
    if (![j,q,r,s,h,G,D,t,num,den].every(z=>m(z)!==0)) return null;
    const inv=z=>power(z,p-2,p);
    return {theta:m(num*inv(den)),G,D,h:m(h),r:m(r),j:m(j),t,
      Wg:m(m(r*t)*inv(h)),Wrecut:m(m(q*t)*inv(h))};
  }
  function crossing(x,y,a,v,p,k=0) {
    const d=thetaData(x,y,a,v,p,k),e=thetaData(x,a,y,v,p,k);
    if(!d || !e) return null;
    assert(mod(d.theta*e.theta,p)===1,"phase reciprocal");
    assert(d.t===e.t && e.r===mod(-d.j,p) && d.h===e.h,"level/carry");
    assert(e.Wg===mod(-d.Wrecut-d.t,p),"graph vs old recut voltage");
    return [d,e];
  }
  const chis=(x,p)=>power(x,(p-1)/2,p)===1?1:-1;
  function counts(A,p){
    const n=new Map;
    for(const a of A)for(const b of A)if(a!==b){
      const g=mod(f(a)-f(b),p);n.set(g,1+(n.get(g)||0));
    }return n;
  }
  function liveRoots(A,p) {
    assert(new Set(A).size===A.length && new Set(A.map(x=>mod(x,p))).size===A.length,"true residue lifts");
    assert(new Set(A.map(x=>mod(x*x,p))).size===A.length,"square/derivative injectivity");
    assert(new Set(A.map(x=>mod(f(x),p))).size===A.length,"cubic score injectivity");
  }
  function crossedData(r,s,p,t0,counts){
    const P=r.slice(0,2),Q=r.slice(2),U=s.slice(0,2),V=s.slice(2);
    const D=(A,B,k)=>Sum(A,k)-Sum(B,k);
    assert(D(P,Q,3)===t0 && D(U,V,3)===t0 && t0%p===0 && t0!==0,"original exact levels");
    const C=D(P,U,3),PM=[C,3*D(P,U,2),3*D(P,U,1)],QM=[D(Q,V,3),3*D(Q,V,2),3*D(Q,V,1)];
    assert(C===QM[0] && mod(C,p)!==0,"crossed common carry not divisible by old p");
    const ports=crossing(P[0],Q[0],U[0],V[0],p);
    assert(ports,"live old AND crossed secants");
    return {PM,QM,state:[mod(C,p),mod(-PM[1]*QM[1],p)],ports,
      inverseWeight:counts.get(ports[0].G)*counts.get(ports[0].D)};
  }
  const p=1307,t0=146384;
  const raw=[[33,95,71,73],[23,89,53,75],[25,87,61,67],[17,79,55,57]],
    A=raw.flat(),N=counts(A,p);
  liveRoots(A,p);
  const u=crossedData(raw[0],raw[1],p,t0,N),v=crossedData(raw[2],raw[3],p,t0,N);
  for(const x of [u,v]) {
    assert(String(x.PM)==="176176,4992,48" && String(x.QM)==="176176,5808,48","same full exact translation polynomials");
    assert(String(x.state)==="1038,952","same signs on old A02 code");
  }
  assert(String(u.ports.map(x=>x.theta))==="1169,161" && String(v.ports.map(x=>x.theta))==="960,1194","exact oriented phase values");
  assert(chis(u.ports[0].theta,p)===1 && chis(v.ports[0].theta,p)===-1,"Legendre phase depends on more than whole polynomials");
  assert(u.inverseWeight===9 && v.inverseWeight===4,"physical old-row weights");


  const q0=4397, T0=64723840;
  const rawOff=[[546,342,226,502],[540,486,406,520],[402,348,208,322],[468,420,280,448]],
    AO=rawOff.flat(),NO=counts(AO,q0);
  liveRoots(AO,q0);
  for(let k=2;k*k<=q0;k++)assert(q0%k!==0,"old native prime");
  const zz=crossedData(rawOff[0],rawOff[1],q0,T0,NO), ww=crossedData(rawOff[2],rawOff[3],q0,T0,NO);
  for(const z of [zz,ww]){
    assert(String(z.PM)==="-69482232,-338148,-414" &&
      String(z.QM)==="-69482232,-396468,-594","full exact outer translation profiles");
    assert(z.PM[2]!==z.QM[2] && String(z.state)==="3559,2908","nonzero ordinary and modular axes");
    assert(z.inverseWeight===4,"same old row dyadic");
  }
  assert(String(zz.ports.map(x=>x.theta))==="1951,2274" &&
    String(ww.ports.map(x=>x.theta))==="1127,515","live ordinary-off-diagonal native and reciprocal phases");
  assert(chis(zz.ports[0].theta,q0)===-1 && chis(ww.ports[0].theta,q0)===1,"opposite actual quadratic signs off the 2D diagonal");

  const P=491,T=2502136;
  const Aplus=[[8,136],[60,132]],Aminus=[[4,152],[41,151]],
    Bplus=[[2,24],[18,20]],Bminus=[[50,96],[59,93]];
  const all=[Aplus,Aminus,Bplus,Bminus].flat(2),NN=counts(all,P);
  liveRoots(all,P);
  const W=[],Q=[];
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const r=[...Aplus[i],...Bplus[j]],s=[...Aminus[i],...Bminus[j]];
    const res=crossedData(r,s,P,T,NN);
    assert(res.PM[0]===-995904 && res.state[0]===335 && res.state[1]!==0 && res.PM[2]!==res.QM[2],"same nonzero crossing and code flags");
    assert(Sum(Aplus[i],3)===2515968 && Sum(Bplus[j],3)===13832 &&
      Sum(Aminus[i],3)===3511872 && Sum(Bminus[j],3)===1009736,"even absolute scores fixed");
    W.push(res.inverseWeight); Q.push(res.ports[0].theta);
  }
  assert(String(W)==="4,4,6,4" && W[0]*W[3]!==W[1]*W[2],"positive inherited weights non-separable");
  const q=mod(mod(Q[0]*Q[3],P)*power(mod(Q[1]*Q[2],P),P-2,P),P);
  assert(String(Q)==="224,447,471,330" && q===84 && chis(q,P)===-1,"native quotient not a vertex gauge even for Legendre");

  let tests=0;
  for(const k of [-7,0,12])for(let x=1;x<=7;x++)for(let y=8;y<=14;y++)for(let a=15;a<=21;a++)for(let v=22;v<=28;v++)
    if(crossing(x,y,a,v,p,k))tests++;
  assert(tests>4000,"broader reciprocal test sample");
  return {true_ordinary_off_diagonal:true,both_physical_obstructions:true,reciprocal_generic_tests:tests,phase_cross_ratio:q};
}
const result=regression();
if(typeof console!=="undefined") console.log(JSON.stringify(result));
