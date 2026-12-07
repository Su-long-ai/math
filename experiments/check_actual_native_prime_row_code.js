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

let maxOverlap=0,distinctScores=0,overlapPairs=0,proofMatches=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let matches= [...g[i].entries()].filter(([t,e])=>g[j].has(t)&&g[j].get(t).p===e.p);
for(let [v,e] of matches)if((rows[i].G-rows[j].G)%BigInt(e.p))throw Error('agreed color does not divide score difference');
if(matches.length){overlapPairs++;proofMatches+=matches.length}maxOverlap=Math.max(maxOverlap,matches.length)} 
function fit(S,D){let total=0,budget2=0;for(let t=0;t<S;t++){let ids=Array.from({length:n},(_,i)=>i).filter(i=>i%S===t);let s2=0,coverage=0;for(let F=0;F<n;F++){let c=new Map;for(let i of ids){let p=g[i].get(F)?.p;if(p)c.set(p,(c.get(p)||0)+1)}let a=[...c.values()].sort((x,y)=>y-x);coverage+=a.slice(0,D).reduce((x,y)=>x+y,0);s2+=a.reduce((x,y)=>x+y*y,0)}
if(coverage**2>n*D*s2)throw Error('list fit Cauchy');total+=coverage;budget2+=s2}return [S,D,total,budget2]}
console.log(JSON.stringify({originalRows:n,nativeEdges:count,comparedDistinctScorePairs:n*(n-1)/2,pairsWithSomeSameColumnAndPrime:overlapPairs,allTrueAgreements:proofMatches,maxSinglePairOverlap:maxOverlap,bestPerTableFit:[fit(1,1),fit(1,2),fit(5,1),fit(8,3)]}));