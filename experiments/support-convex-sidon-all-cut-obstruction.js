#!/usr/bin/env node
"use strict";
const ok=(p,w)=>{if(!p)throw Error(w);};
const n=11, N=BigInt(n), M=10n**12n, W=2n*(M*M*M/(2n*N)), B=M**3n;
const L=M/(400n*N*N);
const vals=Array.from({length:n},(_,i)=>B+W*BigInt(i)+BigInt(i*i%n));
function cr(x){let a=0n,b=2n*M+1n;while(b-a>1n){let c=(a+b)/2n;if(c**3n<=x)a=c;else b=c;}return a;}
const nodes=Array.from({length:n},(_,i)=>cr(B+W*BigInt(i))+BigInt((i*i+3*i)%11-5)*L/5n);
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
ok(gcd(vals[1]-vals[0],vals[2]-vals[1])===1n,"no common difference modulus");
for(let i=1;i+1<n;i++){
  ok(nodes[i+1]>nodes[i]&&nodes[i]>nodes[i-1],"increasing raw");
  ok((vals[i+1]-vals[i])*(nodes[i]-nodes[i-1])>
      (vals[i]-vals[i-1])*(nodes[i+1]-nodes[i]),"strict convex interpolant");
}
const pairs=new Map();
for(let i=0;i<n;i++)for(let j=i;j<n;j++){
  const s=vals[i]+vals[j];ok(!pairs.has(s),"unordered Sidon pair");pairs.set(s,[i,j]);
}
const four=new Map();
for(const a of vals)for(const b of vals)for(const c of vals)for(const d of vals){
  const s=a+b+c+d;four.set(s,(four.get(s)||0)+1);
}
const E8=[...four.values()].reduce((x,y)=>x+y*y,0);
ok(four.size<=16*n*n&&E8>=n**6/16&&E8<=2*n**6,"fifth obstruction scale");
console.log(JSON.stringify({n, height:String(M), numSidonPairs:pairs.size, fourSupport:four.size, E8}));
