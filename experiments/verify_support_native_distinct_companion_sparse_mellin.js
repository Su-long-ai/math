"use strict";
const m=(x,p)=>((x%p)+p)%p, ck=(x,s)=>{if(!x)throw Error(s);};
const inv=(x,p)=>{for(let i=1;i<p;i++)if(m(x*i,p)===1)return i;throw Error("unit");};
let poleRows=0, targetCandidates=0, cleanPairPivots=0, mixedLive=0, coeffMaps=0, maxPairReadback=0, maxTripleReadback=0, leading=0;
for(const p of [11,13,17,19,23])for(const k of [0,1,2]){
 const f=x=>m(x*x*x+k*x,p),fp=x=>m(3*x*x+k,p),R=(x,y)=>m(x*x+x*y+y*y+k,p);
 const roots=Array.from({length:p},(_,v)=>v), tr=new Map(roots.map(t=>[t,roots.filter(x=>f(x)===t)]));
 for(const zeta of roots.filter(r=>m(r*r*r,p)===1)){
  const opp=m(-zeta,p);
  ck(m(opp*opp+opp+1,p)!==0&&m(opp*(opp-1),p)!==0&&opp!==1,"opposite active pole remains isolated at infinity");leading++;
 }
 const B=(a,v,x,y)=>m((a-x)*R(v,y)-(v-y)*R(a,x),p);
 const z=(a,v,x,y)=>{
  const G=m(f(x)-f(y),p),D=m(f(a)-f(v),p),e=m(x-y,p),r=m(a-v,p);
  return !G||!r||e===r||!B(a,v,x,y)||f(a)===f(x)||m(D*e*e-G*r*r,p)===0;
 };
 for(const a of roots){
  const pair=new Map,triple=new Map;
  for(const x of roots)for(const y of roots){
   if(x===a||!fp(x)||!fp(y)||f(x)===f(y))continue;
   const b0=m(R(a,x)*inv(a-x,p),p),b1=m(y-b0,p),b2=m(y*y+k+b0*y,p),tag=b1*p+b2;
   let v=pair.get(tag)||0;pair.set(tag,v+1);maxPairReadback=Math.max(maxPairReadback,v+1);
   for(const y2 of roots){
    if(y2===y||f(x)===f(y2))continue;
    const K=m(f(y)+f(y2)-f(x),p),tag2=tag*p+K;
    let z=triple.get(tag2)||0;triple.set(tag2,z+1);maxTripleReadback=Math.max(maxTripleReadback,z+1);
   }
   const pivots=roots.filter(v=>m(v*v+b1*v+b2,p)===0);
   for(const v of roots)ck((B(a,v,x,y)===0)===pivots.includes(v),"B roots and normalized coefficient identities");
   coeffMaps++;
   if(pivots.length!==2||f(a)===f(x)||!fp(a))continue;
   if(pivots.some(v=>!fp(v)||v===a||m(R(a,v)-m(R(x,y)*inv(x-y,p),p)*(a-v),p)===0))continue;
   poleRows++;
   for(const C of [1,2,3,p-1])for(const y2 of [0,1,2,3,4]){
    if(y2===y||f(x)===f(y2))continue;
    let both=true;
    for(const v of pivots){
     let good=0;
     for(const w of tr.get(m(C-f(v),p))){
      targetCandidates++;
      if(v===w||!fp(w)||z(a,w,x,y2))continue;
      ck(B(a,v,x,y)===0 && B(a,w,x,y2)!==0 && m(f(v)+f(w),p)===C,"anchored same physical score pair");
      good++;
     }
     if(!good)both=false;
    }
    if(both){cleanPairPivots++;for(const v1 of roots)for(const v2 of tr.get(m(C-f(v1),p)))if(v1!==v2&&!z(a,v1,x,y)&&!z(a,v2,x,y2))mixedLive++;}
   }
  }
 }
}
ck(maxPairReadback<=4&&maxTripleReadback<=12,"two same-port denominator labels recover the anchored full source triple");
console.log(JSON.stringify({leading,coeffMaps,poleRows,targetCandidates,cleanPairPivots,mixedLive,maxPairReadback,maxTripleReadback}));
