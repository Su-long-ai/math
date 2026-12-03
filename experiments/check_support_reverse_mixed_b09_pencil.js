// Mixed reverse B09 regression: real quotient factors, singleton horizontal poles, complete center sums.
// Run: node experiments/check_support_reverse_mixed_b09_pencil.js
function run(){
  const out={tuples:0,headVaried:0,horizontalPairs:0,geomTwoRootChecks:0,signedTerms:0,maxScaled:0};
  for(const p of [13,17,19,23,29]){
    const m=x=>(x%p+p)%p,pw=(x,n)=>{let v=1;for(;n;n>>=1,x=m(x*x))if(n&1)v=m(v*x);return v;};
    const I=Array.from({length:p},(_,x)=>pw(x,p-2));
    let L=[];for(let g=2;g<p;g++){let z=1,k=0,ls=[];do{ls[z]=k++;z=m(z*g);}while(z!==1);if(k===p-1){L=ls;break;}}
    for(const k of [0,1,3]){
      const f=x=>m(x*x*x+k*x), Q=(x,y)=>m(x*x+x*y+y*y+k), G=(x,j)=>m(f(x)-f(m(x-j)));
      for(let seed=1;seed<p;seed++)for(const fix of [false,true]){
        const T=[];
        for(let a0=0;a0<p;a0++)for(let b0=0;b0<p;b0++){
          if(T.length===4)continue;
          const a=fix?seed:m(seed+a0),b=m(seed*3+b0+a0),r=m(a-b),D=m(f(a)-f(b));
          if(!r||!D||!m(3*a*a+k)||!m(3*b*b+k)||(!fix&&T.some(t=>t.a===a)))continue;
          const c=m(Q(a,b)*I[r]);
          if(m(c*c-k)===0||T.some(t=>t.r===r||t.c===c||m(4*c*t.r-t.r*t.r-4*k)===0||m(4*t.c*r-r*r-4*k)===0))continue;
          T.push({a,b,r,D,c,e:T.length<2?1:-1});
        }
        if(T.length!==4)continue;
        out.tuples++;if(!fix&&new Set(T.map(t=>t.a)).size>1)out.headVaried++;
        for(const s of T)for(const t of T)if(t!==s){
          out.horizontalPairs++;
          const xs=Array.from({length:p},(_,x)=>x).filter(x=>Q(x,m(x-t.r))===m(s.c*t.r));
          if(xs.length){
            if(xs.length!==2||!xs.some(x=>m((t.r+t.a-x)*(G(x,t.r)-t.D))))throw Error("no horizontal pole");
            out.geomTwoRootChecks+=xs.length;
          }
        }
        let re=0,im=0;
        for(let j=1;j<p;j++)if(!T.some(t=>t.r===j))for(let x=0;x<p;x++){
          const y=m(x-j), g=G(x,j); if(!g)continue;
          let A=0,M=0,ok=true;
          for(const {a,b,r,D,c,e} of T){
            const B=m((a-x)*Q(b,y)-(b-y)*Q(a,x)), N=m(Q(a,b)-r*Q(x,y)*I[j]),V=m(f(a)-f(x));
            if(!B||!N||!V){ok=false;break;}
            const z=m(j*I[g]*V*N*I[B]);
            A=m(A+e*(r+a-x)*(g-D)*I[m(j-r)]); M+=e*L[z];
          }
          if(!ok)continue;
          const th=2*Math.PI*(A/p+M/(p-1));
          re+=Math.cos(th);im+=Math.sin(th);out.signedTerms++;
        }
        out.maxScaled=Math.max(out.maxScaled,Math.hypot(re,im)/p);
      }
    }
  }
  return out;
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
