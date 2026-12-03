'use strict';
const check=(a,m)=>{if(!a)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
 const h=iv[2],F=Array.from({length:p},(_,x)=>r(x**3+k*x)),rp=Array.from({length:p},(_,x)=>x).filter(x=>r(x*x+1)===0);
 const pairs=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pairs[r(F[x]+F[w])].push([x,w,r(3*(x*x+w*w))]);
 const mk=(a,b)=>{
  const [x,w,A]=a,[y,z,B]=b;
  return new Set([x,y,z,w]).size===4?[x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(F[x]-F[y])]:null;
 };
 let rows=[];
 for(let C=1;C<5;C++)for(let a of pairs[C].slice(0,15))for(let b of pairs[C].slice(0,15)){const q=mk(a,b);if(q)rows.push(q)}
 const q=rows[0],q0=rows.find(d=>q[4]!==d[4]&&q[5]!==d[5]&&q[6]!==d[6]&&q[7]!==d[7]);
 const W=(a,b)=>r((a[4]-b[4])*(a[5]-b[5]));
 const H=(a,d)=>{const i=iv[r(a[6]-d[6])],j=iv[r(a[7]-d[7])];return i&&j?r((a[10]-d[10])*((d[8]-a[8])*i-(d[9]-a[9])*j)):null};
 const slopes=[1,p-1,2,3,7,11].filter(a=>a<p&&r(a*a+1));
 let X=slopes.map(()=>new Uint16Array(p*p*p)),max=slopes.map(()=>0),zero=slopes.map(()=>0),count=0;
 for(let C=0;C<p;C++)for(let a of pairs[C])for(let b of pairs[C]){
  const d=mk(a,b);if(!d)continue;
  const w=W(q,d),w0=W(q0,d),g=H(q,d),g0=H(q0,d);
  if(!w||!w0||w===w0||g===null||g0===null)continue;
  const R=r(w*iv[w0]),J=r(g-g0);count++;
  slopes.forEach((a,i)=>{
   const m=r(d[6]-a*d[7]);
   if(!m)zero[i]++;
   let id=(R*p+J)*p+m;
   max[i]=Math.max(max[i],++X[i][id]);
  });
 }
 let pol=0,base=0,ordinary=0,fractional=0;
 for(let rho of rp)for(let a=1;a<p;a++)if(a!==p-1){
  const e=iv[a],u=r(rho+e),
        A=r(u**3-1+rho),B=r(3*(rho*u*u-1+rho)),C=r(-3*(1+e));
  check(r(B*B-4*A*C-3*(e**4+4*e**3+6*rho*e*e-4*e-1))===0,'leading discriminant');
  for(let g=0;g<p;g++){
    const n=r(u*g-e),v=r(g-1);
    check(r(1+n**3-(1-rho)*g**3-v*(A*v*v+B*v+C))===0,'leading factorization');pol++;
  }
  for(const mu of [1,2,3,p-1]){
    const R=r(mu*iv[r(1+a)]),t1=r(-R*R*(1+rho)*iv[r(1+a)]),r1=r(a*t1);
    check(r(3*r1-3*R*R+6*R*R+3*t1+3*rho*R*R)===0,'base finite gaps next coefficient');base++;
  }
 }
 for(const rho of rp){
  for(let g=0;g<p;g++){
    const eta=r((1+rho)*g-1);
    check(r(1+eta**3-(1-rho)*g**3-3*(rho-1)*g*(g-1)*(g+rho))===0,'ordinary gap cubic');
    ordinary++;
  }
  for(let mu=1;mu<p;mu++){
    const R2=r(-mu*iv[r(1+rho)]);
    check(r(3*mu+3*(1+rho)*R2)===0,'opposite unit gap leading balance');
    for(let ss of [2,7,13]) {
      const jj=r(q[6]-rho*(q[7]-ss));
      if(!jj)continue;
      const ds=r(q[7]-ss),sum=r(q[8]+q[9]+(1-rho)*ds*h
                  -r(q[6]**2-jj**2+rho*((q[7]-mu)**2-(ss-mu)**2))*iv[R2]);
      let sol=0;
      for(let np=0;np<p;np++) {
        let mp=r(sum-np);
        if(!r(jj*(3*mp*mp+k+jj*jj*iv[4])-ss*(3*np*np+k+ss*ss*iv[4])))sol++;
      }
      if(jj!==ss)check(sol<=2,'opposite unit gap curve midpoint count');
      fractional++;
    }
  }
 }
 check(max.every(x=>x<=84),'finite two-gap fibre');
 return {p,k,live:count,slopes,max,zero_offset_native:zero,leading_polynomial_checks:pol,finite_gap_coefficient_checks:base,ordinary_leading_checks:ordinary,opposite_unit_fractional_checks:fractional};
}
console.log([[47,0],[59,2],[89,5],[101,7]].map(([p,k])=>run(p,k)));
