"use strict";
function test(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 let charts=0,simple=0,ruling=0,bounds=0,nonsquare=0,direct=0,misses=0;
 for(const q of [11,13,17,19,23,29,31,37,41,43,47,53,59]){
  const m=x=>(x%q+q)%q,h=1,t=1,B=h+t,table=Array(q).fill(0),I=x=>{const a=table[m(x)];if(!a)throw Error("inverse zero");return a};
  for(let a=1;a<q;a++)for(let b=1;b<q;b++)if(m(a*b)===1)table[a]=b;
  const F=(j,k,g)=>{const d=t+B*B*k-g-j,a=B*k*g-j;return m(a*a-(1+B*k)*a*d+k*g*d*d)};
  const Dj=(j,k,g)=>{const d=t+B*B*k-g-j,a=B*k*g-j,b=1+B*k;
   return [m(-2*a+b*(a+d)-2*k*g*d),m(2*a*B*g-B*a*d-b*(B*g*d+a*B*B)+g*d*d+2*k*g*d*B*B),m(2*a*B*k-b*(B*k*d-a)+k*d*d-2*k*g*d)];};
  for(let j=0;j<q;j++){ck(!F(j,0,t)&&!F(0,j,0),"both boundary lines");bounds+=2}
  for(let a=2;a<q;a++)for(let j=1;j<q;j++){
   const d=m((1-a)*j-a*h);if(!d)continue;
   const k=m(a*a*(1-a)*I(d)),g=m((1-a)*j*I(a)+B*a-h);
   ck(!F(j,k,g),"implicit carrier");charts++;
   const D=m(t+B*B*k-g-j),A=m(B*k*g-j);
   if(D)ck(m(A*I(D))===a,"generic inverse ruling parameter");
   const [fj,fk,fg]=Dj(j,k,g);if(!fg)continue;
   const x=m(-fj*I(fg)),y=m(-fk*I(fg)),l=m((1-a)*I(a));
   const f=L=>m(-j*L*L+(j*x+h-k*y)*L-h*x);
   ck(!f(l),"whole contained line critical");
   ck(m(k*(l*j-h))===m(a*(1-a))&&m(g-l*j)===m(B*a-h),"critical image contracts");
   const l2=m(h*x*I(j*l));ck(!f(l2),"second critical root");
   if(l!==l2&&l2&&m(l2*j-h))simple++;
   ruling++;
  }
  // At (j,k)=(2,3), rational graph R=J/(J+K) has discriminant 769/25^2.
  if(m(769)&&!Array.from({length:q},(_,x)=>m(x*x)).includes(m(769)))nonsquare++;
  for(let l=1;l<q;l++){
   const hist=new Map();
   for(let j=1;j<q;j++)for(let k=1;k<q;k++)if(m(l*j-h)&&m(j+k)){
    const v=m(k*(l*j-h)),u=m(j*I(m(j+k))-l*j),key=u*q+v;hist.set(key,1+(hist.get(key)||0));
   }
   for(const c of hist.values()){ck(c<=3,"rational graph native fibre degree");if(c>1)direct++}
   misses+=q*(q-1)-hist.size;
  }
 }
 return {charts,ruling,simple,bounds,nonsquare,direct,misses};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
