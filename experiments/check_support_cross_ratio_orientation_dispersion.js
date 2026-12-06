"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);}, f=x=>x**3n-6n*x;
const lev=E=>f(E[0])-f(E[1])-f(E[2])+f(E[3]);
const cj=E=>[E[0]-E[1],E[2]-E[3]], star=E=>[E[0],E[2],E[1],E[3]];
const raw=Array.from({length:15},(_,i)=>BigInt(i+2)),R=new Map();
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw){
 const E=[x,y,u,v];if(new Set(E).size!==4||!lev(E))continue;
 const t=lev(E);if(!R.has(t))R.set(t,[]);R.get(t).push(E);
}
let quadratics=0,physicalWords=0,diffExact=0;
function word(E,F){const [j,k]=cj(E),[J,K]=cj(F);return [(j-J)*(k-K),(j+K)*(k+J)];}
for(const [t,Es] of [...R].filter(x=>x[1].length>=12).slice(0,100)){
 for(const E of Es){
   const [x,y,u,v]=E,[j,k]=cj(E),[h,l]=cj(star(E)),A=j-k;
   assert(A===h-l&&lev(star(E))===t,"common physical defect, same true signed t");
   const P=X=>lev([X,X-j,X-h,X-h-k]);
   assert(P(x)===t&&P(x+2n)-2n*P(x+1n)+P(x)===6n*A,"actual translation quadratic leading coefficient 3A");quadratics++;
   for(const F of Es){
      const w0=word(E,F),w1=word(star(E),star(F));
      if(!w0.every(Boolean)||!w1.every(Boolean))continue;
      const opp0=word(F,E),opp1=word(star(F),star(E));
      assert(w0.every((v,i)=>v===opp0[i])&&w1.every((v,i)=>v===opp1[i]),"physical reciprocity in both orientations");
      if(w0[0]*w1[1]!==w0[1]*w1[0])diffExact++;
      physicalWords++;
   }
 }
}
assert(physicalWords>500&&diffExact>500,"genuinely distinct actual orientation words");
const mod=(a,p)=>(a%p+p)%p;
const pow=(a,e,p)=>{let b=1n;a=mod(a,p);for(;e;e>>=1n,a=a*a%p)if(e&1n)b=b*a%p;return b;};
let reciprocity=0;
for(const p of [31n,61n,151n])for(const v of [3n,7n,13n])for(const w of [8n,19n,22n]){
 if(mod(v+w,p)===0n)continue;
 for(let z=0n;z<p;z++){
   if(mod((z-v)*(z+w),p)===0n)continue;
   const J=mod((z-v)*pow(z+w,p-2n,p),p);
   const K=mod((-z-w)*pow(-z+v,p-2n,p),p);
   assert(J*K%p===1n&&pow(J,(p-1n)/5n,p)*pow(K,(p-1n)/5n,p)%p===1n,"reciprocal exact branches and order-five native characters");reciprocity++;
 }
}
console.log("Physical common-defect cross-ratio orientation checks:",JSON.stringify({quadratics,physicalWords,diffExact,reciprocity}));
