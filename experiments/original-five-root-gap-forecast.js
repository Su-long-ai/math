// Actual two-boundary strata, reciprocal cofactor, and original RMS ledger.
// node experiments/original-five-root-gap-forecast.js
'use strict';
const assert=(v,m)=>{if(!v)throw Error(m);};
const gx=(z,r,k=0)=>z**3-(z-r)**3+k*r;
function res(a,b){ // ascending coefficients; absolute sign immaterial for divisibility
 let x=a.length-1,y=b.length-1,N=x+y;
 let A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>BigInt(i<y?(a[j-i]??0):(b[j-(i-y)]??0))));
 let d=1n,sgn=1n;
 for(let t=0;t<N-1;t++){let u=t;while(u<N&&A[u][t]===0n)u++;if(u===N)return 0n;if(u!==t){[A[t],A[u]]=[A[u],A[t]];sgn=-sgn;}
 for(let i=t+1;i<N;i++)for(let j=t+1;j<N;j++){const v=A[i][j]*A[t][t]-A[i][t]*A[t][j];assert(v%d===0n,'exact Bareiss');A[i][j]=v/d;}d=A[t][t];}
 return sgn*A[N-1][N-1];
}
const [a,y,A,Z]=[4,1,6,5];const j=a-y,r=A-Z,U=gx(a,j),C=U-gx(A,r),X=U/j,Y=(U-C)/r;
const F=(u,j,r)=>j*((u-C-92*r)*(u-C-28*r)-20*r*u)+r*u*u;
assert(F(U,j,r)===0&&C===-28&&X===21&&Y===91,'genuine row');
assert(F(0,0,17)===0&&F(C,81,0)===0&&r*(Y-92)*(Y-28)===-63&&j*X*(X-20)===63,'both old boundary lines and nonzero true blocks');
const N=res([C,3*A*A,-3*A,1],[C*C,120*C,92*28]); // A(0,R)=(-C-92R)(-C-28R)
assert(N!==0n&&N%BigInt(X)===0n,'nonzero reciprocal resultant not divisible by true norm');
const phi=x=>x**3;
const n=15,rs=Array.from({length:n},(_,i)=>i+1);const cells=new Map();
for(const A of rs)for(const Z of rs)for(const a of rs)for(const y of rs){
 const j=a-y,r=A-Z,U=phi(a)-phi(y),C=U-phi(A)+phi(Z);if(!j||!r||!C)continue;
 if(!cells.has(C))cells.set(C,new Map);const byH=cells.get(C);if(!byH.has(A))byH.set(A,new Map);const J=byH.get(A);J.set(j,(J.get(j)||0)+1);
}
let T=0,b2=0,one=0,hh=0,ct=0,bmax=0;
for(const [C,byH] of cells){let m=0,b=0;
 for(const [A,J] of byH){let best=0;for(const v of J.values()){hh+=v*v;m+=v;best=Math.max(best,v);bmax=Math.max(bmax,v);}b+=best;}
 b2+=b*b;one+=m*b;T+=m*m;ct++;
}
assert(b2<=n*hh&&one*one<=T*b2,'original RMS inequality');
assert(bmax>1&&one>0&&T>one,'need nontrivial adaptive gap test');
console.log(JSON.stringify({roots:[a,y,A,Z],C,U,j,r,X,Y,resultant:N.toString(),levels:ct,largestNamedMultiplicity:bmax,oneSided:one,unrestrictedProper:T,squareAdaptive:b2,headwiseSquares:hh}));

const H=new Map(),D=new Map();
for(const a of rs)for(const y of rs){const j=a-y,u=phi(a)-phi(y);if(!j)continue;for(const Z of rs){const s=u+phi(Z),k=s+':'+j;if(!H.has(k))H.set(k,new Map);const m=H.get(k);m.set(u,(m.get(u)||0)+1);}}
let dirty=0,wit=0,cleanMax=0,mix=0;
for(const m of H.values()){const v=[...m.values()],sz=v.reduce((a,b)=>a+b,0);if(m.size>1){dirty+=sz;wit+=sz*sz-v.reduce((a,b)=>a+b*b,0);mix++;}else cleanMax=Math.max(cleanMax,sz);}
let chordF=new Map(),jlist=new Map;for(let a of rs)for(let y of rs){const j=a-y,u=phi(a)-phi(y);if(!j)continue;if(!jlist.has(j))jlist.set(j,[]);jlist.get(j).push(u);chordF.set(u,(chordF.get(u)||0)+1);}
let rhs=0;for(const v of jlist.values())for(const U of v)for(const V of v)if(U!==V)rhs+=chordF.get(U-V)||0;
assert(dirty<=wit&&wit===rhs&&cleanMax<=6&&dirty>0,'mixed true three-root cell estimate');
console.log(JSON.stringify({uncappedMixedTriples:dirty,nonzeroOrderedWitnesses:wit,mixedCells:mix,maxUnmixedPhysicalLifts:cleanMax}));
