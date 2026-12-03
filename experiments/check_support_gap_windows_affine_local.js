#!/usr/bin/env node
"use strict";
function assert(t,m){if(!t)throw new Error(m);}
function fac(n){
  const q=[];
  for(let p=2;p*p<=n;p++){
    let e=0;while(n%p===0){n/=p;e++;}
    if(e)q.push([p,e]);
  }
  if(n>1)q.push([n,1]);
  return q;
}
const mod=(x,n)=>((x%n)+n)%n;
let checks=0;
for(let n=2;n<=256;n++){
  const q=fac(n),D=q.reduce((k,[p,e])=>k*p**Math.ceil(e/3),1);
  assert(D**3>=n&&n%D===0,"one-third pitch");
  for(let A=-3;A<=3;A++)for(let B=-3;B<=3;B++){
    const roots=Array.from({length:n},()=>new Set());
    for(let x=0;x<n;x++) roots[mod(x**3+A*x*x+B*x,n)].add(x%D);
    for(let c=0;c<n;c++){
      assert(roots[c].size<=3**q.length,"cubic congruence clusters");
      checks++;
    }
  }
}
for(let j=0;j<1000;j++){
  const M=200, x=100+j%90,w=107+(j*13)%90,y=110+(j*7)%89,z=108+(j*11)%92;
  const g=x-w,h=y-z,S=x+w,U=y+z;
  const G1=(j*5)%91-45,G2=(j*7)%95-47;
  for(const k of [-13,0,19]){
    const f=t=>t**3+k*t, phi=(t,G)=>t**3+(3*G*G+4*k)*t;
    assert(4*(f(x)+f(w)+f(y)+f(z))===phi(S,G1)+phi(U,G2)+3*S*(g*g-G1*G1)+3*U*(h*h-G2*G2),"depressed-cubic ordinary sum identity");
  }
  const L=1+(j*5)%21,W=(j*29)%61, G=G1, root=x;
  let first=new Set(), mate=new Set();
  for(let k=-W;k<=W;k++){
    const gap=G+k, S1=2*root-gap, S2=2*root+gap;
    first.add(Math.floor(S1/L));mate.add(Math.floor(S2/L));
  }
  const bound=2+Math.ceil(2*W/L);
  assert(first.size<=bound&&mate.size<=bound,"physical one-root bin memberships");
}
console.log("checked "+checks+" monic cubic RHS cases (including repeated prime powers), 3000 score identities and 1000 local membership bounds");
