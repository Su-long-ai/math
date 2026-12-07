#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const f=(z,k)=>z*z*z+k*z;
const div=(a,b)=>a%b===0n;
let checked=0, ordinaryBoundary=0, exceptionalHead=0, lateNonTaut=0, lateTaut=0, fibreChecks=0;
for(const kap of [-3n,0n,1n,8n]){
 let sample=[];
 for(let a=11n;a<=24n;a++)for(let b=11n;b<=24n;b++)
 for(let c=11n;c<=24n;c++)for(let d=11n;d<=24n;d++){
   if(new Set([a,b,c,d]).size!==4)continue;
   const V=b-d,h=b-c-d,s=a+h,q=a*a+b*b-c*c-d*d,G=f(a,kap)-f(c,kap);
   const t=G+f(b,kap)-f(d,kap);
   if(!t)continue;
   assert.equal(q,a*a+2n*V*b-2n*V*V+2n*V*h-h*h);
   assert.equal(f(b,kap)-f(d,kap),3n*V*b*b-3n*V*V*b+f(V,kap));
   assert.equal(t-G,V*(3n*d*d+3n*V*d+V*V+kap));
   assert.ok(div(q-2n*a*s+s*s,V));
   assert.ok(div(t-f(a,kap)-f(h,kap),V));
   const W=(t-G)/V;
   const D0=3n*d*d+kap;
   // Through this true (G,V). The base boundary is H(W)=Wstar-W.
   // Both an ordinary true divisor and a true exceptional d are tested.
   assert.ok(W!==D0);
   assert.ok(div(W-D0,V));ordinaryBoundary++;
   const L=3n*d+V;
   assert.equal(G-t+D0*V+L*V*V,0n);exceptionalHead++;
   const nt=W0=>t-W0*(3n*d*d+3n*W0*d+W0*W0+kap)-t+D0*W0+L*W0*W0;
   assert.equal(nt(V),0n);
   assert.ok(nt(V+1n)!==0n || nt(V+2n)!==0n);lateNonTaut++;
   const taut=w=>t-w*(3n*d*d+3n*w*d+w*w+kap)-t+w*(3n*d*d+3n*w*d+w*w+kap);
   assert.equal(taut(V+1n),0n);lateTaut++;
   // True Θ(a,V)=a+2V-mu. The fixed-c resultant becomes
   // t-f(mu)+f(c); arithmetic certificate uses actual V only.
   const mu=a+2n*V;
   assert.ok(div(t-f(mu,kap)+f(c,kap),V));
   checked++;
   if(sample.length<20&&(a+3n*b+5n*c+7n*d)%11n===0n)sample.push({a,V});
 }
 for(const {a:a0,V:V0} of sample){
    const S0=a0+V0;
    for(let a=11n;a<=19n;a++)for(let V=-5n;V<=5n;V++){
      if(!V)continue;
      const S=a+V;
      // This exact P vanishes on the base fibre (a0,V0) and is
      // boundary primitive, so a global zero-dimensional assertion
      // with no alpha,V exception would be false.
      const P=s=>f(a,kap)-f(a0,kap)-f(S-s,kap)+f(S0-s,kap);
      const ident=[0n,1n,2n,3n].every(s=>P(s)===0n);
      assert.equal(ident,a===a0&&V===V0);
      if(a+V!==S0)assert.ok(!ident);
      fibreChecks++;
    }
    assert.ok([0n,1n,2n,3n].every(s=>f(a0,kap)-f(a0,kap)-f(S0-s,kap)+f(S0-s,kap)===0n));
 }
}
console.log(JSON.stringify({checked,ordinaryBoundary,exceptionalHead,lateNonTaut,lateTaut,fibreChecks}));
