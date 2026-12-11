// A single sampled real Bernoulli alphabet supports two different old-p maps.
'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const prev=fs.readFileSync(path.join(__dirname,'support_same_fresh_prime_physical_chain_surfaces.js'),'utf8').split('const abs=x=>x<0n?-x:x;');
assert.equal(prev.length,2);
const importP=Function('require','forced',prev[0]
  .replace('let p=N+1;\n  while(p%3!==2||!isPrime(p))p++;','const p=forced;')
  .replace('const native=[96,128,160,192,224].map(N=>N).reduce((a,N)=>a||source(N),null);','const native=source(96); if(!native)return null;')
  +'\nreturn {N,p,theta,data};');
const P=[101,107,113,131,137,149,167].map(p=>importP(require,p)).filter(Boolean).slice(0,2);
assert.equal(P.length,2);
const D=89,n=96,M=D*n,alpha=3/(4*D),V=Array.from({length:n},(_,i)=>D*(i+1));
const f=x=>BigInt(x)**3n, mod=(x,p)=>((x%p)+p)%p;
const base=Array.from({length:8},(_,j)=>(j+1)*3*M);
for(const x of P){
  assert.equal(new Set(V.map(y=>mod(y,x.p))).size,n);
  x.rows=x.data.map(rec=>{
    const r=rec.raws.map(x=>D*x), lower=[0,4,8,12].map(i=>f(r[i])+f(r[i+1])),
      upper=[2,6,10,14].flatMap(i=>[r[i],r[i+1]]);
    const c=f(upper[0])+f(upper[1])-lower[0];
    assert(c>0n&&c%BigInt(x.p)===0n && new Set(r).size===16);
    lower.forEach((z,i)=>assert.equal(f(upper[2*i])+f(upper[2*i+1]),z+c));
    return {r,lower,upper,c,w:rec.w};
  });
}
function rng(initial){let h=initial>>>0;return ()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return h>>>0;};}
const Bgen=rng(0x6242a1f1), choices=rng(0xc72c47d9), max32=4294967296;
function fair(size) {
  const top=max32-max32%size;
  let v;do{v=choices();}while(v>=top);
  return v%size;
}
function sample() {
  const log=Math.log1p(-alpha);
  return base.map(a=>{
    let d=-1;const B=[];
    while(true){
      d+=1+Math.floor(Math.log((Bgen()+1)/(max32+1))/log);
      if(d>=M)break;
      B.push(a+d);
    }
    return B;
  });
}
function states(S,B) {
  const p=S.p, grouped=B.map(C=>{
    const R=Array.from({length:p},()=>[]);
    for(const x of C) R[mod(x,p)].push(x);
    return R;
  });
  assert(grouped.every(R=>R.flat().length===B[grouped.indexOf(R)].length));
  const m=grouped.map(R=>R.map(L=>L.length?L[fair(L.length)]:null));
  const pi=[], aliases=[];
  for(let j=0;j<8;j++){
    const represented=[];
    for(const a of V){
      const r=mod(a,p), off=mod(r-base[j],p), N=1+Math.floor((M-1-off)/p);
      assert(N===Math.floor(M/p)||N===Math.ceil(M/p));
      pi.push(-Math.expm1(N*Math.log1p(-alpha)));
      if(m[j][r]===null)continue;
      assert(grouped[j][r].includes(m[j][r]));
      assert.equal(mod(m[j][r],p),r);
      represented.push(m[j][r]);
      aliases.push(grouped[j][r].length);
    }
    assert.equal(new Set(represented).size,represented.length);
  }
  const hit=[];
  for(const x of S.rows){
    const reps=x.upper.map((a,j)=>m[j][mod(a,p)]);
    if(reps.some(y=>y===null))continue;
    assert.equal(new Set(reps.concat(x.r.filter((_,j)=>j%4<2))).size,16);
    assert(reps.every((y,j)=>B[j].includes(y)&&mod(y-x.upper[j],p)===0));
    const literal=x.lower.map((z,i)=>z+f(reps[2*i])+f(reps[2*i+1]));
    for(let i=0;i<4;i++)assert.equal(literal[i]%BigInt(p),2n*x.lower[i]%BigInt(p));
    hit.push({...x,reps,literal:literal.map(String)});
  }
  return {hit,pi:[Math.min(...pi),Math.max(...pi)],selectedClassCount:aliases.length,
    largestActualBClass:Math.max(...aliases)};
}
let answer=null, tries=0;
for(let t=1;t<=10000;t++){
  const B=sample(), both=P.map(p=>states(p,B));
  if(both.some(x=>x.hit.length===0))continue;
  const hits=both.map(x=>new Set(x.hit.flatMap(y=>y.reps)));
  const usedInBoth=[...hits[0]].filter(x=>hits[1].has(x));
  if(!answer||usedInBoth.length)answer={B,both,usedInBoth,tries:t};
  if(usedInBoth.length)break;
}
assert(answer,'no finite shared sparse-window sample');
const {B,both,usedInBoth}=answer;
assert.equal(new Set(B.flat().concat(V)).size,B.flat().length+n);
assert(B.flat().length<Math.ceil(2*alpha*8*M));
assert(both.every(x=>x.hit.length));
const summary=both.map((x,i)=>({oldP:P[i].p,old16Words:P[i].rows.length,hit:x.hit.length,
  oldWeightRetained:x.hit.reduce((w,y)=>w+y.w,0n).toString(),
  theta:P[i].theta/D**3,pi:x.pi,nonemptyResidueClasses:x.selectedClassCount,
  largestActualBClass:x.largestActualBClass,first:{originalUpper:x.hit[0].upper,newUpper:x.hit[0].reps,literal:x.hit[0].literal}}));
console.log(JSON.stringify({n,M,bernoulliDensity:alpha,expectedAdded:alpha*8*M,
   foundAtDraw:answer.tries,actualAdded:B.flat().length,byWindow:B.map(R=>R.length),usedInBoth,summary,
   twoMapsUseOnePhysicalB:true,conditionedFiniteWitnessNotAsymptotic:true}));
