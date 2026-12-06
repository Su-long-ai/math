"use strict";
const assert=(ok,m)=>{if(!ok)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
const prime=p=>{if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true};
const pow=(x,n,p)=>{let z=1n;for(x=mod(x,p);n>0n;n>>=1n,x=x*x%p)if(n&1n)z=z*x%p;return z};
const inv=(x,p)=>{assert(mod(x,p)!==0n,"division only by units");return pow(x,p-2n,p)};
function arm(r,k,t){
 const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
 return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
const ev=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
const E=[],F=[];
for(let t=113n;t<133n;t++)E.push(arm(16n,1n,t));
for(let t=187n;t<206n;t++)F.push(arm(1n,2n,t));
const ps=[];
for(let p=7n;p<=97n;p++)if(prime(p))ps.push(p);
let states=0, roots=0, lift=0, fields=0, physical=0, completeness=0;
const ts=[1439n,1453n,1667n,2131n],Tcnt=new Map(ts.map(t=>[t,[0,0]]));
for(const e of E)for(const f of F){
 const x=e.N,y=f.N,s=e.s;
 assert(s===4097n&&s===f.s&&new Set([...e.raw,...f.raw]).size===8&&x!==y,
  "original physical private roots and exact score");
 physical++;
 const marks=new Map(ts.map(t=>[t,[]]));
 for(const p of ps)if(s*(x-y)*x*y*(x*x-s*s)*(y*y-s*s)%p){
  const X=mod(x*inv(s,p),p),Y=mod(y*inv(s,p),p);
  const fx=mod(X**3n-X,p),fy=mod(Y**3n-Y,p);
  const wx=pow(fx,(p-1n)/2n,p),wy=pow(fy,(p-1n)/2n,p);
  const R=[];
  for(let z=0n;z<p;z++)if(ev(x,y,s,z)%p===0n)R.push(z);
  assert(R.length===(wx===wy?2:0),"2 simple roots iff genuine two quadratic signs coincide");
  states++;
  if(wx!==wy)continue;
  const d=wx===1n?1n:Array.from({length:Number(p)},(_,i)=>BigInt(i)).find(v=>pow(v,(p-1n)/2n,p)===p-1n);
  const xx=Array.from({length:Number(p)},(_,i)=>BigInt(i)).find(v=>mod(d*v*v-fx,p)===0n);
  const yy=Array.from({length:Number(p)},(_,i)=>BigInt(i)).find(v=>mod(d*v*v-fy,p)===0n);
  const M=(delta)=>mod(d*(xx+delta*yy)**2n * inv((X-Y)**2n,p)-X-Y,p);
  assert(M(1n)!==M(-1n)&&R.includes(M(1n))&&R.includes(M(-1n)),"literal actual CM sum/difference on same twist");
  fields++;
  for(const z of R){
   const count=new Set();
   for(let k=0n;k<p;k++){
    const v=ev(x,y,s,z+k*p);assert(v%p===0n,"lift of the actual initial root");count.add(mod(v/p,p));lift++;
   }
   assert(count.size===Number(p)&&count.has(0n),"every p-adic digit exactly once; p-1 valuation-one");
   roots++;
  }
  for(const t of ts){
   const v=ev(x,y,s,t);
   if(v%p===0n&&v%(p*p)!==0n)marks.get(t).push(p);
  }
 }
 for(const t of ts){
  const A=(s*t-x)**2n,C=s*s*(t*x+s)**2n;
  const B=ev(x,1n,s,t)-A-C,delta=16n*t*(t*t-1n)*s**3n*x*(x*x-s*s);
  assert(B*B-4n*A*C===delta&&4n*A*ev(x,y,s,t)===(2n*A*y+B)**2n-delta,"exact y-discriminant and Pell completion");
  completeness++;
  const a=marks.get(t);Tcnt.get(t)[0]+=a.length;
  if(a.length>=3){
   const Q=a[0]*a[1]*a[2],K=ev(x,y,s,t);
   assert(K%Q===0n&&a.slice(0,3).every(p=>K%(p*p)!==0n),"actual same integer 3-prime valuation-one packet");
   Tcnt.get(t)[1]++;
  }
 }
}
assert(fields>10&&lift>100&&[...Tcnt.values()].some(a=>a[1]>=3),"nonvacuous physical same-translation packets");
console.log("physical original octets",physical,"finite local states",states,"true curve twist contacts",fields,
 "simple finite roots",roots,"actual p² lift digits",lift,"integer Pell completions",completeness);
console.log("fixed translations [t,total valuation-one marks,three-prime octets]",...([...Tcnt].map(([t,v])=>[t.toString(),...v].join(":"))));
