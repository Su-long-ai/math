// Accompanying arithmetic/spectral fixture; finite checks are not the asymptotic estimate.
const primes=[5,7,11,13,17,19,23,29,31,37,41,43,47],mod=(x,p)=>((x%p)+p)%p;
function pow(x,e,p){let v=1;for(x=mod(x,p);e;e>>=1,x=x*x%p)if(e&1)v=v*x%p;return v;}
const f=x=>x*x*x;
function read(E,F,p,i,l){let [a,y,A,Y]=E,[b,v,B,V]=F;
 const T=[[a,y,b,v],[a,b,y,v]],D=[[A,Y,B,V],[A,B,Y,V]];
 const nums=(z,u)=>{const [x,y,b,v]=T[z],[X,Y,B,V]=D[u],j=x-y,r=X-Y,k=b-v,s=B-V,C=f(x)-f(y)-f(X)+f(Y),m=j*k-r*s;
 return [mod(C,p)*mod(m,p)%p,mod(j-r,p)*mod(k-s,p)%p,mod(k,p)*mod(s,p)%p];};
 const [n,d,t]=nums(i,l),[nn,dd]=nums(1-i,1-l);
 if(!n||!d||!t||!nn||!dd)return null;return [nn*pow(dd,p-2,p)%p,n*d%p*t%p];}
const scores=new Map(),cap=65;for(let a=1;a<=cap;a++)for(let y=1;y<=cap;y++)if(a!==y){let G=f(a)-f(y);if(!scores.has(G))scores.set(G,[]);scores.get(G).push([a,y]);}
let best=null;
for(const C of [6,19,26,36,56,63,72,90,91,117,126,133,189,252,504,728,1512,2772]){
 let rows=[];for(const [G,es] of scores)if(scores.has(G-C))for(const x of es)for(const z of scores.get(G-C))if(new Set([...x,...z]).size===4)rows.push([...x,...z]);
 for(const E of rows){let bs=new Map(), seen=new Set();for(const F of rows){if(new Set([...E,...F]).size!==8)continue;let t=f(E[0])-f(E[1])-f(F[0])+f(F[1]);if(!t)continue;
   const ps=primes.filter(p=>t%p===0&&read(E,F,p,0,0));const qs=primes.filter(q=>t%q===0&&read(E,F,q,1,0));
   const cand=ps.filter(p=>qs.some(q=>q!==p)).sort((x,y)=>(bs.get(x)?.length??0)-(bs.get(y)?.length??0)||y-x);
   if(!cand.length)continue;const p=cand[0],q=qs.find(q=>q!==p),[h,i]=read(E,F,p,0,0),[l,m]=read(E,F,q,1,0),key=[p,h,i].join();if(seen.has(key))continue;
   seen.add(key);if(!bs.has(p))bs.set(p,[]);bs.get(p).push({p,q,h,i,l,m,F});}
  let edges=[...bs.values()].flat(), b2=[...bs.values()].filter(b=>b.length>1).length,score=Math.min(bs.size,10)*100+Math.min(b2,10)*5+Math.min(edges.length,30);
  if(!best||score>best.score)best={E,C,bs,edges,score};}}
const {E,C,bs,edges}=best;if(bs.size<4||edges.length<=bs.size)throw Error('no genuinely pooled fixture '+JSON.stringify({E,C,n:edges.length,p:bs.size}));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],conj=a=>[a[0],-a[1]],sc=(s,a)=>a.map(x=>s*x),sq=a=>a[0]**2+a[1]**2,unit=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
let pos=0,d2=0;const ms=[];
for(const [p,rows] of bs){
 const gen=Array.from({length:p-2},(_,i)=>i+2).find(g=>new Set(Array.from({length:p-1},(_,t)=>pow(g,t,p))).size===p-1);
 const logs=new Map(Array.from({length:p-1},(_,t)=>[pow(gen,t,p),t]));
 const data=rows.map(({q,l,m,h,i})=>{const w=[1,.75,.5][pos++%3],z=sc((pow(m,(q-1)/2,q)===1?1:-1)*w,unit(l/q));d2+=w*w;return {w,z,h,v:logs.get(i)};});
 const vs=[],all=[];for(let a=0;a<p;a++)for(let t=0;t<p-1;t++){let z=[0,0];for(const e of data)z=add(z,mul(e.z,unit(a*e.h/p+t*e.v/(p-1))));all.push(z);if(a&&t)vs.push(z);}
 const diag=data.reduce((s,e)=>s+e.w**2,0), full=all.reduce((s,z)=>s+sq(z),0)/all.length;if(Math.abs(full-diag)>1e-9)throw Error('native joint-label failure');
 const mu=sc(1/vs.length,vs.reduce(add,[0,0]));let var0=0,c2=[0,0],m4=0;
 for(const z of vs){const u=add(z,sc(-1,mu));var0+=sq(u);m4+=sq(u)**2;c2=add(c2,mul(u,u));}
 ms.push([sc(1/vs.length,c2),m4/vs.length,var0/vs.length]);}
const totalVar=ms.reduce((v,m)=>v+m[2],0);let fourth=ms.reduce((v,m)=>v+m[1],0);
for(let i=0;i<ms.length;i++)for(let j=0;j<i;j++)fourth+=4*ms[i][2]*ms[j][2]+2*mul(ms[i][0],conj(ms[j][0]))[0];
if(totalVar<.5*d2||fourth>5*d2*d2)throw Error('fixture no longer calibrates pooled reference');
const p0=7, hash=new Set();for(let a=0;a<p0;a++)for(let b=0;b<p0;b++)for(let c=0;c<p0;c++)for(let d=0;d<p0;d++)hash.add([0,1,3,5].map(x=>mod(((d*x+c)*x+b)*x+a,p0)).join());
if(hash.size!==p0**4)throw Error('four-node projection is not bijective');
const stats={source:E,level:C,actualEdges:edges.length,nativeBuckets:bs.size,maxBucket:Math.max(...[...bs.values()].map(v=>v.length)),physicalDiagonal:d2,allActiveCenteredVariance:totalVar,allActiveCenteredFourth:fourth,fourPointOutputTables:hash.size,firstEdge:edges[0]};
if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;