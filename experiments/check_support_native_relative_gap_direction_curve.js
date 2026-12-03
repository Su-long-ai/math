'use strict';
const ck=(x,msg)=>{if(!x)throw Error(msg)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(r(x*y)===1){iv[x]=y;break}
 const a=2,b=3,u=4,v=7,c=143;
 const F=(x,y)=>r((x-a*y-u)*(x-b*y-v)-c);
 let finite=0,steps=0;
 // Ordinary slope infinity constant forecast r=a*t+u (or b*t+v).
 for(const [A,U] of [[a,u],[b,v]]){
  const fd=r(2*A-a-b),fd1=r(-u*(A-b)-v*(A-a));
  ck(r(-fd1*iv[fd])===U,'wrong top homogeneous affine asymptote');steps++;
 }
 const rho=Array.from({length:p},(_,x)=>x).filter(x=>r(x*x+1)===0);
 const limits=[];
 for(let R=1;R<p;R++)if(!F(R,-R)){
  const l=r((1+a)*R-u),m=r((1+b)*R-v),fr=r(l+m),ft=r(-a*m-b*l);
  if(!fr||!ft||fr===ft||!r(fr*fr+ft*ft))continue;
  limits.push(R);
  for(let I of rho){const S=r(-R*R*(1+I)),t1=r(S*fr*iv[r(fr-ft)]),r1=r(-ft*t1*iv[fr]);
   ck(r(r1+t1)===S&&!r(fr*r1+ft*t1),'bounded-gap conic jet');finite++;}
 }
 const h=iv[2],f=Array.from({length:p},(_,x)=>r(x**3+k*x)),pairs=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pairs[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
 const mk=(L,V)=>{const [x,w,A]=L,[y,z,B]=V;return new Set([x,y,z,w]).size===4?[x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(f[x]-f[y])]:null};
 let set=[];
 for(let C=1;C<4;C++)for(let L of pairs[C].slice(0,15))for(let V of pairs[C].slice(0,15)){let q=mk(L,V);if(q)set.push(q)}
 const q=set[0],q0=set.find(s=>s[4]!==q[4]&&s[5]!==q[5]&&s[6]!==q[6]&&s[7]!==q[7]);
 const W=(q,d)=>r((d[4]-q[4])*(d[5]-q[5]));
 const H=(q,d)=>{const j=iv[r(q[6]-d[6])],s=iv[r(q[7]-d[7])];return j&&s?r((q[10]-d[10])*((d[8]-q[8])*j-(d[9]-q[9])*s)):null};
 let total=0,max=0,counts=new Uint16Array(p*p);
 for(let C=0;C<p;C++)for(let L of pairs[C])for(let V of pairs[C]){
  const d=mk(L,V);if(!d||F(d[6],d[7]))continue;
  const a=W(q,d),b=W(q0,d),g=H(q,d),g0=H(q0,d);
  if(!a||!b||a===b||g===null||g0===null)continue;
  total++;max=Math.max(max,++counts[r(a*iv[b])*p+r(g-g0)]);
 }
 ck(max<=168&&total>10,'unexpected degree-two test');
 return {p,k,infinity_offset_checks:steps,real_bounded_gap_limits:limits,finite_tangent_checks:finite,actual_native_targets:total,max_relative_fibre:max};
}
console.log([[47,0],[59,2],[89,5],[101,7],[113,3]].map(([p,k])=>run(p,k)));
