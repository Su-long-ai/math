"use strict";
const r=23,S=[...new Set(Array.from({length:r-1},(_,i)=>(i+1)*(i+1)%r))],m=S.length;
function sum(a,b,c,d,nonzero){
 let z=0,zero=0,total=0;
 for(const v of S)for(const w of S){
  const l=(a*v-d*w)%r, h=(c*w-b*v)%r;
  if(!l&&!h)zero++;
  if(nonzero)z+=(!l?r-1:-1)*(!h?r-1:-1);
  total++;
 }
 return {zero,total,numer:nonzero?z:zero,denom:total*(nonzero?(r-1)**2:1)};
}
const resonant=sum(1,4,4,1,false),off=sum(4,1,9,1,false);
const resonant1=sum(1,4,4,1,true),off1=sum(4,1,9,1,true);
if(resonant.zero*m!==resonant.total||off.zero)throw Error("incorrect exact averaging with zero allowed");
if(off1.numer*(r-1)**3!==(-3*(r-1)-4)*off1.denom)throw Error("incorrect exact off-resonance primitive row expectation");
const table=[
 [1,4,9,16], [4,9,16,2],[9,16,2,1],[16,2,1,4], [2,1,4,9]
].map(A=>A.map(x=>x%r));
function inv(x){for(let y=1;y<r;y++)if(x*y%r===1)return y;throw Error("nonunit");}
let hist=0,raw=0;
for(let a=0;a<4;a++)for(let b=0;b<4;b++){
 const H=new Map;
 for(let i=0;i<table.length;i++){let z=table[i][a]*inv(table[i][b])%r;H.set(z,(H.get(z)||0)+1);}
 hist+=[...H.values()].reduce((s,n)=>s+n*n,0);
 for(let i=0;i<table.length;i++)for(let j=0;j<table.length;j++)
   if((table[i][a]*table[j][b]-table[j][a]*table[i][b])%r===0)raw++;
}
if(hist!==raw)throw Error("ratio buckets differ from direct four-term resonance");
console.log(JSON.stringify({r,m,resonant,off,resonant1,off1,hist,raw}));
