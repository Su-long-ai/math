"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
function mahler(h,t){return [9n*t**4n,9n*h*t**3n-h**4n,9n*t**4n-3n*h**3n*t]}
function arm(r,h,t){
 const [v,y,u]=mahler(h,t), p=r-y,q=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
 return {raw:[r,v,y,u],s:p*H-q*K,N:q*H-p*K};
}
const F=arm(1n,2n,20n);
assert(F.s===4097n&&F.N===895380965287487520n,"actual fixed opposite shore");
function N(t){return 3n*t*(729n*t**10n-1620n*t**7n-81n*t**6n+486n*t**4n-126n*t**3n-51n*t-241n)}
const prime=q=>{if(q<2n)return false;for(let i=2n;i*i<=q;i++)if(q%i===0n)return false;return true};
const k=1680n,A=[],ts=[];
for(let t=k;t<2n*k;t++){
 const E=arm(16n,1n,t);
 assert(E.s===F.s&&E.N===N(t)&&new Set([...E.raw,...F.raw]).size===8&&[...E.raw,...F.raw].every(x=>x>0n),
  "same actual s and five raw roots, positive signed private octet");
 A.push(...E.raw);ts.push(t);
}
const dict=[...new Set([...A,...F.raw])];let contacts=0,actp=0,max=0,ordinary=0;
for(let p=23n;p<=199n;p++)if(prime(p)&&F.s*F.N%p!==0n){
 const Ys=[];
 for(let t=0n;t<p;t++)if(mod(F.N-2n*N(t),p)===0n)Ys.push(t);
 assert(Ys.length<=11,"count roots of a degree eleven polynomial with good leading coefficient");
 let ct=0;
 for(const t of ts)if(Ys.includes(t%p)){
  assert(mod(F.N-2n*arm(16n,1n,t).N,p)===0n,"true same fixed multiplier literal integer");
  assert(arm(16n,1n,t).N%p!==0n,"ordinary live p");
  ct++;ordinary++;
 }
 if(ct)actp++;
 contacts+=ct;max=Math.max(max,ct);
 assert(ct<=11*(1+Math.floor(ts.length/Number(p))),"bounded actual t per prime");
 const bucket=new Map();
 for(const x of dict){const v=mod(x,p);bucket.set(v,(bucket.get(v)??0)+1)}
 for(const val of bucket.values())assert(val<=13*(1+Math.floor(ts.length/Number(p)))+5,"actual whole-A Mahler residue bound");
}
assert(actp>0&&contacts>0,"literal nontrivial ordinary prime contacts");
console.log("true original same-five target count",ts.length,"ordinary marked pairs",ordinary,"distinct medium primes",actp,"largest fixed prime fibre",max);
