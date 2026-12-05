#!/usr/bin/env node
"use strict";
const A=require("assert");
const mod=(x,p)=>(x%p+p)%p;
const f=(x,k)=>x*x*x+k*x;
const cs=p=>{const a=new Int8Array(p);a.fill(-1);a[0]=0;for(let x=1;x<p;x++)a[x*x%p]=1;return x=>a[mod(x,p)];};
const conv=(x,y)=>x.map((_,j)=>x.reduce((a,b,i)=>a+b*y[mod(j-i,x.length)],0));
const product=(xs,h)=>xs.reduce((x,y)=>x*h(y),1);
function clean(p,k,S,rows,b){
  const fs=rows.flat().map(x=>mod(f(x,k),p)), r0=4*b, r1=r0+4;
  const critical=Array.from(new Set(Array.from({length:p},(_,j)=>j).filter(j=>mod(3*j*j+k,p)===0).map(j=>mod(f(j,k),p))));
  if(fs.slice(r0,r1).some(a=>fs.filter(x=>x===a).length!==1||critical.includes(a)))return false;
  const all=fs.concat(critical);
  for(let i=0;i<all.length;i++)for(let j=i;j<all.length;j++)for(let l=j;l<all.length;l++)for(let m=l;m<all.length;m++){
    const idx=[i,j,l,m];
    if(idx.some(v=>r0<=v&&v<r1)&&mod(all[i]+all[j]+all[l]+all[m]-S,p)===0
     &&idx.some((v,u)=>v!==r0+u)) return false;
  }
  return true;
}
function run(p,k,rows,S){
  const chi=cs(p), a=rows.flat();
  rows.forEach(x=>A.equal(x.reduce((z,b)=>z+f(b,k),0),S));
  const sig=[];
  for(const type of [0,1,2]){
    // score-only (target score), raw-only, and mixed (target raw).
    const u=Array(p).fill(0), u0=Array(p).fill(0);
    for(let y=0;y<p;y++){
      let F=1,F0=1;
      for(let x of a){
        const rx=mod(x,p),fy=mod(f(y,k),p),fx=mod(f(x,k),p);
        if(type===0) F*=chi(fx-y),F0=F;
        if(type===1) F*=chi(rx-y),F0=F;
        if(type===2){
          F*=chi((rx-y)*(fx-fy));
          F0*=chi(rx*rx+rx*y+y*y+k);
        }
      }
      if(type===2&&a.every(x=>mod(x-y,p)))A.equal(F,F0);
      const j=type===0?y:mod(f(y,k),p);
      u[j]+=F;u0[j]+=F0;
    }
    const s=mod(S,p), v=conv(u,u), w=conv(u0,u0);
    const C=conv(v,v)[s], C0=conv(w,w)[s];
    const delta=u.map((x,j)=>x-u0[j]);
    // Complete cubic-score orthogonality. Filling holes is only a bounded collection
    // of delta masses AFTER the literal raw-target pushforward.
    const d2=conv(delta,delta),d3=conv(d2,delta),d4=conv(d2,d2);
    A.equal(C-C0,4*conv(conv(w,u0),delta)[s]+6*conv(w,d2)[s]+4*conv(u0,d3)[s]+d4[s]);
    sig.push(C);
  }
  return sig;
}
const pair=[[167,436],[228,423],[255,414]],pivot=[12,548,19,219];
const R=[pivot,pair[0].concat(pair[1]),pair[1].concat(pair[2]),pair[2].concat(pair[0])];
A.equal(new Set(R.flat()).size,10);
const S=175078638;
A(clean(1009,0,S,R,0));A([1,2,3].every(i=>!clean(1009,0,S,R,i)));
const F=run(1009,0,R,S);
// The other three REAL testers do not pair as equal rows, but every raw
// occurrence in them has even parity. The principal test groups PARITY.
const parity=new Map();for(const x of R.slice(1).flat())parity.set(x,(parity.get(x)||0)^1);
A([...parity.values()].every(v=>v===0));
const nonpure=[[2,3,5,18],[1,7,9,17]],S1=6020;
let good=0;
for(const p of [173,211,251,307,401,421,433,457,503,607,701,743,1009]){
 if(clean(p,1,S1,nonpure,0)&&clean(p,1,S1,nonpure,1)){good=p;break;}
}
A(good);
const G=run(good,1,nonpure,S1);
console.log("Genuine pure q1009 clean tester, three nonpairing all-even companions; raw/score/mixed 4-convolution checks "+JSON.stringify(F)+
  ". Nonpure f=x³+x at q"+good+" exact score6020, genuine two clean testers: "+JSON.stringify(G));
