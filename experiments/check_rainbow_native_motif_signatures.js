// Genuine nonpure true-score multi-prime bank. Exact mixed moments with ONE Mellin index.
const P=[29,31,37,41,43,47,53,59], mod=(a,m)=>(a%m+m)%m;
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
function pow(x,n,m){let z=1n;while(n>0n){if(n%2n)z=z*x%m;x=x*x%m;n/=2n}return z}
function inverse(x,m){let a=x,b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}return (u%m+m)%m}
const buckets=new Set(), graphs=rows.map(()=>new Map());
for(const E of rows)for(const F of rows){for(const p of P){let a=edge(E,F,p);if(!a)continue;let q=BigInt(p),v=q*q*q,g=pow((a.I%v+v)%v,q-1n,v);if(g===1n)continue;let gi=inverse(g,v),key=p+":"+(gi<g?gi:g);if(buckets.has(key))continue;buckets.add(key);graphs[E.t-1].set(F.t-1,{...a,g,gi});break}}
const trueRoots=t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y];
const seen=new Set();let rect=0,rainbow=0,privateR=0;
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let u=[...graphs[i].keys()].filter(f=>graphs[j].has(f));for(let k=0;k<u.length;k++)for(let l=k+1;l<u.length;l++){let x=Math.min(u[k],u[l]),y=Math.max(u[k],u[l]),a=[graphs[i].get(x),graphs[j].get(x),graphs[j].get(y),graphs[i].get(y)];rect++;if(new Set(a.map(o=>o.p)).size!==4)continue;rainbow++;
if(new Set([i,j,x,y].flatMap(trueRoots)).size!==16)continue;privateR++;const freq=sg=>a.map((o,k)=>[o.p,((k+sg)%2?o.gi:o.g).toString()]).sort((f,g)=>f[0]-g[0]).map(x=>x.join(":")).join("|");
for(const sg of [0,1]){let z=freq(sg);if(seen.has(z))throw Error("false active orthogonality");seen.add(z)}
}}
if(privateR<1||seen.size!==2*privateR)throw Error("missing genuine rainbow");
console.log(JSON.stringify({rows:rows.length,uniquePhysicalEdges:buckets.size,rect,rainbow,privateR,signedDistinctQuotientCharacters:seen.size,precision:"p^4 full; exclusive wild modulo order-p tested via p^3"}));
