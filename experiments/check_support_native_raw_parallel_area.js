'use strict';
const assert=require('node:assert/strict');
const cube=x=>x*x*x, f=(x,k)=>cube(x)+k*x, score=(E,k)=>f(E[0],k)+f(E[1],k);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lag=(P,Q,k)=>score(Q,k)-score(P,k);
let checkedLags=0, checkedPrivate=0, checkedZero=0, centered=0, iZero=0, headsFixed=0;
let signedTail=0, signedTailZero=0, areaZeroTail=0;
function area(E,E1,F,F1,k){
 const [u,v]=F,[w,z]=[F1[0]-u,F1[1]-v];
 const [A,B]=[E1[0]-E[0],E1[1]-E[1]],t=lag(E,E1,k);
 assert(t&&A&&B&&w&&z); assert.equal(t,lag(F,F1,k));
 const c=A*z-B*w, I=cube(B)*t+c*(3*u*u*B*B-3*u*B*c+c*c+k*B*B);
 assert.equal(I%z===0,true);
 if(I===0){assert(c);assert.equal(cube(B)*t%c===0,true);iZero++;}
 if(c===0)checkedZero++;
 if(new Set([...E,...E1,...F,...F1]).size===8)checkMissingTail([E,E1,F,F1],k);
 checkedLags++;
 return [c,I];
}
function completed(E,E1,k){
 const [A,B]=[E1[0]-E[0],E1[1]-E[1]],t=lag(E,E1,k);
 const step=gcd(A,B)*Math.sign(A),a=A/step,b=B/step;
 assert.equal(t%step===0,true);
 const expr=4*t/step-step*step*(cube(a)+cube(b))-4*k*(a+b);
 assert.equal(expr,3*(a*(E[0]+E1[0])**2+b*(E[1]+E1[1])**2));
 centered++;
 if(!expr&&t){
   const r=Math.sqrt(a),s=Math.sqrt(-b);
   assert(Number.isInteger(r)&&Number.isInteger(s)&&gcd(r,s)===1);
   assert.equal(2*(r*E[0]-s*E[1]),-step*(cube(r)+cube(s)));
   assert.equal(2*(r*E1[0]-s*E1[1]),step*(cube(r)+cube(s)));
   return [a,b,step,r,s,2*(r*E[0]-s*E[1])];
 }
 return null;
}
for(const k of [0,2,-11,17]){
 const P=Array.from({length:144},(_,i)=>[2+(i%12),2+Math.floor(i/12)]);
 const by=new Map();
 for(const E of P)for(const E1 of P)if(E[0]!==E1[0]&&E[1]!==E1[1]){
   const t=lag(E,E1,k); completed(E,E1,k);
   if(t){
     const a=by.get(t)||[];
     a.push([E,E1]);by.set(t,a);
   }
 }
 for(const grp of by.values())for(const [E,E1] of grp){
   const roots=new Set([...E,...E1]); if(roots.size<4) continue;
   for(const [F,F1] of grp)if(new Set([...roots,...F,...F1]).size===8){
     area(E,E1,F,F1,k);checkedPrivate++; 
   }
 }
}
// A proper eight-root forecast exceptional even when the nonzero determinant is exact.
const Es=[[25,27],[21,28],[16,12],[9,10]];
assert.equal(new Set(Es.flat()).size,8);
assert.deepEqual(area(...Es,0),[15,0]);assert.equal(lag(Es[0],Es[1],0),-4095);
const [A,B]=[-4,1],t=-4095;
for(let u=1;u<47;u++)for(let c=-100;c<=100;c++){
 const I=cube(B)*t+c*(3*u*u*B*B-3*u*B*c+c*c);
 if(!I){assert(c&&cube(B)*t%c===0);headsFixed++;}
}
// An actual private native matching with two resonant directed chords of the same nonzero lag.
const matching=[[81,45],[83,37],[111,60],[113,52]], q=21;
assert.equal(new Set(matching.flat()).size,8);
assert(matching.every(e=>score(e,0)%q===0));
assert.equal(new Set(matching.map(e=>f(e[0],0)%q)).size,4);
assert.equal(new Set(matching.map(e=>f(e[1],0)%q)).size,4);
assert.equal(lag(matching[0],matching[1],0),-126);
assert.equal(lag(matching[2],matching[3],0),-126);
assert.deepEqual(completed(matching[0],matching[1],0),[1,-4,2,1,2,-18]);
assert.deepEqual(completed(matching[2],matching[3],0),[1,-4,2,1,2,-18]);
assert.deepEqual(area(...matching,0),[0,(-8)**3*(-126)]);
// The last explicit I is simply B^3*t on the c=0 chart.
assert(checkedPrivate&&checkedZero&&iZero&&headsFixed);
console.log({completedSquares:centered, checkedLags, checkedPrivate, checkedZero, exceptionalArea:iZero, headsFixed, native:[q,-126], nonParallelPrivateExceptional:[15,-4095]});

// The four-head ratio readout uses a different signed tail norm.
function checkMissingTail([E,E1,F,F1],k){
 const [A,B]=[E1[0]-E[0],E1[1]-E[1]], [W,Z]=[F1[0]-F[0],F1[1]-F[1]];
 const K=f(F1[0],k)-f(F[0],k)-f(E1[0],k)+f(E[0],k);
 const [y,v]=[E[1],F[1]];
 assert.equal(K,f(E1[1],k)-f(y,k)-f(F1[1],k)+f(v,k));
 const C=4*K-cube(B)+cube(Z)-4*k*(B-Z);
 assert.equal(C,3*(B*(y+E1[1])**2-Z*(v+F1[1])**2));
 if(A*Z===W*B){assert.equal(K%gcd(B,Z)===0,true);areaZeroTail++;}
 if(C===0){
   const g=gcd(B,Z)*Math.sign(B),r=Math.sqrt(B/g),s=Math.sqrt(Z/g),h=r-s;
   assert(Number.isInteger(r)&&Number.isInteger(s)&&h&&y!==v);
   assert.equal(g*(cube(r)-cube(s)),2*(s*v-r*y));
   assert.equal(2*(v-y)%h===0,true);
   const P=3*s*s+3*h*s+h*h, constN=4*h*h*(y*y+y*v+v*v);
   assert.equal(2*((v-y)*s-h*y)%P===0,true);
   assert.equal(constN%P===0,true);signedTailZero++;
 }
 signedTail++;
 return [A*Z-B*W,K,C];
}
const tailFixture=[[93,37],[91,39],[50,15],[42,23]];
assert.equal(new Set(tailFixture.flat()).size,8);
assert.deepEqual(checkMissingTail(tailFixture,0),[0,-126,0]);
assert.equal(lag(tailFixture[0],tailFixture[1],0),lag(tailFixture[2],tailFixture[3],0));
assert.deepEqual(checkMissingTail(Es,0),[15,2997,11979]);
assert(signedTail&&signedTailZero&&areaZeroTail);
console.log({signedTail,signedTailZero,areaZeroTail,privateRatioExceptional:tailFixture});
