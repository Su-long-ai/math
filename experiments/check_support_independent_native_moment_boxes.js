// node experiments/check_support_independent_native_moment_boxes.js
"use strict";
const A=(b,m)=>{if(!b)throw Error(m);};
const f=x=>x**3,mod=(x,p)=>((x%p)+p)%p;
function det(a){
  a=a.map(row=>row.map(BigInt));let D=1n,sign=1n;
  for(let k=0;k<a.length-1;k++){
    if(!a[k][k]){let i=k+1;while(i<a.length&&!a[i][k])i++;if(i===a.length)return 0n;[a[k],a[i]]=[a[i],a[k]];sign=-sign;}
    for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++)a[i][j]=(a[i][j]*a[k][k]-a[i][k]*a[k][j])/D;
    D=a[k][k];
  }
  return sign*a.at(-1).at(-1);
}
function fixture(){
 const [a,b,x,c,d]=[22,55,1,90,34],F=f(c)-f(d)-f(a)+f(b)+f(x);
 const rows=[[2,124,102,229],[99,5,50,359],[103,14,63,107],[132,30,114,547],[45,92,29,839],[104,58,78,509],[83,69,38,1213]];
 A(F===845424,"actual prefix score");
 const roots=new Set([a,b,x,c,d]),primes=new Set,levels=new Set,pts=[];
 for(const [y,u,v,p] of rows){
  const t=f(a)-f(b)-f(x)+f(y);
  A(t&&t%p===0&&t===f(c)-f(d)-f(u)+f(v)&&f(y)+f(u)-f(v)===F,"literal native pair and both exact scores");
  A(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(r=>p%r),"genuine prime");
  A(!primes.has(p)&&!levels.has(t)&&![y,u,v].some(w=>roots.has(w)),"actual private distinct petals");
  primes.add(p);levels.add(t);[y,u,v].forEach(w=>roots.add(w));
  const raw=[a,b,x,c,d,y,u,v],alive=arr=>{
    const seen=new Set;
    for(const w of arr){const j=mod(w,p);if(!j||seen.has(j)||seen.has(p-j))return false;seen.add(j);}
    return true;
  };
  A(alive(raw)&&alive(raw.map(f)),"same native source has signed raw+score injection");
  pts.push([(x-y)*(u-v),(x-u)*(y-v)]);
 }
 const residues=pts.map((_,i)=>{
   const M=pts.filter((_,j)=>j!==i).map(([r,s])=>[1,r,s,r*r,r*s,s*s]);
   const D=det(M);A(D!==0n&&D%BigInt(rows[i][3])!==0n,"actual six rows full rank at the omitted native prime");
   return String(D%BigInt(rows[i][3]));
 });
 let equalTriples=0;
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j){
   const [y,u,v]=rows[i],[Y,U,V]=rows[j];
   A(new Set([y,u,V,Y,U,v]).size===6&&f(y)+f(u)+f(V)===f(Y)+f(U)+f(v),"genuine six-root equal positive triple");
   equalTriples++;
 }
 return {pts,residues,equalTriples};
}
function toy(){
 // Prime groups give exact bounded conflict fibres. No physical claim for the menu here.
 const n=72,r=6,s=2,B=2;
 const w=Array.from({length:n},(_,i)=>1n+BigInt(i%3)),W=w.reduce((a,b)=>a+b),group=i=>i>>1;
 const groupWeights=Array.from({length:n>>1},(_,j)=>w[2*j]+w[2*j+1]),cap=groupWeights.reduce((a,b)=>a>b?a:b);
 const assign=(p,i)=>(31*p+17*i+3*p*i)%41<34 ? ((i+p)%4<2?0:1):-1;
 let hit=0n, full=0n, validMoment=0n, exact=0n, greed=0n;
 const C=BigInt(r+s)*cap;
 function pow(x,i){let y=1n;while(i--)y*=x;return y;}
 let fact=1n;for(let i=2;i<=r;i++)fact*=BigInt(i);
 for(let p=0;p<n;p++)for(let i=0;i<n;i++)if(assign(p,i)>=0)hit+=w[p]*w[i];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let raw=0n, gm=Array(n>>1).fill(0n);
  for(let p=0;p<n;p++)if(assign(p,i)>=0&&assign(p,i)===assign(p,j)){
    raw+=w[p];if(group(p)!==group(i)&&group(p)!==group(j))gm[group(p)]+=w[p];
  }
  const wi=w[i]*w[j];full+=wi*raw;if(group(i)===group(j))continue;
  validMoment+=wi*raw;
  const dp=Array(r+1).fill(0n);dp[0]=1n;
  for(const h of gm)for(let k=r;k>=1;k--)dp[k]+=h*dp[k-1];
  const v=dp[r]*fact,lb=pow(raw>C?raw-C:0n,r);
  A(v>=lb,"for each fixed pair old greedy deletion occurs before taking pivot power");
  exact+=wi*v;greed+=wi*lb;
 }
 // Exact (integer-scaled) Jensen checks on the sampled weighted ledger.
 A(full*BigInt(B)*W>=hit*hit,"partition then convexity gives genuine shared pivot mass");
 A(validMoment>=full-cap*W*W,"recipient collision deletion charged before the pivot power");
 const denom=W**BigInt(r+s), lower=Number(greed)/Number(denom), exactValue=Number(exact)/Number(denom);
 const alpha=Number(hit)/Number(W*W),eps=Number(cap)/Number(W);
 A(lower>0&&exactValue>=lower&& (alpha**2/B)**r-(r+s)*eps<0,"conditional deletion positive where a naive post-power subtraction is vacuous");
 return {alpha,eps,lower,exactValue};
}
function run(){return {fixture:fixture(),toy:toy()};}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
