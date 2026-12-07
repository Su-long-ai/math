// Original two ports only: exact grouped variances, common old score and bounded independence.
const P=[41,43,47,53,59,61,67,71,73,79,83,89,97,101,29], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:420},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const log={};for(let p of P){for(let g=2;g<p;g++){let a=new Map,x=1;for(let i=0;!a.has(x);i++,x=x*g%p)a.set(x,i);if(a.size===p-1){log[p]=a;break}}}
const lcm=a=>a.reduce((x,y)=>x/gcd(x,y)*y,1),L=1,Tm=1;
function edge(E,F,p){let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,D=vmod((g-c)*(h-d),p),N=(g*h-c*d)*(f(x)-f(u)-f(X)+f(U)),
 B=C*(j*k-r*s),den=(j-r)*(k-s),I=B*den*k*s;
 let rr=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));if(!D||!vmod(I*N,p)||new Set(rr).size!==8||rr.includes(0))return;
 let h0=vmod(N,p)*inv(D,p)%p,H=vmod(B,p)*inv(vmod(den,p),p)%p;
 return {p,F:F.t,h:h0,b:log[p].get(vmod(I,p))}}

const oldQ=29,bank=P.filter(p=>p!==oldQ);
let best,score=0,total=0;for(let E of rows){let S=[];for(let F of rows){let y=edge(E,F,oldQ);if(!y)continue;for(let p of bank){let e=edge(E,F,p);if(e){S.push({...e,t:y.h/oldQ+y.b/(oldQ-1),w:1+(F.t%3)});break}}}
total+=S.length;let rank=new Set(S.map(x=>x.p)).size,sc=1000*rank+S.length;if(sc>score){best=S;score=sc}}
const G=new Map;for(let e of best){if(!G.has(e.p))G.set(e.p,[]);G.get(e.p).push(e)}
if(G.size<2||best.length<3)throw Error('inadequate actual joint star');
let variance=0,expvar=0,thinvar=0,old=[0,0],maxdiff=0,localGroups=0;
for(const [p,row] of G){let g=new Map;
for(let e of row){let z=[e.w*Math.cos(2*Math.PI*e.t),e.w*Math.sin(2*Math.PI*e.t)],k=e.h+','+e.b;
let s=g.get(k)||[0,0,0];s[0]+=z[0];s[1]+=z[1];s[2]=Math.max(s[2],e.w);g.set(k,s);old[0]+=z[0];old[1]+=z[1]}
let v=[...g.values()].reduce((r,[x,y])=>r+x*x+y*y,0);variance+=v;localGroups+=g.size;
thinvar+=[...g.values()].reduce((r,[x,y,w])=>r+w*w,0);
let q=0;for(let a=0;a<p;a++)for(let b=0;b<p-1;b++){let x=0,y=0;for(let e of row){let t=2*Math.PI*(e.t+a*e.h/p+b*e.b/(p-1));x+=e.w*Math.cos(t);y+=e.w*Math.sin(t)}q+=(x*x+y*y)/(p*(p-1))}expvar+=q;maxdiff=Math.max(maxdiff,Math.abs(q-v))}
if(maxdiff>1e-8||Math.hypot(...old)**2>best.length*variance+1e-8)throw Error('grouped old variance');
let m=17,seen=new Set(),points=[1,4,6,9];for(let i=0;i<m**4;i++){let j=i,c=[];for(let t=0;t<4;t++){c.push(j%m);j=Math.floor(j/m)}const key=points.map(x=>c.reduceRight((v,a)=>(v*x+a)%m,0)).join(',');seen.add(key)}
if(seen.size!==m**4)throw Error('bounded independence');
console.log(JSON.stringify({oldQ,originalRows:rows.length,coveredTrueEdges:total,oneActualStar:best.length,assignedPrimeCount:G.size,localGroups,oldFirstHarmonicNorm:Math.hypot(...old),exactGroupedVariance:variance,bruteTwoPortHaarVariance:expvar,maximumLocalError:maxdiff,singletonRepresentativesVariance:thinvar,fourPointVandermonde:seen.size,note:'small finite genuine old prime; not an old high-order or diffuse asymptotic example'}));
