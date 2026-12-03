// Reverse pure Mellin B09: actual balanced quotients and the cubic infinity jets.
// Finite analogues do not certify the geometric cyclic-cover argument.
function run(){
  const out={tuples:0,signedEntries:0,eigensums:0,jetChecks:0,maxScaledPartial:0};
  for(const p of [13,17,19,23,29]){
    const m=x=>(x%p+p)%p, pow=(a,n)=>{let v=1;for(;n;n>>=1,a=m(a*a))if(n&1)v=m(v*a);return v;};
    const I=Array.from({length:p},(_,x)=>pow(x,p-2));
    const lg=[];for(let g=2;g<p;g++){let z=1,s=0,ls=[];do{ls[z]=s++;z=m(z*g);}while(z!==1);if(s===p-1){Object.assign(lg,ls);break;}}
    for(const kap of [0,1,4])for(let a=0;a<p;a+=2) {
      const Pa=m(3*a*a+kap); if(!Pa)continue;
      const f=x=>m(x*x*x+kap*x), Q=(x,y)=>m(x*x+x*y+y*y+kap);
      const candidates=[];
      for(let b=0;b<p;b++)if(b!==a&&f(a)!==f(b)&&m(3*b*b+kap)){
        const r=m(a-b), C=m(Q(a,b)*I[r]);if(m(C*C-kap)===0||candidates.some(o=>o.C===C))continue;
        // x/y = a z + P'(a) z² + P'(a)(3a−2b)z³; the constant
        // terms of c(a,x) and c(b,y) after their common −1/z agree.
        const jet=m(Pa*(3*a-2*b));
        if(m(-3*a+jet*I[Pa])!==m(-2*b))throw Error("bad cubic infinity jet");
        out.jetChecks++;
        candidates.push({b,r,C});
      }
      for(let n=2;n<=Math.min(6,candidates.length);n+=2){
        const T=candidates.slice(0,n).map((u,i)=>({...u,e:i<n/2?1:-1}));
        for(const d of [2,p-1])if((p-1)%d===0)for(let h=1;h<d;h++){
          const fpart=z=>(z%d+d)%d;
          const U=T.reduce((s,t)=>s+fpart(h*t.e),0), V=T.reduce((s,t)=>s+fpart(-h*t.e),0);
          if(U%d||V%d||U+V!==n*d||U===0||V===0)throw Error("wrong eigensheaf class");
          out.eigensums++;
        }
        let re=0,im=0;
        for(let x=0;x<p;x++)for(let y=0;y<p;y++){
          const j=m(x-y), G=m(f(x)-f(y)), A=m(f(a)-f(x)); if(!j||!G||!A)continue;
          const cs=m(Q(x,y)*I[j]);
          let exact=1,reduced=1,ok=true;
          for(const {b,r,C,e} of T){
            const N=m(Q(x,y)-C*j), D=m(Q(a,b)-cs*r), B=m((a-x)*Q(b,y)-(b-y)*Q(a,x));
            if(!N||!D||!B){ok=false;break;}
            const Z=m(j*I[G]*A*D*I[B]), S=m(-r*I[j]*N*I[B]);
            exact=m(exact*(e===1?Z:I[Z]));reduced=m(reduced*(e===1?S:I[S]));
          }
          if(!ok)continue;
          if(exact!==reduced)throw Error("balanced physical quotient factorization");
          const theta=2*Math.PI*lg[reduced]/(p-1);
          re+=Math.cos(theta);im+=Math.sin(theta);out.signedEntries++;
        }
        out.maxScaledPartial=Math.max(out.maxScaledPartial,Math.hypot(re,im)/p);out.tuples++;
      }
    }
  }
  return out;
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
