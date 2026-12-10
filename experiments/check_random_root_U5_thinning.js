'use strict';
// Run on GitHub Actions. These finite checks validate identities and sample
// bookkeeping, not the asymptotic power range in the companion proof.
const A=require('node:assert/strict');
const add=(m,k,w=1n)=>m.set(k,(m.get(k)||0n)+w);
const bits=n=>{let k=0;while(n){n&=n-1;k++;}return k;};
const sum=a=>a.reduce((t,x)=>t+x,0);

// Exact 5-cube Fourier count as a squared 4-cube defect count. In each
// 4-face the total defect is zero, and the four individual defects agree.
function defectPolynomial(){
 const half=[[],[]];
 for(let om=0;om<16;om++)half[bits(om)%2].push(om);
 const by=[new Map(),new Map()];
 for(let e=0;e<2;e++)for(let a=0;a<256;a++){
  const d=[0,0,0,0],c=bits(a);
  for(let i=0;i<8;i++)if(a&(1<<i))for(let j=0;j<4;j++)d[j]+=(half[e][i]>>j)&1;
  if(!by[e].has(c))by[e].set(c,[]);
  by[e].get(c).push(d);
 }
 const C=new Map();
 for(let j=0;j<=8;j++)for(const e of by[0].get(j))for(const f of by[1].get(j)){
  const d=e.map((z,k)=>z-f[k]).join(',');
  if(!C.has(d))C.set(d,new Map());
  add(C.get(d),2*j); // total number of score1 occurrences in this 4-face
 }
 const U5=new Map();
 for(const fibre of C.values())for(const [p,x] of fibre)for(const [q,y] of fibre)
  add(U5,p+q,x*y);
 return {C,U5};
}
function evaluate(P,a,b){let z=0n;for(const [k,c] of P)z+=c*a**BigInt(32-k)*b**BigInt(k);return z;}
function directFourShift(Q,a,b){
 const co=[],si=[];
 for(let x=0;x<Q;x++){co.push(a+b*Math.cos(2*Math.PI*x/Q));si.push(b*Math.sin(2*Math.PI*x/Q));}
 const offsets=new Uint16Array(16);
 let ans=0;
 for(let h0=0;h0<Q;h0++)for(let h1=0;h1<Q;h1++)for(let h2=0;h2<Q;h2++)for(let h3=0;h3<Q;h3++){
  const H=[h0,h1,h2,h3];
  for(let v=0;v<16;v++) offsets[v]=(H[0]*(v&1)+H[1]*((v>>1)&1)+H[2]*((v>>2)&1)+H[3]*((v>>3)&1))%Q;
  let sr=0,ss=0;
  for(let x=0;x<Q;x++){
   let re=1,im=0;
   for(let v=0;v<16;v++){
    const k=(x+offsets[v])%Q, cr=co[k],cs=bits(v)%2?-si[k]:si[k];
    [re,im]=[re*cr-im*cs,re*cs+im*cr];
   }
   sr+=re;ss+=im;
  }
  ans+=sr*sr+ss*ss;
 }
 return ans/Q**6;
}
function near(a,b){A(Math.abs(a-Number(b))<Math.max(1,Number(b))*3e-8);}
const {C,U5}=defectPolynomial();
A.equal(U5.get(0),1n);A.equal(U5.get(32),1n);
// For f=x^3 on the true roots (1,3), the scores (1,27) reduce to (0,1)
// by common modulation and an onto integer dilation. Two independent
// coefficients below are 3*(Bernoulli(1/3)-1/3); the score test is exact.
const raw=[1,3],score=raw.map(x=>x**3),qNumer=[2n,1n]; // probability weights /3
const Cmean=new Map();let directNumer=0n;
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const a=BigInt(3*i-1),b=BigInt(3*j-1),v=evaluate(U5,a,b);
 directNumer+=qNumer[i]*qNumer[j]*v;
 add(Cmean,0,qNumer[i]*qNumer[j]);
}
A.equal(Cmean.get(0),9n);
const momentNumer=k=>2n*(-1n)**BigInt(k)+2n**BigInt(k); // moment of 3xi-1 divided by 3
let byRawMultiplicities=0n;
for(const [k,c] of U5)byRawMultiplicities+=c*momentNumer(32-k)*momentNumer(k);
A.equal(directNumer,byRawMultiplicities);A.equal(momentNumer(1),0n);
const exactUnit=evaluate(U5,1n,1n),exactCentered=evaluate(U5,-1n,2n);
const direct=directFourShift(17,-1,2);
near(direct,exactCentered);
// Independent nonpure literal score pair, also reduced to (0,1).
const rawNonpure=[2,5],scoreNonpure=rawNonpure.map(x=>x*x*x-2*x);
A.notEqual(...scoreNonpure);

// Check the r=16 reduced-rank argument on every possible signed column
// (not merely opposite-parity pairs).
const vectors=Array.from({length:32},(_,k)=>[1,...Array.from({length:5},(_,j)=>(k>>j)&1)]
 .map(x=>x*(bits(k)%2?-1:1)));
let doubleColumns=0,sameParity=0;
for(let i=0;i<32;i++)for(let j=0;j<i;j++){
 A(vectors[i].some((v,k)=>v+vectors[j][k]!==0));
 doubleColumns++;
 if(bits(i)%2===bits(j)%2)sameParity++;
}

