"use strict";
const assert=require("node:assert/strict");
const {buildRows,rows,primes}=require("./check_native_shallow_rainbow_holonomy");
const abs=x=>x<0n?-x:x;
const f=x=>x*x*x;
const mod=(x,p)=>(x%p+p)%p;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const cx=(x,y)=>[x,y],zero=()=>cx(0,0);
const ratio=(x,y)=>Number((x*(1n<<54n))/y)/2**54;
const add=(a,b)=>cx(a[0]+b[0],a[1]+b[1]);
const mul=(a,b)=>cx(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]);
const e=(q,m)=>{const x=2*Math.PI*ratio(mod(q,m),m);return cx(Math.cos(x),Math.sin(x));};
const close=(a,b,tol=1e-7)=>assert(Math.abs(a-b)<tol*Math.max(1,Math.abs(a),Math.abs(b)),JSON.stringify({a,b}));
function scales(A,depth){
  const blocks=[], D=new Map();
  for(const a of A)for(const b of A)if(a!==b){
    const U=f(a)-f(b);if(!D.has(U))D.set(U,[]);D.get(U).push([a,b]);
  }
  for(const C of [2n,-2n]){
    const R=[];
    for(const [U,heads] of D)for(const h of heads)for(const r of D.get(U-C)??[])
      if(new Set([...h,...r]).size===4)R.push({U,raw:[...h,...r]});
    blocks.push({C,R});
  }
  const shells=new Map(), localByPair=new Map();
  for(const block of blocks){
    const {R,C}=block;
    for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){
      const t=R[i].U-R[j].U;
      if(!t)continue;
      const Z=1n<<BigInt(abs(t).toString(2).length-1);
      for(const p of primes)if(t%(p**BigInt(depth))===0n && t%(p**BigInt(depth+1))!==0n){
        if(!shells.has(Z))shells.set(Z,[]);
        shells.get(Z).push({C,i,j,p,t,digit:t/(p**BigInt(depth))});
      }
    }
    localByPair.set(C,new Map(R.map((r,i)=>[i,r.raw])));
  }
  return {blocks,shells,localByPair};
}
function enumerate(blocks,localByPair,edges,Z,weight){
  const chosen=new Map(),S=[];
  for(const p of primes){
    const group=edges.filter(e=>e.p===p);
    let arg=1n,best=-Infinity;
    for(let a=1n;a<p;a++){
      let v=0,j=0;
      for(const q of group){const [u,w]=e(a*q.digit,p); v+=weight(q.t)*u;j+=weight(q.t)*w;}
      close(j,0,1e-8);
      if(v>best){best=v;arg=a;}
    }
    chosen.set(p,arg);S.push(best);
  }

  let trace=0,rankLower=0,pooledS=0,Tden=0,arcPos=0,literal=0;
  let pooled={repeatRow:0,rootCollision:0,repeatColour:0,rainbow:0,otherAbs:0};
  for(const {C,R} of blocks){
    const m=R.length, K=Array.from({length:m},()=>Array.from({length:m},zero));
    const by=Array.from({length:m},()=>Array.from({length:m},()=>[]));
    const raw=localByPair.get(C);
    let zeros=0;
    for(const q of edges)if(q.C===C){
      assert(q.t===R[q.i].U-R[q.j].U&&q.i!==q.j&&mod(q.digit,q.p)!==0n);
      const [u,v]=e(chosen.get(q.p)*q.digit,q.p),w=weight(q.t);
      const z=cx(u*w,v*w);
      K[q.i][q.j]=add(K[q.i][q.j],z);
      by[q.i][q.j].push({...q,z,w});
    }
    let SC=0,traceReal=0;
    for(let i=0;i<m;i++)for(let j=0;j<m;j++){
      close(K[i][j][0],K[j][i][0]);close(K[i][j][1],-K[j][i][1]);
      if(i===j){close(K[i][j][0],0);close(K[i][j][1],0);zeros++;}
      SC+=K[i][j][0];
      let r=zero();for(let k=0;k<m;k++)r=add(r,mul(K[i][k],K[k][j]));
      traceReal+=r[0]**2+r[1]**2;
    }
    assert.equal(zeros,m);
    const norm=m*m;
    trace+=traceReal/norm;rankLower+=SC**4/(m**6);Tden+=norm;pooledS+=SC;
    assert(traceReal+1e-7>=(SC/m)**4);
    let expansion=zero(),offsetErr=0;
    const off=Z*(1n<<26n);
    for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(by[i][j].length)
      for(let k=0;k<m;k++)if(by[j][k].length)
        for(let l=0;l<m;l++)if(by[k][l].length&&by[l][i].length){
          let typ="rainbow";
          if(new Set([i,j,k,l]).size<4)typ="repeatRow";
          else if(new Set([...raw.get(i),...raw.get(j),...raw.get(k),...raw.get(l)]).size<16)typ="rootCollision";
          for(const a of by[i][j])for(const b of by[j][k])for(const c of by[k][l])for(const d of by[l][i]){
            const seq=[a,b,c,d], ph=seq.reduce((s,h)=>mul(s,h.z),cx(1,0));
            expansion=add(expansion,ph);
            const sumt=seq.reduce((s,x)=>s+x.t,0n);assert.equal(sumt,0n);
            const collision=new Set(seq.map(x=>x.p)).size<4;
            const T=typ==="rainbow"&&collision?"repeatColour":typ;
            pooled[T]+=ph[0]/norm;
            if(T!=="rainbow"){pooled.otherAbs+=Math.abs(ph[0])/norm;continue;}
            literal++;
            const P=seq.reduce((s,q)=>s*q.p,1n);
            const h=mod(seq.reduce((s,q)=>s+chosen.get(q.p)*q.digit*(P/q.p),0n),P);
            assert.equal(gcd(h,P),1n);
            const positive=(4n*h<P||4n*h>3n*P);
            if(positive)arcPos++;
            assert.equal(e(h,P)[0]>0,positive);
            const gauge=seq.reduce((s,x)=>mul(s,e(x.t,off)),cx(1,0));
            close(gauge[0],1);close(gauge[1],0);
            for(const x of seq){
              const p=e(x.t,off),q=Math.hypot(p[0]-1,p[1]);
              assert(q<=4*Math.PI*ratio(Z,off)+1e-13);
              offsetErr=Math.max(offsetErr,q);
            }
          }
        }
    close(traceReal,expansion[0]);close(0,expansion[1]);
    assert(offsetErr<1e-6);
  }
  close(pooledS,S.reduce((a,b)=>a+b,0));
  close(trace,pooled.repeatRow+pooled.rootCollision+pooled.repeatColour+pooled.rainbow);
  assert(pooled.otherAbs+1e-8>=Math.abs(pooled.repeatRow+pooled.rootCollision+pooled.repeatColour));
  assert(trace+1e-8>=rankLower);
  assert(rankLower+1e-8>=pooledS**4/Tden**3);
  return {mC:blocks.map(b=>b.R.length),records:edges.length,S,pooledS,
    pooledTrace:trace,rankLower,pooledCauchy:pooledS**4/Tden**3,pooled,exactSectorPositive:arcPos,literal};
}
function one(rows,depth){
  const A=rows.flatMap(x=>x.raw);
  const {blocks,shells,localByPair}=scales(A,depth);
  const ordered=[...shells].sort((a,b)=>b[1].length-a[1].length);
  for(const [Z,edges] of ordered){
    // Actual symmetric interval about zero, normalized Haar measure; on the
    // separate symmetric two-interval band about ±1/(3Z) these same lags
    // have negative c_t between −1 and −1/2 up to the sinc factor.
    const Q=Z*(1n<<26n);
    const a= t=> {const x=2*Math.PI*ratio(t,Q);return x?Math.sin(x)/x:1;};
    const b= t=> a(t)*Math.cos(2*Math.PI*ratio(t,3n*Z));
    for(const x of edges){assert(a(x.t)>.99999999);assert(b(x.t)<=-.5+1e-7 && b(x.t)>=-1-1e-7);}
    const raw=enumerate(blocks,localByPair,edges,Z,()=>1);
    if(!raw.literal)continue;
    const signed=enumerate(blocks,localByPair,edges,Z,b);
    assert.equal(signed.literal,raw.literal);
    return {depth,Z:String(Z),actualRoots:A.length,nearUnitReadings:true,shortOffsetDenominator:String(Q),
      raw,signed};
  }
  throw Error("no same-dyad four prime real cycle");
}
const receipts=[one(rows,1),one(buildRows(2),2)];
console.log(JSON.stringify({activeDigitAbelTrace:"PASS",finiteAsymptoticClaim:false,receipts}));
