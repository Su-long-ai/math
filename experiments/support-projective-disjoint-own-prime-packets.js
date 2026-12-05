#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const ell=37n,kappa=0n,a=ell;
const lambdas=[43n,13n,103n,1n,19n];
const S=[24457,24745,25252,25500,25887,26565,28227,28965,29022,29427,29772,30045,32742,34090,34335,35850,39472,40827,41650,45300,46977,47097,47862].map(BigInt);
const mod=(a,p)=>(a%p+p)%p;
const f=x=>x**3n+kappa*x;
const isPrime=n=>{
 if(n<2n)return false;
 for(let d=2n;d*d<=n;d++)if(n%d===0n)return false;
 return true;
};
const roots=s=>[3n*s+4n*a,6n*s-a,3n*s-4n*a,6n*s+a];
const level=6n*a*(21n*a*a+kappa);
assert(isPrime(ell)&&level!==0n&&level%ell===0n);
const A=S.flatMap(roots),M=A.reduce((a,b)=>b>a?b:a);
assert(new Set(A).size===A.length);
const names=new Set();
for(const s of S){
 const [x,w,y,z]=roots(s);
 assert.equal(f(x)+f(w)-f(y)-f(z),level);
 const d=x+w-y-z, Q=x*x+w*w-y*y-z*z;
 assert.equal(d,6n*a);assert.equal(Q,4n*s*d);
 let prod=1n;
 for(const l of lambdas){
   const p=4n*s+l;
   assert(isPrime(p)&&!names.has(p)&&p>d&&d%p!==0n);
   assert.equal(Q+l*d,d*p);
   names.add(p);prod*=p;
   for(const x of roots(s)){
     const r=mod(x,p),g=mod(f(x),p);
     assert(r!==0n&&g!==0n);
     for(const y of A)if(y!==x){
       assert(mod(y,p)!==r&&mod(-y,p)!==r);
       assert(mod(f(y),p)!==g&&mod(-f(y),p)!==g);
     }
   }
 }
 assert(prod>32n*M**3n);
}
console.log({rows:S.length,roots:A.length,privatePrimes:names.size,sharedPrime:String(ell),t:String(level),height:String(M)});
