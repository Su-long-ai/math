// Genuine nonpure true-score multi-prime bank. Exact mixed moments with ONE Mellin index.
const P=[53,59,61,67,71,73,79,83,89,97,101,103], mod=(a,m)=>(a%m+m)%m;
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
for(const E of rows)for(const F of rows){for(const p of P){let a=edge(E,F,p);if(!a)continue;let q=BigInt(p),v=q*q*q,g=pow((a.I%v+v)%v,q-1n,v);if(g===1n)continue;let gi=inverse(g,v),key=p+":"+(gi<g?gi:g);buckets.add(key);graphs[E.t-1].set(F.t-1,{...a,g,gi});break}}
const trueRoots=t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y];
const trueP=(a,b)=>rows[a].j*rows[b].j-rows[a].r*rows[b].r;
function slope(a,p,source=true){let A=source?rows[a].j:rows[a].r,B=source?rows[a].r:rows[a].j;if(!vmod(B,p))return null;return vmod(A,p)*inv(vmod(B,p),p)%p}
let clusters=new Map();
let privateR=0,allRegular=0,examples=0,traces=0,finiteAliases=0,maxFibre=0,mx=0;
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){let vv=[...graphs[i].keys()].filter(f=>graphs[j].has(f));for(let m=0;m<vv.length;m++)for(let n=m+1;n<vv.length;n++){let x=vv[m],y=vv[n],qs=[graphs[i].get(x).p,graphs[i].get(y).p,graphs[j].get(x).p,graphs[j].get(y).p];if(new Set(qs).size!==4)continue;
let slots=[i,j,x,y].flatMap(t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y]);if(new Set(slots).size!==16)continue;privateR++;
const what=(b,p)=>{let bot=vmod(trueP(i,x)*trueP(b,y),p);if(!bot)return null;return vmod(trueP(i,y)*trueP(b,x),p)*inv(bot,p)%p;};
if(qs.some(p=>[i,j].some(t=>slope(t,p)===null)||[x,y].some(t=>slope(t,p,false)===null)||slope(x,p,false)===slope(y,p,false)||slope(i,p)===slope(j,p)||[trueP(i,x),trueP(i,y),trueP(j,x),trueP(j,y)].some(t=>vmod(t,p)===0)))continue;
allRegular++;let key=[i,x,y].join(":");if(!clusters.has(key))clusters.set(key,{p:qs[0],q:qs[1],rr:[]});clusters.get(key).rr.push(j);
let fibre=0;for(let b=0;b<rows.length;b++){let z=qs.slice(0,2).every(p=>slope(b,p)!==null&&what(b,p)===what(j,p)),t=qs.slice(0,2).every(p=>slope(b,p)!==null&&slope(b,p)===slope(j,p));
if(z!==t)throw Error('two early prime comparison misread');traces++;if(z){fibre++;if(rows[b].j*rows[j].r!==rows[j].j*rows[b].r)finiteAliases++}}
maxFibre=Math.max(maxFibre,fibre);
const ord=(z,p)=>{let x=1;for(let k=1;k<p;k++){x=x*z%p;if(x===1)return k}throw Error('nonunit')};let mm=Math.min(...qs.map(p=>ord(what(j,p),p)));mx=Math.max(mx,mm);examples++;
}}

const val=(r,p)=>slope(r,p),rowsets=new Map();
for(const p of P){let g=new Map();for(let r=0;r<rows.length;r++){let a=val(r,p);if(a===null)continue;if(!g.has(a))g.set(a,[]);g.get(a).push(r)}rowsets.set(p,g);}
let testRows=0,sourceAgg=0,pairBaseline=0,covSum=0,signChecked=0;
for(const {p,q,rr} of clusters.values()){
 const pool=rr;const d=pool.length;if(d<3)continue;
 let same=0,ind=0;
 for(const B of pool){const c1=rowsets.get(p).get(val(B,p)),c2=rowsets.get(q).get(val(B,q));same+=c1.filter(k=>c2.includes(k)).length/(c1.length*c2.length*d);
 for(const B2 of pool){const c3=rowsets.get(q).get(val(B2,q));ind+=c1.filter(k=>c3.includes(k)).length/(c1.length*c3.length*d*d);}}
 let avg=0;for(let seed=0;seed<256;seed++){let xx=0,yy=0,xy=0;
 const sg=r=>{let z=seed&(r+1),b=0;while(z){z&=z-1;b^=1}return b?-1:1};
 for(const B of pool){
 const c1=rowsets.get(p).get(val(B,p)),c2=rowsets.get(q).get(val(B,q)),v=c1.reduce((z,a)=>z+sg(a),0)/c1.length,w=c2.reduce((z,a)=>z+sg(a),0)/c2.length;xx+=v/d;yy+=w/d;xy+=v*w/d;}
 avg+= (xy-xx*yy)/256;
 }
 if(Math.abs(avg-(same-ind))>1e-9)throw Error('wrong Walsh decoder covariance');
 testRows+=d;sourceAgg+=same;pairBaseline+=ind;covSum+=avg;signChecked+=256;
}
if(!signChecked)throw Error("no true prefix");
console.log(JSON.stringify({testRows,allPhysicalPrefixes:clusters.size,testedRichPrefixes:signChecked/256,signChecked,totalSame:sourceAgg,totalReference:pairBaseline,exactCovariance:covSum,note:"Sparse finite prefixes can be singletons: no asymptotic lower is inferred"}));
