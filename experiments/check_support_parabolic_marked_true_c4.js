#!/usr/bin/env node
"use strict";
const mod=(x,p)=>((x%p)+p)%p;
function need(v,s){if(!v)throw new Error(s);}
function isprime(n){for(let p=2;p*p<=n;p++)if(n%p===0)return false;return n>1;}
const ps=Array.from({length:17500},(_,i)=>i+71).filter(p=>p%3===2&&isprime(p)).map(BigInt);
const score=P=>P.reduce((a,x)=>a+x**3n,0n);
const pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
function raw(rs,p){
  const ss=new Set();
  for(const x of rs){
    const r=mod(x,p);if(!r)return false;const a=r<p-r?r:p-r;
    if(ss.has(a))return false;ss.add(a);
  }
  return true;
}
function cs(n){let lo=0n,hi=n+1n;while(hi-lo>1n){const m=(hi+lo)>>1n;if(m**3n<=n)lo=m;else hi=m;}return lo**3n===n;}
function moms(R,k){const l=[];for(let j=0;j<4;j++)for(let i=0;i<j;i++)l.push(R[i]**k+R[j]**k);return l;}
function candidates(T){
  const m=10n*BigInt(T), S=m*m;
  const row=j=>{
    const k=m/2n+BigInt(j);
    return [S+100n-k*k+m*k,S+100n-k*k-m*k,k*k-10n*m-100n,k*k+10n*m-100n];
  };
  const r=[2,-2,14,-14].map(row);
  const B=r.map((P,i)=>[P[0],P[i<2?1:i===2?2:3]]);
  const C=r.map((P,i)=>P.filter((_,j)=>j!==0&&j!==(i<2?1:i===2?2:3)));
  const bb=B.map(score), K=score(r[0]);
  const R=[...new Set(B.flat()),...C.flat()];
  need(new Set(B.flat()).size===4&&new Set(R).size===12&&R.every(v=>v>0n),"root cycle and private complementation");
  need(B[0][0]===B[1][0]&&B[1][1]===B[2][1]&&B[2][0]===B[3][0]&&B[3][1]===B[0][1],"actual physical C4");
  need(bb[0]-bb[1]+bb[2]-bb[3]===0n,"exact scalar alternating cycle");
  need(r.every(P=>score(P)===K),"common true total");
  const pb=ps.filter(p=>raw(R,p));
  for(const j of [0,4,-4,6,-6,8,-8,10,-10,12,-12,16,-16,18,-18,20,-20,22,-22]){
    const Z=row(j),all=[...R,...Z];
    if(new Set(all).size!==16||Z.some(x=>x<=0n||cs(K-x**3n)))continue;
    if([1n,2n].some(k=>r.some(P=>moms(P,k).some(v=>moms(Z,k).includes(v)))))continue;
    for(const [i0,i1,i2,i3] of pairs){
      const A=[Z[i0],Z[i1]],D=[Z[i2],Z[i3]],a=score(A),d=score(D);
      if(a===d||a+d!==K)continue;
      const F=bb.flatMap(b=>[b-a,b-d]);
      if(F.some(v=>v===0n))continue;
      const P=[];
      for(let i=0;i<8;i++){
        const v=F[i];
        P[i]=pb.find(p=>v%p===0n&&v%(p*p)!==0n&&F.every((w,k)=>k===i||w%p!==0n)&&raw(all,p));
        if(!P[i])break;
      }
      if(P.length===8&&P.every(Boolean))return {T,j,K,A,D,r,B,C,P,F,bb};
    }
  }
}
let Z=null;
Z=candidates(2238);
need(Z&&Z.j===12&&Z.K===251298993372905820384000000n,"native marked physical C4 fixture");
console.log("T="+Z.T+", anchor parameter offset j="+Z.j+", K="+Z.K+"; A="+Z.A+", D="+Z.D);
for(let i=0;i<4;i++)console.log("B="+Z.B[i]+"; C="+Z.C[i]+"; p="+Z.P[2*i]+"; q="+Z.P[2*i+1]);
console.log("four genuine edge labels, 16 literal roots, full own prime privacy and no crossed first/second ordinary pair moments");

function rankPrime(vals,limit=200000){
  const W=[];
  let rk=0;
  for(let p=2;p<=limit;p++)if(isprime(p)){
    const q=BigInt(p);
    const row=vals.map(v=>{let e=0;while(v%q===0n){v/=q;e++}return e%3});
    let w=row;
    for(const v of W){const a=w[v.j];if(a)w=w.map((u,k)=>((u-a*v.w[k])%3+3)%3);}
    const j=w.findIndex(x=>x!==0);
    if(j<0)continue;
    if(w[j]===2)w=w.map(x=>(2*x)%3);
    W.push({p,j,w});rk++;
    if(rk===vals.length)break;
  }
  return {rk,W};
}
const rs=[score(Z.A),score(Z.D),...Z.B.map(score),...Z.C.map(score)];
const cert=rankPrime(rs,661);
need(cert.rk===10&&cert.W.map(x=>x.p).join(",")==="2,3,5,7,11,13,17,19,29,661","all ten exact score classes jointly independent modulo cubes");
console.log("Ten-class cube rank witness",cert.W.map(x=>x.p).join(","));
