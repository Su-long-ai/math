'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
 const a=Array.from({length:p},(_,i)=>i).find(x=>r(x*x+1)===0), h=iv[2],
       f=Array.from({length:p},(_,x)=>r(x**3+k*x));
 const G=(u,v)=>r((1-a)*v**3+3*(1+a)*u*v*v+3*(1-a)*u*u*v+(1+a)*u**3+4*k*((1+a)*v+(1-a)*u));
 const pair=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pair[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
 const mk=(A,B)=>{const [x,w,U]=A,[y,z,V]=B;return new Set([x,y,z,w]).size===4?[x,y,z,w,U,V,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(f[x]-f[y])]:null};
 const seed=[];
 for(let C=1;C<4;C++)for(let l of pair[C].slice(0,15))for(let n of pair[C].slice(0,15)){
    const t=mk(l,n);if(t)seed.push(t);
 }
 const q=seed[0],q0=seed.find(x=>x[4]!==q[4]&&x[5]!==q[5]&&x[10]&&x[6]!==q[6]&&x[7]!==q[7]);
 const H=(q,d)=>{let A=iv[r(q[6]-d[6])],B=iv[r(q[7]-d[7])];return A&&B?r((q[10]-d[10])*((d[8]-q[8])*A-(d[9]-q[9])*B)):null},
   W=(q,d)=>r((d[4]-q[4])*(d[5]-q[5]));
 let test=0,good=0,max=0,fibres=new Uint16Array(p*p*p),bucket=new Uint16Array(p*p*p),cap=0;
 for(let c=0;c<p;c++)for(let L of pair[c])for(let N of pair[c]){
  const d=mk(L,N);if(!d)continue;
  const [x,y,z,w,A,B,g,t]=d,mu=r(g-a*t),u=r(y+a*z),U=r(x+a*w),vp=r(x-a*w),vn=r(y-a*z);
  if(!mu)continue;
  assert(r(U-u)===mu,'actual offset provenance');
  assert(A===r(3*U*vp)&&B===r(3*u*vn)&&G(U,vp)===G(u,vn),'actual affine isotropic coordinates');
  if(A&&B)cap=Math.max(cap,++fibres[(mu*p+A)*p+B]);
  test++;
  const w1=W(q,d),w0=W(q0,d),J=H(q,d),J0=H(q0,d);
  if(!w1||!w0||w1===w0||J===null||J0===null)continue;
  const id=(mu*p+r(w1*iv[w0]))*p+r(J-J0), n=++bucket[id];
  max=Math.max(max,n);good++;
 }
 assert(cap<=8,'nonzero-offset potential map not finite at degree eight');
 let plane_checks=0;
 for(let mu=1;mu<p;mu++)for(let shift=0;shift<p;shift++){
   let A=r((1+a)*mu+(1-a)*shift),B=r((1-a)*mu+(1+a)*shift);
   assert(A||B,'unexpected affine linear factor');
   plane_checks++;
 }
 return {p,k,a,test,potential_fibre_cap_observed:cap,good,max_relative_offset_fibre:max,plane_checks};
}
console.log([[29,0],[41,2],[53,3],[89,5]].map(([p,k])=>run(p,k)));
