/* Native exact finite tests for the bilateral forecast-image intersection.
 * Counts do not establish the geometric-dimensional argument. */
'use strict';
const check=(ok,s)=>{if(!ok)throw Error(s);};
const a=[19,21,6,14], b=[97,45,99,53];
let tested=0,forwardCount=0,reverseCount=0,common=0,geometry=0;
for(const q of [11,13,17,19,23,31,37,41,43,47,53,59,67,71,73,89,101]){
 const m=x=>(x%q+q)%q, inv=Array(q).fill(0);
 for(let a=1;a<q;a++)for(let b=1;b<q;b++)if(m(a*b)===1){inv[a]=b;break;}
 const cube=x=>m(x*x*x), cubes=Array.from({length:q},()=>[]);
 for(let x=0;x<q;x++)cubes[cube(x)].push(x);
 const pack=([x,y,u,v])=>[m(x-y),m(u-v),m(cube(x)-cube(y)),m((x-y)*(u-v))];
 const recuts=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(pack);
 const obs=(E,F)=>{
   const [r,s,g,z]=F;let code=0;
   for(const [j,k,G,p] of E){
     const den=m((r-j)*(s-k)),n=m((g-G)*(z-p)); if(!den||!n||!j||!k)return -1;
     code=code*q+m(n*inv[den]);
   }
   return code;
 };
 const A=recuts(a),F=pack(b), [j,k,_,p]=A[0],[c,d,dummy,P]=A[1],[r,s,g,z]=F,t=m(126);
 if(!j||!k||!c||!d||!m(j+k)||!m(c+d)||!m(p-P)||!m(j-c)||!m(j+d)||!m((j-c)**2+(j+d)**2)||!r||!s||!m(r*r-s*s)||!m(2*g-t))continue;
 check(m(j-k)===m(c-d)&&m(j+d)===m(k+c),"two exact squares at own pole");
 const R2=m((p-P)*inv[m((j-c)*(k-d))]), R4=m((p-P)*inv[m((j+d)*(k+c))]);
 check(R2&&R4&&m(R2+R4),"hierarchy units");geometry+=3;
 const h=obs(A,F);if(h<0)continue;
 const plus=new Set(),minus=new Set();
 for(let a=1;a<q;a++)for(let b=1;b<q;b++)for(let c=0;c<q;c++){
    const w=obs(A,[a,b,c,m(a*b)]);if(w>=0)plus.add(w);
 }
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let u=0;u<q;u++)
   for(const v of cubes[m(t-cube(x)+cube(y)+cube(u))]){
     const w=obs(recuts([x,y,u,v]),F);if(w>=0)minus.add(w);
   }
 check(plus.has(h)&&minus.has(h),"both unary masks preserve the true hit");
 let zc=0;for(const h of plus)if(minus.has(h))zc++;
 check(zc>0&&zc<plus.size&&zc<16*q*q,"nontrivial finite intersection model");
 tested++;forwardCount+=plus.size;reverseCount+=minus.size;common+=zc;
}
check(tested>=5&&forwardCount>10000&&common>30,"substantive finite test");
globalThis.console?.log?.(JSON.stringify({tested,forwardCount,reverseCount,common,geometry}));