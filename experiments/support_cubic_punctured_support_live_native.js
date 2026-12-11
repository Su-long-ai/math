'use strict';
const assert=require('node:assert/strict');
const cube=x=>x*x*x, fs=[x=>32n*x+1n,x=>104n*x+12n,x=>47n*x+2n,x=>74n*x+24n,
                       x=>32n*x+9n,x=>104n*x+10n,x=>47n*x+18n,x=>74n*x+20n];
const mk=x=>fs.map(f=>f(BigInt(x)));
const pos=(v,p)=>((v%p)+p)%p;
const abs=x=>x<0n?-x:x;
function factor(x){
  const A=new Map(); if(x===0n)return A;
  for(let p=2n;p*p<=x;p++)if(x%p===0n){
    let e=0;while(x%p===0n){x/=p;e++;}A.set(p,e);
  }
  if(x>1n)A.set(x,1);return A;
}
function radical(maps){return [...new Set(maps.flatMap(M=>[...M.keys()].filter(p=>p>19n)))].reduce((a,b)=>a*b,1n);}
function allPrimes(N){
  let A=new Uint8Array(N+1);
  for(let i=2;i*i<=N;i++)if(!A[i])for(let j=i*i;j<=N;j+=i)A[j]=1;
  return [...A.keys()].filter(i=>i>=2&&!A[i]);
}
function maskZero(a){
  for(let mask=1;mask<255;mask++){
    let z=0n;for(let i=0;i<8;i++)if(mask>>i&1)z+=a[i];if(z===0n)return true;
  }
  return false;
}
function unitChart(X,p){
  const [l1,l2,l3,l4,r1,r2,r3,r4]=X;
  const [a,y,A,Y,b,v,B,V]=[r2,l1,l4,r4,l2,r1,r3,l3];
  const [u,l,up,lp]=[cube(a)-cube(y),cube(A)-cube(Y),cube(b)-cube(v),cube(B)-cube(V)];
  assert([u,l,up,lp].every(x=>x>0n));assert.equal(u-up,l-lp);
  const t=u-up,C=u-l;
  assert.equal(t,-2016n*p*(20n*p+3n));assert(t%p===0n&&t%(p*p)!==0n);
  assert.equal(pos(C,p),pos(-4825n,p));
  const [j,r,k,s]=[a-y,A-Y,b-v,B-V];
  const I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
  const [J,R,K,S]=[a-b,A-B,y-v,Y-V];
  const C11=cube(a)-cube(b)-cube(A)+cube(B);
  const Hnum=C11*(J*K-R*S),Hden=(J-R)*(K-S);
  assert.notEqual(pos(I,p),0n);assert.notEqual(pos(Hnum,p),0n);assert.notEqual(pos(Hden,p),0n);
  assert.equal(pos(j*k-r*s,p),pos(-37n,p));
  assert.equal(pos(J*K-R*S,p),pos(-92n,p));
  return [t,I,Hnum,Hden];
}
function holePoly(X,q){
  const b=X.reduce((a,b)=>a<b?a:b),c=[0n,3n*b*b,3n*b,1n],out=new Map();
  for(let i=0;i<X.length;i++){
    let z=X[i]-b;if(z===0n)continue;
    let v=0;while(z%q===0n){z/=q;v++;}
    for(let j=1;j<=3;j++){
      const d=j*v, x=(i<4?1n:-1n)*c[j]*z**BigInt(j);
      out.set(d,(out.get(d)||0n)+x);
    }
  }
  assert.equal([...out].reduce((s,[d,c])=>s+c*q**BigInt(d),0n),0n);
  return [...out.values()].some(c=>c!==0n);
}
let candidates=0,good=[],report=[],holeCount=0;
for(const p0 of allPrimes(18000)){
  if(p0<=9000)continue;candidates++;
  const p=BigInt(p0),X=mk(p),V=X.map(cube);
  assert.equal(new Set(X).size,8);assert.equal(new Set(X.map(x=>pos(x,p))).size,8);
  assert.equal(new Set(V.map(x=>pos(x,p))).size,8);
  const signed=V.map((x,i)=>i<4?x:-x);
  assert.equal(signed.reduce((s,x)=>s+x,0n),0n);
  assert(!maskZero(signed));
  const [t]=unitChart(X,p);
  const b=X.reduce((a,b)=>a<b?a:b),z=X.filter(x=>x!==b).map(x=>x-b);
  assert.equal(b,32n*p+1n);assert(z.every(x=>x%p!==0n));
  const maps=z.map(factor);
  if(maps.some(M=>[...M].some(([q,e])=>q>19n&&e>1)))continue;
  const primes=[...new Set(maps.flatMap(m=>[...m.keys()].filter(q=>q>19n)))];
  for(const q of primes){assert(holePoly(X,q));holeCount++;}
  const r=radical(maps),large=primes.reduce((a,b)=>a>b?a:b,1n);
  let minTwo=r;
  for(let i=0;i<maps.length;i++)for(let j=i+1;j<maps.length;j++){
    const x=radical(maps.filter((_,k)=>k!==i&&k!==j));
    if(x<minTwo)minTwo=x;
  }
  good.push(p);
  if(report.length<4&&r/large>p**4n&&minTwo>p**4n)
    report.push({p:p0,t:String(t),R:String(r),punctured:String(r/large),twoSlots:String(minTwo)});
}
assert(good.length>100);assert(report.length>=3);assert(holeCount>5000);
console.log(JSON.stringify({broadPrimeCandidates:candidates,finiteSquarefreeGood:good.length,holeCount,report}));
const chosen=[],targets=good.slice(0,240);
function conflict(p,q){
  const r=new Set(mk(p).map(x=>pos(cube(x),p)));
  return mk(q).some(x=>r.has(pos(cube(x),p)));
}
for(const p of targets)if(chosen.every(q=>!conflict(p,q)&&!conflict(q,p)))chosen.push(p);
assert(chosen.length>48);
const A=[...new Set(chosen.flatMap(mk))];
let maxRaw=0,maxScore=0;
for(const p of chosen){
  const raw=new Map(),score=new Map();
  for(const x of A){
    const u=pos(x,p),v=pos(cube(x),p);
    raw.set(u,(raw.get(u)||0)+1);score.set(v,(score.get(v)||0)+1);
  }
  for(const x of mk(p))assert.equal(score.get(pos(cube(x),p)),1);
  maxRaw=Math.max(maxRaw,...raw.values());maxScore=Math.max(maxScore,...score.values());
}
assert(maxRaw<=8&&maxScore<=24);
console.log(JSON.stringify({privateSelectedNames:chosen.length,physicalN:A.length,maxRaw,maxScore}));
const B=[0n,7n,9n,16n,1n,4n,12n,15n].map(x=>101n+289n*x);
assert(!holePoly(B,17n));

