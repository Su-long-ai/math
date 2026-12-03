"use strict";
const p=47, left=[3,49,59,51], right=[2,21,57,16], roots=[...left,...right];
const m=x=>(x%p+p)%p, P=x=>x**3;
const assert=(x,s)=>{if(!x)throw Error(s)};
const t=(r)=>P(r[0])-P(r[1])-P(r[2])+P(r[3]);
assert(new Set(roots).size===8 && t(left)===t(right)&&t(left)===-190350&&t(left)%p===0,"genuine exact collision");
for(const r of [left,right]) assert(new Set(r.map(x=>m(P(x)))).size===4,"each block is individually clean");
const a=new Map();
for (const x of roots) a.set(m(x),(a.get(m(x))||0)+1);
const norm2=[...a.values()].reduce((s,k)=>s+k*k,0);
const matches=[];
for(const x of left)for(const y of right)if(m(x)===m(y)) matches.push([x,y]);
assert(JSON.stringify(matches)===JSON.stringify([[49,2]]),"literal loss of octuple modular cleanliness");
const relations=[(x,y)=>x===y,(x,y)=>m(x+y)===0,(x,y)=>m(x*y)===1,(x,y)=>m(x*x)===y];
const caps=[1,1,1,2];
for(let i=0;i<relations.length;i++){
 let matched=0;
 for(const x of roots)for(const y of roots)matched+=+relations[i](m(x),m(y));
 assert(matched<=caps[i]*norm2,"actual bounded-fibre incidence");
}
let exact=0,native=0; const pinned=49;
for(const y of roots)for(const z of roots)for(const w of roots) {
 const T=t([y,pinned,z,w]); native+=+(T%p===0); exact+=+(T===t(left));
}
assert(exact>0&&native>exact,"exact second-role completion is genuinely stronger than modular");
console.log(JSON.stringify({p,t:t(left),aliases:matches,rootResidueSecondMoment:norm2,nativeCompletionsAroundPinnedRoot:native,literalCompletionsAroundPinnedRoot:exact}));
