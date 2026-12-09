// node experiments/original-rough-log-numerical-cotag.js
'use strict';
const n=89,q1=23,q2=29,p=107,MOD=p*q1*q2,f=x=>x**3,mod=(x,m)=>(x%m+m)%m;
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
const by=new Map;for(let a=1;a<=n;a++)for(let y=1;y<=n;y++)if(a!==y){let g=f(a)-f(y);if(!by.has(g))by.set(g,[]);by.get(g).push([a,y]);}
let bins=new Map,total=0,example;
for(let C=1;C<=6000;C++){if([q1,q2,p].some(q=>C%q===0))continue;
let box=new Map;for(let [g,xs] of by){let zs=by.get(g-C);if(!zs)continue;let u=mod(g,MOD);if(!box.has(u))box.set(u,[]);for(let [a,y] of xs)for(let [A,Z] of zs)if(new Set([a,y,A,Z]).size===4)box.get(u).push([a,y,A,Z]);}
for(let S of box.values())for(let e of S)for(let F of S){if(new Set([...e,...F]).size!==8)continue;let t=f(e[0])-f(e[1])-f(F[0])+f(F[1]);if(!t)continue;ck(t%MOD===0,'true simultaneous lag');
let pr=words(e,F,C,p),ps=words(F,e,C,p);if(!pr||!ps||pr.d!==ps.d)continue;ck(pr.bit===-ps.bit,'actual large sign reverses');
let key=[];for(let [q,h] of [[q1,11],[q2,7]]){let z=words(e,F,C,q),s=words(F,e,C,q);if(!z||!s){key=[];break;}
ck(z.U===s.U&&mod(log(z.H,q),h)===mod(log(s.H,q),h)&&z.Is===s.Is,'even additive and genuine rough-log symmetric orbit');
key.push(z.U,mod(log(z.H,q),h),mod(log(z.Is,q),h));}
if(!key.length)continue;total++;let k=key.join('/');if(!bins.has(k))bins.set(k,[0,0]);bins.get(k)[(pr.bit+1)/2]++;if(!example)example={C,t,e,F,key,pBit:pr.bit};}}
ck(total>0&&[...bins.values()].every(x=>x[0]===x[1]),'all exact numeric bins pair');
console.log(JSON.stringify({n,q1,q2,p,roughOrders:[11,7],total,distinctExactCells:bins.size,example}));