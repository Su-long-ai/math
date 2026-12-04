// node experiments/check_support_cp20_centered_axis_counterexample.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(b,m)=>{if(!b)throw new Error(m);};
function exactOffDiagonal(){

 const p=167,p0=7,t=73647,{m,f:P,div}=field(p),score=x=>x*x*x;
 const rec=[[30,40,12,25],[15,68,18,62],[36,47,14,42],[10,43,1,19],[20,81,21,77],
           [22,66,34,57],[6,79,54,64],[48,74,41,72],[32,82,33,78],[17,65,8,59]];
 const K=rec.length,roots=rec.flat();
 assert(new Set(roots.flatMap(x=>[m(x),m(-x)])).size===8*K,"actual signed native root injection");
 assert(new Set(roots.flatMap(x=>[P(x),m(-P(x))])).size===8*K,"actual signed native score injection");
 assert(rec.every(([a,b,c,d])=>score(a)+score(b)-score(c)-score(d)===t&&(score(a)+score(b))%p0===0&&(score(c)+score(d))%p0===0)&&m(t)===0,"literal t and two row/column moduli");
 const N=rec.map(r=>roots.reduce((c,x)=>c+roots.filter(y=>m(P(x)-P(y)-P(r[0])+P(r[2]))===0).length,0));
 const Sum=rec.map(r=>r.reduce((a,b)=>a+b,0)),up=rec.map(r=>m(P(r[0])+P(r[1])));
 assert(new Set(Sum).size===K&&new Set(up).size===K, "actual distinct native columns and true unequal-turn safety");
 const Q=(x,y)=>m(x*x+x*y+y*y);
 function port(i,s,l,lexExact){
   const r=rec[i],o=rec[s],x=r[0],y=r[2+l],j=x-y,g=score(x)-score(y);
   for(const a of o.slice(0,2))for(const v of o.slice(2)){
     const u=a-v,d=score(a)-score(v);
     if(j===u||g===d)continue;
     let phase=null;
     if([j,u,a-x,v-y,g,d,j-u,g-d].every(z=>m(z)!==0)){
       const D=m(m(j*g)*m((a-x)*Q(v,y)-(v-y)*Q(a,x)));
       const B=m(m(P(a)-P(x))*m(j*j*Q(a,v)-g*u));
       if(B&&D)phase={a,v,H:div(m(u*(g-d)),j-u),Theta:div(B,D)};
     }
     if(lexExact||phase)return phase;
   }
   return null;
 }
 function calc(mask,lexExact){
   const idx=new Map(),walks=[];
   for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
     if(new Set([r,s,u]).size!==3||Sum[s]===Sum[u])continue;
     if(mask!==-1&&((mask>>s&1)!==1||(mask>>u&1)!==0))continue;
     const L=port(r,s,0,lexExact),R=port(r,u,1,lexExact);
     if(!L||!R)continue;
     const Z=m(R.H-L.H),q=div(R.Theta,L.Theta),den=BigInt(N[r]**2*N[s]*N[u]);
     const b=[L.a,R.a].join(),bucket=idx.get(b)??[];const W={r,Z,q,den};
     assert(bucket.every(X=>X.r!==r),"one actual canonical walk per center at fixed old boundary");
     walks.push(W);bucket.push(W);idx.set(b,bucket);
   }
   let d=1n;
   function gcd(x,y){for(;y;){const r=x%y;x=y;y=r;}return x;}
   for(const W of walks)d=d*W.den/gcd(d,W.den);
   let all=0n,Z=0n,Q=0n,joint=0n,nonzero=0,diag=0n;
   for(const V of idx.values())for(const x of V)for(const y of V){
     const w=(d/x.den)*(d/y.den);
     if(x.r===y.r){diag+=w;continue;}
     all+=w;nonzero++;
     if(x.Z===y.Z)Z+=w;
     if(x.q===y.q)Q+=w;
     if(x.Z===y.Z&&x.q===y.q)joint+=w;
   }
   return {mask,lexExact,walks:walks.length,distinct:nonzero,den:d,diag,all,Z,Q,joint,centeredNumerator:BigInt(p*(p-1))*joint-BigInt(p)*Z-BigInt(p-1)*Q+all};
 }

 const w=calc(7,true);
 assert(w.joint===0n&&w.walks===165&&w.distinct===1134,"old common-boundary off-diagonal label equality absent");
 assert(w.den===23962504104000n&&w.centeredNumerator===-18389184077137628462400n,"exact signed Haar mean is strictly negative");
 return {p,p0,t,K,rows:[...N],upt:up,sums:Sum,word:w};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(exactOffDiagonal(),(k,v)=>typeof v==="bigint"?v.toString():v,2)+"\n");
