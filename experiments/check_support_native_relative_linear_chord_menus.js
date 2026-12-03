'use strict';
const assert=(a,m)=>{if(!a)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
 const h=iv[2],f=Array.from({length:p},(_,x)=>r(x**3+k*x)),rho=Array.from({length:p},(_,x)=>x).filter(x=>r(x*x)===p-1),
  cubes=Array(p); for(let x=0;x<p;x++)cubes[r(x**3)]=x;
 const slopes=[...new Set([p-1,2,3,7,...rho.map(x=>r(-x)),...rho.map(x=>cubes[iv[r(1-x)]]).filter(x=>x!==undefined)])];
 const pairs=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pairs[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
 const mk=(a,b)=>{
  const [x,w,A]=a,[y,z,B]=b;
  return new Set([x,y,z,w]).size===4?[x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(f[x]-f[y])]:null;
 };
 let sample=[];
 for(let C=1;C<4;C++)for(let a of pairs[C].slice(0,15))for(let b of pairs[C].slice(0,15)){let q=mk(a,b);if(q)sample.push(q)}
 let q=sample[0],q0=sample.find(v=>v[4]!==q[4]&&v[5]!==q[5]&&v[6]!==q[6]&&v[7]!==q[7]);
 assert(q0,'no genuine source pair');
 const H=(q,d)=>{
  const a=iv[r(q[6]-d[6])],b=iv[r(q[7]-d[7])];
  return a&&b?r((q[10]-d[10])*((d[8]-q[8])*a-(d[9]-q[9])*b)):null;
 },W=(q,d)=>r((q[4]-d[4])*(q[5]-d[5]));
 let table=slopes.map(()=>new Uint16Array(2*p*p*p)),live=0,max=slopes.map(()=>0);
 for(let C=0;C<p;C++)for(let a of pairs[C])for(let b of pairs[C]){
  const d=mk(a,b);if(!d)continue;
  const v=H(q,d),v0=H(q0,d),w=W(q,d),w0=W(q0,d);if(v===null||v0===null||!w||!w0||w===w0)continue;
  let R=r(w*iv[w0]),G=r(v-v0);live++;
  for(let i=0;i<slopes.length;i++)for(let side=0;side<2;side++){
   const mu=r(d[2*side+1]-slopes[i]*d[2*side]),idx=((side*p+R)*p+G)*p+mu;
   max[i]=Math.max(max[i],++table[i][idx]);
  }
 }
 let coeff=0,alphaRare=0,etaRare=0;
 for(let I of rho)for(let ell=2;ell<p;ell++){
  let eta=cubes[r((1-I)*ell**3-1)];assert(eta!==undefined,'inert cube permutation');
  const a= r(1-ell),A=r(I*ell-eta),c=r((1+ell)*h),C=r((I*ell+eta)*h);
  assert(a&&A&&r(3*c*c*iv[a]**2+iv[4]),'basic nonzero coefficient');
  const al=r(a*iv[A]);
  if(r(al**3)===1){assert(al===1&&ell===r(-I)&&r(c-C)===0,'unhandled parallel asymptote');alphaRare++}
  if(!eta){etaRare++;continue}
  for(const mu of [0,1,2,13,p-1]){
   const b=r(-mu),d=r(mu*h),om=r(mu*(1-I)*ell*ell*iv[r(eta*eta)]), B=r(I*mu-om),D=r((I*mu+om)*h);
   const test=(a,b,c,d,j,m)=>{
    const F0=r(-c*iv[a]),F1=r((m-d+(j-b)*F0)*iv[a]),F2=r((j-b)*F1*iv[a]),
       M=r(m-d-c*iv[a]*(j-b));
    assert(F1===r(M*iv[a])&&F2===r(M*(j-b)*iv[a]**2),'shifted bracket expansion');
   };
   for(const src of [q,q0]){test(a,b,c,d,src[6],src[8]);test(A,B,C,D,src[7],src[9]);coeff+=2}
  }
 }
 assert(max.every(x=>x<=84),'unexpected finite test fibre over Bezout cap');
 return {p,k,live,slopes,observed_fibres:max,coeff_checks:coeff,rare_parallel_slopes:alphaRare,rare_fractional_slopes:etaRare};
}
console.log([[47,0],[89,5],[101,7]].map(([p,k])=>run(p,k)));
