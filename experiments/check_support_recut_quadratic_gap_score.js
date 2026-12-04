// node experiments/check_support_recut_quadratic_gap_score.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(ok,m)=>{if(!ok)throw new Error(m);};
const P=x=>x*x*x, Q=(a,b)=>a*a+a*b+b*b;
function chord(a,b){return {a,b,r:a-b,D:P(a)-P(b)};}
function det(M) {
 if(M.length===1)return M[0][0];
 let z=0n;for(let j=0;j<M.length;j++){
  z+=(j%2===0?1n:-1n)*M[0][j]*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j)));
 }
 return z;
}
const D4=(cs)=>det(cs.map(c=>[1n,BigInt(c.r),BigInt(c.r)**2n,BigInt(c.r)*BigInt(c.D)]));
function exact(c,d){return [BigInt(d.r)*BigInt(c.D-d.D),BigInt(c.r-d.r)];}
function rel(c,z,d){const [a,b]=exact(c,d),[u,w]=exact(z,d);return [a*w-u*b,b*w];}
function coeff(c,z,h){
 const x=BigInt(c.r),y=BigInt(z.r),G=BigInt(c.D),H=BigInt(z.D);
 const [N,D]=h;
 return {den:(y-x)*D,U:(H-G)*D-N,V:(G*y-H*x)*D+N*(x+y),W:-N*x*y};
}
function checkGraph(c,C){
 const r=BigInt(c.r),D=BigInt(c.D);return r*D*C.den===C.U*r*r+C.V*r+C.W;
}
function testQuad(){
 const s=new Map();
 for(let a=2;a<=125;a++)for(let b=1;b<a;b++){
   const q=Q(a,b),L=s.get(q)??[];L.push(chord(a,b));s.set(q,L);
 }
 let norm=null;
 for(const [q,L] of s){
   let C=[],roots=new Set(),g=new Set();
   for(const e of L){if(roots.has(e.a)||roots.has(e.b)||g.has(e.r))continue;C.push(e);roots.add(e.a);roots.add(e.b);g.add(e.r);}
   if(C.length<4)continue;
   C=C.slice(0,4); const [a,b,c,d]=C;
   const h=rel(a,b,c),J=coeff(a,b,h);
   assert(h[0]===0n&&J.V===0n&&J.W===0n&&J.U===BigInt(q)*J.den&&C.every(c=>checkGraph(c,J))&&D4(C)===0n,"exact Eisenstein quadratic graph, four physical chords");
   norm={q,roots:C.map(x=>[x.a,x.b])};break;
 }
 assert(norm!==null,"nontrivial exact graph fixture");
 // An arbitrary true triple gives polynomial-height coefficients preserving its original recut equations.
 const c=chord(18,5),z=chord(14,9),d=chord(23,4),h=rel(c,z,d),B=coeff(c,z,h);
 assert(B.W!==0n&&[c,z,d].every(q=>checkGraph(q,B)),"exact generic rational graph and nonzero divisor constant");
 const p=167,{m,div}=field(p),choices=[];
 for(let a=2;a<=60;a++)for(let b=1;b<a;b++){
   const d=chord(a,b);
   if(![d.r,d.D,c.r-d.r,z.r-d.r,c.D-d.D,z.D-d.D].every(x=>m(x)!==0))continue;
   if([a,b].some(x=>[18,5,14,9].includes(x)))continue;
   choices.push(d);
 }
 let finite=null;
 const buckets=new Map();
 for(const d of choices){
   const [x,y]=rel(c,z,d),h=div(Number(x%BigInt(p)),Number(y%BigInt(p)));
   const R=buckets.get(h)??[];
   for(const d2 of R){
     if(new Set([d.r,d2.r,c.r,z.r]).size<4||new Set([d.a,d.b,d2.a,d2.b]).size<4)continue;
     const A=[c,z,d2,d],delta=D4(A);
     if(delta===0n)continue;
     assert(delta%BigInt(p)===0n&&!checkGraph(d,coeff(c,z,rel(c,z,d2))),"modular matching cannot authorize exact rational selector");
     finite={p,h,delta:delta.toString(),roots:A.map(z=>[z.a,z.b])};break;
   }
   if(finite)break;
   R.push(d);buckets.set(h,R);
 }
 assert(finite!==null,"nonexact actual modular fixture");return {norm,finite};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(testQuad(),null,2)+"\n");
