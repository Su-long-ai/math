"use strict";
const r=23,mod=(x,q)=>(x%q+q)%q, n=101;
const grid=new Map();
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++){
 const k=mod(x,r)+":"+mod(y,r);
 grid.set(k,(grid.get(k)||0)+1);
}
if(grid.size!==r*r||Math.max(...grid.values())>Math.ceil(n/r)**2)throw Error("dense grid residue cap");
const raw=[],types=new Set,typesSJ=new Set,verts=new Set;
const P=x=>x*x*x-x;
for(let s=130;s<630;s++){
 const x=s+100,u=10*s-1,y=10*s+1,v=s-100;
 if(new Set([x,u,y,v]).size!==4||P(x)+P(u)-P(y)-P(v)!==1999800||u!==10*x-1001)
   throw Error("bad actual linear source fixture");
 raw.push([x,u,y,v]);for(const a of [x,u,y,v])verts.add(a);
 types.add(mod(x,r)+":"+mod(u,r));typesSJ.add(mod(x+u,r)+":"+mod(P(x)+P(u),r));
}
if(types.size!==r||typesSJ.size>r)throw Error("thin algebraic source should not force two-dimensional residues");
const freq=[1,-1,1,1,-1,-1,1],R=[0,1,2,1,0,2,1],B=[3,2,1,2,3,1,1];
const C=[2,1,0,1,0],D=[1,4,2,1,3];
const K=(x,y)=>[[-1,0,1],[1,-1,1],[1,1,-1]][x][y];
function s4(rows,cols){
 let ans=0;
 for(const [x,bx] of rows)for(const [y,by] of rows){
   let g=0;for(const [z,bz] of cols)g+=bz*K(x,z)*K(y,z);
   ans+=bx*by*g*g;
 }
 return ans;
}
function fold(A,B){
 const M=new Map;for(let i=0;i<A.length;i++)M.set(A[i],(M.get(A[i])||0)+B[i]);return [...M.entries()];
}
const un=s4(R.map((x,i)=>[x,B[i]]),C.map((x,i)=>[x,D[i]])),fo=s4(fold(R,B),fold(C,D));
if(un!==fo)throw Error("actual separable multiplicity folding changed S4");
console.log(JSON.stringify({r,denseTypes:grid.size,largestGridBucket:Math.max(...grid.values()),actualFixedT:raw.length,actualCorpusSize:verts.size,
rawPairTypes:types.size,momentTypes:typesSJ.size,literalRankOneFoldS4:fo}));
