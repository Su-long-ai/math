'use strict';
// node experiments/check-physical-difference-support-cubic-budget.js
const assert=(x,s)=>{if(!x)throw Error(s);};
const stats={cubics:0,sets:0,rectangles:0,centred:0,signedDivisor:0,eight:0,zeroIndex:0};
const sets=[[0,1,2,3,4],[-4,-2,-1,0,1,2,4],[-13,-8,-2,4,7,11],[-3,-2,0,1,3,6,13],[0,2,5,11,23,37,72],[85,87,92,108,111,277]];
for(const [a,b,c] of [[1,0,0],[2,3,-1],[3,-9,2],[1,-3,0],[-2,6,7]]){
 const F=x=>((a*x+b)*x+c)*x;stats.cubics++;
 for(const A of sets){
   const n=A.length,U=new Set(A),D=new Set(A.flatMap(x=>A.map(y=>x-y)));stats.sets++;
   let rect0=0,axes=0;
   for(const h of D)for(const k of D)for(const z of A){
      if(![z+h,z+k,z+h+k].every(w=>U.has(w)))continue;
      const v=F(z+h+k)-F(z+h)-F(z+k)+F(z);
      assert(v===h*k*(6*a*z+3*a*(h+k)+2*b),'actual second difference');stats.rectangles++;
      if(!h||!k){axes++;stats.zeroIndex++;continue;}
      if(v){assert(v%(h*k)===0,'actual signed divisor');stats.signedDivisor++;}
      else{
       rect0++;stats.centred++;
       assert(3*a*(2*z+h+k)+2*b===0,'true fixed-centre same-score');
       assert((z+h+k)===(z+k)+h,'raw opposite corner');
      }
   }
   assert(rect0<=n*n&&axes<=2*n*n,'two actual first endpoints price centre/axes');
   const m=new Map;for(const i of A)for(const j of A)for(const k of A)for(const l of A){
      const w=F(i)+F(j)+F(k)+F(l);m.set(w,(m.get(w)??0)+1);
   }
   const T=[...m.values()].reduce((r,t)=>r+t*t,0);stats.eight+=T;
 }
}
assert(stats.centred>100&&stats.signedDivisor>800,'both genuine curvature and central exceptions');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;