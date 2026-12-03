'use strict';
function audit(){
 const out={};for(const k of [0,-1]){
 const n=14, f=x=>x*x*x+k*x, planes=new Map(),pts=[];
 for(let x=1;x<=n;x++)for(let u=x+1;u<=n;u++)for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){
 if(new Set([x,u,a,b]).size!==4)continue;const h=f(x)+f(u)-f(a)-f(b),L=x+u-a-b,U=x*x+u*u-a*a-b*b;
 if(!h)continue;const lam=(L*L+2*k)**2+3*U*U;
 if(!planes.has(h))planes.set(h,[]);planes.get(h).push({roots:[x,u,a,b],h,lam});}
 let totalW=0,maxConditional=0,zeroCount=0,exactCap=0;
 for(const [h,X] of planes){const counts=new Map();for(const r of X)counts.set(r.lam,(counts.get(r.lam)||0)+1);
 const B=Math.max(...counts.values());maxConditional=Math.max(B,maxConditional);exactCap+=3*B*X.length;
 for(const r of X)for(const s of X){if(new Set(r.roots.concat(s.roots)).size!==8)continue;
 const w=1+(Math.abs(r.roots[0]-s.roots[0])+Math.abs(h))%5;totalW+=w;
 pts.push([h,r.lam,s.lam,w]);
 if(r.lam===s.lam)zeroCount++;
 }}
 if(zeroCount>exactCap)throw Error('absolute exact incidence');
 const stats=[];for(const q of [5,7,11,13,17]){
 const mod=x=>(x%q+q)%q, freq=new Map();for(const [h,x,y,w] of pts){const key=mod(h)*q*q+mod(x)*q+mod(y);freq.set(key,(freq.get(key)||0)+w)}
 // Exact conditional Fourier Gram via character orthogonality with signed complex-sector multipliers here chosen as real +/-1.
 const scores=Array(q).fill(0),caps=Array(q).fill(0),grams=Array(q).fill(0),sgn=new Map();
 for(const [key,v] of freq){const b=Math.floor(key/(q*q));scores[b]+=v;caps[b]=Math.max(caps[b],v)}
 for(const [h,x,y,w] of pts){const key=mod(h)*q*q+mod(x)*q+mod(y);sgn.set(key,(sgn.get(key)||0)+((h+x+y)%3===0?-1:1)*w)}
 for(const [key,v] of sgn)grams[Math.floor(key/(q*q))]+=v*v;
 for(let b=0;b<q;b++)if(grams[b]>caps[b]*scores[b])throw Error('conditional weighted Parseval cap');
 if(scores.reduce((a,b)=>a+b,0)!==totalW)throw Error('bias average');
 stats.push([q,freq.size,Math.max(...scores),Math.max(...caps)]);
 }
 out[k]={privateAtoms:pts.length,weightedMass:totalW,trueExactEqual:zeroCount,maxConditional,primeStats:stats};
 }return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit()));
