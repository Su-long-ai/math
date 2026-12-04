
/* Actual integer middle-score-digit comb; these moments are
 * modulo p^3, emphatically not exact integer cubic collisions. */
function prime(n){for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>1;}
function pow(a,b,p){let h=1;const m=x=>((x%p)+p)%p;for(a=m(a);b;b>>=1,a=m(a*a))if(b&1)h=m(h*a);return h;}
const assert=(x,msg)=>{if(!x)throw Error(msg||"test");};
for(const [p,k] of [[101,0],[103,-1]]){
 const m=(x,q=p)=>((x%q)+q)%q,f=x=>x**3+k*x,sg=x=>Math.min(m(x),m(-x)),
   seen=new Set(),A=[];
 for(let r=1;r<p;r++){
  const d=m(3*r*r+k),j=m(f(r)),tag=sg(j);
  if(!d||!j||!m(6*r)||seen.has(tag))continue;
  seen.add(tag);
  const t=m(((j-f(r))/p)*pow(d,p-2,p)),x=r+p*t;
  assert(x>=1&&x<p*p&&m(f(x),p*p)===j,"true middle score digit");
  A.push(x);
 }
 const n=A.length,P=p**3,B=A.map(x=>m(f(x),P)),
  pairs=[];for(const x of B)for(const y of B)pairs.push(m(x+y,P));
 assert(new Set(A.map(sg)).size===n&&new Set(A.map(x=>sg(f(x)))).size===n);
 const H=new Map;
 for(const a of pairs)for(const b of pairs){const q=m(a+b,P);H.set(q,(H.get(q)||0)+1);}
 const moment=[...H.values()].reduce((s,x)=>s+BigInt(x)*BigInt(x),0n);
 assert(H.size<=4*p*p&&moment*BigInt(4*p*p)>=BigInt(n)**8n);
 const sameMid=[];
 for(let q=83;q<=149;q++)if(prime(q)){
  let h=new Map();
  for(const x of A){const d=Math.floor(m(f(x),q*q)/q);h.set(d,(h.get(d)||0)+1);}
  let energy=[...h.values()].reduce((s,x)=>s+x*x,0);
  assert(q!==p||energy===n*n);
  sameMid.push([q,energy]);
 }
 const top=Array.from({length:p},()=>[]);let worstSquare=0;
 for(const x0 of A){
  const r=m(x0),local=new Map();
  for(let t=0;t<p;t++){
   const x=r+p*t,j=Math.floor(m(f(x),P)/(p*p));
   if(!local.has(j))local.set(j,[x,0]);
   local.get(j)[1]++;
  }
  const sq=[...local.values()].reduce((a,b)=>a+b[1]*b[1],0);
  assert(sq<=7*p,"actual top-cell linear difference bound");
  worstSquare=Math.max(worstSquare,sq);
  for(const [j,[x]] of local)top[j].push(x);
 }
 const best=top.reduce((a,b)=>a.length>=b.length?a:b),K=best.length,bestPairs=[];
 for(const x of best)for(const y of best)bestPairs.push(m(f(x)+f(y),P));
 const Th=new Map;
 for(const x of bestPairs)for(const y of bestPairs){const z=m(x+y,P);Th.set(z,(Th.get(z)||0)+1);}
 const topMoment=[...Th.values()].reduce((a,b)=>a+BigInt(b)*BigInt(b),0n);
 assert(K>=n/7&&Th.size<=4*p*p&&topMoment*BigInt(4*p*p)>=BigInt(K)**8n);
 console.log(JSON.stringify({p,k,n,sumset:H.size,moment:String(moment),topN:K,topSumset:Th.size,topMoment:String(topMoment),worstSquare,midDigitMaxOther:Math.max(...sameMid.filter(x=>x[0]!==p).map(x=>x[1])),sameMid}));
}
