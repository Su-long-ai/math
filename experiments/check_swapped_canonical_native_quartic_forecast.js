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
// A true sorted fixture additionally verifies opposite-shore canonical product and the tower polynomial.
let tally={originalEdges:0,nativeFieldPairs:0,finiteQuadratics:0,dividingResultants:0},ex=null;
const det3=M=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
const nn=(a,p)=>(a%p+p)%p;
for(const {F,p} of edges){const [a,y,A,Y]=E.map(BigInt),[b,v,B,V]=F.map(BigInt),j=a-y,r=A-Y,k=b-v,s=B-V,Q=BigInt(p),g=a**3n-y**3n,c=BigInt(C);
 const t=g-b**3n+v**3n,core=c*(j-r)*(k-s)*(j*k-r*s), plus=core*k*s,minus=core*j*r,J=nn(plus,Q),M0=nn(minus,Q),cap=c*j*r*(j-r);
 if(t%Q||!J||!M0||plus*j*r!==minus*k*s)throw Error('wrong swapped scalar');tally.originalEdges++;
 // Early predictions are ordinary integer representatives, not the missing true plus/minus.
 const Pn=j*r*J,Pd=M0, aa=cap*j*Pd**2n,bb=-(M0*Pd**2n+cap*(j+r)*Pn*Pd),cc=cap*r*Pn**2n;
 if(nn(aa*k**4n+bb*k*k+cc,Q))throw Error('not a physical quartic hit');
 const red=w=>{w=w.slice();for(let z=w.length-1;z>=3;z--){w[z-1]+=3n*b*w[z];w[z-2]-=3n*b*b*w[z];w[z-3]+=g*w[z];}return w.slice(0,3);};
 const poly=red([cc,0n,bb,0n,aa]),dt=det3([poly,red([0n,...poly]),red([0n,0n,...poly])]);
 if(dt%Q)throw Error('early resultant misses the original prime');
 if(dt!==0n)tally.dividingResultants++;tally.nativeFieldPairs++;
 // Nonzero forecast roots may be supplied by quadratic equations too.
 const j2=nn(J*J,Q),m2=nn(M0*M0,Q);let catches=0;
 for(let x=1n;x<Q;x++)if(nn(x*x-j2,Q)===0n)for(let y0=1n;y0<Q;y0++)if(nn(y0*y0-m2,Q)===0n){
  const pp=j*r*x;if(nn(cap*j*y0*y0*k**4n-(y0**3n+cap*(j+r)*pp*y0)*k*k+cap*r*pp*pp,Q)===0n)catches++;}
 if(!catches)throw Error('quadratic root forecast lost hit');tally.finiteQuadratics+=catches;
 if(!ex)ex={E:E,F,p,u:String(J),v:String(M0),resultantDigits:String(dt).replace('-','').length};}
if(tally.dividingResultants!==edges.length)throw Error('fixture needs a genuine nonzero early guard for each');
const result={...tally,ex};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;