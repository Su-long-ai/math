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
const lAdj=rows.map(()=>[]),rAdj=rows.map(()=>[]), buckets=new Map();let marks=0;
for(const E of rows)for(const F of rows){let e;for(const p of P){e=edge(E,F,p);if(e)break}if(!e||lAdj[E.t-1].length>=4||rAdj[F.t-1].length>=4)continue;
let a={...e,i:E.t-1,j:F.t-1,idx:e.ell*(bankLCM/e.N)};lAdj[a.i].push(a);rAdj[a.j].push(a);marks++;
let k=a.p+":"+a.ell%a.p;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(a);}
const audit={};for(const h of [2,3,4]){let walks=0,wild=0,exact=0,nontrivial=0,positiveSingleton=0;
for(let start=0;start<rows.length;start++){
 const step=(depth,v,hist,sum)=>{
 if(depth===2*h){if(v!==start)return;walks++;const counts=new Map(),partial=new Map();hist.forEach((a,k)=>{counts.set(a.p,1+(counts.get(a.p)||0));partial.set(a.p,(partial.get(a.p)||0)+(k%2?-1:1)*a.ell)});
 const w=[...partial].every(([p,x])=>mod(x,p)===0);if(w)wild++;
 const ex=mod(sum,bankLCM)===0;if(ex&&!w)throw Error("exclusive Sylow failed");
 if(ex){exact++;if(new Set(hist).size>h)nontrivial++;if([...counts.values()].includes(1))positiveSingleton++;}
 if(w){for(const [p] of counts){const last=hist.map(a=>a.p).lastIndexOf(p),sg=last%2?-1:1,prior=partial.get(p)-sg*hist[last].ell;
 if(!buckets.get(p+":"+mod(-sg*prior,p)).includes(hist[last]))throw Error("last not decoded")}}
 return;}let side=(depth%2?rAdj:lAdj)[v];for(const a of side){let dest=depth%2?a.i:a.j;if(depth===2*h-1&&dest!==start)continue;hist.push(a);step(depth+1,dest,hist,sum+(depth%2?-1:1)*a.idx);hist.pop();}
 };step(0,start,[],0);}
if(positiveSingleton||!exact||!walks)throw Error('bad');
audit[h]={walks,wild,exact,nontrivial};}
console.log(JSON.stringify({marks,sourceRows:rows.length,observedMaxWildMenu:Math.max(...[...buckets.values()].map(x=>x.length)),audit}));
