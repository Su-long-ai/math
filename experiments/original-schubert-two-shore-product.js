// node experiments/original-schubert-two-shore-product.js
'use strict';
const ck=(u,s)=>{if(!u)throw Error(s)},mod=(x,p)=>(x%p+p)%p;
function sample(p,N){const f=x=>x*x*x, D=new Map();
for(let a=1;a<=N;a++)for(let b=1;b<=N;b++)for(let y=1;y<=N;y++)for(let v=1;v<=N;v++){let t=f(a)-f(b)-f(y)+f(v);if(t<=0||t%p||new Set([a,b,y,v]).size<4)continue;
if(!D.has(t))D.set(t,[]);D.get(t).push([a,b,y,v]);}
let [t,rows]=[...D].sort((a,b)=>b[1].length-a[1].length)[0], seen=new Set, pts=[];
for(let [a,b,y,v] of rows){let u=mod(f(a)-f(y),p),w=mod(a-y,p),key=u+','+w;if(u&&w&&!seen.has(key)){seen.add(key);pts.push([u,w]);}}
const inv=x=>{for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error('bad inv')};
let A=pts.map(([u,w],i)=>[u,w,1+mod(3*i*i+7*i+u,p-1)]),B=pts.map(([x,z],i)=>[x,z,1+mod(5*i*i+x+z,p-1)]);
// Force one nontrivial shared intersection at s=1,tau=1 among the real rows with a common w (red), x (blue).
let freqs=(P,j)=>[...new Set(P.map(q=>q[j]))].sort((x,y)=>P.filter(q=>q[j]===y).length-P.filter(q=>q[j]===x).length)[0];
let targetW=freqs(A,1),targetX=freqs(B,0);
for(let a of A)if(a[1]===targetW&&a[0]!==targetX)a[2]=mod(targetX-a[0],p);
for(let b of B)if(b[0]===targetX&&b[1]!==targetW)b[2]=mod(b[1]-targetW,p);
let pairs=0, loc=new Map();
for(let [u,w,a] of A)for(let [x,z,b] of B){
let yes=mod((u-x)*(w-z)-a*b,p)===0;
let tau=mod((x-u)*inv(a),p),hit=!!tau&&mod(tau*(w-z)+b,p)===0;
ck(yes===hit,'rank-one difference iff the two graph lines meet');
if(!hit)continue;pairs++;let key=[tau,x,mod(w*tau,p)].join(',');if(!loc.has(key))loc.set(key,[new Set,new Set]);let [R,S]=loc.get(key);R.add([u,w,a].join(','));S.add([x,z,b].join(','));}
let covered=0,mult=0,rich=0;
for(let [r,b] of loc.values()){let R=r.size,S=b.size;covered+=R*S;if(R*S>1){rich++;mult+=R*(R-1)+S*(S-1)}}
ck(pairs===covered&&pairs<=loc.size+mult,'exact vs distinct contacts');
let pcap=(X,j)=>X.reduce((n,a)=>n+X.filter(b=>b!==a&&a[j]===b[j]).length,0);
ck(mult<=pcap(A,1)+pcap(B,0),'same-coordinate concurrency ledger');
return {p,t,rows:rows.length,planeFeatures:pts.length,matched:pairs,distinct:loc.size,rich,mult};}
console.log(JSON.stringify([sample(47,19),sample(53,22),sample(59,25)]));
