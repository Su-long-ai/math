'use strict';
const ps=[29,37,43,53,61,67], T=2, h=1;
let stats=[];
for(const p of ps){
 const red=x=>(x%p+p)%p, pow=(x,n)=>{let a=1;for(x=red(x);n;n>>=1,x=x*x%p)if(n&1)a=a*x%p;return a;},iv=x=>{if(!red(x))throw Error('zero inverse');return pow(x,p-2);};
 const f=(j,k,g)=>red(g*g*(g-T)*(g-T)+j*k*g*(g-T)+(j*k)**3);
 const V=[];
 for(let j=1;j<p;j++)for(let k=1;k<p;k++)for(let g=0;g<p;g++)if(!f(j,k,g))V.push({j,k,g,P:red(j*k)});
 const inf=e=>red(e.j*(1-(e.g-T)*iv(h)));
 const good=V.filter(e=>e.g!==T&&inf(e)!==0);
 if(!good.length)throw Error('no finite examples');
 let coeff=0,nonsq=0;
 for(const e of good){
   const a=inf(e);
   const r=(TT,s)=>red(e.j*((e.g-T-TT)*e.k-h*(e.k-s))*iv((e.g-T-TT)*s-h*(e.k-s)));
   if(r(0,0)!==a)throw Error('boundary solve');
   const s1=red(-T*iv(a)); // s/T coefficient, slope one
   const B1=red(T*T+a*T*s1);
   const T1=red(-a*iv(T)); // T/s coefficient, slope one
   if(B1||red(T1*s1)!==1)throw Error('primitive Newton face');
   if(pow(-T,(p-1)/2)!==1)nonsq++; // slope one-half leading coefficients are then in F_{p^2}, not F_p
   coeff++;
 }
 const edge=(e,f)=>e.j!==f.j&&e.k!==f.k&&red((e.g-f.g)*(e.P-f.P)-h*(e.j-f.j)*(e.k-f.k))===0;
 let lo=Infinity, hi=0, walks=0, walkLo=Infinity, walkHi=0, prs=0;
 const refs=Array.from({length:Math.min(45,good.length)},(_,i)=>good[Math.floor(i*good.length/Math.min(45,good.length))]);
 const near=refs.map(a=>V.filter(b=>edge(a,b)));
 for(const a of near){lo=Math.min(lo,a.length);hi=Math.max(hi,a.length);}
 for(let i=0;i<refs.length;i++)for(let j=0;j<i;j++){
   if(inf(refs[i])===inf(refs[j]))continue;
   let w=0;for(const a of near[i])for(const b of near[j])if(edge(a,b))w++;
   walks+=w;walkLo=Math.min(walkLo,w);walkHi=Math.max(walkHi,w);prs++;
 }
 stats.push({p,total:V.length,good:good.length,coeff,nonsq,degree:[lo,hi],walks:[walkLo,walkHi],avg:walks/prs,prs});
}
console.log(JSON.stringify(stats));
