'use strict';
// node experiments/check-headless-mixed-cofactor-power-classes.js
const abs=Math.abs, gcd=(a,b)=> b ? gcd(b,a%b):abs(a);
const assert=(b,s)=>{if(!b)throw Error(s);};
function factor(n){
  let a=abs(n),out=[];
  for(let p=2;p*p<=a;p++)if(a%p===0){let v=0;do{a/=p;v++;}while(a%p===0);out.push([p,v]);}
  if(a>1)out.push([a,1]);return out;
}
function residue(n,l,strip){
  let d=n<0&&l%2===0?-1:1;
  for(const [p,v] of factor(n))if(strip%p)d*=p**(v%l);
  return d;
}
function powmod(v,l){return (v%l+l)%l;}
const stats={normIdentities:0,zeroNorm:0,octets:0,complements:0,
  exactLookup:0,mixedClassChecks:0,privateRadicalChecks:0,outsideAllocation:0,negativeWord:0};
const cubics=[[1,0,0],[1,0,1],[2,3,-1],[3,-5,2],[5,2,3],[4,12,12],[-2,4,1]];
const Aset=Array.from({length:31},(_,i)=>i-12);
for(const [a,b,c] of cubics){
  const f=x=>((a*x+b)*x+c)*x;
  const Q=(x,y)=>a*(x*x+x*y+y*y)+b*(x+y)+c;
  const byQ=new Map, differences=new Map, shores=new Map;
  for(const x of Aset)for(const y of Aset){
    const U=3*a*x+b,V=3*a*y+b,Qxy=Q(x,y),g=f(x)-f(y);
    const norm=9*a*Qxy+3*(b*b-3*a*c);
    assert(norm===U*U+U*V+V*V,'Eisenstein norm');stats.normIdentities++;
    if(!norm){assert(U===0&&V===0,'norm zero origin');stats.zeroNorm++;}
    assert(g===(x-y)*Qxy,'physical difference');
    (byQ.get(Qxy)??(byQ.set(Qxy,[]),byQ.get(Qxy))).push([x,y]);
    (differences.get(g)??(differences.set(g,[]),differences.get(g))).push([x,y]);
  }
  for(let i=0;i<31;i++)for(let j=i+1;j<31;j++)
  for(let k=j+1;k<31;k++)for(let l=k+1;l<31;l++){
    const X=[i,j,k,l].map(t=>Aset[t]), S=X.reduce((s,x)=>s+f(x),0);
    (shores.get(S)??(shores.set(S,[]),shores.get(S))).push(X);
  }
  let found=0;
  outer:for(const lists of shores.values())for(let i=0;i<lists.length;i++)for(let j=0;j<i;j++){
    const X=lists[i],raw=lists[j];if(X.some(x=>raw.includes(x)))continue;
    const Y=raw.map((x,i)=>raw[(i+found%4)%4]);
    const q=X.map((x,i)=>Q(x,Y[i])), G=X.map((x,i)=>f(x)-f(Y[i]));
    if(q.some(x=>!x))continue;
    for(let h=0;h<4;h++){
      const k=(h+1)%4,C=G[h]+G[k],early=[0,1,2,3].filter(i=>i!==h&&i!==k);
      if(!C)continue;
      assert(C===-G[early[0]]-G[early[1]],'physical prefix level');
      assert(C%gcd(q[h],q[k])===0,'unseen norms share only old C');
      assert(byQ.get(q[h]).some(([x,y])=>x===X[h]&&y===Y[h]),'headless read');stats.exactLookup++;
      assert(differences.get(C-G[h]).some(([x,y])=>x===X[k]&&y===Y[k]),'exact last chord');
      stats.complements++;
      const earlyA=6*a*q[early[0]]*q[early[1]];
      // Work prime by prime (the integer word itself may exceed JS exact range).
      for(const l of [2,3,5,7]){
        const u=1+(found+h)%(l-1), v=(found+2*h)%l;
        const vals=[...new Set([...q.flatMap(w=>factor(w).map(z=>z[0])),...factor(C).map(z=>z[0])])];
        const valuation=(s,p)=>factor(s).find(z=>z[0]===p)?.[1]??0;
        const seen=factor(q[h]).filter(([p,k])=>C%p&&earlyA%p&&k%l);
        const D=seen.reduce((d,[p])=>d*p,1);
        const d=residue(q[h],l,C*earlyA);
        assert(abs(q[h])%abs(d)===0&&abs(q[h])%D===0,'true l-free part/radical');
        assert(gcd(D,q[k])===1&&gcd(D,q[early[0]]*q[early[1]])===1,'all three private matchings');
        stats.privateRadicalChecks++;
        for(const p of vals)if(C%p){
          const w=powmod(u*valuation(q[h],p)+v*valuation(q[k],p),l);
          if(w&&valuation(q[h],p))assert(!valuation(q[k],p),'valuation allocator');
          const dRecon=p**(valuation(q[h],p)%l);
          assert(powmod(u*valuation(dRecon,p),l)===(valuation(q[h],p)?w:0),'reduced class invertible');
          stats.mixedClassChecks++;
          if(w)stats.outsideAllocation++;
        }
        if(q[h]<0||q[k]<0)stats.negativeWord++;
      }
    }
    stats.octets++;if(++found===155)break outer;
  }
}
assert(stats.octets>=500&&stats.outsideAllocation>=1500&&stats.zeroNorm&&stats.negativeWord,'nonvacuous gates');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;