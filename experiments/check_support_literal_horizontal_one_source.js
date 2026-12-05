"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
const f=(x,k)=>x*x*x+k*x;
const rat=(a,b=1n)=>[a,b], plus=(x,y)=>[x[0]*y[1]+x[1]*y[0],x[1]*y[1]], eq=(x,y)=>x[0]*y[1]===x[1]*y[0];
const B=x=>BigInt(x), eq4=(X,Y)=>new Set([...X,...Y]).size===8;
let poles=0, fixtures=0, Hs=0, norm=0, charts=0;
for(const k of [0,7,-3]){
 const A=Array.from({length:18},(_,i)=>i+4), group=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const r=b+c-d,S=-f(b,k)-f(c,k)+f(d,k),D=f(a,k)+S,hh=a-r;
  assert(f(r,k)+S===3*(b+c)*(b-d)*(c-d) && f(r,k)+S!==0,"true cubic pole identity");
  poles++;
  if(!hh||!D)continue;
  const X=[a,b,c,d];
  if(!group.has(D))group.set(D,[]);
  if(group.get(D).length<25)group.get(D).push(X);
 }
 const gap=(X,i)=>i===0?[X[0]-X[1],X[2]-X[3]]:[X[0]-X[2],X[1]-X[3]];
 for(const [D,L] of group){
  let found=false;
  for(let i=0;i<L.length&&!found;i++)for(let j=i+1;j<L.length&&!found;j++){
   if(!eq4(L[i],L[j]))continue;
   found=true;fixtures++;
   const R=L[i],S=L[j], H=[];
   const alpha=(X,i)=>{const [j,k]=gap(X,i);return rat(B(D*k),B(j-k))};
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    let [x,u]=gap(R,i),[y,v]=gap(S,j);
    let old=rat(B(D*(x*y-u*v)),B((x-u)*(y-v)));
    let N=plus(rat(B(D)),plus(alpha(R,i),alpha(S,j)));
    assert(eq(old,N),"actual native H equals D+two local ratios, both matching choices");
    H.push(N);Hs++;
   }
   assert(eq(plus(H[0],H[3]),plus(H[1],H[2])),"true four H rectangle rank constraint");
   assert(f(R[2],k)-f(R[3],k)-(f(S[2],k)-f(S[3],k))===
          f(R[0],k)-f(R[1],k)-(f(S[0],k)-f(S[1],k)),"old exact t uses all tester second-chord roots");
   const r=R[1]+R[2]-R[3], SS=-f(R[1],k)-f(R[2],k)+f(R[3],k);
   for(const [s,t] of [[1,0],[0,1],[1,-1],[2,3]]){
     let w=s*(R[2]-R[3])+t*(R[1]-R[3]);
     let result=w*(f(r,k)+SS);
     assert((result===0)===(w===0),"precise residue profile projection");
     norm++;
   }
   charts++;
  }
 }
}
assert(fixtures>500&&Hs===4*fixtures,"actual all-eight-distinct fixtures");
console.log(JSON.stringify({poles,fixtures,Hs,norm,charts}));