function locatePhysicalStock(){
 // Two distinct literal equalities and their common true raw root:
 const known=[[[4,8,11,15],[5,6,13,14]],[[15,19,22,26],[16,17,24,25]]];
 const raw=[...new Set(known.flat(2))].sort((a,b)=>a-b),n=raw.length,Q=1<<n;
 const tables=new Map(), edges=[];
 for(const [p,m] of known)A.equal(sum(p.map(x=>x**3)),sum(m.map(x=>x**3)));
 for(let k=0;k<Q;k++)if(bits(k)===4){
  const S=sum(raw.filter((_,i)=>k&(1<<i)).map(x=>x**3));
  if(!tables.has(S))tables.set(S,[]);
  for(const p of tables.get(S))if((p&k)===0)edges.push(p|k);
  tables.get(S).push(k);
 }
 A(edges.length>=2);A(edges.some(e=>e!==edges[0]));A(edges.every(e=>bits(e)===8));
 // A finite transparent 'good' predicate, not a claim of small U5 on this
 // toy alphabet. Verify on exactly the same original records the
 // forced-eight identity used in the proof with its genuine good event.
 const good=k=>bits(k)>=9&&bits(k)<=12;
 let unrestricted=0,success=0,min=Q,max=0;
 for(let k=0;k<Q;k++)for(const e of edges)if((k&e)===e){unrestricted++;if(good(k))success++;}
 let byForcedEdges=0;
 for(const e of edges){
  let c=0;const rest=(Q-1)^e;
  for(let r=rest;;r=(r-1)&rest){
   if(good(e|r))c++;
   if(r===0)break;
  }
  min=Math.min(min,c);max=Math.max(max,c);
  byForcedEdges+=c;
 }
 A.equal(unrestricted,edges.length*2**(n-8));
 A.equal(success,byForcedEdges);A(success>0);
 // For a different true nonuniform Bernoulli weighted stock, verify
 // sum_{edges} product_{roots in edge} p_x, with denominators 4^n.
 const p=raw.map((_,i)=>1+i%3);
 let weighted=0n,H=0n;
 for(let k=0;k<Q;k++){
  let P=1n;
  for(let i=0;i<n;i++)P*=BigInt((k&(1<<i))?p[i]:4-p[i]);
  const t=edges.filter(e=>(e&k)===e).length;
  weighted+=P*BigInt(t);H+=P;
 }
 let formula=0n;
 for(const e of edges){
  let P=1n;for(let i=0;i<n;i++)P*=BigInt((e&(1<<i))?p[i]:4);
  formula+=P;
 }
 A.equal(H,4n**BigInt(n));
 A.equal(weighted,formula);
 // A dependent centered packet test: pair the eight true roots of one
 // preserved row, and give every other actual root its own centered sign.
 const first=raw.map((_,i)=>i).filter(i=>edges[0]&(1<<i));
 const packet=Array(n);
 let groups=0;
 for(let i=0;i<first.length;i+=2)packet[first[i]]=packet[first[i+1]]=groups++;
 for(let i=0;i<n;i++)if(packet[i]===undefined)packet[i]=groups++;
 let nonSingleton=0,signedAverageNumerator=0;
 for(const e of edges){
  const loads=Array(groups).fill(0);
  for(let i=0;i<n;i++)if(e&(1<<i))loads[packet[i]]++;
  if(!loads.includes(1))nonSingleton++;
  for(let mask=0;mask<(1<<groups);mask++){
   let negative=0;
   for(let j=0;j<groups;j++)if(mask&(1<<j))negative+=loads[j];
   signedAverageNumerator+=negative%2?-1:1;
  }
 }
 A(nonSingleton>=1&&nonSingleton<edges.length);
 A.equal(signedAverageNumerator,nonSingleton*(1<<groups));
 return {raw,physicalUnordered8Records:edges.length,uniformStockNumerator:unrestricted,
  uniformGoodNumerator:success,sampleSpace:Q,conditionalGoodCountRange:[min,max],
  conditionedSampleSpace:2**(n-8),nonuniformStockNumerator:weighted,nonuniformDenominator:H,dependentDegreeOne:{nonSingleton,signedAverageNumerator,signAssignments:1<<groups}};
}
function actualWeakSidon(){
 const p=503, S=Array.from({length:p},(_,i)=>2*p*i+(i*i)%p);
 const d=new Set();
 for(let i=0;i<p;i++)for(let j=0;j<i;j++){
  const t=S[i]-S[j];A(!d.has(t));d.add(t);
 }
 A.equal(d.size,p*(p-1)/2);
 const Q=BigInt(16*(S[p-1]-S[0])+1),N=BigInt(p);
 const num=N**16n, den=Q**6n;
 A(num>den); // the actual rigorous zero-shift/x=0 lower already exceeds 1
 return {abstractNoncubic:true,n:p,span:S[p-1]-S[0],
  nonzeroOrderedDiffMax:1,positiveDifferences:d.size,exactGrid:Q,
  lowerU5Power32:[num,den],decimalLower:Number(num)/Number(den)};
}
const output={finiteTwoRealScores:{raw,score,rawNonpure,scoreNonpure,faceDefectBins:C.size,
  signedPairColumns:doubleColumns,sameParity,exactUnitU5Power32:exactUnit,
  exactCenteredNumerator:directNumer,exactCenteredDenominator:9n*3n**32n,
  oneCenteredAssignmentExact:exactCentered,oneCenteredAssignmentCyclic:direct},
  originalEightRetention:locatePhysicalStock(),abstractWeakSidon:actualWeakSidon()};
console.log(JSON.stringify(output,(_,v)=>typeof v==='bigint'?v.toString():v));
