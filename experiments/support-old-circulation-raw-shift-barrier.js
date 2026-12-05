#!/usr/bin/env node
"use strict";
// The original support-true-plus-odd-schatten.js verifies all native phases.
// This regression preserves those exact fixtures and separately checks raw shifts.
const assert=require("node:assert/strict");
const fixtures=[
 {p:431,t:34480,H:210,rows:[[10,12,16,34],[24,20,22,34],[24,15,89,90],[82,38,106,90],[82,64,107,99],[10,67,86,99]]},
 {p:683,t:62153,H:340,rows:[[3,15,27,44],[33,16,38,44],[33,177,192,233],[81,120,225,233],[81,90,100,108],[105,91,117,108],[105,9,174,161],[21,29,160,161],[21,35,64,71],[3,48,57,71]]}
];
const shape=k=>{
 const n=2*k,A=Array.from({length:n},(_,i)=>i%2?(i+1)%n:(i+n-1)%n),
 B=Array.from({length:n},(_,i)=>i%2?i-1:i+1);
 A[0]=0;A[n-1]=n-1;B[k-1]=k-1;B[k]=k;
 const c=A.map((_,i)=>A[B[i]]),walk=o=>{const w=[o];for(let x=c[o];x!==o;x=c[x])w.push(x);return w;};
 const L=walk(0),R=walk(n-1);
 return [L.map((j,i)=>[j,R[(i+(k-1)/2)%k]]),L.map((j,i)=>[j,R[(i+(k+1)/2)%k]])];
};
const ans=[];
for(const {p,t,H,rows} of fixtures){
 assert(p>2*H&&p%3===2&&t%p===0&&t!==0);
 assert(rows.every(([a,b,u,v])=>a**3+v**3-b**3-u**3===t));
 const k=rows.length/2;
 const raw=(i,j)=>rows[i].map((x,k)=>x-rows[j][k]);
 const [left,right]=shape(k).map(P=>P.map(([i,j])=>raw(i,j)));
 for(const slot of [0,3]){
  const order=L=>L.map(x=>Math.abs(x[slot])).sort((a,b)=>a-b);
  assert(order(left).join(",")===order(right).join(","));
 }
 const key=L=>[Math.abs(L[0]),Math.abs(L[3])].join(",");
 const R2=new Set(right.map(key));assert(left.every(L=>!R2.has(key(L))));
 const R4=new Set(right.map(x=>x.join(",")));assert(left.every(L=>!R4.has(L.join(","))));
 const full=[];
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j&&new Set(rows[i].concat(rows[j])).size===8)full.push(raw(i,j).join(","));
 assert.equal(new Set(full).size,full.length);
 ans.push({p,t,k,physicalPrivatePairs:full.length,distinctRawDisplacements:full.length,commonPairedPositiveShifts:0});
}
console.log(ans);
