
"use strict";
// Run: node experiments/check_support_relative_ttstar_peeling_obstruction.js
function count(r,p,seed) {
 const N=r*r, F=(x)=>((x%r)+r)%r, G=(x)=>((x%p)+p)%p;
 const indices=Array.from({length:N},(_,k)=>[Math.floor(k/r),k%r]);
 const L=indices.map(([x,y])=>[x,y,F(x*x+y*y)]);
 const H=L.map(X=>L.map(Y=>F(X[0]*Y[0]+X[1]*Y[1]+X[2]*Y[2])));
 let st=seed;
 // Use a high bit rather than the alternating low bit of this LCG.
 const bit=()=>(((st=(Math.imul(1664525,st)+1013904223)>>>0)>>>24)&1);
 const lift=H.map(A=>A.map(h=>h+r*bit())), eps=H.map(A=>A.map(h=>bit()));
 const abs=(A)=>A.map((row,i)=>row.map((h,j)=>G(h+7*(i+1)+11*(j+1))));
 const Hg=abs(lift);
 const W=H.map((row,i)=>row.map((_,j)=>G((i+1)*(j+1)*(eps[i][j]?-1:1))));
 const assert=(b,s)=>{if(!b)throw Error(s);};
 assert(p>Math.max(N,4*r)&&r%4===3,"field size and anisotropic norm");
 function nonzeroFlatCount(old) {
  let total=0;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(i!==j) {
   const bins=new Map;
   for(let d=0;d<N;d++){
    const label=old?F(H[i][d]-H[j][d]):G(Hg[i][d]-Hg[j][d])+p*(eps[i][d]^eps[j][d]);
    const k=bins.get(label)??0; total+=2*k;bins.set(label,k+1);
   }
  }
  return total;
 }
 // For all or many real frames, check codegrees of the original incidence
 // graph; new jointly H/W-flat rooted graphs are verified as subgraphs.
 let maxCodeg=0,frameChecks=0;
 for(let q0=0;q0<N;q0++)for(let d0=0;d0<N;d0++){
  if(N>50&&(13*q0+7*d0)%17!==0)continue;
  const joint=new Map;frameChecks++;
  for(let d=0;d<N;d++)if(d!==d0) {
   const rows=[];
   for(let q=0;q<N;q++)if(q!==q0) {
    const hold=F(H[q][d]-H[q][d0]-H[q0][d]+H[q0][d0])===0;
    const now=G(Hg[q][d]-Hg[q][d0]-Hg[q0][d]+Hg[q0][d0])===0 &&
     G(W[q][d]*W[q0][d0]-W[q][d0]*W[q0][d])===0;
    assert(!now||hold,"new flat rooted graph is a subgraph");
    if(hold)rows.push(q);
   }
   for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    const z=rows[i]*N+rows[j], k=1+(joint.get(z)??0);
    joint.set(z,k);maxCodeg=Math.max(maxCodeg,k);
   }
  }
 }
 assert(maxCodeg<=1,"offanchor pair codegree.");
 const rawBase=nonzeroFlatCount(true),rawLift=nonzeroFlatCount(false);
 assert(rawLift>=rawBase/8,"deterministic joint sample at least the expected scale");
 assert(W.every(row=>row.every(w=>w!==0)),"nonzero product labels");
 for(let i=0;i<N;i++){
  for(const range of [W[i],W.map(row=>row[i])]){
   const b=new Map;
   for(const w of range){const k=(b.get(w)??0)+1;b.set(w,k);assert(k<=2,"broad absolute W slice");}
  }
 }
 return {r,p,N,rawBase,rawLift,frameChecks,maxCodeg,broadAbsoluteW:true};
}
for(const [r,p,seed] of [[3,17,41],[7,53,726],[11,127,923]])console.log(JSON.stringify(count(r,p,seed)));
