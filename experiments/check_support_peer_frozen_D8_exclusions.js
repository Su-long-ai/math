"use strict";
function assert(x,msg){if(!x)throw Error(msg);}
function audit(A,coeff){
 const P=x=>coeff.reduce((acc,a)=>acc*x+a,0), n=A.length;
 const put=(D,k)=>D.set(k,(D.get(k)||0)+1);
 let pair=new Map(),diff=new Map(),raw=new Map(),sq=new Map(),tris=new Map();
 const z=A.map(P);
 for(let x of A)for(let y of A){
   put(pair,P(x)+P(y));put(diff,P(x)-P(y));
   put(raw,x+y);put(sq,x*x+y*y);
   for(let w of A)put(tris,P(x)+P(y)+P(w));
 }
 const energy=D=>[...D.values()].reduce((a,v)=>a+v*v,0);
 const E4=energy(pair),E6=energy(tris);
 const shift=h=>[...pair].reduce((acc,[v,c])=>acc+c*(pair.get(v+h)||0),0);
 assert(E4===energy(diff),"sum/difference genuine fourth");
 assert(E6===z.reduce((acc,a)=>acc+z.reduce((k,b)=>k+shift(a-b),0),0)&&E6<=n*n*E4,"true sixth decomposition and bound");
 const G=new Map();
 for(let a of A)for(let b of A)for(let c of A)for(let d of A){
   const u=[a,b,c,d],v=u.reduce((h,x)=>h+P(x),0);
   if(!G.has(v))G.set(v,[]);
   G.get(v).push(u);
 }
 let eqSum=0,eqSq=0,cross=0,side=0;
 for(const bucket of G.values())for(const x of bucket)for(const y of bucket){
   if(x[0]+x[1]===y[0]+y[1])eqSum++;
   if(x[0]*x[0]+x[1]*x[1]===y[0]*y[0]+y[1]*y[1])eqSq++;
   if(x[0]===y[0])cross++;
   if(x[0]===x[1])side++;
 }
 assert(cross===n*E6&&side<=n*n*n*E4,"exact fixed-slot F1");
 assert(eqSum<=energy(raw)*E4&&eqSq<=energy(sq)*E4,"exact fixed-slot F2 and F3");
}
for(const A of [[1,2,3,4,5],[1,3,4,7,8],[-4,-2,0,2,4]]){
 for(const coeff of [[1,0,0,0],[1,-9,26,-24],[-3,12,5,1],[1,0,-4,0]])audit(A,coeff);
}
if(typeof console!=="undefined")console.log("peer exact exclusion paper-proof regression PASS");
