"use strict";
function ck(b,s){if(!b)throw Error(s);}
const add=(D,k,w=1n)=>D.set(k,(D.get(k)||0n)+w);
function conv(D,E){const R=new Map();for(const [d,n] of D)for(const [e,m] of E)add(R,d+e,n*m);return R;}
function dot(D,E){let W=0n;for(const [d,n] of D)W+=n*(E.get(d)||0n);return W;}
const mod=(u,q)=>(u%q+q)%q;
function test(){
 let banks=0,chords=0,coefficients=0,exactZeroReversals=0,balancedPatches=0,weightedPartial=0n,weightedFull=0n;
 const fixtures=[Array.from({length:21},(_,i)=>i+1),[1,2,5,7,12,19,31,33,37,44,48,52,69,72,80,86,91,100],[3,14,18,23,26,51,63,69,72,97,109,111,118]];
 for(const A of fixtures)for(const k of [-1,0,2])for(let mode=0;mode<3;mode++){
 let W=0n,P=0n,H=0n,B=0n;for(const q of [3,5,7,11]){
  const f=x=>x*x*x+k*x, d0=new Map();
  const R=A.filter(a=>mode===0||mod(a,q)!==0&&(mode===1||mod(a,q)<(q+1)/2));
  for(const a of A)for(const b of A)add(d0,f(a)-f(b));
  const allPair=conv(d0,d0),full8=dot(allPair,allPair), z=new Map(),D=[];
  for(const x of R)for(const y of R)if(x!==y&&mod(x-y,q)===0){const d=f(x)-f(y);ck(d!==0,"strict cubic score-tail");D.push({x,y,d,h:(x-y)/q});add(z,d);}
  const byH=new Map();
  for(const a of D)for(const b of D){
   const h=a.h+b.h,s=a.d+b.d;if(!byH.has(h))byH.set(h,new Map());add(byH.get(h),s);
   if(!h){const z=q*a.h, x=a.y, y=b.y;
    ck(s===3*z*(x+y)*(x-y+z),"literal factored ordinary-zero score");
    if(!s){ck(b.x===a.y&&b.y===a.x,"combined-zero branch is exact reversal");exactZeroReversals++;}
   }
  }
  const pair=conv(z,z),Eq=dot(pair,pair),zero=dot(byH.get(0)||new Map(),pair);
  let tot=0n;for(const Qh of byH.values()){const c=dot(Qh,pair);ck(c<=zero,"original Fourier follicle dominated by the positive zero coefficient");tot+=c;coefficients++;}
  ck(Eq===tot&&Eq<=BigInt(byH.size)*zero,"ordinary quotient foliation retains every actual quartet");
  const partial=dot(pair,allPair);ck(partial*partial<=Eq*full8,"same integer-score mixed Cauchy–Schwarz, untrimmed full eighth");
  const partialWithoutZero=dot(pair,conv(new Map([...d0].filter(([l])=>l)),new Map([...d0].filter(([l])=>l))));
  ck(partialWithoutZero<=partial,"only the unaligned factors may include true zero scores");
  W+=BigInt(q)*Eq;P+=partial;H+=1155n/BigInt(q);B=full8;
  weightedPartial+=partial;weightedFull+=Eq;chords+=D.length;banks++;if(Eq&&partial)balancedPatches++;
 }
 ck(P*P*1155n<=B*W*H,"weighted genuinely different prime bank Cauchy");
 }
 return {banks,nonzeroAlignedChords:chords,quotientCoefficients:coefficients,combinedZeroReversals:exactZeroReversals,nonemptyMixedPatches:balancedPatches,exactFull:String(weightedFull),exactPartial:String(weightedPartial)};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
