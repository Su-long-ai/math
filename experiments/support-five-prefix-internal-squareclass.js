/* True signed triples, original 5+3 words, and a same-squareclass divisor terminal. */
const req=(b,m)=>{if(!b)throw Error(m)},N=23,A=Array.from({length:N},(_,i)=>i+2);
function sf(x){if(!x)return 0;let y=Math.abs(x),d=x<0?-1:1;for(let p=2;p*p<=y;p++){let k=0;while(y%p===0){y/=p;k^=1}if(k)d*=p}return d*y}
const inc=(m,k)=>m.set(k,(m.get(k)??0)+1);
function run(kappa){
 const f=x=>x**3+kappa*x, known=new Map(),hS=new Map(),by=[new Map(),new Map()],offs=[0,0], witnesses=[null,null];
 const D=A.map(f);
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let a1=0;a1<N;a1++)for(let a2=a1+1;a2<N;a2++)for(let a3=a2+1;a3<N;a3++){
  if([a1,a2,a3].includes(a)||[a1,a2,a3].includes(b))continue;
  const s=-(D[a]+D[b]-D[a1]-D[a2]-D[a3]);
  if(!known.has(s))known.set(s,[]);
  known.get(s).push([A[a],A[b],A[a1],A[a2],A[a3]]);
 }
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=0;c<N;c++){
  if(c===a||c===b)continue;
  const x=A[a],y=A[b],z=A[c],s=f(x)+f(y)-f(z),h=x+y-z,g=f(x)+f(y),P=(x+y)*(y-z)*(x-z);
  req(f(h)-s===3*P&&g-s===f(z)&&g&&P,'real signed triple identities');
  inc(hS,s);
  for(let i=0;i<2;i++){
   const V=i?P:g,d=sf(V),H=i?f(h):f(z),a0=Math.sqrt(V/d);
   req(Number.isInteger(a0),'actual class square partner');
   const key=s+':'+d,r={x,y,z,s,h,H,V,d,a0};if(!by[i].has(key))by[i].set(key,[]);
   for(const t of by[i].get(key))if(H!==t.H){
    const c0=i?3:1;
    req(H-t.H===c0*d*(a0-t.a0)*(a0+t.a0),'same-score same-class terminal');
    const U=(H-t.H)/(c0*d*(a0+t.a0)),Z=a0+t.a0;
    req((U+Z)/2===a0&&(Z-U)/2===t.a0,'recover both score/class square factors');
    offs[i]+=2;
    if(!witnesses[i]){
     const yy=(known.get(s)??[]).find(B=>new Set([...B,x,y,z]).size===8&&new Set([...B,t.x,t.y,t.z]).size===8);
     if(yy)witnesses[i]={type:i? 'raw-product':'cubic-score',known5:yy,first:r,second:t};
    }
   }
   by[i].get(key).push(r);
  }
 }
 req(witnesses.every(Boolean),'physical same known5 witnesses exist for both terminals');
 let T=0,mass=[0,0],rowMax=[0,0];
 for(const [s,R] of known){const U=hS.get(s)??0;T+=R.length*U;
  for(const Y of R){
   const buckets=[new Map(),new Map()];
   // Literal forecasts dependent on the unchanged known five roots.
   const menus=[[sf(f(Y[0])+f(Y[1])),1],[1,sf((Y[0]+Y[1])*(Y[0]-Y[2])*(Y[1]-Y[2]))]];
   for(let i=0;i<2;i++)for(const d of new Set(menus[i])){
    let m=0;for(const r of by[i].get(s+':'+d)??[])if(new Set([...Y,r.x,r.y,r.z]).size===8){m++;inc(buckets[i],r.H);}
    mass[i]+=m;
   }
   for(let i=0;i<2;i++)for(const v of buckets[i].values())rowMax[i]=Math.max(rowMax[i],v);
  }
 }
 return {kappa,N,T,off:offs,maskedForecastHits:mass,perRealReadoutMaximum:rowMax,witnesses};
}
for(const k of [0,5])console.log(JSON.stringify(run(k)));