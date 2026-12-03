// Actual fixed-target-head B09 factors, including every critical-head specialization.
// Run: node experiments/check_support_fixed_head_b09_witnesses.js
function run(){
  const out={rows:0,good:0,criticalGood:0,ownException:0,maxBadByHead:0,testedRealZeros:0};
  for(const p of [13,17,19,23,29]){
    const m=x=>(x%p+p)%p,pw=(x,n)=>{let v=1;for(;n;n>>=1,x=m(x*x))if(n&1)v=m(v*x);return v;};
    const I=Array.from({length:p},(_,x)=>pw(x,p-2));
    for(const k of [0,1,3,7]){
      const f=x=>m(x*x*x+k*x), R=(x,y)=>m(x*x+x*y+y*y+k);
      for(let a=0;a<p;a++){
        const crit=m(3*a*a+k)===0; let bad=0;
        for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x!==y&&x!==a&&f(x)!==f(y)){
          out.rows++;
          const j=m(x-y), c=m(R(x,y)*I[j]), L=m(a+c), M=m(a*a+k-c*a),
            B=b=>m((a-x)*R(b,y)-(b-y)*R(a,x)), N=b=>m(b*b+L*b+M);
          const discr=m(L*L-4*M), eps=f(x)===f(a);
          if(crit) {
            const b=m(-2*a-c);
            if(N(a)||N(b))throw Error("critical factorization");
            if(b===a||B(b)===0||eps||f(b)===f(y)){bad++;continue;}
            out.criticalGood++;
          }else{
            const coeff=m(y-R(a,x)*I[m(a-x)]);
            const constB=m(B(0)*I[m(a-x)]);
            const both=L===coeff&&M===constB;
            const lv=m(L*L-M+k), co=m(L*M-f(y));
            const vcommon=lv===0?co===0:N(m(-co*I[lv]))===0;
            if(discr===0||both||eps||vcommon){bad++;continue;}
            if(N(a)===0)throw Error("own gap zero");
            const roots=Array.from({length:p},(_,b)=>b).filter(b=>N(b)===0);
            if(roots.length && !roots.some(b=>B(b)!==0&&f(b)!==f(y)))throw Error("no real simple witness");
            out.testedRealZeros+=roots.length;
          }
          out.good++;
        }
        out.maxBadByHead=Math.max(out.maxBadByHead,bad/p);out.ownException+=bad;
      }
    }
  }
  return out;
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
