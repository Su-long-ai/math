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


function signed(m){
 const abs=x=>x<0n?-x:x;
 let l=100*m;while(l%3!==2||!prime(l))l++;assert(l<=110*m);
 const L=BigInt(l),Q=3n*L*L,target=7n*L**9n,xi=mod(target,Q),K=Math.ceil(1.5*m);
 const fill=(a,b)=>Array.from({length:b-a+1},(_,i)=>{
   const j=BigInt(a+i), signed=[3n*j**3n-L**3n,2n*L**3n-3n*j**3n,-3n*L*j*j,3n*L*L*j],
      raw=signed.map(abs), scores=signed.map(cube),
      P=(scores[0]+scores[1]+scores[2]-xi)/Q,subset=new Set();
   assert(signed[0]<0n&&signed[1]>0n&&signed[2]<0n&&signed[3]>0n);
   assert.equal(P*Q+xi+scores[3],target);
   for(let mask=1;mask<15;mask++)subset.add(scores.reduce((n,x,i)=>n+((mask>>i)&1?x:0n),0n));
   assert(!subset.has(0n)&&!subset.has(target));
   return {j,signed,raw,P,H:signed.reduce((n,x)=>n+x,0n),subset};
 });
 const src=fill(12*m,13*m),dst=fill(10*m,11*m),V=[...src,...dst],raw=V.flatMap(v=>v.raw),seen=new Map();
 assert.equal(new Set(raw).size,raw.length);
 for(const r of raw){const k=mod(r,Q);seen.set(k,(seen.get(k)||0)+1);}
 assert(V.every(v=>v.raw.slice(0,3).every(r=>seen.get(mod(r,Q))===1)));
 const inc=dst.map(()=>new Set()),out=src.map(()=>new Set());let E=0;
 for(let i=0;i<src.length;i++)for(let j=0;j<dst.length;j++){
   const a=src[i],b=dst[j],h=a.j-b.j;
   if(h<BigInt(K)||h>2n*BigInt(K)||!prime(Number(h))||[...a.subset].some(s=>b.subset.has(s)))continue;
   assert.equal(cube(a.raw[1])+cube(a.raw[3])+cube(b.raw[0])+cube(b.raw[2]),
                cube(b.raw[1])+cube(b.raw[3])+cube(a.raw[0])+cube(a.raw[2]));
   assert(a.H!==b.H);
   assert.equal(a.raw[3]-b.raw[3],Q*h);
   assert.equal(b.P-a.P,h*(a.raw[3]**2n+a.raw[3]*b.raw[3]+b.raw[3]**2n));
   E++;out[i].add(j);inc[j].add(i);
 }
 const avg=E/V.length,high=new Set(out.flatMap((s,i)=>s.size>=avg/2?[i]:[]));let best=[],ends=[];
 for(let j=0;j<dst.length;j++){
   const a=[j];let S=[...inc[j]].filter(i=>high.has(i));
   while(a.length<5){
     let id=-1,B=[];
     for(let k=0;k<dst.length;k++)if(!a.includes(k)){
       const T=S.filter(i=>inc[k].has(i));if(T.length>B.length){id=k;B=T;}
     }
     if(id<0)break;
     a.push(id); S=B;
   }
   if(a.length===5&&S.length>best.length){best=S;ends=a;}
 }
 assert(best.length>=2);
 console.log(JSON.stringify({read:'signed two-minus one-plus triples on positive raw input',m,L:l,Q:String(Q),
   physicalRaw:raw.length,cleanAbsoluteComplements:3*V.length,actualPrimeEdges:E,
   highSources:high.size,fiveTerminals:ends.map(j=>Number(dst[j].j)),
   highCommonCount:best.length,exactRawHorizontalMatches:0}));
}
signed(96);
signed(180);
