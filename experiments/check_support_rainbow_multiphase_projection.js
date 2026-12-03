"use strict";
// Arbitrary signed table on a true-support model: H misses a fixed fraction,
// each H has at most 10 multiplicative label vectors; extra additive labels are squares.
const r=23,l=11;
const dims=[r,l,l,r,r], strides=dims.map((_,i)=>dims.slice(i+1).reduce((a,b)=>a*b,1));
const N=dims.reduce((a,b)=>a*b,1),hSupport=16;
const data=new Float64Array(N);
const sq=x=>x*x%r,code=L=>L.reduce((s,x,i)=>s+x*strides[i],0);
let z=1941251;
function random(){z=(z*16807)%2147483647;return z/2147483647;}
for(let h=0;h<hSupport;h++){let seen=new Set;for(let a=0;a<10;a++){
 const u=(3*h+2*a)%l,v=(5*h+3*a+1)%l,s=sq(7*h+a),t=sq(h+3*a);
 seen.add(u+":"+v);
 data[code([h,u,v,s,t])]+=2*random()-1;
 }
 if(seen.size>10)throw Error("conditional raw support");
}
const norm=L=>L.reduce((s,x)=>s+x*x,0);
function center(L,axis){
 const step=strides[axis],d=dims[axis],box=d*step;
 const c=new Float64Array(N);
 for(let base=0;base<N;base+=box)for(let b=0;b<step;b++){
  let s=0;for(let j=0;j<d;j++)s+=L[base+b+j*step];
  for(let j=0;j<d;j++)c[base+b+j*step]=L[base+b+j*step]-s/d;
 }
 return c;
}
const order=[1,2,3,4,0],steps=[];
const min=[1-10/l,1-10/l,1-(r+1)/2/r,1-(r+1)/2/r,1-hSupport/r];
let v=data;
for(let a=0;a<order.length;a++){
 const w=center(v,order[a]),ratio=norm(w)/norm(v);if(ratio+1e-10<min[a])throw Error("projection lost too much support energy");
 v=w;steps.push([order[a],ratio,min[a]]);
}
console.log(JSON.stringify({steps,final:norm(v)/norm(data),product:min.reduce((a,b)=>a*b,1)}));
