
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
  if(!d||!j||seen.has(tag))continue;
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
 console.log(JSON.stringify({p,k,n,sumset:H.size,moment:String(moment),midDigitMaxOther:Math.max(...sameMid.filter(x=>x[0]!==p).map(x=>x[1])),sameMid}));
}
