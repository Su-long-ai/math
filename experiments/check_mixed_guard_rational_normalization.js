'use strict';
// Run: node experiments/check_mixed_guard_rational_normalization.js
(function (out) {
 const assert=(p,m)=>{if(!p)throw Error(m);};
 const abs=a=>a<0n?-a:a;
 const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
 const f=x=>x*x*x;
 const s=(a,u,X,Y)=>({G:f(a)-f(u),C:f(a)-f(u)-f(X)+f(Y),j:a-u,r:X-Y});
 const E=[s(46n,96n,120n,136n),s(46n,8n,48n,24n)];
 const F=[s(150n,146n,86n,72n),s(150n,128n,131n,99n)];
 assert([...E,...F].every(e=>e.C===56n),"same physical C");
 let rows=0, primitive=0, pell=0, polynomials=0;
 for (const e of E) {
   const A=5n*e.j+74n, B=11n*e.j;
   const d=gcd(A,B), h=gcd(e.j,e.r);
   assert(A*e.j===B*e.r,"r/j=A/B");
   assert(56n%h===0n && (11n*74n)%d===0n,"physical and resultant menus");
   assert(h*abs(A)===d*abs(e.r) && h*abs(B)===d*abs(e.j),"scale recovery");
   assert(e.G===f(46n)-f(46n-e.j),"original source upper score");
   ++rows;
 }
 for (const e of F) {
   assert(e.G===f(150n)-f(150n-e.j),"original target upper score");
   assert(e.r*(5n*e.j+74n)!==11n*e.j*e.j,"no identification with source parameter j on this fixture");
   ++rows;
 }
 // Liveness at the genuinely fresh q17 uses the true opposite gap ratio.
 const e=E[1], g=F[1];
 assert((g.G-e.G)%17n===0n && (e.j*g.j-e.r*g.r)%17n===0n,"fresh canonical collision");
 assert((g.G-e.G)%167n===0n && (e.j*g.j-e.r*g.r)%167n!==0n,"old native factor remains live");
 // Degree-two, two conjugate poles. The two primitive homogeneous
 // forms never share a common nonunit at a primitive input. Integrality
 // requires H=±1; this is an actual Pell family, not a pointwise O(1) claim.
 for(let u=-250n;u<=250n;++u)for(let v=1n;v<=250n;++v){
   if(gcd(u,v)!==1n)continue;
   const N=u*u-v*v, D=u*u-2n*v*v;
   assert(D!==0n && gcd(N,D)===1n,"homogeneous resultant");
   if(N%D===0n){assert(abs(D)===1n,"precise Pell gate");++pell;}
   ++primitive;
 }
 // Same-degree affine candidate mates: no false leading-degree shortcut.
 // For f(z)=c z³+d z²+e z, f(Az+B)-f(A'z+B') can be
 // constant only if A=A' and B=B'. Check ten genuinely different cubics.
 for(let c=1n;c<=2n;++c)for(let d=-2n;d<=2n;++d)
 for(let A=-3n;A<=3n;++A)for(let A2=-3n;A2<=3n;++A2)
 for(let B=-4n;B<=4n;++B)for(let B2=-4n;B2<=4n;++B2){
   if(A===0n||A2===0n)continue;
   const lead=c*(A**3n-A2**3n),
         next=A*A*(3n*c*B+d)-A2*A2*(3n*c*B2+d);
   assert((lead===0n && next===0n)===(A===A2&&B===B2),"ordinary polynomial identity gate");
   ++polynomials;
 }
 out(JSON.stringify({result:"PASS",rows,primitive,pell,polynomials}));
})(typeof text==="function"?text:console.log);
