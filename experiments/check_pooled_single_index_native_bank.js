// Genuine nonpure true-score multi-prime bank. Exact mixed moments with ONE Mellin index.
const P=[41,43,47], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:160},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const logs={};for(const p of P){let m=p*p,N=p*(p-1);for(let g=2;g<m;g++){if(g%p===0)continue;const a=new Map();let x=1;for(let i=0;i<N&&!a.has(x);i++,x=x*g%m)a.set(x,i);if(a.size===N){logs[p]={a,N};break}}}
const bankLCM=P.map(p=>logs[p].N).reduce((a,b)=>a/gcd(a,b)*b,1);
function edge(E,F,p){
 let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,A=g-c,B=h-d,N=g*h-c*d, newC=f(x)-f(u)-f(X)+f(U), D= vmod(A*B,p);
 let I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
 let bases=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));
 if(new Set(bases).size!==8||bases.includes(0)||!D||!vmod(I,p)||!vmod(newC*N,p))return;
 let port=mod(vmod(newC*N,p)*inv(D,p),p), ell=logs[p].a.get(vmod(I,p*p));
 if(ell%p===0)return; // nontrivial on the exclusive p-Sylow.
 return {p,F:F.t,t:G-F.G,I,port,ell,N:logs[p].N};
}
let E,es;for(const e of rows){let used=new Set(), A=[];for(const p of P){let subset=[];for(const F of rows){const a=edge(e,F,p);if(!a||used.has(a.F)||subset.some(b=>b.I===a.I))continue;used.add(a.F);subset.push(a);if(subset.length===3)break}A.push(...subset)}if(P.every(p=>A.filter(v=>v.p===p).length>=2)){E=e;es=A;break}}
if(!es)throw Error("no actual three-prime star");
const terms=es.map((e,i)=>({...e,w:1+i%4,idx:mod(e.ell*(bankLCM/e.N),bankLCM)}));
let singleton2=0,singleton4=0,pairs4=0,mixedOK=0;
const modEq=v=>mod(v,bankLCM)===0;
let diagonal=0;for(const a of terms)for(const b of terms){if(a.p!==b.p){singleton2++;if(modEq(a.idx-b.idx))throw Error("singleton in pooled L2")};if(modEq(a.idx-b.idx)){if(a!==b)throw Error("local shallow fixture aliases distinct scalar");diagonal+=a.w*b.w}}
for(const a of terms)for(const b of terms)for(const c of terms)for(const d of terms){
 const tr=[a,b,c,d],counts=P.map(p=>tr.filter(s=>s.p===p).length),live=modEq(a.idx+b.idx-c.idx-d.idx);
 if(counts.includes(1)){singleton4++;if(live)throw Error("singleton in pooled L4")}
 if(counts.filter(x=>x===2).length===2){pairs4++;if(live)mixedOK++}
}
if(diagonal!==terms.reduce((s,v)=>s+v.w*v.w,0)||!mixedOK)throw Error("bad pooled moments");
console.log(JSON.stringify({source:E.t,pCount:P.length,physicalTargets:terms.length,bankLCM,diagonal,singleton2,singleton4,pairs4,mixedOK,note:"real old C=220; shallow p^2 only, not the asymptotic height lemma"}));
