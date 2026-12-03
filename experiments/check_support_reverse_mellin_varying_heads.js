// Pure Mellin with varying real modular target heads: mandatory triple and transverse companions.
// Run: node experiments/check_support_reverse_mellin_varying_heads.js
function run(){
  const out={tests:0,clean:0,mandatoryTriples:0,otherVerticalTests:0,maxBadOverHead:0,roleBlowupClasses:7};
  for(const p of [13,17,19,23,29,31]){
    const m=x=>(x%p+p)%p,pw=(x,n)=>{let v=1;for(;n;n>>=1,x=m(x*x))if(n&1)v=m(v*x);return v;};
    const I=Array.from({length:p},(_,x)=>pw(x,p-2));
    for(const kap of [0,1,4]){
      const P=x=>m(x*x*x+kap*x), Q=(x,y)=>m(x*x+x*y+y*y+kap), Pd=x=>m(3*x*x+kap);
      const badScores=new Set(Array.from({length:p},(_,i)=>i).filter(x=>!Pd(x)).map(P));
      for(let a=0;a<p;a++){
        if(badScores.has(P(a)))continue;
        const roots=Array.from({length:p},(_,i)=>i).filter(x=>P(x)===P(a));
        let bad=0;
        for(let b=0;b<p;b++)if(a!==b&&P(a)!==P(b)&&!badScores.has(P(b))){
          out.tests++;const r=m(a-b), c=m(Q(a,b)*I[r]),
            N=(x,y)=>m(Q(x,y)-c*(x-y)),
            B=(x,y)=>m((a-x)*Q(b,y)-(b-y)*Q(a,x)),
            Ny=m(a+2*b+c), Nx=m(2*a+b-c);
          if(N(a,b)||B(a,b))throw Error("not the mandatory triple");
          if(!m(Ny)||!m(Nx*Pd(a)+Ny*Pd(b))||m(c*c-kap)===0){bad++;continue;}
          let fail=false;
          for(const x of roots){
            const dis=m(c*c+6*c*x-3*x*x-4*kap);
            if(!dis){fail=true;break;}
            if(x!==a)for(let y=0;y<p;y++)if(N(x,y)===0&&B(x,y)===0){fail=true;break;}
            out.otherVerticalTests++;
          }
          if(fail){bad++;continue;}
          out.clean++;out.mandatoryTriples++;
        }
        out.maxBadOverHead=Math.max(out.maxBadOverHead,bad);
      }
    }
  }
  return out;
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
