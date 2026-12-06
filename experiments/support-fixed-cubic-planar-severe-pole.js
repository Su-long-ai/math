// Nonpure local pole cancellation, exact Z[omega] with omega²+omega+1=0.
const C=(a,b)=>[BigInt(a),BigInt(b)];
const addC=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const mulC=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]];
const mon=(c,t,x,y,w)=>new Map([[t+","+x+","+y+","+w,c]]);
const add=(a,b,scale=1n)=>{const o=new Map(a);for(const [k,v] of b){const n=addC(o.get(k)||[0n,0n],[scale*v[0],scale*v[1]]);if(n[0]||n[1])o.set(k,n);else o.delete(k);}return o};
const mul=(a,b)=>{const o=new Map();for(const [k,v] of a)for(const [l,w] of b){const m=k.split(",").map((z,i)=>Number(z)+Number(l.split(",")[i])).join(",");const n=addC(o.get(m)||[0n,0n],mulC(v,w));if(n[0]||n[1])o.set(m,n);else o.delete(m);}return o};
const cube=a=>mul(mul(a,a),a), lead=a=>a.size?Math.min(...[...a.keys()].map(z=>Number(z.split(",")[0]))):Infinity;
const assert=(x,m)=>{if(!x)throw Error(m)};
let severe=0, regular=0;
for(let r=1;r<=18;r++)for(let u=1;u<=r+2;u++){
 const W=mon(C(1,0),0,0,0,1), W2=mul(W,W);
 const V=add(mon(C(1,0),-r,0,0,1),mon(C(1,0),u,1,0,0));
 const Q=add(mon(C(-1,-2),r,0,0,1),mon(C(1,0),r+u,0,1,0));
 const U=add(mul(mon(C(0,1),0,0,0,0),V),Q);
 const pure=add(cube(U),cube(V),-1n), dep=add(pure,mul(add(U,V,-1n),W2),-3n);
 assert(lead(pure)===-r&&lead(dep)>-r,"severe nonpure score pole cancellation");
 const vLin=mon(C(1,0),u,1,0,0), qLin=mon(C(1,0),r+u,0,1,0);
 assert(Math.min(lead(vLin),lead(qLin),lead(mul(V,Q)))>-r,"severe middle Smith index positive");
 if(lead(dep)>=0){
  for(const [key] of dep)if(key.split(",")[0]==="0")assert(Number(key.split(",")[3])>0,"regular limit has W factor");
  regular++;
 }
 severe++;
}
console.log(JSON.stringify({severe,regular}));