"use strict";
const ck=(b,x)=>{if(!b)throw Error(x);};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const md=(a,m)=>((a%m)+m)%m;
function run(){
 let raw=0,distinct=0,largeR=0,largeW=0,modes=0;
 for(let a=-4n;a<=4n;a++)if(a)for(let b=1n;b<=22n;b++)for(let u=1n;u<=27n;u++)if(gcd(b,u)===1n){
  for(let q=-16n*b;q<=-2n*b;q++)if(md(a+q*u*u,2n*b)===0n){
   const r=4n*b*b*q,C=-2n*a-3n*q*u*u,W=(C-a)*u/b;
   ck(W%2n===0n,"parity");const A=(r+W)/2n,B=(r-W)/2n;
   const f=y=>y**3n-3n*a*a*y,h=-(11n+b+u);
   ck(f(A)+f(B)+f(C)===2n*f(r/2n)-2n*a**3n,"real fixed-head score");
   const g1=gcd(C-a,W),g2=gcd(C-a,r);
   if(C!==a){ck(g1===abs(C-a)/b&&g2%b===0n&&g1*g2>=abs(C-a),"same three-root divisor pair");}
   if(g1>=g2)largeW++;else largeR++;
   raw++;if(new Set([h,A,B,C].map(x=>String(abs(x)))).size===4)distinct++;
  }
 }
 const P=x=>x*x*x-3*x, xs=[-9,-8,-3,0,2,4,7,13,17], ef=x=>[Math.cos(x),Math.sin(x)];
 for(let m=2;m<=41;m++)for(let j=1;j<8;j++) {
  const t=j*.0834;
  let mean=0,R=0,I=0;
  for(let k=0;k<m;k++){
   let Sr=0,Si=0;for(const x of xs){const z=ef(t*P(x)+2*Math.PI*k*x/m);Sr+=z[0];Si+=z[1];}
   mean+=(Sr*Sr+Si*Si)/m;
  }
  for(const x of xs)for(const y of xs)if((x-y)%m===0) {
   const z=ef(t*(P(x)-P(y)));R+=z[0];I+=z[1];
  }
  ck(Math.abs(mean-R)<1e-9&&Math.abs(I)<1e-9,"ordinary difference after modular AMGM");
  modes++;
 }
 return {raw,distinct,largeR,largeW,modes};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
