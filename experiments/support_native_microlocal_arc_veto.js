"use strict";
const f=x=>x*x*x+5*x;
const A0=Array.from({length:26},(_,i)=>i+1);
const A1=Array.from({length:13},(_,i)=>41+i);
const A2=Array.from({length:17},(_,i)=>71+i);
const ps=[59,61,67,71,73,79,83,89,97,101,103];
const q4=new Map(), bit=x=>(1<<(x-1));
for(let a of A0)for(let b of A0)for(let c of A0)for(let d of A0){
 if(a>=c||new Set([a,b,c,d]).size!==4)continue;
 let t=f(a)+f(c)-f(b)-f(d);
 if(!t)continue;
 let m=bit(a)|bit(b)|bit(c)|bit(d), r=q4.get(t)||[];
 if(r.length<100){r.push(m);q4.set(t,r);}
}
let h=new Map;
for(let [t,r] of q4) {
 let pp=ps.filter(p=>t%p===0 && t%(p*p)!==0);
 if(!pp.length)continue;
 let mm=new Set;
 for(let i=0;i<r.length;i++)for(let j=0;j<i;j++)if(!(r[i]&r[j]))mm.add(r[i]|r[j]);
 if(mm.size)h.set(t,{pp,mm:[...mm]});
}
let chords=A=>A.flatMap(x=>A.filter(y=>x!==y).map(y=>[x,y,f(x)-f(y)]));

const C=chords(A1), F=[];
for(let[t,H] of h)for(let[x,y,u] of C){
 let t1=t+u,T=h.get(t1);
 if(!T||t===-t1||!H.mm.some(m=>T.mm.some(n=>!(m&n))))continue;
 for(let p of H.pp)for(let q of T.pp)if(p!==q)F.push({t,t1,p,q,x,y,u});
}
const mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let [x,y,xx,yy]=[mod(a,m),m,1n,0n];while(y){let j=x/y;[x,y]=[y,x-j*y];[xx,yy]=[yy,xx-j*yy];}if(x!==1n)throw Error("nonunit");return mod(xx,m);}
const K=11n,D=5n,c=1n,B=18; // true chord residue baseline checked below
let Bmax=0;
for(let p of ps){
 let b=new Map;
 for(let[,,u] of C){let r=(u%p+p)%p;b.set(r,(b.get(r)||0)+1);}
 Bmax=Math.max(Bmax,...b.values());
}
if(Bmax>B)throw Error("bad residue count");
const cases=[];
for(let d of [1n,2n]){
 const E=new Map(ps.map(p=>[p,new Set([1n,2n,3n,4n,5n,6n,7n])]));
 for(let f of F.slice(0,24)){
  let p=BigInt(f.p),q=BigInt(f.q),P=p**d,Q=q**d,A=BigInt(f.t)/p,B=BigInt(f.t1)/q;
  E.get(f.p).add(mod(inv(D*A*Q,P),P));
  E.get(f.q).add(mod(inv(-D*B*P,Q),Q));
 }
 const row=new Map(),col=new Map(),minE=Math.min(...[...E.values()].map(s=>s.size));let hits=0;
 for(let f of F){
  let p=BigInt(f.p),q=BigInt(f.q),P=p**d,Q=q**d,A=BigInt(f.t)/p,B=BigInt(f.t1)/q,M=P*Q;
  let Ea=E.get(f.p),Eb=E.get(f.q),count=0;
  for(let a of Ea)for(let b of Eb){
   let N=mod(a*A*Q-b*B*P,M),k=mod(D*N-c*M,D*M);
   if(2n*k>D*M)k-=D*M;
   if(k===0n||k>K||k<-K)continue;
   if(mod(k-D*a*A*Q,P)||mod(k+D*b*B*P,Q))throw Error("one-sided prime attachment");
   if(mod(-k*inv(D*B*P,Q),Q)!==b)throw Error("other target numerator not uniquely decoded");
   const actual=ps.filter(Q0=>Q0!==f.p&& mod(D*a*A*BigInt(Q0)**d-k,P)===0n);
   if(actual.length>2||!actual.includes(f.q))throw Error("too many opposite bank primes");
   count++;hits++;
  }
  let w=count/(Ea.size*Eb.size),s=f.p+":"+f.t,t=f.q+":"+f.t1;
  row.set(s,(row.get(s)||0)+w);col.set(t,(col.get(t)||0)+w);
 }
 const maxr=Math.max(...row.values()),maxc=Math.max(...col.values()),cap=Number(4n*K)*Bmax/minE;
 if(!hits||maxr>cap||maxc>cap)throw Error("wrong mean stock");
 cases.push({d:d.toString(),hits,maxr,maxc,cap,minE});
}
console.log(JSON.stringify({physical18RootBridges:F.length,Bmax,cases}));