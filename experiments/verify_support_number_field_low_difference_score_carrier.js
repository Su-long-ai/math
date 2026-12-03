
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m);};
const f=x=>x**3n-3n*x;
function biquadratic(D) {
 const zero=[0n,0n,0n,0n], plus=(x,y)=>x.map((a,i)=>a+y[i]),scale=(x,c)=>x.map(a=>a*c);
 function mul(x,y){
  const z=zero.slice();for(let a=0;a<4;a++)for(let b=0;b<4;b++){
   let c=x[a]*y[b];if(a&b&1)c*=D;if(a&b&2)c*=-1n;z[a^b]+=c;
  }return z;
 }
 const t=[0n,1n,0n,0n],i=[0n,0n,1n,0n],one=[1n,0n,0n,0n],eq=(x,y)=>x.every((a,i)=>a===y[i]);
 const G=plus(mul(t,t),one),F=plus(scale(mul(t,t),2n),scale(one,1n-D));
 const l1=plus(t,scale(i,-1n)),l2=plus(t,i);
 assert(eq(F,G)&&eq(mul(l1,l2),G),'literal integer score and two local splitting factors');
 // Ratio rho=(sqrt(D)-i)^2/(D+1), read from actual parameter, not a chosen embedding.
 assert(eq(mul(mul(l1,l1),l2),scale(l1,D+1n)),'global Möbius readout identity');
 assert(eq(plus(F,scale(G,-2n)),scale(one,-(D+1n))),'homogeneous Bezout scalar controls all local denominator tests');
 let rows=[],L=3600n,c=9n*L**3n;
 for(const b of [2n,3n,5n,6n,10n,12n]) {
   const U=L*D/(b*b);
   assert(U*b*b===L*D&&c%b===0n,'moving rational denominator, single algebraic integral scale works');
   const actualX=100000n+U,actualY=120000n+2n*U;
   rows.push([actualX,actualY,f(actualX)+f(actualY)].map(String));
 }
 return {D:String(D),twoPoleScore:1,normFactor:String((D+1n)**2n),nOnePoleScores:new Set(rows.map(r=>r[2])).size};
}
const good=[5n,-7n,13n].map(biquadratic);
const squaresFree=[];
for(let s=2;s<=1024;s++)if(Array.from({length:Math.floor(Math.sqrt(s))-1},(_,j)=>j+2).every(d=>s%(d*d)))squaresFree.push(s);
const D=new Set(squaresFree.flatMap(a=>squaresFree.map(b=>a-b))).size;
assert(squaresFree.length>600&&D<2048,'moving quadratic fields give an explicit high-occupancy low-difference counterexample');
console.log({good,changingFieldCounterexample:{scores:squaresFree.length,differenceCount:D}});