function pop(k){let n=0;for(;k;k&=k-1)n++;return n;}
function chainWitness(){
  const m=42,B=[],tbl=new Map();
  for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++)for(let k=j+1;k<=m;k++)for(let l=k+1;l<=m;l++){
    const X=[i,j,k,l].map(BigInt);
    const s=X.reduce((z,x)=>z+cube(x),0n);
    const P=tbl.get(s)||[];
    for(const C of P){
      const Y=[...X,...C];if(new Set(Y).size!==8)continue;
      const sv=Y.map((z,i)=>(i<4?1n:-1n)*cube(z));if(maskZero(sv))continue;
      const b=Y.reduce((x,y)=>x<y?x:y),a=Y.indexOf(b);
      const shifted=Y.map((x,i)=>(i<4?1n:-1n)*(cube(x)-cube(b)));
      const h=new Map();
      for(let i=0;i<8;i++)if(i!==a)for(const q of factor(Y[i]-b).keys())h.set(q,(h.get(q)||0)|(1<<i));
      let pick=null;
      for(const [q,mask] of h)if(pop(mask)===4&&pop(mask&15)===2)
        for(const [r,M] of h)if(M!==mask&&(M&mask)===M)pick={q,r,mask,M};
      if(!pick)continue;
      const {q,r,mask,M}=pick;
      const pos=shifted.reduce((t,x,i)=>t+((mask>>i&1)?0n:x),0n);
      const low=shifted.reduce((t,x,i)=>t+((M>>i&1)?0n:x),0n);
      if(pos===0n||low===0n)continue;
      assert(pos%q===0n&&low%r===0n);
      const literal=sv.reduce((t,x,i)=>t+((mask>>i&1)?0n:x),0n);
      assert.equal(pos,literal);
      const rAll=[...h.keys()].reduce((x,y)=>x*y,1n);
      const masks=[...h.values()];
      let smallest=rAll;
      function rec(avail,seen,R){
        if(!avail){if(R<smallest)smallest=R;return;}
        for(let i=0;i<8;i++)if(avail>>i&1){
          const k=seen|(1<<i), rest=avail^(1<<i);
          let base=R;
          if(rest)for(const [p,S] of h)if(S===k)base/=p;
          rec(rest,k,base);
        }
      }
      rec(255^(1<<a),0,rAll);
      assert(smallest**20n<=rAll**19n*2n*BigInt(m));
      console.log(JSON.stringify({genuineTChainOctet:Y.map(String),minimum:String(b),t:String(literal),q:String(q),inner:String(r),retained:String(smallest),rAll:String(rAll)}));
      return true;
    }
    if(P.length<5){P.push(X);tbl.set(s,P);}
  }
  return false;
}
assert(chainWitness());

console.log('PASS: one missing prime exact scalar, true persistent exception, and same-native many-name high support obstruction.');
