// Fixed physical head: reverse moment poles for pure additive B09 graph/chord gauges.
// Run: node experiments/check_support_fixed_head_reverse_additive_b09.js
function run(){
  const out={tuples:0,singletons:0,quadratic:0,cubic:0,maxSourceCorrelationP:0};
  for(const p of [7,11,13,17,19,23]){
    const m=x=>(x%p+p)%p,pw=(x,n)=>{let v=1;for(;n;n>>=1,x=m(x*x))if(n&1)v=m(v*x);return v;};
    const I=Array.from({length:p},(_,x)=>pw(x,p-2));
    for(const k of [0,1,4])for(let a=0;a<p;a+=2){
      const f=x=>m(x*x*x+k*x), C=(j,x)=>m(f(x)-f(m(x-j)));
      for(const [xi,eta] of [[1,0],[0,1],[1,1]])for(let n=2;n<=6;n+=2){
        const pool=Array.from({length:p-1},(_,i)=>i+1).filter(r=>{
          const h=m(2*a-r), c=eta?m(xi*r*I[eta]):0;
          return !eta||m(h*h+h*c+c*c);
        });
        if(pool.length<n)continue;
        const R=pool.slice(0,n).map((r,i)=>({r,D:C(r,a), sign:i<n/2?1:-1}));
        for(const {r,D,sign} of R){
          const Rval=x=>m(sign*(xi*r+eta*(a-x))*(C(r,x)-D));
          const Sval=x=>m(3*sign*r*(x-a)*(x+a-r)*(xi*r+eta*(a-x)));
          for(let x=0;x<p;x++)if(Rval(x)!==Sval(x))throw Error("wrong pole numerator");
          if(eta){
            const h=m(2*a-r), c=m(xi*r*I[eta]), w=m(-3*sign*r*eta),
              l=m(w*(-h*c-m((h-c)*(h-c))*I[3]));
            if(!w||!l)throw Error("cubic Airy pullback would not have marked pole");
            out.cubic++;
          }else{
            if(!m(3*sign*xi*r*r))throw Error("quadratic Gauss pole");
            out.quadratic++;
          }
          out.singletons++;
        }
        let re=0,im=0;
        for(let j=1;j<p;j++)if(!R.some(z=>z.r===j)){
          for(let x=0;x<p;x++){
            const f0=C(j,x); let v=0;
            for(const {r,D,sign} of R) v=m(v+sign*(xi*r+eta*(a-x))*(f0-D)*I[m(j-r)]);
            const angle=2*Math.PI*v/p;
            re+=Math.cos(angle);im+=Math.sin(angle);
          }
        }
        out.maxSourceCorrelationP=Math.max(out.maxSourceCorrelationP,Math.hypot(re,im)/p);
        out.tuples++;
      }
    }
  }
  return out;
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
