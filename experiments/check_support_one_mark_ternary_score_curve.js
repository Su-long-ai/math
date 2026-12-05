
'use strict';
const assert=require('node:assert/strict');
const m=(x,p)=>(x%p+p)%p;
function pow(x,k,p){let r=1n;while(k){if(k&1n)r=m(r*x,p);x=m(x*x,p);k>>=1n;}return r;}
const inv=(x,p)=>{assert(m(x,p));return pow(x,p-2n,p);};
const raw=[32n,11n,40n,9n,-7n,-42n,-29n,-2n].map(x=>x*x*x);
let cases=0,pairs=0,cuts=0,special=0,conic=0,torsion=0;
for(const q of [127n,157n,173n,197n,211n,239n,269n,283n,307n,331n]){
 if(new Set(raw.flatMap(x=>[m(x,q),m(-x,q)])).size!==16)continue;
 for(let K=1n;K<q/2n;K++){
  if(raw.some(x=>!m(K*K-x*x,q)))continue;
  const rho=(x)=>m((K+x)*inv(K-x,q),q);
  function classify(x,y,z){
   const R=m(rho(x)*rho(y)*rho(z),q), S=m(x+y+z,q);
   const e=m(x*y+x*z+y*z,q),d=m(x*y*z,q);
   const vis=raw.filter(w=>w!==x&&w!==y&&w!==z).reduce((r,w)=>m(r*rho(w),q),1n);
   const V=m(vis*R,q);
   if(R===q-1n){assert.equal(e,m(-K*K,q));conic++;return false;}
   const a=m(K*(R-1n)*inv(R+1n,q),q), L=m(S-3n*a,q), N=m((a-S)*(K*K-a*a),q);
   assert(N);
   assert.equal(m((x-a)*(y-a)*(z-a),q),N);
   assert.equal(m(d-S*e,q),m((a-S)*(e+K*K),q));
   const sing=m(27n*N-L**3n,q)===0n;
   assert.equal(sing,m(9n*a*(3n*K*K+S*S)-S*(27n*K*K+S*S),q)===0n);
   const M=m((x+y)*inv(2n,q),q),h=m((x-y)*inv(2n,q),q),w=m(z-M,q);
   assert.equal(sing,m(9n*(a-M)*(w*w+3n*h*h)-w*(w*w+27n*h*h),q)===0n);
   if(sing){special++;assert.equal(a,m(S*(27n*K*K+S*S)*inv(9n*(3n*K*K+S*S),q),q));assert.equal(V,m(vis*(K+a)*inv(K-a,q),q));if(V!==1n)torsion++;}
   return !sing;
  }
  for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
   let smooth=0;
   for(let k=0;k<8;k++)if(k!==i&&k!==j){if(classify(raw[i],raw[j],raw[k]))smooth++;cuts++;}
   assert(smooth>0);
   pairs++;
  }
  cases++;
 }
}
assert(special>0);assert(conic>0);assert(torsion>0);
console.log({cases,pairs,cuts,special,conic,torsion});
