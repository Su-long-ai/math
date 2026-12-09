// node experiments/original-true-q-product-and-large-prime-literal-bits.js
'use strict';
const n=89,q1=13,q2=17,p=83,Q=q1*q2,mod=(x,d)=>(x%d+d)%d,f=x=>x**3,ck=(v,s)=>{if(!v)throw Error(s)};
const by=new Map;for(let a=1;a<=n;a++)for(let y=1;y<=n;y++)if(a!==y){let g=f(a)-f(y);if(!by.has(g))by.set(g,[]);by.get(g).push([a,y]);}
let hist=Array.from({length:16},()=>[0,0]),matched=0,live=0,examples=[];
const L={};for(let q of [q1,q2,p]){let m=new Int8Array(q);m.fill(-1);m[0]=0;for(let x=1;x<q;x++)m[x*x%q]=1;L[q]=m;}
function readings(e,h,C,q){let [a,y,A,Z]=e,[b,v,B,V]=h;
const l=a-b,z=y-v,i=A-B,jj=Z-V,j=a-y,r=A-Z,k=b-v,s=B-V;
let parts=[f(a)-f(b)-f(A)+f(B),l*z-i*jj,l-i,z-jj,C,j-r,k,s,k-s,j*k-r*s];if(parts.some(x=>x%q===0))return null;
let a0=parts.slice(0,4).reduce((m,x)=>m*L[q][mod(x,q)],1),a1=parts.slice(4).reduce((m,x)=>m*L[q][mod(x,q)],1);
return [a0,a1];}
const tau=e=>[e[3],e[2],e[1],e[0]];
for(let C=1;C<=12500;C++){if(!((C%q1)&&(C%q2)&&(C%p)))continue;
let box=new Map();for(const [g,upper] of by){const lower=by.get(g-C);if(!lower)continue;const u=mod(g,p*Q);
if(!box.has(u))box.set(u,[]);for(let [a,y] of upper)for(let [A,Z] of lower)if(new Set([a,y,A,Z]).size===4)box.get(u).push([a,y,A,Z]);}
for(let B of box.values())for(let e of B)for(let h of B){
if(new Set([...e,...h]).size!==8)continue;const t=f(e[0])-f(e[1])-f(h[0])+f(h[1]);if(!t)continue;ck(t%(p*Q)===0,'same true nonzero lag divisible by the whole product');matched++;
let r1=readings(e,h,C,q1),r2=readings(e,h,C,q2),b=readings(e,h,C,p);if(!r1||!r2||!b)continue;
let sc=[...e,...h].map(x=>mod(f(x),p));if(sc.includes(0)||new Set(sc.flatMap(x=>[x,mod(-x,p)])).size!==16)continue;
live++;
let x=0;for(let [i,z] of [...r1,...r2].entries())x+=(z<0?1:0)<<i;
const sign=b[0]*b[1],E=tau(e),F=tau(h);
ck(JSON.stringify(readings(E,F,C,q1))===JSON.stringify(r1)&&JSON.stringify(readings(E,F,C,q2))===JSON.stringify(r2),'small bits fixed by tau');
let w=readings(E,F,C,p);ck(w[0]===b[0]&&w[1]===-b[1],'same large prime opposite literal quadratic bit');hist[x][(sign+1)/2]++;
if(examples.length<2)examples.push({C,t,e,h,table:x,large:sign});
}}
ck(hist.every(x=>x[0]===x[1])&&live>0,'exact cancellation inside each actual small table');console.log(JSON.stringify({n,q1,q2,p,matched,live,hist,examples}));