// node experiments/original-diffuse-small-divisor-score-bins.js
'use strict';
const f=x=>x**3,mo=(x,q)=>(x%q+q)%q,ck=(x,n)=>{if(!x)throw Error(n)},N=36;
const C=1449,R=[];for(let a=1;a<=N;a++)for(let y=1;y<=N;y++)for(let A=1;A<=N;A++)for(let Z=1;Z<=N;Z++)
if(new Set([a,y,A,Z]).size===4&&f(a)-f(y)-f(A)+f(Z)===C)R.push([a,y,A,Z]);
const bank=[17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83],resbank=new Set([19,23,29,37,43,47,59,71,79]),legs=new Map();
for(let q of bank){let a=new Int8Array(q);a.fill(-1);a[0]=0;for(let x=1;x<q;x++)a[x*x%q]=1;legs.set(q,a);}
let records=new Map,stats=[],unique=[0,0],overlap=0;
for(let q of bank){let L=legs.get(q),bins=Array(q).fill(0),tot=0,lives=0,exactZero=0,aliasDrop=0,sgn=0;
for(let e of R)bins[mo(f(e[0])-f(e[1]),q)]++;
for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){
const [a,y,A,Z]=R[i],[b,v,B,V]=R[j],aq=f(a),bq=f(b),g=aq-f(y),h=bq-f(v),t=g-h;
if(mo(t,q))continue;tot++;if(!t){exactZero++;continue;}
ck(mo(g-C,q)===mo(f(A)-f(Z),q)&&mo(g-C,q)===mo(f(B)-f(V),q),'exact native curve');
if(!mo(g,q)||!mo(g-C,q))continue;
const l=a-b,e=y-v,r=A-Z,s=B-V,J=a-y,k=b-v;
const raw=[aq-bq-f(A)+f(B),l*e-(A-B)*(Z-V),l-(A-B),e-(Z-V),C,J-r,k,s,k-s,J*k-r*s,J,r];if(raw.some(x=>!mo(x,q)))continue;
// The last two factors guard the chart but are not part of the sign.
const scores=[a,y,A,Z,b,v,B,V].map(f).map(x=>mo(x,q));
const P=mo(aq,q),R0=mo(bq,q),X=scores[2],Y=scores[6],u=mo(g,q),w=mo(u-C,q);
const vector=[P,P-u,X,X-w,R0,R0-u,Y,Y-w].map(x=>mo(x,q));
ck(vector.every((x,k)=>x===scores[k]),'eight-score bin descriptor');
if(scores.includes(0)||new Set(scores.flatMap(x=>[x,mo(-x,q)])).size!==16){aliasDrop++;continue;}
lives++;let sign=raw.slice(0,10).reduce((z,x)=>z*L[mo(x,q)],1);sgn+=sign;
if(!resbank.has(q))continue;
if([...resbank].filter(p=>t%p===0).length!==1){overlap++;continue;}
let id=i+':'+j;ck(!records.has(id),'unique lag divisor independently of sign');records.set(id,q);unique[(sign+1)/2]++;
}
ck(tot===bins.reduce((s,x)=>s+x*x,0)&&tot*q>=R.length**2,'same-roster supply before chart');
stats.push({q,marked:tot,zeroLag:exactZero,chartAlias:aliasDrop,live:lives,plusMinus:sgn});
}
ck(unique.every(x=>x>0)&&overlap>0,'actual unique and overlapping cases');
console.log(JSON.stringify({C,rows:R.length,stats,unique,overlap}));