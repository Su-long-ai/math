// node experiments/original-same-prime-physical-checkerboard.js
'use strict';
const n=72,q1=7,q2=7,p=73,MOD=p*q1,f=x=>x**3,mod=(x,m)=>(x%m+m)%m;
const ck=(x,s)=>{if(!x)throw Error(s)},pow=(x,k,m)=>{let v=1;for(x=mod(x,m);k;k=Math.floor(k/2),x=x*x%m)if(k%2)v=v*x%m;return v};
const banks=new Map;
for(let q of [q1,q2,p]){let L;for(let g=2;g<q;g++){L=new Int16Array(q);L.fill(-1);let x=1,k=0;while(L[x]===-1){L[x]=k++;x=x*g%q;}if(k===q-1)break;}banks.set(q,L);}
const log=(x,q)=>banks.get(q)[mod(x,q)],legs=(x,q)=>1-2*(log(x,q)%2);
function words(e,F,C,q){const [a,y,A,Z]=e,[b,v,B,V]=F,j=a-y,r=A-Z,k=b-v,s=B-V,l=a-b,z=y-v,i=A-B,w=Z-V;
const d1=l-i,d2=z-w,g=f(a)-f(b)-f(A)+f(B),N=l*z-i*w;
if([g,N,d1,d2,C,j-r,k,s,k-s,j*k-r*s,j,r].some(x=>x%q===0))return null;
const H=mod(mod(g,q)*mod(N,q)%q*pow(d1*d2,q-2,q),q);
const I=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,v)=>mod(a*mod(v,q),q),1);
const Is=mod(I*mod(j*r,q),q),Inv=pow(H,q-2,q);
return {H,I,Is,bit:legs(I*H,q),d:legs(j*r,q),U:mod(H*H+Inv*Inv,q)};}
// This example is intentionally not four unrelated edges; all four rows are fixed before any reading.
const C=17928, src=[[2,22,68,70],[36,37,3,28]], dst=[[6,40,33,49],[15,9,7,25]];
const gs=e=>f(e[0])-f(e[1]), score=e=>gs(e)-f(e[2])+f(e[3]);
ck(new Set([...src,...dst].flat()).size===16,'sixteen genuinely distinct inputs');ck([...src,...dst].every(e=>score(e)===C&&mod(gs(e),MOD)===91),'same exact level and native pQ bin');
let edges=src.flatMap(e=>dst.map(h=>{let t=gs(e)-gs(h);ck(t&&t%MOD===0,'actual nonzero divisible lag');
let q=words(e,h,C,q1),v=words(e,h,C,p);ck(q&&v,'simultaneously live');
return {t,small:[legs(q.H,q1),legs(q.I,q1)],large:[legs(v.H,p),legs(v.I,p)],H:v.H,I:v.I};}));
ck(edges.slice(0,3).every(x=>x.large[1]===1)&&edges[3].large[1]===-1,'three true training-edge masks and a genuinely held-out edge');
ck(JSON.stringify(edges.map(x=>x.small))===JSON.stringify([[1,-1],[-1,-1],[1,1],[-1,-1]]),'exact separate small tables');
const [a,b,c,d]=edges;const curl=[mod(a.H-b.H-c.H+d.H,p),mod(a.I*d.I*pow(b.I*c.I,p-2,p),p)];ck(curl[0]===66&&curl[1]===60,'numeric original large curl');
console.log(JSON.stringify({n,p,q:q1,C,src,dst,edges,curl}));