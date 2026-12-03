"use strict";
const p=47,q=17,r=q*q;
const L=[199,62,1375,1350],R=[488,351,1664,1639],roots=[...L,...R];
const m=(x,d)=>((x%d)+d)%d, P=x=>x**3, H=x=>3*x*x;
const require=(x,msg)=>{if(!x)throw new Error(msg)};
const t=x=>P(x[0])-P(x[1])-P(x[2])+P(x[3]);
const absSign=(x,d)=>{const z=m(x,d);return Math.min(z,d-z);};
require(new Set(roots).size===8&&t(L)===t(R)&&t(L)===-131592104&&t(L)%(p*r)===0,"real q^2, p and nonzero common carry");
require(new Set(roots.map(x=>absSign(P(x),p))).size===8,"all eight ±score at the first prime");
require(new Set(L.map(x=>absSign(P(x),q))).size===4&&L.every(x=>m(3*x*x,q)!==0),"four unit ±scores at the small prime");
require(L.every((x,i)=>m(R[i]-x,r)===0),"the intended raw q^2 matching");
require(L.every((x,i)=>R.every((y,j)=>i===j||m(x-y,q)!==0)),"no additional q cross-root alias");
const a=L[0],d=L[3],b=L[1],c=L[2];
function firstOrder(x,y) {
 const keys=new Set();
 for(let u=0;u<q;u++)for(let v=0;v<q;v++) {
   const tt=(P(x+r*u)+P(y+r*v)-P(x)-P(y))/r;
   const aa=(H(x+r*u)+H(y+r*v)-H(x)-H(y))/r;
   keys.add([m(tt,q),m(aa,q)].join(","));
 }
 require(keys.size===q*q,"physical residue directions fully free on this shore");
 return keys;
}
const u=firstOrder(a,d),v=firstOrder(b,c);
let arbitraryThreeCode=0;
for(let s=0;s<q;s++)for(let h=0;h<q;h++)for(let j=0;j<q;j++) {
 if(u.has([s,h].join(","))&&v.has([s,j].join(","))) arbitraryThreeCode++;
}
require(arbitraryThreeCode===q**3,"same p-adic level change does not constrain the two signed potential changes");
const qsec=[];
for(let x=1;x<q;x++)for(let y=1;y<q;y++)if(m(x*y,q)===1)qsec.push([x,y]);
const counts=new Map();
for(const [x,y] of qsec){
 const sc=m(x**3+y**3+3*(x+y),q);
 require(sc===m((x+y)**3,q),"constant-product signed-score identity");
 counts.set(sc,(counts.get(sc)||0)+1);
}
require(Math.max(...counts.values())<=6,"actual q bad Jacobian pair has bounded signed-score fibres");
console.log(JSON.stringify({p,q,r,t:t(L),rawResidues:L.map(x=>m(x,q)),JacobianPairs:[[a,d],[b,c]].map(([x,y])=>m(18*x*y*(x-y),q)),tripleJetCount:arbitraryThreeCode,expected:q**3}));
