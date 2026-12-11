import assert from 'node:assert/strict';
const A=[-4,-2,0,2,4];
const sig=[1,1,-1,-1,-1,-1];
const f=x=>x**3-3*x+5;
const bank=[5,7,11,13,17,19,23,29];
const cases=[
  {name:'pure-uneven',slopes:[0,0,0,0,7,-2],extra:[]},
  {name:'pure-adjacent',slopes:[0,0,2,-1,3,3],extra:[]},
  {name:'one-active-majority-three',slopes:[9,0,0,0,3,-4],extra:[0]},
  {name:'one-active-majority-four',slopes:[9,2,2,2,2,-7],extra:[0]},
  {name:'one-active-five-common',slopes:[9,2,2,2,2,2],extra:[0]},
  {name:'three-active-three-distinct',slopes:[2,3,4,3,6,9],extra:[0,1,2]},
  {name:'four-active-distinct-pair',slopes:[1,0,2,3,9,-7],extra:[0,1,2,3]},
  {name:'all-active',slopes:[1,0,2,3,9,-7],extra:[0,1,2,3,4,5]},
];
const walk=(k,fn)=>{const go=(u)=>{if(u.length===k){fn(u);return;}for(const a of A)go([...u,a]);};go([]);};
const plus=(M,k,v)=>M.set(k,(M.get(k)||0)+v);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const det=(x,y)=>x[0]*y[1]-x[1]*y[0];
const residue=(n,q)=>((n%q)+q)%q;
let modularChecks=0,mixedChecks=0,nontrivial=0;
const totals=Object.fromEntries(cases.map(c=>[c.name,0]));
for(const a of A)for(const b of A){
  const t=-f(a)-f(b), actual=[];
  walk(6,u=>{if(u.reduce((v,x,i)=>v+sig[i]*f(x),0)===t)actual.push(u);});
  assert.ok(actual.length>0);
  for(const C of cases){
    const extra=(x,i)=>C.extra.includes(i)?(2+i)*x*x+(a-2*b+i)*x:0;
    const weight=(x,i)=>C.slopes[i]*sig[i]*f(x)+extra(x,i);
    const Q=u=>u.reduce((z,x,i)=>z+weight(x,i),0);
    const hist=new Map();
    for(const u of actual)plus(hist,Q(u),1);
    const target=Q([0,2,a,b,0,2]);
    assert.ok(hist.has(target));
    const L=new Map(),R=new Map();
    walk(3,u=>{for(const [offset,G] of [[0,L],[3,R]]){
      const s=u.reduce((z,x,i)=>z+sig[i+offset]*f(x),0),q=u.reduce((z,x,i)=>z+weight(x,i+offset),0);
      plus(G,s+';'+q,1);
    }});
    let hits=0;
    for(const [key,c] of L){const [s,q]=key.split(';').map(Number);hits+=c*(R.get((t-s)+';'+(target-q))||0);}
    assert.equal(hits,hist.get(target));
    totals[C.name]+=hits; mixedChecks++;
    nontrivial+=hits>1?1:0;

    const bCount=actual.length, max=Math.max(...hist.values()), keys=[...hist];
    let sumC=0,maxD=0;
    const union=new Map();
    for(const [u,w] of keys)for(const [v,z] of keys){
      if(u===v)continue;
      const D=bank.filter(q=>(u-v)%q===0).length;
      maxD=Math.max(maxD,D);
      if(D>0)plus(union,u-v,w*z);
    }
    for(const q of bank){
      const folded=new Map();
      for(const [u,w] of hist)plus(folded,residue(u,q),w);
      const J=2,S=[...folded.values()].sort((a,b)=>b-a).slice(0,J).reduce((a,b)=>a+b,0);
      const coll=[...folded.values()].reduce((a,b)=>a+b*b,0)-keys.reduce((a,[u,w])=>a+w*w,0);
      assert.ok(S*S<=J*(max*S+coll));
      sumC+=coll; modularChecks++;
    }
    assert.ok(sumC<=maxD*bCount*bCount);
  }
}
assert.equal(mixedChecks,200);assert.ok(nontrivial>0);assert.equal(modularChecks,1600);
console.log(JSON.stringify({mixedChecks,modularChecks,nontrivial,totals}));
function realSlab({name, lift, a, den, c, w, L}){
  const y=[];
  walk(6,u=>{if(u.reduce((z,x,i)=>z+sig[i]*f(x),0)===-f(-2)-f(2)) y.push(lift(u));});
  const unq=[...new Map(y.map(z=>[z.join(','),z])).values()];
  const score=z=>a[0]*z[0]+a[1]*z[1];
  const points=unq.filter(z=>Math.abs(score(z)-c)<=w);
  assert.ok(points.length>1);
  const x0=points[0], vec=points.map(z=>z.map((v,i)=>v-x0[i]));
  let detL=0;
  for(const u of vec)for(const v of vec)detL=gcd(detL,det(u,v));
  const volumeEnvelope=4*L[0]*L[1]*Math.min(1,2*w/Math.max(Math.abs(a[0])*L[0],Math.abs(a[1])*L[1]));
  if(detL===0){
    const v=vec.find(z=>z.some(x=>x!==0));assert.ok(v);
    for(const z of vec)assert.equal(det(v,z),0);
    console.log(JSON.stringify({name,realRationalCoeff:a.map(x=>x+"/"+den),rank:1,accepted:points.length,exactLevel:1,h:[-v[1],v[0]]}));return;
  }
  const lattice=z=>vec.reduce((d,u)=>gcd(d,det(u,z)),detL)===detL;
  const scale=z=>Math.max(Math.abs(z[0])/L[0],Math.abs(z[1])/L[1],Math.abs(score(z))/(2*w));
  const cand=[];
  for(let i=-L[0];i<=L[0];i++)for(let j=-L[1];j<=L[1];j++)if((i||j)&&lattice([i,j])&&scale([i,j])<=1)cand.push([i,j]);
  cand.sort((x,y)=>scale(x)-scale(y));
  const v1=cand[0],v2=cand.find(v=>det(v1,v)!==0);
  assert.ok(v1&&v2);
  assert.ok(scale(v1)*scale(v2)*volumeEnvelope/detL>=0.99);
  const normalDiv=vec.reduce((d,u)=>gcd(d,det(v1,u)),0);
  const levels=new Set(vec.map(z=>det(v1,z)/normalDiv));
  assert.ok([...levels].every(Number.isInteger));
  assert.ok(levels.size<=1+16*Math.sqrt(volumeEnvelope/detL));
  console.log(JSON.stringify({name,realRationalCoeff:a.map(x=>x+"/"+den),rank:2,accepted:points.length,exactLevels:levels.size,latticeIndex:detL,volumeEnvelope,successiveScales:[scale(v1),scale(v2)]}));
}
realSlab({name:'true-linear-and-square-oblique',lift:u=>[u[0]+u[1],u[0]**2+u[1]**2],a:[17,11],den:23,c:0,w:110,L:[16,32]});
realSlab({name:'true-narrow-rank-one',lift:u=>[u[0],u[1]],a:[51,50],den:50,c:0,w:5,L:[8,8]});
console.log('PASS labelled mixed cubic readings, score-completion modulus folds, and real near slab recovery');
