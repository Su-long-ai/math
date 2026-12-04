// Finite-field lattice test. Original four genuine upper gaps (same exact cubic t):
// E1=(165,127), E2=(3,78), B=(65,158), F=(129,55).
'use strict';const ck=(v,s)=>{if(!v)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
function brute(q1,q2,q3,a1,a2,M){
 const out=[];const W=2*M/min(q1,q2);
 for(let u=Math.ceil((-M-a1)/q1);u<=Math.floor((M-a1)/q1);u++)
 for(let v=Math.ceil((-M-a2)/q2);v<=Math.floor((M-a2)/q2);v++)
 if(mod(a1+q1*u-a2-q2*v,q3)===0) out.push([u,v,a1+q1*u,a2+q2*v]);return out;
}
const min=Math.min;
function shortest(q1,q2,q3){for(let d=1;d<=q3;d++)for(let u=-d;u<=d;u++)for(let v=-d;v<=d;v++)if(Math.max(Math.abs(u),Math.abs(v))===d&&mod(q1*u-q2*v,q3)===0)return d}
const witness=brute(131,149,167,38,-75,174);ck(witness.some(x=>x[2]===-93&&x[3]===74),'real gaps');
let tests=0,peak=0;
for(const q3 of [11,13,17,19,23,29,31,37,41,43,47])for(const q1 of [7,11,13,17,19,23,29,31,37])for(const q2 of [7,11,13,17,19,23,29,31,37]){
 if(new Set([q1,q2,q3]).size!==3)continue;const d=shortest(q1,q2,q3);
 for(const M of [31,67,98])for(const a1 of [-13,8])for(const a2 of [-7,15]){
   const points=brute(q1,q2,q3,a1,a2,M),W=1+2*M/min(q1,q2);
   const score=points.length/(1+W/d+W*W/q3);ck(score<5,'lattice count');peak=Math.max(peak,score);tests++;
 }
}
console.log(JSON.stringify({tests,peak:peak.toFixed(5),trueCandidates:witness,lambdaInfinity:shortest(131,149,167)}));