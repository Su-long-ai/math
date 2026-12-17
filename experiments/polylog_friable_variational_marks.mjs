// Exact BigInt regression for the finite marked-gap identities.
// Run with: node experiments/polylog_friable_variational_marks.mjs
// No assumption that a tested weight maximizes a norm.
function run() {
  const ok = (yes, why) => { if (!yes) throw new Error(why); };
  const range = n => Array.from({length:n}, (_, i) => i+1);
  const sum = xs => [...xs].reduce((s, x) => s+x, 0n);
  function choose(n, r) {
    let ans=1n;
    for (let i=0;i<r;i++) ans=ans*BigInt(n-i)/BigInt(i+1);
    return ans;
  }
  const dot = (r,s,accept) =>
    sum([...r].map(([h,n]) => accept(h) ? n*(s.get(h) || 0n) : 0n));
  const gaps = (A,B,w) => {
    const r = new Map();
    for (const x of A) for (const y of B) {
      const h=x-y;
      r.set(h,(r.get(h)||0n)+w(x)*w(y));
    }
    return r;
  };
  const all = () => true;
  const primes=[2,3,5,7,11,13];
  const stock=range(132).filter(x => primes.every(p => x%(p*p)!==0))
      .filter(x => primes.filter(p => x%p===0).reduce((d,p)=>d*p,1)===x);
  const I=x=>primes.filter(p=>x%p===0).slice(0,2);
  let words=0, labels=0, nonzero=0, mixed=0;
  for (const w of [x=>1n, x=>BigInt(1+x%7), x=>BigInt(x%5)**5n]) {
    const full=gaps(stock,stock,w);
    const energy=dot(full,full,all);
    const rows=[];
    const present=new Set(stock);
    for (const x of stock) for (const y of stock) for (const z of stock) {
      const u=z-x+y;
      if (present.has(u)) rows.push([x,y,z,u,w(x)*w(y)*w(z)*w(u)]);
    }
    words+=rows.length;
    ok(energy===sum(rows.map(t=>t[4])),"word weight");
    for (const r of [1,2]) {
      const Ds=primes.flatMap((p,i)=>r===1?[[p]]:primes.slice(i+1).map(q=>[p,q]));
      let totalW=0n,totalC=0n;
      for (const ps of Ds) {
        labels++;
        const d=ps.reduce((s,p)=>s*p,1);
        const selected=x=>ps.every(p=>I(x).includes(p));
        const unit=x=>ps.every(p=>x%p!==0);
        const A=stock.filter(selected),B=stock.filter(unit);
        const ra=gaps(A,A,w), rb=gaps(B,B,w), rab=gaps(A,B,w);
        const C=dot(rab,rb,all),W=dot(rb,rb,h=>h!==0&&h%d===0);
        const Z=dot(ra,rb,h=>h!==0&&h%d===0), J=dot(ra,ra,h=>h!==0);
        const diag=(ra.get(0)||0n)*(rb.get(0)||0n);
        ok(dot(rab,rab,all)===diag+Z,"mixed diagonal");
        ok(C*C<=dot(rb,rb,all)*(Z+diag),"first Cauchy");
        ok(Z*Z<=J*W,"second Cauchy");
        ok(C===sum(A.map(x=>w(x)*sum(B.map(y=>w(y)*(rb.get(x-y)||0n))))),
           "triple derivative");
        const directC=sum(rows.filter(([x,y,z,u])=>
          selected(x)&&unit(y)&&unit(z)&&unit(u)).map(t=>t[4]));
        const directW=sum(rows.filter(([x,y,z,u])=>
          x!==y&&(x-y)%d===0&&[x,y,z,u].every(unit)).map(t=>t[4]));
        ok(C===directC && W===directW,"literal unit word");
        if (W>0n) nonzero++;
        if (C>0n) mixed++;
        totalC+=C;totalW+=W;
      }
      const privateSum=sum(rows.map(([x,y,z,u,n])=>
        n*choose(I(x).filter(p=>[y,z,u].every(t=>t%p!==0)).length,r)));
      const gapSum=sum(rows.map(([x,y,z,u,n])=>x===y?0n:
        n*choose(primes.filter(p=>(x-y)%p===0&&[x,y,z,u].every(t=>t%p!==0)).length,r)));
      ok(privateSum===totalC && gapSum===totalW,"factorial moments");
    }
  }
  ok(mixed>0 && nonzero>0,"exercise positive cases");
  return {words,labels,nonzero,mixed};
}
console.log(run());
