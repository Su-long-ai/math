// A genuine rainbow 2x2 from actual fixed-score nonpure polynomial rows.
const ps=[41n,43n,47n,53n], N=350;
const abs=z=>z<0n?-z:z;
const gcd=(x,y)=>y?gcd(y,x%y):abs(x);
const mod=(x,p)=>(x%p+p)%p;
const f=x=>x**3n-111n*x;
const R=i=>{const z=BigInt(i),x=140n*z*z+118n*z+17n,y=140n*z*z+108n*z+17n,X=70n*z*z+59n*z+10n,Y=70n*z*z+19n*z-10n,G=f(x)-f(y);let C=G-f(X)+f(Y);if(C!==220n)throw Error("false level");return {i,C,G,j:x-y,r:X-Y,raw:[x,y,X,Y]};};
const rows=Array.from({length:N},(_,i)=>R(i+1)), adj=rows.map(()=>new Map());
const residue=(z,p)=>{const u=mod(z,p);return u*2n>p?p-u:u};
function E(a,b){
 const t=a.G-b.G, det=a.j*b.j-a.r*b.r;
 const I=a.C*(a.j-a.r)*b.j*b.r*(b.j-b.r)*det;
 if(!t||!I)return null;
 const p=ps.find(p=>t%p===0n&&I%p!==0n&&[...a.raw,...b.raw].every(x=>residue(x,p)!==0n)&&new Set([...a.raw,...b.raw].map(x=>residue(x,p))).size===8);
 return p?{p,t,I,det}:null;
}
for(let i=0;i<N;i++)for(let j=0;j<N;j++){const e=E(rows[i],rows[j]);if(e)adj[i].set(j,e);}
const frac=(a,b)=>{const d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d]};
const val=(z,p)=>{let c=0;for(;z%p===0n;z/=p)c++;return c};
let witness;
for(let i=0;i<N&&!witness;i++)for(let j=i+1;j<N&&!witness;j++){
 if(rows[i].j*rows[j].r===rows[i].r*rows[j].j)continue;
 const common=[...adj[i].keys()].filter(k=>adj[j].has(k));
 for(let a=0;a<common.length&&!witness;a++)for(let b=a+1;b<common.length&&!witness;b++){
  const k=common[a],l=common[b], actual=[i,j,k,l].map(n=>rows[n]), V=actual.flatMap(e=>e.raw);
  if(new Set(V).size!==16)continue;
  const es=[adj[i].get(k),adj[i].get(l),adj[j].get(k),adj[j].get(l)];
  if(new Set(es.map(e=>e.p)).size!==4)continue;
  if(es.some((e,i)=>es.some((f,j)=>(i!==j&&f.t%e.p===0n)||f.I%e.p===0n)))continue;
  const L=frac(es[0].t*es[3].t,es[1].t*es[2].t);
  const K=frac(es[0].det*es[3].det,es[1].det*es[2].det);
  const I=frac(es[0].I*es[3].I,es[1].I*es[2].I);
  if(K[0]!==I[0]||K[1]!==I[1]||abs(K[0])===abs(K[1]))throw Error("false determinant");
  const m=11n, JL=es.map(e=>frac(e.I,e.t**m));
  for(let i=0;i<4;i++){
    const e=es[i], p=e.p;
    if(val(L[0],p)-val(L[1],p)!==([0,3].includes(i)?1:-1)*val(e.t,p)||val(K[0],p)!==0||val(K[1],p)!==0)throw Error("false private valuation");
    if(val(JL[i][1],p)!==Number(m)*val(e.t,p))throw Error("actual name lost from J");
  }
  witness={params:actual.map(e=>e.i),primes:es.map(e=>String(e.p)),lag:L.map(String),det:K.map(String)};
 }
}
if(!witness)throw Error("no genuine strongly rainbow 2x2");
console.log(witness);
