'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const pow=(x,k,p)=>{let v=1;for(x=mod(x,p);k;k>>=1,x=mod(x*x,p))if(k&1)v=mod(v*x,p);return v};
const inv=(x,p)=>{assert.notEqual(mod(x,p),0);return pow(x,p-2,p)};
const Q=(x,y,k)=>x*x+x*y+y*y+k;
const D=(X,Y,a,b,k)=>(X-a)*Q(Y,b,k)-(Y-b)*Q(X,a,k);
const num=(X,Y,a,b,k)=>((X**3+k*X)-(a**3+k*a))*((a-b)*Q(X,Y,k)-(X-Y)*Q(a,b,k));
let tested=0,linearExceptions=0;
for(const p of [5,7,11,13,17,19])for(let k=0;k<p;k++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
 if(a===b)continue;
 const isline=(kind,c)=>{
   for(let x=0;x<4;x++){
    const P=kind===0?[c,x]:kind===1?[x,c]:[x,x+c];
    if(mod(D(...P,a,b,k),p)!==0)return false;
   }
   return true;
 };
 const factors=[];
 for(let type=0;type<3;type++)for(let c=0;c<p;c++)if(isline(type,c))factors.push([type,c]);
 const expected=[];
 if(!mod(3*a*a+k,p))expected.push([0,a]);
 if(!mod(3*b*b+k,p))expected.push([1,b]);
 if(!mod(a+b,p)&&!mod(3*a*a+k,p))expected.push([2,mod(2*(a-b),p)]);
 assert.equal(JSON.stringify(factors),JSON.stringify(expected));
 if(expected.length)linearExceptions++;
 tested++;
}
const q=503,h=45773,p=359,f=x=>x**3;
const fixtures=[
 {kind:'pole',S:158,R:[11,142,25,141],T:[42,69,24,70],e:[31,64],d:[0,0],n:[243,366]},
 {kind:'phase',S:315,R:[4,53,18,46],T:[45,92,27,93],e:[5,116],d:[170,318],value:376},
];
for(const {kind,S,R,T,e,d:[d0,d1],n,value} of fixtures){
 assert.equal(h%q,0);assert.notEqual(h%p,0);
 assert.equal(new Set([...R,...T,...e]).size,10);
 const zS=Z=>f(Z[0])+f(Z[1]);
 for(const Z of [R,T]){
  assert.equal(zS(Z)-f(Z[2])-f(Z[3]),h);
  assert.equal(mod(zS(Z),p),S);
 }
 assert.notEqual(zS(R),zS(T));
 const Ds=[R,T].map(Z=>mod(D(Z[0],Z[2],...e,0),q));
 const Ns=[R,T].map(Z=>mod(num(Z[0],Z[2],...e,0),q));
 assert.equal(JSON.stringify(Ds),JSON.stringify([d0,d1]));
 if(kind==='pole'){ assert.equal(JSON.stringify(Ns),JSON.stringify(n));assert(Ns.every(Boolean));}
 else assert(Ds.every((z,i)=> mod(Ns[i]*inv(z,q),q)===value));
}
console.log(JSON.stringify({secantLinearClassifications:tested,exceptionalAnchors:linearExceptions,trueMarkedFixtures:fixtures}));
