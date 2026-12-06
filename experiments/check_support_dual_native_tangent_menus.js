"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const f=(x,k,q)=>mod(x**3+k*x,q);
let menus=0, comparisons=0, maxima=[0,0,0], tangentCount=0;
for(const q of [7,11,13,17,19,23,29])for(let k=-2;k<=2;k++){
 const fibers=Array.from({length:q},()=>[]);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)fibers[mod(f(x,k,q)+f(y,k,q),q)].push([x,y]);
 for(let s=1;s<q;s++){
  if(mod(27*s*s+16*k**3,q)===0)continue;
  for(const A of fibers[s]){
   let src=0,dst=0;
   for(const C of fibers[s]){
    if(A===C)continue;
    const x=C[0]-A[0],y=C[1]-A[1];
    const t0=mod((3*A[0]**2+k)*x+(3*A[1]**2+k)*y,q)===0;
    const t1=mod((3*C[0]**2+k)*x+(3*C[1]**2+k)*y,q)===0;
    const conic=mod(3*(A[0]*C[0]**2+A[1]*C[1]**2)+2*k*(C[0]+C[1])+k*(A[0]+A[1])-3*s,q)===0;
    assert(t1===conic,"exact target tangent polar conic");
    assert(!(t0&&t1),"smooth cubic cannot have a bitangent at two distinct smooth points");
    if(t0)src++;
    if(t1)dst++;
    comparisons++;
   }
   assert(src<=1&&dst<=6&&src+dst<=7,"actual finite short menu");
   tangentCount+=src+dst;
   maxima=maxima.map((x,i)=>Math.max(x,[src,dst,src+dst][i]));menus++;
  }
 }
}
const A=[1,44],B=[11,34],C=[37,62],D=[47,52];
const score=([x,y])=>x**3+y**3;
const t=score(A)-score(B),d=score(A)-score(C),U=5*11,V=17*37,q=17;
assert(new Set([...A,...B,...C,...D]).size===8&&t===score(C)-score(D)&&d===score(B)-score(D),"genuine native private integer rectangle");
assert(t%U===0&&d%V===0&&t%V!==0&&d%U!==0,"different old products");
const [rx,ry]=[C[0]-A[0],C[1]-A[1]];
assert([rx,ry,rx+ry,score(A),A[0],A[1],C[0],C[1]].every(a=>a%q!==0),"genuine ordinary-unit smooth chart");
assert((3*A[0]**2*rx+3*A[1]**2*ry)%q===0&&(3*C[0]**2*rx+3*C[1]**2*ry)%q!==0,"source tangent and reverse target tangent on the same real old axis");
const h=rx**3+ry**3, z=-h-3*(A[0]*rx*rx+A[1]*ry*ry);
assert(h%q!==0&&z%q===0,"true Vieta third root equals the source locally before pruning");
// Finite weighted algebra: independent duplicate draws and fixed source-dependent menu tags.
const ws=[2,3,7,5,11],menus0=[[0,1,0,-1,2],[1,1,-1,2,0],[0,2,2,0,-1],[-1,1,2,0,0],[2,-1,1,2,1]];
let bad=0,dups=0;const total=ws.reduce((a,b)=>a+b,0),tagCount=3;
for(let i=0;i<ws.length;i++){
 const L=Array(tagCount).fill(0);
 for(let j=0;j<ws.length;j++)if(menus0[i][j]>=0)L[menus0[i][j]]+=ws[j];
 bad+=ws[i]*L.reduce((a,b)=>a+b,0);dups+=ws[i]*L.reduce((a,b)=>a+b*b,0);
}
assert(bad*bad<=dups*total*tagCount,"normalized actual independent duplication Jensen");
console.log("Dual native tangent menu and exact duplication checks:",JSON.stringify({menus,comparisons,tangentCount,maxima,t,d,U,V,fixtureTargetPrime:q,bad,dups}));
