"use strict";
const m=(a,p)=>((a%p)+p)%p,ck=(v,s)=>{if(!v)throw Error(s);};
let total=0,regular=0,singular=0,anchors=0,maxOverlap=0,maxBadD=0,maxNumCancel=0;
for(const p of [11,13,17,19,23,29])for(const k of [0,1,2,p-1]){
  const f=x=>m(x*x*x+k*x,p),fp=x=>m(3*x*x+k,p);
  const R=(x,y)=>m(x*x+x*y+y*y+k,p);
  const critical=new Set(Array.from({length:p},(_,i)=>i).filter(i=>!fp(i)).map(f));
  const T=[];
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(f(a)!==f(b))T.push({a,b,D:m(f(a)-f(b),p),id:a*p+b});
  const pairDepth=new Map;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
    const G=m(f(x)-f(y),p),e=m(x-y,p);
    if(!G||!fp(x)||!fp(y))continue;
    const B=(a,b)=>m((a-x)*R(b,y)-(b-y)*R(a,x),p);
    const bad=new Set([0,G]), stars=[], critScores=x=>critical.has(f(x));
    const zCrit=new Map, counts=new Map, numCancel=new Map;
    for(const {a,b,D,id} of T)if(B(a,b)===0){
      total++;
      const Ba=m(R(b,y)-(b-y)*(2*a+x),p);
      const Bb=m((a-x)*(2*b+y)-R(a,x),p);
      const J=m(-Ba*fp(b)-Bb*fp(a),p);
      if(!J||!fp(a)||!fp(b))bad.add(D);
      if(!J)singular++;
      if(fp(a)&&fp(b))stars.push(id);
      if(m(e*e*D-G*(a-b)*(a-b),p)===0)numCancel.set(D,(numCancel.get(D)||0)+1);
      counts.set(D,(counts.get(D)||0)+1);
      zCrit.set(D,(zCrit.get(D)||0)+(!J||!fp(a)||!fp(b)?1:0));
      if(D!==G){
        ck(f(a)!==f(x)&&f(b)!==f(y),"vertical noncancellation at D != G");
        ck(m(a-b,p)!==e,"own additive gate misses denominator zero");
      }
    }
    for(const [D,nz] of counts)if(!bad.has(D)){
      ck(zCrit.get(D)===0&&nz<=8,"simple good degree eight fibre");
      ck((numCancel.get(D)||0)<=4,"at most four N zero cancellations");
      maxNumCancel=Math.max(maxNumCancel,numCancel.get(D)||0);regular+=nz;
    }
    maxBadD=Math.max(maxBadD,bad.size);
    for(let i=0;i<stars.length;i++)for(let j=i+1;j<stars.length;j++){
      const tag=stars[i]*p*p+stars[j],v=(pairDepth.get(tag)||0)+1;
      pairDepth.set(tag,v);maxOverlap=Math.max(maxOverlap,v);
    }
    if(!critScores(x)&&!critScores(y))for(let D=1;D<p;D++)if(D!==G&&!critical.has(m(f(x)-D,p))&&!critical.has(m(f(y)+D,p))){
      let one=0,two=0;
      for(let u=0;u<p;u++){
        if(f(u)===m(f(x)-D,p)&&m(e*e*D-G*(x-u)**2,p)!==0&&B(x,u)!==0&&m(x-u,p)!==e)one++;
        if(f(u)===m(f(y)+D,p)&&m(e*e*D-G*(u-y)**2,p)!==0&&B(u,y)!==0&&m(u-y,p)!==e)two++;
      }
      // A missing rational root is allowed; the proof chooses geometric points.
      const firstRoots=Array.from({length:p},(_,u)=>u).filter(u=>f(u)===m(f(x)-D,p)).length;
      const secondRoots=Array.from({length:p},(_,u)=>u).filter(u=>f(u)===m(f(y)+D,p)).length;
      if(firstRoots===3){ck(one>0,"first true ratio-only pivot");anchors++;}
      if(secondRoots===3){ck(two>0,"second true ratio-only pivot");anchors++;}
    }
  }
  ck(maxOverlap<=9,"two regular physical denominator targets bounded codegree");
}
console.log(JSON.stringify({total,regular,singular,anchors,maxOverlap,maxBadD,maxNumCancel}));
