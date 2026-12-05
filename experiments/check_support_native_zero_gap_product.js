"use strict";
const ck=(b,s)=>{if(!b)throw Error(s);}, mod=(x,q)=>(x%q+q)%q;
const f=x=>x**3n, one=1n, zero=0n;
function row(A,t,q,kappa=zero){
 const [x,y,u,v]=A,F=z=>f(z)+kappa*z,j=x-y,k=u-v,g=F(x)-F(y),d=F(u)-F(v);
 const D=4n*t-j*(j*j+4n*kappa)+k*(k*k+4n*kappa);
 ck(g-d===t&&3n*j*(x+y)**2n-3n*k*(u+v)**2n===D,"physical t and exact norm identity");
 ck(j&&k&&g&&d&&D&&mod(j*k,q),"true gaps/scores and nondegenerate exact P row");
 return{j,k,g,P:j*k,d,D};
}
function both(A,B,q,t,native){
 A=A.map(BigInt);B=B.map(BigInt);q=BigInt(q);t=BigInt(t);const R=[B[3],B[2],B[1],B[0]];
 ck(new Set([...A,...B]).size===8&&t!==zero&&(mod(t,q)===zero)===native,"same eight true distinct roots, marked native or away as stated");
 const e=row(A,t,q),s=row(B,t,q),r=row(R,t,q);
 ck(r.j===-s.k&&r.k===-s.j&&r.g===t-s.g&&r.P===s.P,"literal exact same-level target rotation");
 const dj=e.j-r.j,dk=e.k-r.k,dg=e.g-r.g,dp=e.P-r.P;
 ck(dj&&dk&&dg&&dp&&mod(dj,q)&&mod(dk,q)&&mod(dg,q)&&mod(dp,q)===zero,"nonzero exact H, all native gaps and score units, only product factor vanishes");
 const red=[e.j,s.j].map(v=>mod(v,q)),blue=[-e.k,-s.k].map(v=>mod(v,q));ck(!red.some(v=>blue.includes(v)),"valid common gap screens before pairs");
 const kept=[e.g,s.g].map(v=>mod(v,q)),op=[e.g,s.g].map(v=>mod(t-v,q));ck(!kept.some(v=>op.includes(v)),"valid shared score-involution mask");
 if(native){const J=[e.j,e.k,s.j,s.k],G=[e.g,e.d,s.g,s.d];ck(!J.some(a=>J.some(b=>!mod(a+b,q)))&&!G.some(a=>G.some(b=>!mod(a+b,q))),"same binary gap and score chosen signs on both shores");}
 return {q:String(q),t:String(t),P:[e.P,s.P].map(String),horizontalNumerator:String(dg*dp)};
}
function translate(){
 const A=[1,2,3,4,5,6,9],f=x=>x**3,C=new Map();for(const x of A)for(const y of A){if(x===y||!((x-y)%7))continue;const s=f(x)-f(y);C.set(s,(C.get(s)||0)+1);}
 const r=new Map();for(const [u,a] of C)for(const [v,b] of C)r.set(u-v,(r.get(u-v)||0)+a*b);
 let cases=0,minimum=Infinity;
 for(const [p,R] of [[1,7],[1,15],[7,15],[5,77]]){
   const values=[...r].filter(([t])=>t%p===0), l=values.reduce((s,[t,m])=>t%R===0?s+m*m:s,0);let mean=0,zero=0;
   for(let a=0;a<R;a++){
    const c=values.reduce((s,[t,m])=>s+m*m*Math.cos(2*Math.PI*(t*a%R)/R),0);
    ck(c>=-1e-7,"actual translated nonnegative function correlation with or without an earlier coprime projector");
    minimum=Math.min(minimum,c);if(a===0)zero=c;mean+=c/R;cases++;
   }
   ck(Math.abs(mean-l)<1e-6&&l*R>=zero-1e-7,"exact level congruence projector and principal term lower");
 }
 return {translatedCorrelations:cases,minimum:Math.round(minimum*100)/100};
}
function test(){return {
 fresh:both([2,3,32,17],[1,30,10,5],13,-27874,false),
 native:both([2,3,18,7],[1,21,24,26],17,-5508,true),
 nativeTwoKeyIllustration:both([2,6,43,34],[1,22,31,3],23,-40411,true),
 projector:translate()
};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
