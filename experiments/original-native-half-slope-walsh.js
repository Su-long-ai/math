// node experiments/original-native-half-slope-walsh.js
'use strict';
const m=(x,p)=>(x%p+p)%p;
function bit(x,p){if(!m(x,p))return 0;for(let a=1;a<p;a++)if(a*a%p===m(x,p))return 1;return -1;}
function ok(x,s){if(!x)throw Error(s);}
let c=0;
for(let p of [5,7,11,13,17,19]){
 const I=[0,1,3],J=[0,2,4],leg=Array.from({length:p},(_,j)=>bit(j,p));
 for(let mask=1;mask<8;mask++){
  let d=0;for(let i=0;i<3;i++)if(mask>>i&1)d++;
  let ft=sh=>{let w=Array.from({length:p},(_,x)=>sh.reduce((a,s,i)=>a*(mask>>i&1?leg[m(x-s,p)]:1),1));
  return Array.from({length:p},(_,j)=>{let u=0,v=0;for(let x=0;x<p;x++){let a=2*Math.PI*j*x/p;u+=w[x]*Math.cos(a);v+=w[x]*Math.sin(a);}return Math.hypot(u,v);});};
  let A=ft(I),B=ft(J);
  for(const a of A)for(const b of B){ok(a*b<=d*d*p+1e-8,'Walsh norm');c++;}
 }
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let pat=0;pat<8;pat++){
   let actual=1,k=1;for(let i=0;i<3;i++){let q=leg[m(x-I[i],p)]*leg[m(y-J[i],p)],w=(pat>>i&1)?1:-1;k*=(1+w*q)/2;if(q!==w)actual=0;}ok(actual<=k,'zero-word majorant');
 }
}
console.log('PASS',c,'2-D Fourier modes; true zero-puncture majorant');
