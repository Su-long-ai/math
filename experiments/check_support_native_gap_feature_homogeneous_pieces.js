// Algebra regression, with the same one genuine two-prime pair as the gap-line note.
const assert=require("node:assert/strict"), f=x=>x*x*x;
const E=[12n,10n,88n,85n], F=[34n,33n,109n,107n];
const score=([x,y,X,Y])=>[f(x)-f(y),f(X)-f(Y)];
const [ae,de]=score(E),[af,df]=score(F);
assert.equal(ae-de,af-df); assert.equal((ae-af)%(29n*13n),0n);
const feature=(k,s)=>{const v=k*s*(k-s);return [k*v,s*v,v]};
const lift=([x,y,X,Y])=>[x-y,X-Y];
const four=(A,B)=>-A*B*(A-B)+(A-B)**4n;
const five=(A,B)=>-A*B*(A-B)+3n*A**4n+A**5n;
for(const R of [E,F]) {const [A,B]=feature(...lift(R));assert.equal(four(A,B),0n);}
assert.equal(five(...feature(...lift(F))),0n);
let openGrid=0,equalFourth=0,equalFifth=0,twoPieces=0;
for(let k=-40n;k<=40n;k++)for(let s=-40n;s<=40n;s++){
 const [A,B,V]=feature(k,s); if(!V)continue; openGrid++;
 assert.equal(four(A,B),V**4n*((k-s)**4n-1n));
 const G=-1n+3n*k**4n+V*k**5n;
 assert.equal(five(A,B),V**4n*G);
 // A different two-homogeneous-level family with d-h=3.
 assert.equal(A*B+(A+B)**5n,V**2n*(k*s+V**3n*(k+s)**5n)); twoPieces++;
 if(!four(A,B)){assert.ok(k-s===1n||k-s===-1n);equalFourth++;}
 if(!five(A,B)){ // genuine quadratic presentation over the radial k line
  assert.equal((2n*k**3n*s-k**4n)**2n,k**8n+12n*k**4n-4n);equalFifth++;
 }
}
assert.ok(equalFourth>2&&equalFifth>0);
// The discriminant k^8+12*k^4-4 has no common root with 8*k^3*(k^4+6).
assert.notEqual(-4n,0n); assert.notEqual((-6n)**2n+12n*(-6n)-4n,0n);
console.log(JSON.stringify({openGrid,equalFourth,equalFifth,twoPieces,trueRows:2,trueEightPrivateNativePair:1,
    quinticGapNormalizationGenus:3,syntheticGridIsNotAStock:true}));
