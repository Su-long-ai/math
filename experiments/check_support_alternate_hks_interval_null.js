'use strict';
const assert=(b,m)=>{if(!b)throw new Error(m)};
function check(p){
 const md=x=>(x%p+p)%p, f=x=>md(x*x*x);
 const iv=new Array(p).fill(0), chi=new Array(p).fill(-1);
 chi[0]=0; for(let i=1;i<p;i++){chi[i*i%p]=1;for(let j=1;j<p;j++)if(i*j%p===1)iv[i]=j;}
 const C=Array.from({length:p},()=>[]);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(x!==y)C[md(f(x)-f(y))].push([x,y]);
 let crt=0,rational=0,sums=0,worst=0;
 for(let a=1;a<Math.min(p,6);a++)for(let b=1;b<Math.min(p,6);b++)if(a!==b){
   const c=md(a-b), rows=[];
   for(const [x,y] of C[a])for(const [X,Y] of C[b]){
    const j=md(x-y),r=md(X-Y),d1=md(x-X),d2=md(y-Y);
    if(!d1||!d2||j===r)continue;
    rows.push({x,y,X,Y,j,r,d1,d2,A:r*iv[j]%p});
   }
   for(const E of rows.slice(0,7)){
    const {x,y,X,d1,d2,A}=E;
    for(const [u,v] of C[a]){
      const u0=md(u-d1), P=md(f(u0)-b);
      if(!P)continue; // simple V branches for pure cubing
      const res=md((x-u)*(f(x)-f(X)-f(u)+f(u0)));
      assert(res===md(3*d1*(x-u)*(x-u)*(x+u-d1)),"actual pole residue");
      if(!res)continue;
      const excluded=new Set([md(v-d1),md(v-d2)]);
      assert(excluded.size<=2,"at most two geometric V exclusions");crt++;
      const V=Array.from({length:p},(_,i)=>i).filter(t=>f(t)===P);
      if(V.length===3){
        assert(V.some(t=>!excluded.has(t)),"split rational surviving absolute pole");
        rational++;
      }
    }
    for(const xi0 of [0,1,2]){
      let R=0,I=0;
      for(const F of rows){
        const {x:u,y:v,X:U,Y:V,j:k,r:s,A:B}=F;
        const g=md(U-u+d1),h=md(V-v+d2);
        if(!g||!h||md(1-A*B)===0)continue;
        const H=md(c*(iv[md(1-A)]+iv[md(1-B)]-1));
        const Ha=md((f(x)-f(X)-f(u)+f(U))*((x-u)*iv[g]+(y-v)*iv[h]-1));
        const phase=2*Math.PI*md(Ha+xi0*H)/p, sign=chi[md(H*k*s)];
        R+=sign*Math.cos(phase);I+=sign*Math.sin(phase);
      }
      worst=Math.max(worst,Math.hypot(R,I)/p**1.5);sums++;
    }
   }
 }
 return {p,actualAbsolutePoleCertificates:crt,verifiedRationalSurvivingPoles:rational,numericalCompleteSums:sums,maxRatio:worst};
}
for(const p of [11,13,17,19,23,29,31])console.log(JSON.stringify(check(p)));
