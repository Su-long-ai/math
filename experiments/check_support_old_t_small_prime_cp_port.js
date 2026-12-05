"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
const md=(x,p)=>((x%p)+p)%p, f=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
function pow(x,e,p){let m=1;x=md(x,p);while(e){if(e&1)m=md(m*x,p);x=md(x*x,p);e>>=1;}return m;}
const inv=(x,p)=>pow(x,p-2,p),qdiv=(a,b,p)=>md(a*inv(b,p),p);
let identities=0,pole=0,tag=0,conics=0,curvFibres=0,matrices=0;
for(const [p,k] of [[17,0],[23,5],[31,-3],[43,9]]){
 const P=Array.from({length:p},(_,i)=>i),χ=x=>{const s=pow(x,(p-1)/2,p);return s===p-1?-1:s;};
 const tagMap=new Map(), pairs=[];
 for(const a of P)for(const b of P){
  if(a===b||!md((3*a*a+k)*(3*b*b+k),p))continue;
  const j=md(a-b,p),K=qdiv(Q(a,b,k),j,p),G=md(f(a,k)-f(b,k),p);
  if(md(K*K-k,p)===0)continue;
  const g=tagMap.get(K)||0;tagMap.set(K,g+1);
  pairs.push({a,b,j,K,G});
 }
 for(const m of tagMap.values()){assert(m<=2*p,"finite tester curvature fibre O(p)");curvFibres++;}
 for(const {a,b,j,K,G} of pairs.slice(0,30)){
  const C0=md(-a,p),D0=md(b,p);assert(md(-C0,p)===a&&D0===b,"denominator pure quadratic tags");
  const R0=x=>md(x+2*a+qdiv(3*a*a+k,x-a,p),p),R1=x=>md(x+2*b+qdiv(3*b*b+k,x-b,p),p);
  let poleVals=new Set(),row=[];
  for(const c of P)for(const d of P){
   const s=md(c+d,p),h=md(c-d,p),N=md((a-b)*Q(c,d,k)-(c-d)*Q(a,b,k),p),
     D=md((c-a)*Q(d,b,k)-(d-b)*Q(c,a,k),p),U=md(f(c,k)-f(a,k),p),DD=md(G-f(c,k)+f(d,k),p);
   assert(md(4*qdiv(N,j,p),p)===md(3*s*s+(h-2*K)**2-4*(K*K-k),p),"literal true numerator smooth conic normal form");
   conics++;
   if(c!==a&&d!==b){assert(qdiv(D,(c-a)*(d-b),p)===md(R1(d)-R0(c),p),"literal denominator equality of pointed covers");identities++;}
   if(h===j){poleVals.add(md(DD*j,p));pole++;}
   row.push(!D||!N||!U||h===j?0:χ(N*D*U));
  }
  assert(poleVals.size>1,"literal local H residue nonconstant on its true raw gap divisor");
  matrices+=row.length;tag++;
 }
}
console.log(JSON.stringify({identities,pole,tag,conics,curvFibres,matrices}));

