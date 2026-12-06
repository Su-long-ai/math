#!/usr/bin/env node
"use strict";
const mod=(a,p)=>(a%p+p)%p,ok=(x,m)=>{if(!x)throw Error(m)};
const P=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
const J=(x,y,s,t)=>{
  const b=(t*t+1n)**2n,d=4n*t*(t*t-1n),C=b-d*t;
  const K=s*s*(x-y)**2n*b*b-2n*s*(x+y)*(x*y-s*s)*b*d+(x*y+s*s)**2n*d*d;
  const H=z=>z*z*(z*z-s*s)**2n*((z*z+s*s)**2n-4n*t*s*z*(z*z-s*s));
  return s*s*C*K*H(x)*H(y);
};
function pow(x,n,p){let r=1n;while(n){if(n&1n)r=mod(r*x,p);n>>=1n;x=mod(x*x,p);}return r;}
function chi(x,p){return !mod(x,p)?0:pow(x,(p-1n)/2n,p)===1n?1:-1;}
function arm(r,k,t) {
  const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
  const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
  return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
const E=Array.from({length:4},(_,i)=>arm(16n,1n,BigInt(113+i)));
const F=Array.from({length:4},(_,i)=>arm(1n,2n,BigInt(187+i)));
let parse=0, gram=0, recv=0, both=0;
for(const [I_0,I_1] of [[[11,13],[17,19]],[[13,17],[19,23]],[[17,19],[23,29]]]) {
  const bank=I_0.flatMap(p=>I_1.map(q=>[p,q])),L=I_0.concat(I_1).reduce((r,p)=>r*p,1);
  for(const t of [7n,12n,17n,23n]) {
    const hist=new Float64Array(L), data=[];
    for(const a of E)for(const b of F){
      ok(a.s===b.s&&new Set([...a.raw,...b.raw]).size===8,"real same-score pair");
      const z=P(a.N,b.N,a.s,t), j=J(a.N,b.N,a.s,t);if(!z||!j)continue;
      for(const [p,q] of bank) {
        const R=p*q, C=chi(j,BigInt(p))*chi(j,BigInt(q)),k=Number(mod(z,BigInt(R)));
        if(!C)continue;
        data.push({p,q,R,k,C,z});
        for(let b0=0;b0<R;b0++){
          let g=C;for(const r of [p,q])g*=((k-b0)%r===0?1:0)-1/r;
          hist[b0*(L/R)]+=g;
        }
      }
    }
    let pl=0;
    for(let xi=0;xi<L;xi++){
      let rr=0,ii=0;
      for(const {p,q,R,C,k} of data) if(xi%p&&xi%q) {
        const a=2*Math.PI*((xi*k)%R)/R;rr+=C*Math.cos(a);ii+=C*Math.sin(a);
      }
      pl+=rr*rr+ii*ii;
    }
    const pp=hist.reduce((s,x)=>s+x*x,0);
    ok(Math.abs(pp-pl/L)<1e-7*(1+pp),"exact additive period Parseval verification");parse++;
    for(const a of data)for(const b of data) {
      const common=[a.p,a.q].filter(p=>b.p===p||b.q===p);
      const D=common.reduce((r,p)=>r*p,1),U=a.R/D,V=b.R/D;
      const z=a.z*BigInt(V)-b.z*BigInt(U);
      for(let h=0;h<D;h++){
        const k1=h*U,k2=h*V;
        for(const p of common)
          ok((mod(a.z-BigInt(k1),BigInt(p))===0n&&mod(b.z-BigInt(k2),BigInt(p))===0n)
            ?mod(z,BigInt(p))===0n:true,"CRT scaled collision");
      }
      gram++;
    }
  }
}
const X=Array.from({length:9},(_,i)=>BigInt(i+1)), t1=17n,t2=23n;
for(const c of [0n,2n,7n]) {
  const S=new Map();
  for(const x of X)for(const y of X)for(const u of X)for(const v of X){
    if(new Set([x,y,u,v]).size<4)continue;
    const h=x-y,k=u-v,H=x*x+x*y+y*y+c,K=u*u+u*v+v*v+c;
    const s=h*H-k*K,N=k*H-h*K;if(!s)continue;
    if(!S.has(s))S.set(s,new Set());S.get(s).add(N);
  }
  const labels=new Map();
  for(const [s,vals] of S)for(const a of vals)for(const b of vals) {
    const g=P(a,b,s,t1),h=P(a,b,s,t2);if(g===h)continue;
    ok((g-h)%s===0n,"exact score divisor");recv++;
    const key=[s,g,h].join(",");
    labels.set(key,(labels.get(key)||0)+1);
    both++;
  }
  for(const k of labels.values())ok(k<=16,"finite fixed exact s shape");
}
ok(gram>50,"not enough physical crossed packet entries");
console.log(JSON.stringify({trueBankParseval:parse,crossPacketFourier:gram,rootSumDivisors:recv,absoluteLabelChecks:both}));
