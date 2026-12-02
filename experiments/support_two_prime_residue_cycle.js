// node experiments/support_two_prime_residue_cycle.js
"use strict";
function test(){
 const p=101,q=131,mod=(a,h)=>(a%h+h)%h,P=u=>u*u*u-21n*u,modP=(x,h)=>Number((P(BigInt(x))%BigInt(h)+BigInt(h))%BigInt(h)),assert=(v,s)=>{if(!v)throw Error(s)};
 function pairs(h){const rows=new Map;for(let b=1;b<h;b++){const roots=[4+b,1+2*b,1-2*b,4-b].map(x=>mod(x,h)),scores=roots.map(x=>modP(x,h)),der=roots.map(x=>mod(3*x*x-21,h));let [x,y,z,w]=roots;
 let gap1=x-y,gap2=z-w,s1=x+y,s2=z+w,g=mod(scores[0]-scores[1],h);
 // Cubic x^3-21x. Singular first row if endpoints are both critical; enumerate in ground field plus algebraic pair issue: critical values differences solve r^2=5488 or r=0.
 if(!g||mod(g*g-5488,h)===0||new Set(scores).size<4||new Set(der).size<4||
 [gap1-gap2,s1-s2,gap1*s1-gap2*s2].some(a=>mod(a,h)===0))continue;
 if(!rows.has(g))rows.set(g,[]);rows.get(g).push({b,g,roots,scores});}
 let opts=[];for(const C of rows.values())for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(new Set([...C[i].scores,...C[j].scores]).size===8)opts.push([C[i],C[j]]);
 for(const a of opts)for(const b of opts)if(a[0].g!==b[0].g&&new Set([...a,...b].flatMap(x=>x.scores)).size===16)return [...a,...b];throw Error("no true field assignment");}
 const ap=pairs(p),br=pairs(q),bq=[br[0],br[2],br[1],br[3]];const C=BigInt(10*p*q+1),records=ap.map((a,i)=>{const beta=bq[i];let s=a.b;while(s%q!==beta.b)s+=p;const b=BigInt(s);
 const roots=[4n*C+b,C+2n*b,C-2n*b,4n*C-b],ss=roots.map(P),value=ss[0]-ss[1],carry=value-ss[2]+ss[3];assert(roots.every(z=>z>0n),"positive roots");return {s,roots,value,carry,row_p:a.g,row_q:beta.g};});
 const t=records[0].carry;assert(t!==0n&&t%BigInt(p*q)===0n&&records.every(x=>x.carry===t),"single true semiprime level");
 for(const h of [p,q])assert(new Set(records.flatMap(x=>x.roots.map(u=>modP(Number(u),h)))).size===16,"global prime score injectivity");
 const seq=[0,1,3,2],u=[];for(let i=0;i<4;i++){const a=records[seq[i]],b=records[seq[(i+1)%4]],d=a.value-b.value;const h=i%2?q:p,h2=i%2?p:q;
 assert(d!==0n&&d%BigInt(h)===0n&&d%BigInt(h2)!==0n,"alternating private true increment");
 assert(d===(a.value-a.carry)-(b.value-b.carry),"both genuine chord banks realize same new level");u.push(d);}
 assert(u.reduce((s,v)=>s+v,0n)===0n,"cycle");return {p,q,C:String(C),t:String(t),parameters:records.map(x=>x.s),rows:seq.map(i=>[records[i].row_p,records[i].row_q]),increments:u.map(String)};}
if(typeof module!=="undefined"&&require.main===module)console.log(test());