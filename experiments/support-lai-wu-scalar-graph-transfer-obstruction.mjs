import assert from 'node:assert/strict';
const cube=x=>x*x*x, md=(x,n)=>(x%n+n)%n;
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
function test(m){
 let l=100*m;while(l%12!==11||!prime(l))l++;assert(l<=110*m);
 const L=BigInt(l),Q=L**5n,K=Math.ceil(1.5*m),target=L**18n;
 const build=(a,b)=>Array.from({length:b-a+1},(_,i)=>{
  const j=BigInt(a+i),B=3n*L**3n*j**3n-3n*j**6n,
        raw=[L**6n-B,B,2n*L**5n*j-3n*L**2n*j**4n,L**5n*j],
        s=raw.map(cube),P=s[0]+s[1]+s[2],parts=new Set();
  assert(raw.every(x=>x>0n));assert.equal(P+s[3],target);assert.equal(P%Q,0n);
  for(let k=1;k<15;k++)parts.add(s.reduce((n,x,j)=>n+((1<<j)&k?x:0n),0n));
  return {j,raw,P:P/Q,H:raw.reduce((n,x)=>n+x,0n),parts};
 });
 const src=build(12*m,13*m), dst=build(10*m,11*m), V=[...src,...dst], A=V.flatMap(x=>x.raw), res=new Map();
 assert.equal(new Set(A).size,A.length);
 for(const x of A)res.set(md(x,Q),(res.get(md(x,Q))||0)+1);
 assert(V.every(x=>x.raw.slice(0,3).every(a=>res.get(md(a,Q))===1)));assert.equal(res.get(0n),V.length);
 let E=0,removed=0;const plus=src.map(()=>new Set()),minus=dst.map(()=>new Set());
 for(let i=0;i<src.length;i++)for(let j=0;j<dst.length;j++){
  const a=src[i],b=dst[j],h=a.j-b.j;
  if(h<BigInt(K)||h>2n*BigInt(K)||!prime(Number(h)))continue;
  if([...a.parts].some(v=>b.parts.has(v))){removed++;continue;}
  assert(a.H!==b.H);assert.equal(a.raw[3]-b.raw[3],Q*h);
  assert.equal(b.P-a.P,h*(a.raw[3]**2n+a.raw[3]*b.raw[3]+b.raw[3]**2n));
  E++;plus[i].add(j);minus[j].add(i);
 }
 const D=E/V.length,high=new Set(plus.flatMap((s,k)=>s.size>=D/2?[k]:[]));
 let best=[],ends=[];
 for(let j=0;j<dst.length;j++){
  const chosen=[j];let S=[...minus[j]].filter(i=>high.has(i));
  while(chosen.length<5){
    let pos=-1,W=[];
    for(let k=0;k<dst.length;k++)if(!chosen.includes(k)){
       const T=S.filter(i=>minus[k].has(i));if(T.length>W.length){pos=k;W=T;}
    }
    if(pos<0)break;
    chosen.push(pos);S=W;
  }
  if(chosen.length===5&&S.length>best.length){best=S;ends=chosen;}
 }
 assert(best.length>=2);assert(ends.length===5);
 for(const i of best)assert(ends.every(j=>plus[i].has(j)));
 console.log(JSON.stringify({m,L:l,Q:String(Q),physicalRaw:A.length,cleanActualComplementaryRaw:3*V.length,
   markedProperEdges:E,properDeletes:removed,highSources:high.size,actualAverageDegree:D,
   terminalParameters:ends.map(j=>Number(dst[j].j)),commonSources:best.length,
   commonSourceParameters:best.map(i=>Number(src[i].j)),horizontalExactMatches:0}));
}
test(96);
test(180);
