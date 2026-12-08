'use strict';
// node experiments/check_low_native_two_plain_indices.js
const assert=require('node:assert/strict');
const ps=[7,13,19];
const mod=(a,b)=>(a%b+b)%b;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a*b/gcd(a,b);
const gridP=ps.reduce(lcm,1);
const add=([a,b],[c,d])=>[a+c,b+d];
const sub=([a,b],[c,d])=>[a-c,b-d];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const sc=([a,b],c)=>[a*c,b*c];
const sq=([a,b])=>a*a+b*b;
const ee=x=>[Math.cos(2*Math.PI*mod(x,1)),Math.sin(2*Math.PI*mod(x,1))];
function close(x,y){assert(Math.abs(x-y)<1e-7*(1+Math.abs(x)+Math.abs(y)),[x,y]);}
let possible=0, dependent=0, realindices=0;
for(const [B,b0,R0] of [[1,0,1],[2,0,1],[2,1,1],[1,0,2],[1,0,3]]){
  const periods=ps.map(p=>(p-1)/gcd(B,p-1));
  const gridB=periods.reduce(lcm,1);
  const rows=ps.map((p,k)=>{
    const m=periods[k], raw=[[1,0,[1,0]],[1,(p-1)/2,[1,1]],[2,0,[2,0]],[2,(p-1)/3,[1,0]],[3,1,[0,1]]],
          R=raw.filter(([h,i],n)=>raw.findIndex(([u,v])=>u===h&&mod(v-i,m)===0)===n);
    const d2=R.reduce((z,[h,i,c])=>z+sq(c),0);
    const v=[],T=[],us=[],mus=[];
    for(let t=0;t<gridB;t++){
      const b=B*t+b0, axis=(p-1)/gcd(mod(b,p-1),p-1)<=R0;
      const phi=R.map(([h,i,c])=>mul(c,ee(b*i/(p-1))));
      const F=Array.from({length:p},(_,A)=>R.reduce((acc,[h,i,c],r)=>add(acc,mul(phi[r],ee(A*h/p))),[0,0]));
      v[t]=F.reduce((r,x)=>r+sq(x),0)/p;
      T[t]=F.map((x,A)=>!axis&&A?[...x]:[0,0]);
      mus[t]=sc(T[t].reduce(add,[0,0]),1/p);
      const should=axis?[0,0]:sc(F[0],-1/p);
      close(sq(sub(mus[t],should)),0);
      us[t]=T[t].reduce((r,x)=>r+sq(sub(x,mus[t])),0)/p;
      assert(us[t]<=v[t]+1e-6);
    }
    close(v.reduce((a,b)=>a+b,0)/gridB,d2);
    return {m,p,v,T,us,mus,d2};
  });
  for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
    const a=rows[i],b=rows[j], cross=a.v.reduce((s,v,k)=>s+v*b.v[k],0)/gridB, ind=a.d2*b.d2;
    assert(cross<=gcd(a.m,b.m)*ind+1e-6);
    if(Math.abs(cross-ind)>1e-6) dependent++;
  }
  let got=0, should=0, best=0;
  for(let t=0;t<gridB;t++){
    should+=rows.reduce((s,r)=>s+r.us[t],0)+sq(rows.reduce((m,r)=>add(m,r.mus[t]),[0,0]));
    for(let A=0;A<gridP;A++){
      const v=sq(rows.reduce((s,r)=>add(s,r.T[t][A%r.p]),[0,0]));
      got+=v;
      if(rows.every(r=>A%r.p!==0 && (r.p-1)/gcd(mod(B*t+b0,r.p-1),r.p-1)>R0))best=Math.max(best,v);
      realindices++;
    }
  }
  close(got/(gridB*gridP),should/gridB);
  assert(best>0);
  possible++;
}
assert(dependent>=1);
for(let m=1;m<=180;m++){
  let counts=Array(m).fill(0);
  for(let r=0;r<180;r++)if(r<m)counts[r]++;
  assert(counts.every(x=>x===1));
}
console.log(JSON.stringify({ordinary_modes:possible,nonzero_tame_covariances:dependent,
                            actual_period_pairs:realindices,padded_group_sizes:180}));
