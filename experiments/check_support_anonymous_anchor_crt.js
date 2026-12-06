'use strict';
const assert=require('assert');
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function sf(x){let n=abs(x), S=[];for(let p=2n;p*p<=n;p+=p===2n?1n:2n){let a=0;while(n%p===0n){n/=p;a^=1;}if(a)S.push(p);}
 if(n>1n)S.push(n);return S}
const configs=[
 {k:1n,E:[1248n,238n,2938n,4092n],F:[3258n,2536n,2770n,3636n]},
 {k:-5n,E:[1074n,496n,2429n,2815n],F:[1280n,222n,749n,1951n]},
 {k:17n,E:[4032n,3598n,1754n,4252n],F:[728n,150n,6084n,6806n]}
];
let out=[];
for(const {k,E,F} of configs){
 const f=x=>x**3n+k*x, t=([x,y,u,v])=>f(x)+f(v)-f(y)-f(u);
 assert.equal(t(E),t(F));assert(t(E)!==0n);
 const a=Array.from({length:32},(_,i)=>157n+BigInt(i)*7n).filter(x=>!E.concat(F).includes(x)), s=a.map(f);
 let bad=2n*t(E);
 for(let i=0;i<s.length;i++)for(let j=0;j<i;j++)bad*=s[i]-s[j];
 const root=[F[0],F[3]],score=root.map(f),R=[1n,1n], assignment=new Map();
 for(let b=0;b<2;b++)for(let j=0;j<a.length;j++){
  const u=a[j],v=root[b], left=u-v,right=u*u+u*v+v*v+k;
  assert.equal(left*right,s[j]-score[b]);
  const par=new Set(sf(left).map(String));
  for(const p of sf(right)){const k=String(p);if(par.has(k))par.delete(k);else par.add(k);}
  for(const st of par){const p=BigInt(st);
    if(bad%p===0n||s.some(v=>(v-score[1-b])%p===0n))continue;
    assert(!assignment.has(st));assignment.set(st,j);R[b]*=p;
  }
 }
 assert.equal(gcd(R[0],R[1]),1n);
 let max=0n,A=E.concat(F,a);for(const x of A)if(f(x)>max)max=f(x);const H=4n*max*max;
 assert(R[0]>H&&R[1]>H);
 let matches=[];
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const l=f(A[i]),r=f(A[j]);let ok=true;
  for(const [st,ii] of assignment){const p=BigInt(st);if((l-s[ii])*(r-s[ii])%p!==0n){ok=false;break;}}
  if(ok)matches.push([l,r].sort((a,b)=>a<b?-1:1));
 }
 assert.equal(matches.length,1);assert.deepStrictEqual(matches[0],score.slice().sort((a,b)=>a<b?-1:1));
 out.push({k:String(k),prices:R.map(x=>String(x).length),heightDigits:String(H).length,primes:assignment.size});
}
console.log(JSON.stringify(out));
