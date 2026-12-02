"use strict";
function test() {
  const ok=(a,msg)=>{if(!a)throw new Error(msg);};
  const mod=(a,m)=>((a%m)+m)%m;
  const X=[99,94,35,24,49,17,13,5], S=X.map(x=>x**3);
  const add=(M,k,v)=>M.set(k,(M.get(k)||0)+v);
  const quartic=new Map(), chords=new Map();
  for(const x of S)for(const y of S){
    add(chords,x-y,1);
    for(const z of S)for(const w of S)add(quartic,x-y-z+w,1);
  }
  let groups=0, primitiveCensus=0, exactPairs=0;
  for(const q of [5,7,17,23,47,53,101]){
    const m=q*q, rows=Array.from({length:q},()=>Array(q).fill(0));
    for(const [v,k] of chords){
      const s=mod(v,q), j=mod((v-s)/q,q);
      rows[s][j]+=k;
    }
    const left=Array(q).fill(0), right=Array(q).fill(0);
    for(const row of rows) for(let i=0;i<q;i++)for(let j=0;j<q;j++)
      left[mod(i-j,q)]+=row[i]*row[j];
    for(const [v,k] of quartic) if(v%q===0)
      right[mod(v/q,q)]+=k;
    ok(left.every((v,i)=>v===right[i]),"exact group-ring response after complete high numerator");
    const near=left.reduce((x,y)=>x+y,0);
    for(let b=0;b<q;b++){
      let re=0,im=0;
      for(let j=0;j<q;j++){
        re+=left[j]*Math.cos(2*Math.PI*b*j/q);
        im+=left[j]*Math.sin(2*Math.PI*b*j/q);
      }
      ok(re>=-1e-8&&Math.abs(im)<1e-8&&re<=near+1e-8,"sampled spectral nonnegative and bounded by base digit");
      if(b)++primitiveCensus;
    }
    ++groups; exactPairs+=near;
  }
  // Exact exponent comparisons for equation (1), not sampled asymptotic evidence.
  // For k=2, -1+(39/20)/2=-1/40 < -1/20000.
  ok(1*20000>40,"second-derivative margin");
  for(let k=2;k<=7;k++){
    const u=2**k-2;
    ok(20000>100*u,"first-term power margin");
    if(k>2){
      const v=2**(k-2);
      // 1/v - 101/(100*u) > 1/20000.
      ok((100*u-101*v)*20000>100*u*v,"higher-derivative second term");
    }
  }
  return {groups,primitiveCensus,exactPairs,actualQuartets:S.length**4};
}
if (typeof module!=="undefined"&&require.main===module) console.log("PASS",JSON.stringify(test()));
