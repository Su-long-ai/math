'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
function run(p,k){
  const r=x=>(x%p+p)%p, inv=Array(p).fill(0);
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){inv[a]=b;break}
  const f=Array.from({length:p},(_,x)=>r(x*x*x+k*x));
  const paired=Array.from({length:p},()=>[]), half=inv[2];
  const bad=x=>[x,x+2*k,x+6*k,x+4*k,x-2*k,2*(x+2*k)**3-x*(x+6*k)**2].some(a=>!r(a));
  for(let x=0;x<p;x++)for(let w=0;w<p;w++)
    if(x!==w&&!bad(r(3*(x*x+w*w))))paired[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
  function make(l,n,C){
    const [x,w,A]=l,[y,z,B]=n;
    if(new Set([x,y,z,w]).size!==4)return null;
    return [x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*half),r((z+w)*half),r(f[x]-f[y]),C];
  }
  const sample=[];
  for(let C=1;C<4;C++)for(let l of paired[C].slice(0,20))for(let n of paired[C].slice(0,20)){
    const q=make(l,n,C);if(q)sample.push(q);
  }
  const q=sample[0], q0=sample.find(a=>a[4]!==q[4]&&a[5]!==q[5]);
  assert(q&&q0,'missing real source pair');
  const H=(a,d)=>{
    const g1=inv[r(a[6]-d[6])],g2=inv[r(a[7]-d[7])];
    if(!g1||!g2)return null;
    return r((a[10]-d[10])*((d[8]-a[8])*g1-(d[9]-a[9])*g2));
  };
  const W=(a,d)=>r((d[4]-a[4])*(d[5]-a[5]));
  const buckets=Array(p*p), maxper=Array(p*p).fill(0);
  let live=0, max=0, groups=0, maxFixedC=0;
  for(let C=1;C<p;C++){
    if(!r(27*C*C+16*k**3))continue;
    const counts=new Map;
    for(let l of paired[C])for(let n of paired[C]){
      const d=make(l,n,C);if(!d)continue;
      const v=H(q,d),v0=H(q0,d),w=W(q,d),w0=W(q0,d);
      if(v===null||v0===null||!w||!w0||w===w0)continue;
      const key=r(v-v0)*p+r(w*inv[w0]);
      if(!buckets[key]){buckets[key]=new Map;groups++}
      const pot=d[4]*p+d[5];
      (buckets[key].get(pot)??buckets[key].set(pot,new Set).get(pot)).add(C);
      maxFixedC=Math.max(maxFixedC,counts.set(key,(counts.get(key)||0)+1).get(key));live++;
    }
  }
  for(let B of buckets){if(!B)continue;
    // Choose an actual reference target. Remove all potentials sharing either of its axes.
    // A nonidentity live ratio gives an injective graph on both axes (one potential point).
    const scores=new Set;let first=true;
    for(let [pot,Cs] of B){if(first){first=false;continue}for(let C of Cs)scores.add(C)}
    max=Math.max(max,scores.size);
  }
  assert(max>p/30,'broad true residue score pool unexpectedly absent');
  return {p,k,live_targets:live,native_buckets:groups,max_fixed_score_fibre:maxFixedC,distinct_scores_off_one_actual_target:max};
}
console.log([[47,0],[83,2],[107,0],[131,5]].map(([p,k])=>run(p,k)));
