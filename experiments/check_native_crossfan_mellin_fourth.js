'use strict';
// Enumerate real finite-field cubic same-score records on one fixed score plane.
function run(){let P=47,red=x=>(x%P+P)%P,inv=a=>{for(let i=1;i<P;i++)if(red(a*i)==1)return i;throw Error('zero')};
let planes=new Map;
for(let x=1;x<P;x++)for(let w=x+1;w<P;w++){let z=red(x*x*x+w*w*w),a=red(3*(x*x+w*w)),v=planes.get(z)||[];v.push([x,w,a]);planes.set(z,v)}
let rows=[];for(let [C,prs] of planes){let seen=new Set;for(let l of prs)for(let r of prs){if(new Set(l.slice(0,2).concat(r.slice(0,2))).size!=4)continue;
let [A,B]=[l[2],r[2]],key=A+' '+B;if(seen.has(key))continue;seen.add(key);rows.push({C,A,B,l:l.slice(0,2),r:r.slice(0,2)})}}
let W=(i,j)=>red((i.A-j.A)*(i.B-j.B));let cen=rows[0],buckets={};for(let d of rows){let w=W(cen,d);if(!w)continue;let k=d.C+' '+w;(buckets[k]??=[]).push(d)}
let sorted=Object.values(buckets).sort((a,b)=>b.length-a.length),fan=sorted[0];if(fan.length<5)throw Error('no physical fan');
let c=W(cen,fan[0]), comparisons=0,flats=0,mirrorPairs=0,nonconst=0;
let sources=rows.filter(d=>d.C===fan[0].C).slice(0,115);
for(let i of sources)for(let k of sources){
let a=red(i.A-cen.A),b=red(i.B-cen.B),ap=red(k.A-cen.A),bp=red(k.B-cen.B);
let exceptional=a===ap&&b===bp || red(a*bp)===c&&red(ap*b)===c;
if(exceptional)mirrorPairs++;else nonconst++;
let fibers={};for(let d of fan){let wi=W(i,d),wk=W(k,d);if(!(wi&&wk))continue;let v=red(d.A-cen.A);if(red((v-a)*(c-b*v)*inv(v))!==wi)throw Error('wrong native product');
let rr=red(wi*inv(wk));fibers[rr]=(fibers[rr]||0)+1;}
if(!exceptional&&Math.max(0,...Object.values(fibers))>2)throw Error('false two-fiber');
}
for(let i of fan)for(let k of fan)for(let d of fan)for(let e of fan){let w1=W(i,d),w2=W(k,e),w3=W(i,e),w4=W(k,d);if(!w1||!w2||!w3||!w4)continue;
let h=red((i.A-d.A)*(k.A-e.A)*inv(red((i.A-e.A)*(k.A-d.A))));let flat=red(w1*w2-w3*w4)===0;
if(flat!==(h===1||h===P-1)|| (h===1)!==(i.A===k.A||d.A===e.A))throw Error('wrong harmonic condition');comparisons++;flats+=flat}
return {physical_potential_vertices:rows.length,actual_rooted_fan_parameters:fan.length,source_pairs_nonconstant:nonconst,source_pairs_mirror_or_identical:mirrorPairs,live_fan_rectangles:comparisons,mellin_flat:flats}}
if(typeof module!=='undefined'&&require.main===module) console.log(run());