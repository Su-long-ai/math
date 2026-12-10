'use strict';
const assert=require('node:assert/strict');
const q=211, tau=2*Math.PI;
const mod=x=>(x%q+q)%q;
const range=n=>Array.from({length:n},(_,i)=>i);
const E=range(q).map(j=>[Math.cos(tau*j/q),Math.sin(tau*j/q)]);
const abs2=([x,y])=>x*x+y*y;
const add=(M,k,a=1)=>M.set(k,(M.get(k)||0)+a);
const compare=(a,b,eps=1e-8)=>assert(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)),a+' versus '+b);
function scorePower(scores,j) {
  let re=0,im=0;
  for(const s of scores){const [c,d]=E[mod(s*j)];re+=c;im+=d;}
  return re*re+im*im;
}
const fixtures=[
  ['sparse pure',[0,1,2,3],x=>x**3],
  ['nonpure and folded scores',[-2,-1,0,1,2],x=>x**3-x],
  ['nonpure with full voltage',[-2,-1,0,1,2],x=>x**3-2*x]
];
for(const [name,roots,f] of fixtures) {
  const scores=roots.map(f), n=roots.length;
  const n0=new Map(), buckets=new Map();
  for(const x of scores) for(const y of scores) add(n0,x-y);
  for(const a of scores)for(const b of scores)for(const c of scores)for(const d of scores){
    const k=a+b+c+d; if(!buckets.has(k))buckets.set(k,[]); buckets.get(k).push([a,b,c,d]);
  }
  const h0=new Map(),h1=new Map(),joint=new Map(),masked=new Map(), xonly=new Map();
  let T=0,take=0;
  for(const rows of buckets.values())for(const X of rows)for(const Y of rows){
    ++T;
    const H=X[0]-Y[1]+X[2], J=X[1]+Y[2]-Y[3], k=H+','+J;
    add(h0,H);add(h1,J);add(joint,k);add(xonly,X[0]);
    const w=T%7===0?0:T%3===0?-1:1;
    if(w){take++;add(masked,k,w);}
  }
  const r4=new Map();
  for(const [d,w] of n0)for(const [e,v] of n0)add(r4,d+e,w*v);
  assert.equal([...r4.values()].reduce((s,w)=>s+w*w,0),T);
  assert.equal(r4.get(0),[...n0.values()].reduce((s,w)=>s+w*w,0));
  assert([...r4.values()].every(w=>w<=r4.get(0)));
  const private4=new Map();
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let h=0;h<n;h++){
    const ix=[a,b,c,h], raw=ix.map(i=>roots[i]);
    if(new Set(ix).size<4 || raw.some((u,j)=>raw.slice(j+1).some(v=>v===-u)))continue;
    add(private4,scores[a]+scores[b]-scores[c]-scores[h]);
  }
  const F2=range(q).map(j=>scorePower(scores,j));
  // The band itself is selected by the same scalar on the reference grid.
  const V2=0.53*n*n, B=range(q).filter(j=>F2[j]>=V2), mu=B.length/q;
  assert(B.length>=2&&B.length<q);
  const c=range(q).map(k=>B.reduce(([a,b],x)=>{
    const [r,i]=E[mod(k*x)];return[a+r/B.length,b+i/B.length];},[0,0]));
  const A=range(5).map(m=>m&&c.reduce((s,z)=>s+abs2(z)**m,0));
  compare(A[1],1/mu);
  // Literal nonnegative circular convolution of indicator weights, not Fourier reconstruction.
  const delta=B.reduce((qf,x)=>{qf[x]=1;return qf;},Array(q).fill(0));
  const rev=range(q).map(j=>delta[mod(-j)]);
  const conv=(x,y)=>range(q).map(j=>x.reduce((s,z,i)=>s+z*y[mod(j-i)],0)/q);
  const Q=conv(delta,rev);
  let K=conv(Q,delta);
  const chordCap=Math.max(...[...n0].filter(([d])=>d!==0).map(([,m])=>m));
  let heavyCount=0,heavyContribution=0,privateSigned=0,repeatedCap=0;
  for(let m=2;m<=4;m++){
    assert(K.every(z=>z>=0));
    const on=B.reduce((s,j)=>s+K[j],0)/q,full=K.reduce((s,z,j)=>s+z*F2[j],0)/q;
    compare(on,mu**(2*m)*A[m]);
    assert(V2*on<=full+1e-8);
    const exact=mu**(2*m-1)*[...n0].reduce((s,[d,num])=>s+num*abs2(c[mod(d)])**(m-1)*c[mod(d)][0],0);
    compare(full,exact);
    assert(mu*V2*A[m]<=n0.get(0)+chordCap*Math.sqrt(A[m]*A[m-1])+1e-8);
    const full4=K.reduce((s,z,j)=>s+z*F2[j]**2,0)/q;
    assert(V2**2*on<=full4+1e-8);
    compare(full4,mu**(2*m-1)*[...r4].reduce((s,[d,w])=>s+w*abs2(c[mod(d)])**(m-1)*c[mod(d)][0],0));
    const base4=mu*V2**2, thresh4=base4/3;
    const heavy=[...r4].filter(([d,w])=>d!==0&&w>thresh4);
    const R=heavy.reduce((s,[d,w])=>s+w*abs2(c[mod(d)])**(m-0.5),0);
    assert(base4*A[m]<=r4.get(0)+thresh4*Math.sqrt(A[m]*A[m-1])+R+1e-8);
    const Rsigned=heavy.reduce((s,[d])=>s+(private4.get(d)||0)*abs2(c[mod(d)])**(m-1)*c[mod(d)][0],0);
    const Dmax=Math.max(0,...heavy.map(([d,w])=>w-(private4.get(d)||0)));
    assert(base4*A[m]<=r4.get(0)+(thresh4+Dmax)*Math.sqrt(A[m]*A[m-1])+Rsigned+1e-8);
    if(m===2){heavyCount=heavy.length;heavyContribution=R;privateSigned=Rsigned;}
    K=conv(K,Q);
  }
  function correlation(N){
    let ret=0,diag=0;
    for(const [x,a] of N)for(const [y,b] of N) {
      ret+=a*b*abs2(c[mod(x-y)]);
      if(x===y)diag+=a*b;
    }
    return {M:ret/T**2,d:diag/T**2};
  }
  const M0=correlation(h0), M1=correlation(h1), Mx=correlation(xonly);
  const b0=M0.d, threshold=0.41, m=3;
  assert(M0.M<=threshold**2+b0*threshold**(-2*(m-1))*A[m]+1e-8);
  assert(Mx.M<=Mx.d+chordCap*Math.max(...xonly.values())**2/(T*T*mu)+1e-8);
  // Actual direct pair average, with pre-fixed signed weights. Also checks
  // the unsigned difference mean by direct evaluation on actual B-B.
  const eval1=(hist,k)=>{
    let re=0,im=0;
    for(const [x,a] of hist){const [u,v]=E[mod(k*x)]; re+=a*u; im+=a*v;}
    return (re*re+im*im)/T**2;
  };
  const diff=range(q).map(k=>eval1(h0,k));
  compare(M0.M,B.reduce((s,u)=>s+B.reduce((t,v)=>t+diff[mod(u-v)],0),0)/B.length**2);
  const terms=[...masked].map(([k,w])=>[...k.split(',').map(Number),w]);
  let jointMean=0;
  for(const u of B)for(const v of B){
    let R=0,I=0;
    for(const [a,b,w] of terms){
      const [C,S]=E[mod(u*a+v*b)]; R+=w*C;I+=w*S;
    }
    jointMean+=(R*R+I*I)/T**2/B.length**2;
  }
  assert(jointMean<=Math.sqrt(M0.M*M1.M)+1e-8);
  // Genuinely make the high set on the continuous circle by shrinking the
  // same true angular centres; certify a common amplitude by a derivative
  // bound and compare pair Gram through exact arc-integral coefficients.
  const eps0=0.001/(1+tau*scores.reduce((s,x)=>s+Math.abs(x),0));
  assert(2*eps0<1/q);
  const cellV=Math.sqrt(Math.min(...B.map(j=>F2[j])))-0.001;
  assert(cellV>0);
  const sinc=x=>x===0?1:Math.sin(x)/x;
  function arcCoeff(d){return c[mod(d)].map(v=>sinc(tau*d*eps0)*v);}
  let arcM=0,off0=0;
  for(const [x,a] of h0)for(const [y,b] of h0) {
    arcM+=a*b*abs2(arcCoeff(x-y))/T**2;
    if(x!==y)off0+=a*b*abs2(arcCoeff(x-y))/T**2;
  }
  assert(arcM>off0&&arcM<=M0.M+1e-8);
  const D=new Set([...h0.keys()].flatMap(x=>[...h0.keys()].map(y=>x-y)));
  const S=[...D].filter(d=>abs2(c[mod(d)])>=threshold**2);
  const C=S.reduce((s,d)=>s+abs2(c[mod(d)]),0);
  const maxdegree=Math.max(...S.map(u=>S.reduce((s,v)=>s+(u===v?0:n0.get(u-v)||0),0)));
  assert(mu*V2*C<=n0.get(0)+maxdegree+1e-8);
  for(const [d,total] of r4) {
    if(!d)continue;
    let t=0,hits=0;
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let h=0;h<n;h++){
      if(scores[a]+scores[b]-scores[c]-scores[h]!==d)continue;
      t++;
      if(new Set([a,b,c,h]).size<4)hits++;
    }
    assert.equal(total,t);
    repeatedCap=Math.max(repeatedCap,hits);
  }
  console.log(JSON.stringify({name,n,T,take,heavyCount,heavyContribution,privateSigned,repeatedCap,scoreD:n0.size,bandSize:B.length,mu,A2:A[2],A3:A[3],A4:A[4],
    marginal0:M0.M,marginal1:M1.M,oneSlot:Mx.M,jointMean,continuousMu:2*eps0*B.length,cellV,arcM,S:S.length,maxdegree}));
}
console.log('PASS: original cubic octets; positive convolution powers; real-angle difference and joint Gram; live arc and physical chord row tests.');
