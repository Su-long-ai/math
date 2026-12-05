'use strict';
const ok=(b,msg)=>{if(!b)throw Error(msg)};
let hilbert=0,sample=0,heads=0;
for(let d=1;d<=30;d++){
 for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++){
  if(!a&&!b&&!c)continue;
  const lm=[a,b,c], omission=lm.findIndex(x=>x>0);
  let N=0,no=0;
  for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)for(let k=0;k<=d-i-j;k++){
   const m=[i,j,k],div=m.every((x,e)=>x>=lm[e]);
   if(!div)N++;
   if(!m[omission]){no++;ok(!div,"omitted variable standard monomial")}
  }
  ok(no===(d+1)*(d+2)/2 && N>=no,"carrier linear-space dimension");
  hilbert++;
 }
}
for(let Q=10;Q<=1000;Q+=11)for(let k=1;k<10;k++){
 const tau=k/10, r=Math.ceil(11*Math.pow(Q,2-tau)),d=Math.ceil(2*Math.sqrt(r));
 ok((d+1)*(d+2)/2>=2*r,"second interpolation count");
 sample++;
}
for(let kappa=-5;kappa<=5;kappa++)for(let Z=-20;Z<=20;Z++)for(let W=-20;W<=20;W++){
 if(Z===W)continue;
 const Ga=j=>j*j*j-3*Z*j*j+(3*Z*Z+kappa)*j;
 const Gb=j=>j*j*j-3*W*j*j+(3*W*W+kappa)*j;
 for(const j of [-3,0,4])ok(Ga(j)-Gb(j)===3*j*(Z-W)*(Z+W-j),"distinct signed-head graph");
 heads++;
}
console.log(JSON.stringify({hilbert,sample,heads}));
