// Regression for support-relative-word-mismatched-companion-cap.md.
"use strict";
let seed=2484010835;
function gen(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n;}
function assert(x,m){if(!x)throw new Error(m);}
for(const q of [11,23,47,59,71,83,107]){
  const m=x=>(x%q+q)%q;
  const iv=Array(q).fill(0);
  for(let i=1;i<q;i++)for(let z=1;z<q;z++)if(m(i*z)===1){iv[i]=z;break;}
  const div=(a,b)=>{b=m(b);assert(b,"zero inverse");return m(m(a)*iv[b]);};
  let pairs=0,count=0,peak=0;
  for(let s=0;s<150;s++){
    const [x,y,X,Y]=Array.from({length:4},()=>gen(q));
    const J=m(x-y),K=m(X-Y),k=gen(q);
    const f=x=>m(x*x*x+k*x),Q=(x,y)=>m(x*x+x*y+y*y+k);
    const g=m(f(x)-f(y)),G=m(f(X)-f(Y));
    if(!g||!G||!J||!K||J===K||new Set([x,y,X,Y]).size!==4)continue;
    const label=(x,y,D,j,a,v)=>{
      const r=m(a-v),B=m((a-x)*Q(v,y)-(v-y)*Q(a,x));
      const N=m((f(a)-f(x))*(j*Q(a,v)-r*Q(x,y)));
      if(!r||j===r||!B||!N)return null;
      return [div(r*(D-f(a)+f(v)),j-r),div(N,D*B)];
    };
    const q2=div(-3*K*K,J-K),q1=m(-K*q2);
    for(let r=1;r<q;r++)assert(m(3*r*r+(K-r)*q2)!==0||m(-3*r*r*r+(K-r)*q1)!==0,"live vertical");
    const C=new Map();
    for(let a=0;a<q;a++){
      const v=m(a-K),A=label(x,y,g,J,a,v);if(!A)continue;
      for(let w=0;w<q;w++){
        if(v===w)continue;
        const B=label(X,Y,G,K,a,w);if(!B)continue;
        const H=m(B[0]-A[0]),M=div(B[1],A[1]);
        const r=m(a-w);
        assert(m(r*r*Q(a,w)-r*G+(K-r)*m(A[0]+H))===0,"additive curve");
        const code=H*q+M;C.set(code,(C.get(code)||0)+1);count++;
      }
    }
    for(const n of C.values()){peak=Math.max(peak,n);assert(n<=32,"Bézout degree bound");}
    pairs++;
  }
  console.log({q,cases:pairs,live:count,maxFibre:peak});
}
