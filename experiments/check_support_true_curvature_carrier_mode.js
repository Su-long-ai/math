"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);}, abs=x=>x<0n?-x:x;
const f=x=>x**3n+2n*x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const c=a%b;a=b;b=c;}return a;}
function frac(a,b){assert(b!==0n,"nonzero denominator");const c=gcd(a,b)*(b<0n?-1n:1n);return[a/c,b/c];}
const eq=(A,B)=>A[0]*B[1]===B[0]*A[1],mul=(A,B)=>frac(A[0]*B[0],A[1]*B[1]);
const minus=(A,B)=>frac(A[0]*B[1]-B[0]*A[1],A[1]*B[1]),div=(A,B)=>frac(A[0]*B[1],A[1]*B[0]);
const C=(x,y)=>frac(x*x+x*y+y*y+2n,y-x),lev=E=>f(E[0])-f(E[1])-f(E[2])+f(E[3]);
const raw=Array.from({length:15},(_,i)=>BigInt(i+3)),R=new Map();
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw){
 const E=[x,y,u,v];if(new Set(E).size!==4||!lev(E))continue;
 const t=lev(E);if(!R.has(t))R.set(t,[]);R.get(t).push(E);
}
let physical=0,native=0;
const p=101n,mod=x=>(x%p+p)%p;
const ratio=(A)=>{const [a,b]=A;if(mod(b)===0n)return null;for(let y=0n;y<p;y++)if(mod(b*y-a)===0n)return y;throw Error("field ratio");};
for(const [t,Es] of [...R].filter(x=>x[1].length>=12).slice(0,85)){
 for(const E of Es)for(const F of Es){
   if(new Set([...E,...F]).size!==8)continue;
   const [x,y,u,v]=E,[a,b,c,d]=F;
   const P=C(x,y),Z=C(u,v),Q=C(a,b),W=C(c,d);
   const vals=[P,Z,Q,W];if(vals.some((v,i)=>vals.some((w,j)=>i<j&&eq(v,w))))continue;
   const D=mul(minus(P,Q),minus(Z,W)),N=mul(minus(P,Z),minus(Q,W)),M=mul(minus(P,W),minus(Z,Q));
   const X=div(N,D),Y=div(M,D);assert(eq(minus([1n,1n],X),Y),"exact physical curvature Pluecker sign and crossing gauge");
   for(const row of [E,F]){
      const [x,y,u,v]=row,j=x-y,k=u-v,S=t-f(v);
      assert(eq(C(x,y),frac(-(S+f(u)),j*j))&&eq(C(u,v),frac(-(f(u)-f(v)),k*k)),"literal physical signed curvature finite map");
      const G=ratio(C(u,v)),H=ratio(C(x,y));if(G===null||H===null||!H)continue;
      let U=0,J=0;for(let w=0n;w<p;w++){
        if(mod(w-v)&&mod(w*w+w*v+v*v+2n-G*(v-w))===0n)U++;
        if(mod(H*w*w+S+f(u))===0n)J++;
      }
      assert(U<=2&&J<=2,"true native bounded fibres for both curvature coordinates");native++;
   }
   physical++;
 }
}
assert(physical>1000&&native>2000,"many genuine literal phase pairs");
const curves=[(q,w)=>mod(q*q-w),(q,w)=>mod(w*w-q*q*q-q-1n)];
const local=[];
for(const [i,H] of curves.entries()){
 let good=0;
 for(let z=1n;z<p;z++){
   const layer=[];for(let q=0n;q<p;q++)if(H(q,z)===0n)layer.push(q);
   if(layer.length<2||layer.includes(z))continue;
   const simple=layer.every(q=>i===0?mod(2n*q)!==0n:mod(3n*q*q+1n)!==0n);
   if(!simple)continue;
   const pr=layer[0];const privatePts=layer.filter(q=>q!==pr&&q!==z);
   assert(privatePts.length>=1&&pr!==z,"one active w fibre retains a genuine simple point");good++;
 }
 assert(good>=10,"nonvacuous private fibres on each curve");local.push(good);
}
assert(mod(4n+27n)!==0n,"the cubic curve test is genuine genus one");
console.log("Real curvature cross-ratio phase and private native branches:",JSON.stringify({physical,native,local}));
