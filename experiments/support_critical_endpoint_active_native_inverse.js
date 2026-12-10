'use strict';
const assert=require('node:assert/strict');
const q2=Math.PI*2;
const range=n=>Array.from({length:n},(_,i)=>i);
const mod=(x,p)=>(x%p+p)%p;
const sinc = x=>x===0?1:Math.sin(x)/x;
const hasPrivate=(a,p,signed)=>{
  const keys=a.map(v=> {
    const b=mod(v,p);
    return signed?Math.min(b,p-b):b;
  });
  return new Set(keys).size===keys.length && (!signed || keys.every(Boolean));
};
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const cube=x=>x*x*x;
function inverse(x,m){
  x=mod(x,m);
  let a=x,b=m,s=1,t=0;
  while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[s,t]=[t,s-q*t];}
  assert.equal(a,1);
  return mod(s,m);
}
function endpoint(N,p){
  assert.equal(p%3,2);
  const delta=.01, d=N, d3=cube(d), p3=cube(p), cap=cube(N);
  assert(p>2*N&&p3>2*cap);
  const sameScores=[1,...range(N).map(i=>d*(i+1))];
  // The extra singleton makes raw difference gcd 1: values d,2d,1 occur.
  assert(mod(d*(2)-d,p)!==0);
  if(!hasPrivate(sameScores,p,true))return {p,skipped:'singleton signed alias at this prime'};
  function cc(s){return sinc(q2*delta*s/cap);}
  function ccPadded(t){return t%d3===0?cc(t/d3):0;}
  for(let x=1;x<=N;x++) assert.equal(ccPadded(d3*cube(x)-1),0);
  const forms=Array.from({length:p},()=>[]);
  // Work with unscaled labels, but every s is attached to physical A=d[1,N].
  for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)if(x!==y){
    const u=cube(x)-cube(y);
    forms[mod(u,p)].push({x,y,u});
  }
  assert.equal(forms[0].length,0);
  const lag=new Map();
  let first4=0,untrimmed=0,zeroSelf=0;
  for(const B of forms){
    for(const a of B)for(const b of B){
      const s=a.u-b.u;
      assert.equal(mod(s,p),0);
      if(!s){
        add(lag,s);
        continue;
      }
      if(!Array.isArray(lag.get(s)))lag.set(s,[]);
      lag.get(s).push([a,b]); first4++;
    }
  }
  zeroSelf=lag.get(0)**2;
  const inv=inverse(d3,p*p);
  assert(inv%p!==0);
  const rawPhaseDifference=new Set();
  const Ccount=new Map();
  let proper=0,modC=0,badRoots=0,signed=0,gatedDefect=0,firstProper=null;
  for(const [s,B] of lag){
    if(!s)continue;
    assert(Math.abs(s)<p3 && s%p3!==0);
    untrimmed+=B.length**2;
    const actualT=BigInt(d3)*BigInt(s);
    const lhs=((BigInt(inv)*actualT)%BigInt(p3)+BigInt(p3))%BigInt(p3);
    assert.equal(Number(lhs),mod(s,p3));
    const active=Math.cos(q2*s/p3);
    assert(active>.9);
    rawPhaseDifference.add(mod(s,p3));
    for(const [a,b] of B)for(const [g,h] of B){
      const C=a.u-g.u;
      assert.equal(C,b.u-h.u);
      if(C%p===0){modC++; continue;}
      const raw=[a.x,a.y,g.x,g.y,b.x,b.y,h.x,h.y];
      if(new Set(raw).size!==8){badRoots++;continue;}
      proper++;
      add(Ccount,C);
      const w=cc(a.u)*cc(b.u)*cc(g.u)*cc(h.u)*cc(C)*cc(s);
      assert(w>.98);
      signed+=w*active;
      gatedDefect+=w*(1-active);
      if(!firstProper)firstProper={raw:raw.map(v=>v*d),physicalC:C*d3,physicalT:s*d3,nativeResidue:mod(s/p,p*p)};
    }
  }
  assert.equal(untrimmed,proper+modC+badRoots);
  assert(proper>0&&rawPhaseDifference.size>1);
  assert(signed>.88*proper&&gatedDefect>0);
  // Independent actual Haar-subgroup projection identity at selected theta.
  // Π_p H(θ)=Σ_{s divisible by p} r4(s) e(sθ) for H=(|F_0|²−N)².
  const phase=1/(100*cap);
  const projected=range(p).reduce((sum,b)=>{
    const x=phase+b/p;
    let R=0,I=0;
    for(let j=1;j<=N;j++){
      R+=Math.cos(q2*cube(j)*x); I+=Math.sin(q2*cube(j)*x);
    }
    return sum+(R*R+I*I-N)**2/p;
  },0);
  const exactProjected=[...lag].reduce((sum,[s,B])=>sum+(s?B.length*Math.cos(q2*s*phase):B),0);
  assert(Math.abs(projected-exactProjected)<1e-7*Math.max(1,Math.abs(exactProjected)));
  return {N,d,p,inv,first4,untrimmed,proper,modC,badRoots,zeroSelf,signed,gatedDefect,
    normalized:signed*p/N**5,numC:Ccount.size,projected,firstProper};
}
const outputs=[227,233,239,251,257,263,269,281].map(p=>endpoint(72,p));
assert(outputs.filter(o=>o.proper>0).length>=3);
for(const o of outputs)console.log(JSON.stringify(o));

function deepWitness(){
  for(const p of [17,23,29]){
    const M=Math.min(220,p*p-1),q=p**3;
    const buckets=Array.from({length:q},()=>[]);
    const current=new Map();
    for(let x=1;x<=M;x++)for(let y=1;y<=M;y++){
      if(x===y||!hasPrivate([x,y],p,true))continue;
      const U=cube(x)-cube(y);
      buckets[mod(U,q)].push({x,y,U});
    }
    for(const group of buckets)for(const A of group)for(const B of group){
      const s=A.U-B.U;
      if(!s||!hasPrivate([A.x,A.y,B.x,B.y],p,true))continue;
      const a=[A.x,A.y,B.x,B.y];
      if(!current.has(s))current.set(s,[]);
      const previous=current.get(s);
      for(const [C,D] of previous){
        const C0=A.U-C.U;
        const raw=[A.x,A.y,C.x,C.y,B.x,B.y,D.x,D.y];
        if(C0%p===0||!hasPrivate(raw,p,true))continue;
        assert.equal(C0,B.U-D.U);
        assert.equal(s,C.U-D.U);
        assert.equal(mod(s,q),0);
        // Each actual raw root has only one low residue in this chart.
        for(const x of raw){
          const l=mod(x,p),h=(x-l)/p;
          assert(h<p);
          assert.equal(mod(cube(x),q),mod(cube(l)+3*p*l*l*h+3*p*p*l*h*h,q));
        }
        const rate=.001/M**3;
        const c=x=>sinc(q2*rate*x);
        const w=c(A.U)*c(B.U)*c(C.U)*c(D.U)*c(C0)*c(s);
        assert(w>.99);
        assert.equal(mod(s/p,p*p),0);
        return {p,M,raw,U:A.U,U1:B.U,R:C.U,R1:D.U,C:C0,lag:s,depthQuotient:s/q,signedWeight:w};
      }
      if(previous.length<80)previous.push([A,B]);
    }
  }
  throw new Error('no actual private deep witness');
}
console.log(JSON.stringify(deepWitness()));
console.log('PASS: actual diluted endpoint on four original prime marks, exact unsigned variance identity, primitive signed inverse modes, and finite private p³ lift.');
