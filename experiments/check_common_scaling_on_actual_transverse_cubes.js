// Two distinct real rectangles share each frozen scale. No asymptotic inference.
'use strict';
function run(){
 const T=u=>u[0]**3n+u[1]**3n, cv=v=>v.map(BigInt);
 const A=cv([385,558]), D=cv([707,872]), a=T(A),d=T(D),K=a+d;
 const R=[[[404,817],[270,851],53,113],[[837,854],[167,322],53,179],[[193,509],[335,1023],89,113],[[622,653],[239,894],89,179]].map(([B,C,p,q])=>({B:cv(B),C:cv(C),p:BigInt(p),q:BigInt(q)}));
 const mod=(x,p)=>(x%p+p)%p, abs=x=>x<0n?-x:x;
 const si=(x,p)=>{let v=mod(x,p);return v<p-v?v:p-v;};const gcd=(x,y)=>y?gcd(y,x%y):abs(x);
 const assert=(b,t)=>{if(!b)throw Error(t)};let cells=0;
 for(const [s,t,marks] of [[317n,32n,[[1,167,347],[2,191,353]]],[42685n,42684n,[[2,107,317],[3,191,233]]]]){
   assert(gcd(s,t)===1n,'reduction');for(const [i,l,h] of marks){let {B,C,p,q}=R[i],b=T(B),c=T(C),roots=[...A,...D,...B,...C];
    assert(new Set(roots).size===8&&K===b+c,'literal');assert((b-a)%p===0n&&(b-d)%q===0n&&(b-d)%p!==0n&&(b-a)%q!==0n,'transverse');
    let N=c*s**3n-b*t**3n;assert(N!==0n,'nonzero difference');
    for(let r of [BigInt(l),BigInt(h)]){assert(r%3n===2n&&gcd(r,b*c*s*t*K)===1n,'inert units');assert(N%r===0n,'common scale');
      for(let e of [1n,3n])assert(new Set(roots.map(x=>si(x**e,r))).size===8,'true signed privacy');
      assert(mod((s**3n+t**3n)*b-s**3n*K,r)===0n,'same anchored elliptic plane');
    }cells++;
   }
 }
 // At beta^3=b/c the norm of (x-beta*z) is x^3-(b/c)z^3.
 // Check its vanishing at a marked prime iff the unique F_r cube-root map identifies the coordinates.
 let checks=0;for(const e of R){let b=T(e.B),c=T(e.C);for(let r of [107n,167n,191n,233n,317n,347n,353n]){if(b*c%r===0n)continue;
  let k=0n;while(k<r&&(c*k**3n-b)%r!==0n)k++;assert(k<r,'unique root exists');for(const x of e.B)for(const z of e.C){assert(((x-k*z)%r===0n)===((c*x**3n-b*z**3n)%r===0n),'norm');checks++;}
 }}
 return {fixedK:K.toString(),originalMarkedRecordsAtTwoCommonScales:cells,degreeOneNormChecks:checks};
}
if(typeof module!=='undefined'&&module.exports){module.exports={run};if(typeof require!=='undefined'&&require.main===module)console.log(run());}
