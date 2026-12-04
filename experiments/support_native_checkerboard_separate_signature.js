#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const P=x=>x**3n, mod=(x,p)=>Number((BigInt(x)%BigInt(p)+BigInt(p))%BigInt(p));
const score=([x,y])=>P(x)-P(y), F=([a,b,c,d])=>P(a)-P(b)-P(c)+P(d);
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
function calc(p,t,R,want) {
 assert(R.every(e=>F(e)===t&&t!==0n)&&mod(t,p)===0);
 assert(R.flat().every(x=>x>0n));
 for(const f of [x=>x,P]) {
  const residues=R.flat().flatMap(x=>[mod(f(x),p),mod(-f(x),p)]);
  assert.equal(new Set(residues).size,32);assert(!residues.includes(0));
 }
 const m=x=>mod(x,p),Q=(a,b)=>m(a*a+a*b+b*b);
 function inv(x){let u=m(x),e=p-2,z=1;assert(u);for(;e;e>>=1,u=m(u*u))if(e&1)z=m(z*u);return z;}
 function phi([x,y],[z,w]){
  const u=m(f(z)-f(x)),v=m((x-y)*Q(z,w)-(z-w)*Q(x,y)),D=m((z-x)*Q(w,y)-(w-y)*Q(z,x));
  assert(u&&v&&D);
  return m(u*v*inv(D));
 }
 const f=x=>m(BigInt(x)**3n);
 const V=R.map(e=>e.map(m));
 const labels=V.slice(0,2).map(([a0,a1,b0,b1])=>V.slice(2).map(([c0,c1,d0,d1])=>{
  const a=[a0,a1],b=[b0,b1],c=[c0,c1],d=[d0,d1],j=m(a0-a1),k=m(b0-b1),r=m(c0-c1),s=m(d0-d1);
  const A=m(f(a0)-f(a1)-f(c0)+f(c1));
  assert(A&&j&&k&&r&&s&&m(j-r)&&m(k-s));
  const H=m(A*m(j*k-r*s)*inv(m((j-r)*(k-s))));
  const nu=m(phi(a,c)*phi(b,d)*inv(m(phi(a,b)*phi(c,d))));
  return [H,nu];
 }));
 assert.deepEqual(labels,want);
 const altH=m(labels[0][0][0]+labels[1][1][0]-labels[0][1][0]-labels[1][0][0]),
       rectNu=m(labels[0][0][1]*labels[1][1][1]*inv(m(labels[0][1][1]*labels[1][0][1])));
 assert(rectNu!==1);
 return {p,t:String(t),labels,altH,rectNu};
}
const ordinary=calc(59,3304n,[[3,19,8,22],[27,10,26,13],[7,21,23,29],[15,4,2,1]].map(e=>e.map(BigInt)),
                    [[[51,1],[7,1]],[[32,1],[54,56]]]);
const O=[21n,2n,17n,11n],T=F(O),eps=[1n,-1n,-1n,1n];
const want=[[35,47,38,16],[4,41,8,51],[11,39,34,17],[46,22,13,24]];
const dirs=[[332,416,392],[-176,357,-168],[-63,-228,-36],[237,-351,261]];
let D=1n;
const tuples=dirs.map((v,j)=>{
 const [x,y,z]=v.map(BigInt), V=[121n*x,121n*y,121n*z,-441n*x+4n*y+289n*z];
 assert.equal(V.reduce((s,x,i)=>s+x*eps[i]*O[i]**2n,0n),0n);
 let den=F(V),num=-3n*V.reduce((s,x,i)=>s+eps[i]*O[i]*x*x,0n);
 if(den<0n){den=-den;num=-num;}
 assert(mod(den,53)!==0);
 const coords=V.map((u,i)=>O[i]*den+num*u);
 assert(coords.every(x=>x>0n));
 assert.equal(F(coords),T*den**3n);
 assert.deepEqual(coords.map(v=>{for(let x=0;x<53;x++)if(mod(BigInt(x)*den,53)===mod(v,53))return x;}),want[j]);
 const common=coords.reduce((s,x)=>gcd(s,x),den);
 den/=common;
 D=D*den/gcd(D,den);
 return {coords:coords.map(x=>x/common),den};
});
assert.equal(D,437213136765169764764878795n);
const truePoints=tuples.map(({coords,den})=>coords.map(a=>a*(D/den)));
const lift=calc(53,T*D**3n,truePoints,[[[0,1],[0,1]],[[0,1],[0,20]]]);
console.log(JSON.stringify({ordinary,lift,pureExactBase:String(T),globalScale:String(D),liftDigits:T.toString().length+3*D.toString().length}));
