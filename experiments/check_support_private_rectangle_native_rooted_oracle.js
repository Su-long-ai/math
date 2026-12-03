'use strict';
function test(){const ck=(x,m)=>{if(!x)throw Error(m)},out={records:0,tagCells:0,dirtyAtoms:0,dirtyRows:0,nontrivialTargetFibres:0,nativeDivisorDirtyRows:0,predictionCells:0,largestTag:0,highestLoad:0};
for(const [lo,n,kap] of [[-9,20,-3],[1,17,0],[-12,21,5]]){let A=Array.from({length:n},(_,i)=>lo+i),P=x=>x*x*x+kap*x,r=new Map;for(let d of A)for(let b of A)if(P(d)!==P(b))r.set(P(d)-P(b),1+(r.get(P(d)-P(b))||0));const L=Math.max(...r.values());
for(let p of [5,7,11,17,23,31]){let mod=x=>(x%p+p)%p,a0=Array(p).fill(0),rows=new Map;for(let z of A)a0[mod(z)]++;let m=Math.max(...a0);out.highestLoad=Math.max(out.highestLoad,m);
for(let a of A)for(let d of A)for(let b of A)for(let c of A){if(new Set([a,d,b,c].map(P)).size<4)continue;let t=P(a)+P(d)-P(b)-P(c);if(!t)continue;
let k=t+','+a,row=rows.get(k);if(!row)rows.set(k,row={t,dirty:0,good:new Map,all:new Map});
let [ap,dp,bp,cp]=[a,d,b,c].map(mod),tag=mod(a+d-b-c)+','+mod(a*a+d*d-b*b-c*c);row.all.set(tag,1+(row.all.get(tag)||0));out.records++;
if(ap===bp||ap===cp||dp===bp||dp===cp){row.dirty++;out.dirtyAtoms++;continue}
let signed=dp+','+Math.min(bp,cp)+','+Math.max(bp,cp),old=row.good.get(tag);if(!old)row.good.set(tag,old={type:signed,num:0});else ck(old.type===signed,'wrong Newton signed type');old.num++;} 
for(let row of rows.values()){if(row.dirty){out.dirtyRows++;if(row.t%p===0)out.nativeDivisorDirtyRows++}ck(row.dirty<=8*m*L,'dirty local cap');for(let v of row.good.values()){ck(v.num<=2*m*L,'clean cell exceeds exact secant lift');if(v.num>1)out.nontrivialTargetFibres++;out.tagCells++;out.largestTag=Math.max(out.largestTag,v.num)}let ws=[...row.all.values()].sort((a,b)=>b-a);for(let B of [1,2,4]){ck(ws.slice(0,B).reduce((a,b)=>a+b,0)<=(8+2*B)*m*L,'worst selectable bins');out.predictionCells++}}
}}
return out;}if(typeof module!=='undefined'&&module.exports){module.exports=test;if(require.main===module)console.log(JSON.stringify(test()));}