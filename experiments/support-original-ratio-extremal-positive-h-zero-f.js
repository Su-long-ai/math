'use strict';
const assert=require('node:assert/strict');
const mod=(x,q)=>((x%q)+q)%q;
const inc=(m,x,w=1)=>m.set(x,(m.get(x)||0)+w);
const squares=m=>[...m.values()].reduce((a,b)=>a+b*b,0);
const four=(X)=>{
  const m=new Map();
  for(const a of X)for(const b of X)for(const c of X)for(const d of X)inc(m,a+b+c+d);
  return m;
};
let subsetChecks=0, conductanceChecks=0, exactPositiveWords=0;
function check(A,f,d,expectedSymm){
  const X=A.map(f),n=A.length;
  const R=four(X),T=squares(R);
  const B=new Map();
  for(const a of X)for(const b of X)inc(B,a+b);
  const Rdiff=new Map();
  for(const [a,r]of B)for(const [b,s]of B)inc(Rdiff,a-b,r*s);
  assert.equal(squares(Rdiff),T);
  let H=0;
  for(const[k,r]of Rdiff){
    const label=mod(k,d);
    if(d===2)H+=r*r*(label===0?1:-1);
    else if(label===0)H+=r*r;else if(label===d/2)H-=r*r;
    else assert.ok(label===d/4||label===3*d/4,'only quarter phases expected');
  }
  assert.ok(H>0);
  const tags=Array.from({length:5},()=>new Map());
  const flow=Array.from({length:n},()=>Array(n).fill(0));
  const conditionalFlow=Array.from({length:n},()=>Array(n).fill(0));
  const positiveLabels=A.map((x,i)=>expectedSymm ? i<n/2 : mod(X[i],2)===0);
  assert.equal(positiveLabels.filter(Boolean).length,n/2);
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let e=0;e<n;e++){
    const p=[a,b,c,e],s=p.reduce((t,i)=>t+X[i],0),j=p.filter(i=>positiveLabels[i]).length;
    inc(tags[j],s);
    flow[a][b]+=R.get(s);
    if(j===0||j===4)conditionalFlow[a][b]+=R.get(s);
    exactPositiveWords++;
  }
  const pi=flow.map(r=>r.reduce((x,y)=>x+y,0));
  assert.equal(pi.reduce((a,b)=>a+b,0),T);
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)assert.equal(flow[a][b],flow[b][a]);
  let gammaNum=0;
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)gammaNum+=flow[a][b]*(positiveLabels[a]===positiveLabels[b]?1:-1);
  const counts=tags.map(Rj=>squares(Rj));
  if(expectedSymm){
    const half=X.slice(0,n/2), T0=squares(four(half));
    assert.equal(T,70*T0);
    assert.equal(H,6*T0);
    assert.equal(7*gammaNum,-T);
    for(let i=0;i<n;i++){
      const signedFlow=flow[i].reduce((sum,w,j)=>sum+w*(positiveLabels[j]?1:-1),0);
      assert.equal(7*signedFlow,-pi[i]*(positiveLabels[i]?1:-1));
      const qGamma=conditionalFlow[i].reduce((u,v)=>u+v,0);
      assert.equal(35*qGamma,pi[i],'conditional root marginal is still the full original one');
      for(let j=0;j<n;j++)if(positiveLabels[i]!==positiveLabels[j])assert.equal(conditionalFlow[i][j],0);
    }
    assert.deepEqual(counts,[T0,16*T0,36*T0,16*T0,T0]);
    for(let j=0;j<=4;j++)for(let k=j+1;k<=4;k++)
      for(const s of tags[j].keys())assert.ok(!tags[k].has(s));
    const phases=X.map(x=>mod(x,d));
    assert.ok(phases.every(h=>h===d/4||h===3*d/4));
    assert.equal(phases.filter(h=>h===d/4).length,n/2);
  }else{
    assert.equal(X.filter(x=>mod(x,2)===0).length,n/2);
  }
  for(let M=1;M<2**n;M++){
    const mask=A.map((_,i)=>Boolean(M&(1<<i)));
    const S=X.filter((_,i)=>mask[i]),k=S.length,Q=four(S),TS=squares(Q);
    assert.ok(TS*n**5<=T*k**5,'actual set must be exact ratio-extremal at s=5');
    let all=0,cut=0,piD=0;
    for(const[s,w]of Q)all+=w*R.get(s);
    assert.ok(all*all<=T*TS);
    subsetChecks++;
    if(k===n)continue;
    for(let a=0;a<n;a++)if(mask[a]){
      piD+=pi[a];
      for(let b=0;b<n;b++)if(!mask[b])cut+=flow[a][b];
    }
    assert.ok(5*cut>=Math.min(piD,T-piD));
    assert.ok(4*n*cut>=T*Math.min(k,n-k));
    conductanceChecks++;
  }
  return {A,X,d,T,H,counts,gammaNum,conditionalT:expectedSymm?T/35:null};
}
const B=[1,17,33,65], C=B.concat(B.map(x=>-x));
const D=[1,33,65,129], E=D.concat(D.map(x=>-x));
const pure=check(C,x=>x**3,4,true);
const nonpure=check(E,x=>x**3-7*x,8,true);
const positive=check([1,8,17,40],x=>x**3,2,false);
// Exact certificate coefficients for the preservation inequality at s=6,
// numerator 64[M6(1/2)-M6(x)] in u=2sqrt(x(1-x)).
const quotient=[6,6,102,-26,-62,34], coeff=[6,96, -128, -36,96,-34];
assert.deepEqual([quotient[0],...quotient.slice(1).map((x,i)=>x-quotient[i]),-quotient[5]],
  [coeff[0],0,...coeff.slice(1)]);
assert.ok(quotient[2]+quotient[3]+quotient[4]>=0);
console.log(JSON.stringify({pure,nonpure,positive,subsetChecks,conductanceChecks,exactPositiveWords}));
console.log('PASS exact-extremal original Q, h positive with F=0, and dependent shore words');
