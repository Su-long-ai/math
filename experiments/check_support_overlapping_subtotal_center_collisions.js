#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const seeds=[{"k":0,"S":-46584,"X":[[2,4,36],[9,71,74],[11,54,59],[15,17,38]],"Y":[1,5,37,3,46]},{"k":1,"S":-98018,"X":[[1,18,47],[6,37,53],[16,80,85],[26,43,58]],"Y":[2,5,65,48,64]},{"k":7,"S":-10352,"X":[[5,15,24],[8,11,23],[25,65,67],[28,44,49]],"Y":[1,3,9,16,19]}];
const prime=p=>p>2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(a=>p%a!==0);
for(const {k,S,X,Y} of seeds){
 const f=x=>x*x*x+k*x;
 const xx=X.map(([a,b,c])=>[f(a),f(b),-f(c)]);
 assert(xx.every(x=>x.reduce((a,b)=>a+b,0)===S));
 assert.equal(f(Y[0])+f(Y[1])+f(Y[2])-f(Y[3])-f(Y[4]),S);
 const middle=-xx[0][2];
 const aMove=xx.map(q=>q[0]-S-middle), bMove=xx.map(q=>q[1]-S-middle);
 assert.equal(aMove[0],-xx[0][1]);assert.equal(bMove[0],-xx[0][0]);
 let p;
 for(let q=257;q<3000;q++)if(prime(q)){
  const m=x=>(x%q+q)%q;
  if(xx.flat().some(v=>!m(v)||!m(27*v*v+4*k**3)))continue;
  if(new Set(xx.flatMap(x=>x.flatMap(v=>[v,-v])).map(m)).size!==24)continue;
  if(aMove.some((s,i)=>xx.some((z,j)=>!(i===j&&i===0)&&!m(s+z[1])) ||
                  !m(27*s*s+4*k**3)))continue;
  if(bMove.some((s,i)=>xx.some((z,j)=>!(i===j&&i===0)&&!m(s+z[0])) ||
                  !m(27*s*s+4*k**3)))continue;
  p=q;break;
 }
 assert(p);
 const m=x=>(x%p+p)%p;
 const inv=x=>{for(let v=1;v<p;v++)if(m(v*x)===1)return v;throw Error('zero coefficient');};
 const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;};
 const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return trim(c);};
 const rem=(a,b)=>{a=a.slice();const v=inv(b.at(-1));while(a.length>=b.length){const j=a.length-b.length,z=m(a.at(-1)*v);for(let i=0;i<b.length;i++)a[i+j]=m(a[i+j]-z*b[i]);trim(a);}return a;};
 const gcd=(a,b)=>{while(b.length){[a,b]=[b,rem(a,b)];}const z=inv(a.at(-1));return a.map(c=>m(c*z));};
 const prod=a=>a.reduce(mul,[1]);
 const der=a=>trim(a.slice(1).map((x,i)=>m(x*(i+1))));
 const linear=z=>[m(-z),1], fibre=z=>[m(-z),m(k),0,1];
 const A=prod(X.map(([,b])=>linear(-b))),D=prod(xx.map(q=>fibre(-q[0])));
 const U=prod(aMove.map(fibre)),V=prod(bMove.map(fibre));
 assert.equal(gcd(U,der(U)).length,1);assert.equal(gcd(V,der(V)).length,1);
 assert.equal(JSON.stringify(gcd(A,U)),JSON.stringify(linear(-X[0][1])));
 assert.equal(JSON.stringify(gcd(D,V)),JSON.stringify(fibre(-xx[0][0])));
 console.log(JSON.stringify({k,S,p,middle:m(middle),rawEndpointCollisionDegree:gcd(A,U).length-1,
                            scoreEndpointCollisionDegree:gcd(D,V).length-1,activeMotionDegree:U.length-1}));
}
console.log('PASS true same-tester collisions at a private center; no hidden cross-tester collision or moving branch coalescence');
