// Genuine nonpure bank: pooled shallow moments using four shared integer indices.
const P=[41,43,47,53,59,61,67,71,73,79,83,89,97,101], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:330},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const log={};for(let p of P){for(let g=2;g<p;g++){let a=new Map,x=1;for(let i=0;!a.has(x);i++,x=x*g%p)a.set(x,i);if(a.size===p-1){log[p]=a;break}}}
const lcm=a=>a.reduce((x,y)=>x/gcd(x,y)*y,1),L=1,Tm=1;
function edge(E,F,p){let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,D=vmod((g-c)*(h-d),p),N=(g*h-c*d)*(f(x)-f(u)-f(X)+f(U)),
 B=C*(j*k-r*s),den=(j-r)*(k-s),I=B*den*k*s;
 let rr=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));if(!D||!vmod(I*N,p)||new Set(rr).size!==8||rr.includes(0))return;
 let h0=vmod(N,p)*inv(D,p)%p,H=vmod(B,p)*inv(vmod(den,p),p)%p;
 return {p,h:h0}}

const n=rows.length,g=rows.map(()=>new Map());let count=0;
if(new Set(rows.map(r=>r.G)).size!==n)throw Error('not distinct exact scores');
for(let i=0;i<n;i++)for(let j=0;j<n;j++){for(let p of P){let v=edge(rows[i],rows[j],p);if(v){g[i].set(j,v);count++;break}}}
let total=0,singleton=0,one=0,adj=0,opp=0,oppD=0,maxFib=0,live=0;
for(let i=0;i<n;i++)for(let k=0;k<n;k++){let F=[...g[i].keys()].filter(j=>g[k].has(j));
for(let j of F){let base=[],a=g[i].get(j),b=g[k].get(j);
for(let l of F){let c=g[k].get(l),d=g[i].get(l),E=[a,b,c,d],K=new Map;
for(let t=0;t<4;t++){let {p,h}=E[t],v=K.get(p)||[0,0];v[0]++;v[1]+=(t%2?-h:h);K.set(p,v)}
let killed=[...K].some(([p,v])=>v[1]%p!==0),single=[...K.values()].some(v=>v[0]===1);total++;if(!killed)live++;
if(single){singleton++;if(!killed)throw Error('live singleton');continue}
if(K.size===1){one++;continue}if(a.p!==c.p){adj++;continue}
opp++;base.push(l)}
maxFib=Math.max(maxFib,base.length);for(let u of base)for(let v of base)if(u!==v){
let delta=rows[u].G-rows[v].G;if(delta===0n||delta%BigInt(a.p)||delta%BigInt(b.p))throw Error('two names not recoverable');oppD++}}}
if(!opp||!singleton||!live||total!==one+adj+opp+singleton)throw Error('missing required layout');
console.log(JSON.stringify({originalRows:n,actualOriginalEdges:count,nativePrimeBank:P.length,allColoredRectangles:total,singletonPrimeEliminated:singleton,onePrime:one,adjacentTwoPairs:adj,oppositeTwoPairs:opp,orderedOppositeDoubleCompletions:oppD,maximumOppositeCompletionFibre:maxFib,additiveHaarSurvivors:live}));