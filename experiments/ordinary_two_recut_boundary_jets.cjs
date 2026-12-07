#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const A=Array.from({length:15},(_,z)=>BigInt(z-7));
let count=0,nonnative=0,fac=0,jet=0,nonzero=0,torus=0;
for(const kap of [0n,2n,-7n]){
  const f=z=>z**3n+kap*z;
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    if(new Set([x,y,u,v]).size!==4)continue;
    const r=[x,v,-y,-u],h=x+v-y-u,t=f(x)+f(v)-f(y)-f(u);
    if(!h||!t)continue;
    const [r1,r2,r3,r4]=r,g1=r1*r1+r2*r2-r3*r3-r4*r4,g2=r1*r1+r3*r3-r2*r2-r4*r4;
    const W=r.reduce((a,e)=>a+e*e,0n);
    const a=r1+r2,b=r1+r3,c=r2+r3,mod=abs=>((abs%h)+h)%h;
    assert.equal(mod(t+3n*a*b*c),0n);assert.equal(mod(g1+2n*b*c),0n);assert.equal(mod(g2+2n*a*c),0n);
    assert.equal(mod(W-a*a-b*b-c*c),0n);assert.equal(mod(2n*r1-a-b+c),0n);
    function lift(X,G,H){return 24n*t*X*G*H-8n*t*t*(G+H)-9n*(G*H)**2n;}
    assert.equal(mod(lift(r1,g1,g2)),0n);
    assert.equal(mod(144n*t*t*g1*g1*g2*g2*W-64n*t**4n*(g1*g1+g2*g2)-81n*g1**4n*g2**4n),0n);
    for(const [g,L] of [[g1,r1+r2-r3-r4],[g2,r1+r3-r2-r4]]){
      assert.equal((2n*t)%gcd(h,g),0n);
      function boundary(w){return 3n*h*L*L-6n*g*L+h**3n-8n*kap*h-6n*h*w+8n*t;}
      assert.equal(boundary(W),0n);
      for(const dW of [-3n,0n,2n])assert.equal(boundary(W+dW),-6n*h*dW);
      assert.equal(mod(3n*g*L-4n*t),0n);
      jet++;
    }
    const z=x-h,B=(v-y)*(v-u);
    assert.ok(B);
    assert.equal(t-f(x)+f(z),3n*B*(v+z));
    if(t-f(x)+f(z)===0n){assert.equal(v+z,0n);assert.equal(y+u,0n);fac++;}
    if(g1&&g2&&count%17===0){
      // Nonmonomial P_i=G²(G-g_i)(3G+d_i), with leading coefficient
      // 3 not necessarily a unit modulo the true h0.
      const h0=h/gcd(h,(2n*t)**4n);
      let norm=1n,leading=1n;
      for(const G of [3n*g1,-2n])for(const H of [3n*g2,-5n]){
        norm*=216n*t*r1*G*H-216n*t*t*(G+H)-9n*(G*H)**2n;
        leading*=216n*t*G*H;
      }
      assert.ok(leading!==0n);assert.equal(norm%h0,0n);
      assert.equal(((2n*t)**4n*norm)%h,0n);
      if(norm)nonzero++;
      // Two rational-in-W forecasts with no roots at W negative in
      // the real torus. Here actual roots are used solely as fixture.
      const P1=(G,w)=>G-g1+3n*(w-W),P2=(G,w)=>2n*(G-g2)-5n*(w-W);
      assert.equal(P1(g1,W),0n);assert.equal(P2(g2,W),0n);torus++;
    }
    if(mod(r1+r4)===0n&&mod(r2+r3)===0n){
      assert.equal(mod(g1),0n);assert.equal(mod(g2),0n);nonnative++;
    }
    count++;
  }
}
assert.ok(count>0&&nonnative>0&&fac>0&&nonzero>0&&torus>0);
console.log("PASS",count,"same real rows;",nonnative,"double recuts preserve raw chart;",fac,"zero cofactor terminals;",jet,"true jets;",nonzero,"nonzero norms;",torus,"rational-jet fixtures");
