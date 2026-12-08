'use strict';
// node experiments/check-five-root-mixed-cofactor-squareclasses.js
const assert=(x,s)=>{if(!x)throw Error(s);};
const abs=n=>n<0n?-n:n;
function valuation(n,p){n=abs(n);if(!n)return Infinity;let v=0;while(n%p===0n){n/=p;v++;}return v;}
const small=[5,7,11,13,17,19,23,29,31,37].map(BigInt);
let truth=0,pell=0,units=0,shared=0,sharedEx=0,nonzero=0,vert=0;
for(const [A,B,D] of [[1n,0n,0n],[1n,0n,1n],[2n,3n,-1n],[3n,-5n,2n],[-2n,4n,1n]]){
 const q=(h,z)=>A*(h*h+h*z+z*z)+B*(h+z)+D;
 const F=x=>((A*x+B)*x+D)*x;
 for(let h=-6n;h<=6n;h++)for(let z=-6n;z<=6n;z++)for(let u=-6n;u<=6n;u++)for(let v=-6n;v<=6n;v++){
  if(new Set([h,z,u,v]).size!==4)continue;
  const X=q(h,z),Y=q(u,v),S=F(h)-F(z)+F(u)-F(v);if(!X||!Y||!S)continue;
  for(const [r,b] of [[0n,1n],[1n,1n],[3n,2n],[-5n,2n]]){
   const l=b*X-r;if(!l)continue;
   // A genuinely mixed forecast: L times (Y+L(X²+Y²))/(Y²+L(2X+Y)).
   const f=Y+l*(X*X+Y*Y),g=Y*Y+l*(2n*X+Y);
   if(!f||!g)continue;
   const q1=A*h+B,q0=A*h*h+B*h+D;
   const delta=b*b*q1*q1-4n*A*b*(b*q0-r);
   if(!delta){vert++;continue;}
   const Z=2n*A*b*z+b*q1;
   assert(Z*Z-4n*A*b*l===delta,'literal completed square');pell++;
   // The early shared-prime certificate is b^3 K_h(r/b).
   const check=r*r*r-(3n*A*h*h+2n*B*h+D)*r*r*b+(3n*A*h+B)*S*r*b*b-A*S*S*b**3n;
   truth++;
   if(check)nonzero++;
   for(const p of small){
    if(b%p===0n||A%p===0n||l%p!==0n)continue;
    if(Y%p){assert(f%p!==0n&&g%p!==0n,'residual monomials are units');units++;}
    else{
     shared++;
     assert(check%p===0n,'actual cofactor overlap is early-predictable');
     if(check)sharedEx++;
    }
   }
  }
 }
}
const stats={truth,pell,units,shared,sharedEx,nonzero,vert};assert(units>10000&&sharedEx>500&&vert,'nonvacuous');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;