#!/usr/bin/env node
const assert=require('node:assert/strict');
const m=(a,p)=>(a%p+p)%p;
function inv(a,p){for(let b=1;b<p;b++)if(m(a*b,p)===1)return b;throw Error('nonunit');}
const f=(a,c)=>a*a*a+c*a;
function roots(p,c,g){
 const rr=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x!==y&&m(f(x,c)-f(y,c),p)===g)rr.push([x,y]);return rr;
}
function ph(E,F,c,p){
 const [x,y]=E,[X,Y]=F;
 const Q=(a,b)=>m(a*a+a*b+b*b+c,p);
 const U=m(f(X,c)-f(x,c),p);
 const N=m((x-y)*Q(X,Y)-(X-Y)*Q(x,y),p);
 const D=m((X-x)*Q(Y,y)-(Y-y)*Q(X,x),p);
 if(!U||!N||!D)return null;
 return m(U*N*inv(D,p),p);
}
let finite=0,genusPoints=0,mobiusChecks=0,nativeWitnesses=0;
for(const p of [11,13,17,19,23])for(const g of [1,2,3]){
 const q=roots(p,0,g);
 for(const L of q)for(const R of q){
   const j=m(L[0]-L[1],p),r=m(R[0]-R[1],p),M=m(L[0]+L[1],p),N=m(R[0]+R[1],p);
   if(j!==r&&M===N){assert.equal(m(j*r*(j+r)+4*g,p),0);finite++;}
 }
 const pts=[];
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(m(x*y*(x-y),p)===m(4*g,p))pts.push([x,y]);
 for(const a of [1,2,3])for(const b of [0,1,2,3]){
   const vals=new Set(pts.map(([x,y])=>m((a*x+b)*(a*y+b)*(a*x-a*y),p)));
   if(b===0)assert.deepEqual([...vals],[m(4*g*a*a*a,p)]);
   mobiusChecks++;
 }
 genusPoints+=pts.length;
 // A genuinely nonseparable finite instance on true fixed-score chord
 // curves linked by a nonlinear gap graph (the kernel is not replaced
 // by the head prefactor). This is only an example, not a finite proof
 // that all geometric curves are nondegenerate.
 const d=m(g-1,p)||g, tt=roots(p,0,d), rows=[];
 for(const e of q)for(const l of tt)if(m((e[0]-e[1])**2,p)===m(l[0]-l[1],p))rows.push([e,l]);
 let seen=false;
 for(let i=0;i<rows.length&&!seen;i++)for(let j=i+1;j<rows.length&&!seen;j++)
   for(let k=0;k<rows.length&&!seen;k++)for(let l=k+1;l<rows.length&&!seen;l++){
     const prod=(E,F)=>{const x=ph(E[0],F[0],0,p),y=ph(E[1],F[1],0,p);return x===null||y===null?null:m(x*y,p);};
     const vals=[prod(rows[i],rows[k]),prod(rows[j],rows[l]),prod(rows[i],rows[l]),prod(rows[j],rows[k])];
     if(vals.every(x=>x!==null)&&m(vals[0]*vals[1]-vals[2]*vals[3],p)!==0)seen=true;
   }
 if(seen)nativeWitnesses++;
}
assert.ok(finite>100&&nativeWitnesses>=3);
console.log({midpointRelationChecks:finite,genusPoints,mobiusChecks,nativeWitnesses});
