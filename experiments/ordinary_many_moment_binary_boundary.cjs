#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
const sum=(xs,f)=>xs.reduce((a,x)=>a+f(x),0n);
const sig=(x,y,u,v,F)=>F(x)-F(y)-F(u)+F(v);
function resultant(a,b){
  const m=a.length-1,n=b.length-1,s=m+n;
  const A=Array.from({length:s},()=>Array(s).fill(0n));
  for(let i=0;i<n;i++)for(let j=0;j<=m;j++)A[i][i+j]=a[m-j];
  for(let i=0;i<m;i++)for(let j=0;j<=n;j++)A[n+i][i+j]=b[n-j];
  let d=1n,sign=1n;
  for(let k=0;k<s-1;k++){
    let i=k;while(i<s&&!A[i][k])i++;
    if(i===s)return 0n;
    if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign;}
    const z=A[k][k];
    for(let i=k+1;i<s;i++)for(let j=k+1;j<s;j++){
      const v=A[i][j]*z-A[i][k]*A[k][j];
      assert.equal(v%d,0n);A[i][j]=v/d;
    }
    for(let i=k+1;i<s;i++)A[i][k]=0n;
    d=z;
  }
  return sign*A[s-1][s-1];
}
const A=Array.from({length:17},(_,z)=>BigInt(z-8));
let rows=0,resultants=0,nonzeroRes=0,jets=0,monomial=0;
for(const [a,b,c] of [[1n,0n,0n],[2n,-3n,4n],[-3n,2n,5n]]){
  const f=x=>a*x**3n+b*x*x+c*x;
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    if(new Set([x,y,u,v]).size!==4)continue;
    const t=sig(x,y,u,v,f);if(!t)continue;
    const h=x+v-y-u,g=sig(x,y,u,v,z=>z*z),J=sig(x,y,u,v,z=>z**4n),L=x+v+y+u;
    const l=v-y,k=v-u,B=l*k,z=v-l-k,K=(x-y)*(x-u)*B;
    assert.ok(B&&K);
    assert.equal((t-f(x)+f(z))%B,0n);
    const F=z=>z**5n-2n*z*z;
    for(const G of [z=>z,z=>z*z,z=>z**4n,F]){
      assert.equal((sig(x,y,u,v,G)-G(x)+G(z))%B,0n);
    }
    const E=a*h**4n+3n*a*g*g+4n*b*h*g+4n*c*h*h-4n*t*h;
    assert.equal(E,12n*a*K);
    const C=2n*h*h*J-g*(g*g+h**4n),U=h*L+g;
    assert.equal(C,-4n*K*U);
    assert.equal((2n*t)%gcd(h,g),0n);
    if(h){
      assert.equal(3n*a*C+E*U,0n);jets++;
      if(g&&L){
        const d=gcd(g,U),den=g/d,num=U/d,coef=den-num;
        assert.ok(coef!==0n);
        assert.equal((coef*g)%h,0n);
        assert.equal((coef*2n*t)%h,0n);monomial++;
      }
    }
    if(rows%47===0){
      const w=sig(x,y,u,v,F);
      const R=resultant([f(x)-t,-c,-b,-a],[F(x)-w,0n,2n,0n,0n,-1n]);
      assert.equal(R%B,0n);resultants++;if(R!==0n)nonzeroRes++;
    }
    rows++;
  }
}
assert.ok(nonzeroRes>resultants/2&&monomial>0&&jets>0);
console.log("PASS",rows,"actual private quartets;",resultants,nonzeroRes,"exact/nonzero resultants;",jets,"boundary charts;",monomial,"monomial divisor tests");
