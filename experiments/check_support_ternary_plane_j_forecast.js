
'use strict';
const assert=require('node:assert/strict');
const m=(x,q)=>(x%q+q)%q;
const signs=Array.from({length:8},(_,j)=>[0,1,2].map(i=>(j>>i)&1?1:-1));
let tried=0,exceptional=0;
for(const q of [5,7,11,13])for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++){
 if(!a&&!b&&!c)continue;
 const x=[a,b,c];
 const good=signs.some(e=>m(x.reduce((s,u,i)=>s+u*e[i],0),q)&&m(x.reduce((s,u,i)=>s+u*u*e[i],0),q));
 const nz=x.filter(Boolean), isEx=nz.length===2&&m(nz[0]+nz[1],q)===0;
 assert.equal(!good,isEx);
 if(isEx){assert(m(x.reduce((s,u)=>s+u*u,0),q));exceptional++;}
 tried++;
}
let invariants=0;
for(const q of [197,211]){
 const inv=x=>{let r=1,e=q-2;while(e){if(e&1)r=m(r*x,q);x=m(x*x,q);e>>=1;}return r;};
 for(const kap of [-3,-1,0,5]){
  const vals=new Set();
  for(let s=0;s<q;s++){
   const h=11,Q=m(s-h*h*h*inv(4)-kap*h,q);
   const disc=m(4*kap**3+27*Q*Q,q);
   if(disc)vals.add(m(1728*4*kap**3*inv(disc),q));
  }
  assert(kap===0?vals.size===1&&vals.has(0):vals.size>q/4);
  invariants+=vals.size;
 }
}
console.log({tried,exceptional,invariants});
