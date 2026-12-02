// node experiments/support_quadratic_trace_control.js
"use strict";
function run(S,p,q){
 const mod=(v,p)=>(v%p+p)%p,D=new Map,add=(m,k,b)=>m.set(k,(m.get(k)||0)+b);for(const x of S)for(const y of S)if(x!==y)add(D,x-y,1);
 const vs=[...D.keys()],bank=(p)=>{let v=Array.from({length:p},()=>[]),h=Array(p).fill(0);for(let a of vs){v[mod(a,p)].push(a);h[mod(a,p)]+=D.get(a)}return[v,h.map(z=>Math.max(z,Math.ceil(S.length**2/p)))]},[bp,H]=bank(p),[bq,J]=bank(q);let off=0,back=0,raw=0,off2=0;
 for(const a of vs)for(const b of bp[mod(a,p)])for(const c of bq[mod(a,q)]){const e=b+c-a;if(!D.has(e))continue;let g=mod(a,p),h=mod(c,p),s=mod(a,q),z=mod(b,q);const num=D.get(a)*D.get(b)*D.get(c)*D.get(e),w=num/(H[g]*H[h]*J[s]*J[z]);if(g!==h&&s!==z){off+=w;raw+=num}else if(a===c||a===b)back+=w;}
 // Alternative coefficient grouping with the t direction: independent sum over native t and q-column.
 const blocks=new Map;for(const a of vs)for(const b of bp[mod(a,p)]){let t=a-b,s=mod(a,q),z=mod(b,q),g=mod(a,p);if(s===z)continue;let key=[t,s,z].join(',');if(!blocks.has(key))blocks.set(key,new Map);add(blocks.get(key),g,D.get(a)*D.get(b)/H[g]);}
 for(const [key,G] of blocks){const [_,s,z]=key.split(',').map(Number),v=[...G.values()];off2+=(v.reduce((a,b)=>a+b,0)**2-v.reduce((a,b)=>a+b*b,0))/(J[s]*J[z]);}
 if(raw<=0||Math.abs(off-off2)>1e-8*Math.max(1,off)||back<=0)throw Error('trace mismatch');return {n:S.length,p,q,rmax:Math.max(...D.values()),raw_rectangles:raw,padded_off:off,pure_backtrack:back};
}
function test(){const l=23,I=Array.from({length:l},(_,i)=>i),sidon=I.map(i=>2*l*i+(i*i%l)),sq=I.map(i=>(i+1)**2);let a=run(sidon,31,37),b=run(sq,31,37);if(a.rmax!==1)throw Error('Sidon construction');return [a,b];}
if(typeof module!=="undefined"&&require.main===module)console.log(test());