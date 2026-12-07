// Exact p^2 digit histograms for the actual nonzero paired alternate scalar on old C and old score residues.
'use strict';
let reg=0,crit=0,lifts=0,os=0;const rem=(a,p)=>(a%p+p)%p,ok=b=>{if(!b)throw Error('failed digit check')};
for(const p of [5,7,11,13])for(const kap of [0,1,-3]){
 const f=x=>x*x*x+kap*x,df=x=>3*x*x+kap;
 const g=(x,y)=>f(x)-f(y),mark=(E,F)=>{
  const [x,y,X,Y]=E,[u,v,U,V]=F,a=x-u,b=y-v,c=X-U,d=Y-V,D=(a-c)*(b-d),Cp=g(x,X)-g(u,U);
  return BigInt(Cp)*BigInt(D)*BigInt(b)*BigInt(d)*BigInt(a*b-c*d)
 },P=BigInt(p),P2=P*P;
 let got=0;
 for(let x=1;x<p && got<2;x++)for(let y=1;y<p && got<2;y++)for(let X=1;X<p && got<2;X++)for(let Y=1;Y<p && got<2;Y++){
  const E=[x,y,X,Y],G=g(x,y),g0=g(X,Y);
  if(new Set(E).size<4||[G,g0,G-g0].some(v=>!rem(v,p)))continue;
  const curve=t=>{const z=[];for(let u=0;u<p;u++)for(let v=0;v<p;v++)if(rem(g(u,v)-t,p)===0)z.push([u,v]);return z};
  const T=curve(G),D=curve(g0);if(T.length<3||D.length<3||[...T,...D].some(([a,b])=>!rem(df(a),p)&&!rem(df(b),p)))continue;
  const DL=(a,b,t)=>{const l=[];for(let i=0;i<p;i++)for(let j=0;j<p;j++)if(rem(g(a+p*i,b+p*j)-t,p*p)===0)l.push([a+p*i,b+p*j]);ok(l.length===p);return l};
  let good=0;
  for(const [u,v]of T)for(const [U,V]of D){
   const F=[u,v,U,V],lo=mark(E,F);if(lo%P===0n)continue;
   // Check the two independent tangent directions in the literal product chart.
   const t=mark(E,[u+p*rem(df(v),p),v+p*rem(df(u),p),U,V])-lo,
         b=mark(E,[u,v,U+p*rem(df(V),p),V+p*rem(df(U),p)])-lo,
         regular=t%P2!==0n||b%P2!==0n;
   for(const step of [0,1]){
    // Same target score residue and exact C, not an extra assumption p²|old t.
    const top=DL(u,v,G+step*p),bot=DL(U,V,g0+step*p),h=new Array(p).fill(0);
    for(const a of top)for(const b of bot){const z=mark(E,[...a,...b]);ok((z-lo)%P===0n);const d=Number(((z-lo)/P%P+P)%P);h[d]++;lifts++}
    if(regular){ok(h.every(x=>x===p));reg++;good++}else{ok(h.filter(Boolean).length===1);crit++}
   }
  }
  if(good){got++;os++}
 }
}
console.log(JSON.stringify({reg,crit,lifts,os,result:'PASS'}));