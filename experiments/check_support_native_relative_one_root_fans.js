'use strict';
function run(p,k){
  const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
  const h=iv[2], f=Array.from({length:p},(_,x)=>r(x**3+k*x)), pot=x=>r(3*x*x);
  const ell=Array.from({length:p},(_,x)=>x).find(x=>r(x**3+2)===0),
    croot=r(-2*k*iv[r(ell*ell)]), exceptionalB0=r(2*ell*croot-2*k);
  const pair=Array.from({length:p},()=>[]);
  for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pair[r(f[x]+f[w])].push([x,w,r(pot(x)+pot(w))]);
  const mk=(l,n)=>{
    const [x,w,A]=l,[y,z,B]=n;
    if(new Set([x,y,z,w]).size!==4)return null;
    return [x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(f[x]-f[y])];
  };
  const qs=[];
  for(let C=1;C<3;C++)for(let l of pair[C].slice(0,16))for(let n of pair[C].slice(0,16)){
    const q=mk(l,n);if(q)qs.push(q);
  }
  const q=qs[0],q0=qs.find(v=>v[4]!==q[4]&&v[5]!==q[5]);
  const H=(a,d)=>{
    const j=iv[r(a[6]-d[6])],s=iv[r(a[7]-d[7])];
    return j&&s?r((a[10]-d[10])*((d[8]-a[8])*j-(d[9]-a[9])*s)):null;
  }, W=(a,d)=>r((d[4]-a[4])*(d[5]-a[5]));
  let live=0,double=0,singular=0,max=0,maxDouble=0,ratiosOne=0,rareCubicFactorChecks=0;
  if(k)for(let w=1;w<p;w++){
    const B=r(exceptionalB0+croot*croot*iv[r(w*w)]),s=r(ell*w+croot*iv[w]);
    if(r(s**3-(B+2*k)*s+2*f[w]))throw Error('explicit exceptional factor is not a true rational root');
    rareCubicFactorChecks++;
  }
  const counts=new Uint16Array(4*p*p*p);
  for(let C=0;C<p;C++)for(let l of pair[C])for(let n of pair[C]){
    const d=mk(l,n);if(!d)continue;
    const h1=H(q,d),h0=H(q0,d),w1=W(q,d),w0=W(q0,d);
    if(h1===null||h0===null||!w1||!w0)continue;
    const R=r(w1*iv[w0]);if(R===1){ratiosOne++;continue}
    const ia=iv[r(1-R)], ap=r((q[4]-R*q0[4])*ia),bp=r((q[5]-R*q0[5])*ia),
      cc=r((d[4]-ap)*(d[5]-bp)*iv[3]),g=r(h1-h0);
    if(!cc)throw Error('nonaffine map lacks numerator');
    live++;
    for(let slot=0;slot<4;slot++){
      const plus=slot===0||slot===3, x=d[slot],dbl=pot(x)===(plus?ap:bp);
      if(dbl){double++;
        if(!f[x]&&r(cc-croot*croot)===0&&(plus?bp:ap)===exceptionalB0){singular++;continue}}
      const id=((slot*p+g)*p+R)*p+x;
      max=Math.max(max,++counts[id]);if(dbl)maxDouble=Math.max(maxDouble,counts[id]);
    }
  }
  if(!double||max>84||maxDouble>84)throw Error('bad one-root test or absent double poles');
  return {p,k,live,R_equal_1:ratiosOne,double_pole_endpoint_checks:double,explicit_reducible_exceptions:singular,max_one_root_fibre:max,max_double_pole_fibre:maxDouble,rareCubicFactorChecks};
}
console.log([[47,0],[59,2],[71,3],[89,5]].map(([p,k])=>run(p,k)));
