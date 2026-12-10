"use strict";
const A=new Set([...Array(56)].map((_,i)=>i-28).filter(x=>x%5!==1&&x%7!==2));
function build(f,a,b){
 let F=new Set([...A].map(f)), fourScore=new Set;
 for(let x of F)for(let y of F)for(let z of F)for(let w of F)fourScore.add(x+y-z-w);
 let coll=new Map,boxes=0,zero=0,max=0,nonzero=0;
 for(let x of A)for(let y of A)for(let z of A){
  let h=y-x,k=z-x,w=x+h+k;
  if(!A.has(w))continue;
  boxes++;
  let U=f(w)-f(y)-f(z)+f(x);
  if(U!==h*k*(3*a*(2*x+h+k)+2*b)||!fourScore.has(U))throw Error("exact cubic second difference");
  if(!U){
   if(h&&k&&3*a*(2*x+h+k)+2*b)throw Error("hidden degeneracy");
   zero++;continue;
  }
  nonzero++;
  if(U%h||U%k||((U/(h*k)-2*b)/(3*a)-h-k)/2!==x)throw Error("divisor recovery");
  let R=coll.get(U)||new Set,R0=R.size;
  R.add(h+":"+k);
  if(R.size!==R0+1)throw Error("same U,h,k decoded 2 roots");
  coll.set(U,R);max=Math.max(max,R.size);
 }
 if(zero>3*A.size*A.size)throw Error("exceptional branch cap");
 const diffs=new Map;
 for(let x of A)for(let y of A)diffs.set(x-y,(diffs.get(x-y)||0)+1);
 let h0=7,bad=0,e=0;for(let b of diffs.values()){e+=b*b;if(b>=h0)bad+=b;}
 if(e!==boxes||bad*h0>boxes)throw Error("physical raw energy or heavy-pair price");
 return {a,b,boxes,zero,nonzero,max,distinctScoreLabels:coll.size,h0,bad};
}
console.log(JSON.stringify({rawRoots:A.size,cases:[[1,0,0],[1,0,5],[2,3,7],[1,-3,2]].map(([a,b,c])=>build(x=>a*x*x*x+b*x*x+c*x,a,b))}));