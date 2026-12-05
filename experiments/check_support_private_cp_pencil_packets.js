"use strict";
const B=BigInt, aabs=x=>x<0n?-x:x, assert=(x,m)=>{if(!x)throw Error(m)};
const Q=(x,y,k)=>x*x+x*y+y*y+k, f=(x,k)=>x*x*x+k*x;
const mods=(x,p)=>((x%p)+p)%p;
function factors(b,c,d,e,k){
 const G=Q(c,d,k),H=Q(d,b,k),j=c-d,h=d-b;
 return [...[b,c,d,e].flatMap(x=>[[-x,1n],[x,1n],[x*x+k,x,1n],[x*x+k,-x,1n]]),
  [-b*G-j*(b*b+k),G-j*b,-j],
  [c*H-h*(c*c+k),-H-h*c,-h]];
}
const v=(P,x)=>P.reduceRight((u,y)=>u*x+y,0n);
function det(A){
 let d=1n,s=1n; A=A.map(a=>a.slice());
 for(let i=0;i<A.length-1;i++){
  if(!A[i][i]){const j=A.findIndex((row,r)=>r>i&&row[i]);if(j<0)return 0n;[A[i],A[j]]=[A[j],A[i]];s=-s;}
  let p=A[i][i];
  for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++){let b=A[j][k]*p-A[j][i]*A[i][k];assert(b%d===0n,"exact determinant");A[j][k]=b/d;}
  d=p;for(let j=i+1;j<A.length;j++)A[j][i]=0n;
 }
 return s*A.at(-1).at(-1);
}
function res(f,g){
 const m=f.length-1,n=g.length-1;
 let M=Array.from({length:m+n},()=>Array(m+n).fill(0n));
 for(let i=0;i<n;i++)for(let j=0;j<=m;j++)M[i][i+j]=f[m-j];
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++)M[n+i][i+j]=g[n-j];
 return det(M);
}
function odd(n){n=aabs(n);let list=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){let t=0;while(n%p===0n){t++;n/=p;}if(t&1)list.push(p);}if(n>1n)list.push(n);return list;}
let coprime=0,simple=0,norms=0,actual=0,cpPrivate=0,fullPrivate=0,pencil=0,pencilHits=0,denProtect=0;
const F=factors(1n,2n,3n,4n,0n);
for(let i=0;i<F.length;i++){
 const D=F[i].slice(1).map((x,j)=>x*B(j+1));
 assert(mods(res(F[i],D),101n)!==0n,"nonzero squarefree certificate");simple++;
 for(let j=0;j<i;j++){assert(mods(res(F[i],F[j]),101n)!==0n,"nonzero resultant certificate");coprime++;}
}
for(const P of F)for(const D of [[0n,1n],[18n,0n,0n,1n]]){assert(mods(res(P,D),101n)!==0n,"early denominator certificate");denProtect++;}
const lambdas=[];
const base=[...F,[0n,1n],[18n,0n,0n,1n]];
for(let q=2n;q<100n&&lambdas.length<10;q++){
 const P=F[16].map((x,i)=>x+q*F[17][i]), Pd=P.slice(1).map((x,i)=>x*B(i+1));
 if(!P[2]||!res(P,Pd)||base.some(R=>!res(P,R)))continue;
 base.push(P);lambdas.push(q);pencil++;
}
assert(lambdas.length===10,"ten true literal pencil members excluding h-pole and raw coincidences");
for(const k of [0n,1n,-3n]){
 const A=Array.from({length:15},(_,i)=>B(i+4)),map=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const D=f(a,k)-f(b,k)-f(c,k)+f(d,k);
  if(!map.has(D))map.set(D,[]);
  if(map.get(D).length<20)map.get(D).push([a,b,c,d]);
 }
 let found=false;
 for(const [D,L] of map){
  if(found)break;
  for(let i=0;i<L.length&&!found;i++)for(let j=i+1;j<L.length&&!found;j++){
   const R=L[i],S=L[j];
   if(new Set([...R,...S]).size!==8)continue;
   const [a,b,c,d]=R,[e]=S,Fs=factors(b,c,d,e,k), values=Fs.map(P=>v(P,a));
   if(values.some(x=>!x))continue;
   let G=1n;
   for(let u=0;u<Fs.length;u++)for(let v=0;v<u;v++)G*=res(Fs[u],Fs[v]);
   const pole0=[d-b-c,1n],dpoly0=[-f(b,k)-f(c,k)+f(d,k),k,0n,1n];
   if(!v(pole0,a)||!v(dpoly0,a))continue;
   for(const F0 of Fs)G*=res(F0,pole0)*res(F0,dpoly0);
   if(!G)continue;
   const packets=values.map(x=>odd(x).filter(p=>G%p!==0n));
   for(let u=0;u<packets.length;u++)for(const p of packets[u]){
    for(let v=0;v<values.length;v++)if(v!==u)assert(values[v]%p!==0n,"packet truly private (even valuations excluded too)");
    assert(v(pole0,a)%p!==0n&&v(dpoly0,a)%p!==0n,"every packet has H and D units");
    fullPrivate++;
   }
   assert(D===f(e,k)-f(S[1],k)-f(S[2],k)+f(S[3],k),"real complementary D stock");
   for(const P of Fs.slice(-2)){
    const [C,B0,A3]=P,d0=3n,Y2=d0*v(P,a);
    assert((2n*d0*A3*a+d0*B0)**2n-4n*d0*A3*Y2===d0*d0*(B0*B0-4n*A3*C),"exact squareclass norm identity");norms++;
   }
   actual++;
   if(packets[16].length&&packets[17].length){
     cpPrivate++;found=true;
     const R0=Fs[16],R1=Fs[17],pole=[d-b-c,1n],dpoly=[-f(b,k)-f(c,k)+f(d,k),k,0n,1n], early=[...Fs,pole,dpoly], vals=early.map(P=>v(P,a));
     for(const lam of lambdas){
      const P=R0.map((x,i)=>x+lam*R1[i]), val=v(P,a);if(!P[2]||!val)continue;
      const banned=early.reduce((u,F0)=>u*res(F0,P),1n);
      if(!banned)continue;
      for(const p of odd(val).filter(p=>banned%p!==0n)){
       assert(vals.every(v=>v%p!==0n)&&mods(v(R0,a)+lam*v(R1,a),p)===0n,"true named literal ratio branch with H and D units");
       pencilHits++;
      }
     }
   }
  }
 }
 assert(found,"finite true record with private N and Delta odd primes");
}
assert(pencilHits>=2,"literal rational ratio p-mark regression");
console.log(JSON.stringify({coprime,simple,norms,actual,cpPrivate,fullPrivate,pencil,pencilHits,denProtect}));

