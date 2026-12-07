'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x, gcd=(x,y)=>y?gcd(y,x%y):abs(x);
const f=(x,k)=>x*x*x+k*x;

const cache=new Map();
function factor(z){
  if(!z)throw Error('nonzero class');
  z=abs(z);const old=cache.get(z);if(old)return old;
  let x=z, res=[];
  for(let p=2n;p*p<=x;p+=(p===2n?1n:2n)){let i=0;while(x%p===0n){x/=p;i++;}if(i)res.push([p,i]);}
  if(x>1n)res.push([x,1]);cache.set(z,res);return res;
}
function cls(terms,l){
 let sign=1, vals=new Map();
 for(const u of terms){if(u<0n)sign*=-1;
  for(const [p,k] of factor(u)) vals.set(p,((vals.get(p)||0)+k)%l);
 }
 return [l%2===0?sign:1,vals];
}
function qclass(a,b,l){
 const [s1,m1]=a,[s2,m2]=b;
 const ks=[...new Set([...m1.keys(),...m2.keys()])].sort((a,b)=>a<b?-1:(a>b?1:0));
 return [s1*s2, ...ks.map(p=>[p,((m1.get(p)||0)-(m2.get(p)||0)+l)%l]).filter(s=>s[1]).map(s=>s.join('^'))].join(',');
}
const counts={levels:0,actualPairs:0,fourwalks:0,zeroForms:0,radialSources:0,radialTargets:0,good:0,classPairs:{2:0,3:0,5:0},maxGood:{2:0,3:0,5:0}};
for(const kap of [0n,11n]){
 const A=Array.from({length:14},(_,i)=>2n+BigInt(i)), R=new Map();
 for(const x of A)for(const y of A)for(const X of A)for(const Y of A){
   const roots=[x,y,X,Y];if(new Set(roots).size!==4)continue;
   const j=x-y,r=X-Y,C=f(x,kap)-f(y,kap)-f(X,kap)+f(Y,kap);
   if(!C||!j||!r||j===r||! (4n*C-j**3n+r**3n-4n*kap*(j-r)))continue;
   const g=gcd(j,r);assert.equal(C%g,0n);
   if(!R.has(C)) R.set(C,[]);R.get(C).push({j,r,roots});
 }
 for(const [C,P] of R){
  const n=P.length; if(n<3)continue;
  const mat=P.map((E)=>P.map((F)=>{
    const N=E.j*F.j-E.r*F.r;if(!N||new Set([...E.roots,...F.roots]).size!==8)return null;
    const H=C*(E.j-E.r)*F.j*F.r*(F.j-F.r)*N;
    if(!H)return null;
    counts.actualPairs++;
    return{N,H,v:[2,3,5].map(l=>cls([N],l)),p:[2,3,5].map(l=>cls([C,E.j-E.r,F.j,F.r,F.j-F.r,N],l))};
  }));
  counts.levels++;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const a=P[j].j-P[i].j,b=P[j].r-P[i].r;
   for(let u=0;u<n;u++){
    const e=mat[i][u],g=mat[j][u];if(!e||!g)continue;
    const seen=[0,0,0];
    for(let v=0;v<n;v++){
      const f0=mat[i][v],h=mat[j][v];if(!f0||!h)continue;
      counts.fourwalks++;
      if(e.N+h.N!==f0.N+g.N)continue;
      assert.equal(a*(P[v].j-P[u].j)-b*(P[v].r-P[u].r),0n);
      if((a===0n&&b===0n)||(P[v].j===P[u].j&&P[v].r===P[u].r)){counts.zeroForms++;continue;}
      if(P[i].j*P[j].r===P[i].r*P[j].j){counts.radialSources++;continue;}
      const w=g.N-e.N;
      assert.equal(w,h.N-f0.N);
      if(!w){assert.equal(P[v].j*P[u].r,P[v].r*P[u].j);counts.radialTargets++;continue;}
      assert.equal(e.H*h.H*f0.N*g.N,e.N*h.N*f0.H*g.H);
      assert.equal(gcd(e.N+w,e.N),gcd(e.N,w));
      counts.good++;
      for(const [c,L] of [2,3,5].entries()){
        const same=qclass(e.v[c],g.v[c],L)===qclass(f0.v[c],h.v[c],L);
        // Independent exact arithmetic check in the original class expression.
        const equal=qclass(e.p[c],g.p[c],L)===qclass(f0.p[c],h.p[c],L);
        // Old H unary ratios cancel even though the constants on individual edges need not be equal.
        assert.equal(same,equal);
        if(same){counts.classPairs[L]++;seen[c]++;}
      }
    }
    for(const [c,L] of [2,3,5].entries())counts.maxGood[L]=Math.max(counts.maxGood[L],seen[c]);
   }
  }
 }
}
assert(counts.actualPairs>3000&&counts.good>20&&counts.zeroForms>0);
console.log(counts);
