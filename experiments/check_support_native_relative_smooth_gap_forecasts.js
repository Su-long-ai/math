'use strict';
const ck=(x,m)=>{if(!x)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,inv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){inv[a]=b;break}
 const f=Array.from({length:p},(_,x)=>r(x**3+k*x)),h=inv[2],pairs=Array.from({length:p},()=>[]);
 let asympt=0;
 for(let s=1;s<p;s++)if(r(s*s+1))for(let t=1;t<p;t++){
   const g=r(t*s*s),L0=r(6*(g-t*s)**2*inv[r(1+s*s)]),L1=r(6*(g+t*s)**2*inv[r(1+s*s)]);
   ck(!r(L0+L1-12*g*t)&&!r(L1-L0-24*g*t*t*s*inv[r(g+t)]),'two leading midpoint ratios');
   asympt++;
 }
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pairs[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
 const mk=(L,N)=>{const [x,w,A]=L,[y,z,B]=N;return new Set([x,y,z,w]).size===4?[x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(f[x]-f[y])]:null};
 let pool=[];
 for(let C=1;C<4;C++)for(let L of pairs[C].slice(0,15))for(let N of pairs[C].slice(0,15)){const q=mk(L,N);if(q&&q[10])pool.push(q)}
 const q=pool[0],q0=pool.find(x=>x[4]!==q[4]&&x[5]!==q[5]&&x[6]!==q[6]&&x[7]!==q[7]);
 const H=(q,d)=>{const a=inv[r(q[6]-d[6])],b=inv[r(q[7]-d[7])];return a&&b?r((q[10]-d[10])*((d[8]-q[8])*a-(d[9]-q[9])*b)):null},
       W=(q,d)=>r((d[4]-q[4])*(d[5]-q[5]));
 const counts=[new Uint16Array(p*p*p),new Uint16Array(p*p*p)], max=[0,0],total=[0,0];
 for(let C=0;C<p;C++)for(let L of pairs[C])for(let N of pairs[C]){
  const d=mk(L,N);if(!d)continue;
  const A=W(q,d),B=W(q0,d),H1=H(q,d),H0=H(q0,d);if(!A||!B||A===B||H1===null||H0===null)continue;
  const J=r(H1-H0),R=r(A*inv[B]),D=[r(d[6]**2+d[7]**2),r(d[6]**2+d[7]**3)];
  D.forEach((s,m)=>{if(!s)return;let id=(s*p+R)*p+J;max[m]=Math.max(max[m],++counts[m][id]);total[m]++;});
 }
 return {p,k,asymptote_identities:asympt,nonzero_norm_and_cubic_targets:total,max_fixed_forecast_fibres:max};
}
console.log([[47,0],[59,2],[89,5],[101,7]].map(([p,k])=>run(p,k)));
