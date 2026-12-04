'use strict';
const assert=(z,m)=>{if(!z)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p;
const F=(x,K,p)=>mod(x*x*x+K*x,p);
let checks=0,traceCases=0,tupleCases=0,bothProductExamples=0;
for(const p of [5,7,11,13])for(let K=0;K<p;K++){
 const bins=new Map();
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
  const j=mod(x-y,p),k=mod(u-v,p),J=mod(x-u,p),L=mod(y-v,p);
  if(!j||!k||!J||!L)continue;
  const d=mod(j-k,p),t=mod(F(x,K,p)-F(y,K,p)-F(u,K,p)+F(v,K,p),p);
  const G=mod(F(x,K,p)-F(y,K,p),p), g=mod(F(x,K,p)-F(u,K,p),p);
  assert(d===mod(J-L,p),'both exact ordinary defects agree');
  const h=[j,k,G,mod(j*k,p)], vv=[J,L,g,mod(J*L,p)];
  for(let a=0;a<4;a++)for(let b=0;b<4;b++){
   const key=[t,a,b,h[a],vv[b]].join(',');bins.set(key,1+(bins.get(key)||0));
  }
  if(!d){const x2=mod(x+1,p),y2=mod(y+1,p),u2=mod(u+1,p),v2=mod(v+1,p);
   const T2=mod(F(x2,K,p)-F(y2,K,p)-F(u2,K,p)+F(v2,K,p),p);
   assert(mod(T2-t,p)===mod(6*j*J,p)&&mod(6*j*J,p)!==0,'d=0, linear coefficient');
   checks++;
  }
  tupleCases++;
 }
 for(const [key,b] of bins){
  assert(b<=100*p,'crossed fixed-feature raw curve finite-field check');
  const [t,a,c]=key.split(',').map(Number);if(a===3&&c===3){assert(b<=8*p,'two product gap-root/head cap');bothProductExamples++;}
  traceCases++;
 }
}
let erasureChecks=0;
for(let m=5;m<100;m++)for(let seed=1;seed<=100;seed++){
 const S=new Set(),cap=m/50;for(let j=0;j<11;j++){const A=new Set();for(let u=0;u<Math.floor(cap);u++)A.add((seed+3*j+11*u)%m);
  for(const u of A)S.add(u);}
 assert(m-S.size>=.7*m,'eleven logarithmically short packets leave polynomial viable product');erasureChecks++;
}

const power=(a,b,p)=>{let x=1;for(let i=b;i;i>>=1,a=mod(a*a,p))if(i&1)x=mod(x*a,p);return x;};
let fixedGapChecks=0;
for(const p of [13,17,19])for(let r=1;r<p;r++)for(let s0=1;s0<p;s0++)for(const model of [0,1,2]){
 const A=(J,K,S)=>mod(r*power(J-r,p-2,p)+K*power(K-S,p-2,p),p);
 const G=(J,K)=>mod(model===0?K*K+2:100*J+K*K+2,p);
 const g0=mod(r+s0+2,p); let acceptedS=0;
 for(let s=1;s<p;s++){let okS=false;
  for(let g=0;g<p;g++){
   let H;
   witness:for(let j=1;j<p;j++)if(j!==r)for(let k=1;k<p;k++)if(k!==s&&k!==s0){
    const h=mod((G(j,k)-g)*A(j,k,s)-(G(j,k)-g0)*A(j,k,s0),p);
    if(H===undefined)H=h;
    else if(H!==h){H=null;break witness;}
   }
   if(H!==null&&H!==undefined)okS=true;
  }
  if(okS)acceptedS++;
 }
 assert(acceptedS<=2,'fixed target gap compatibility tested on explicit full two-variable source');
 fixedGapChecks++;
}
console.log(JSON.stringify({checks,tupleCases,traceCases,bothProductExamples,erasureChecks,fixedGapChecks}));