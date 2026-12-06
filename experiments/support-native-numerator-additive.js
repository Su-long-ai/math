#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const calc=(b,k)=>{const [x,v,y,u]=b,l=x+v+y+u;const s=b.reduce((z,r)=>z+r**3+k*r,0);
const m=x*v+y*u,N=s-l*(b.reduce((z,r)=>z+r*r,0)+2*k-m);
return {s,N,b};};
const A=(x,y,s,c)=>2*(x+y)*(x*y-s*s)-c*s*(x-y)**2;
const P3=(x,s,c)=>2*x**3+3*c*s*x*x;
const Q3=(x,s,c)=>-P3(x,s,c)-3*c*s*x*x-6*s*s*x;
let exact=0,octets=0,rects=0,flat=0,vertexAlias=0,primeFrequencies=0,powerFrequencies=0;
for(const k of [0,1,-4]){
 const rows=new Map();
 for(let a=1;a<=28;a++)for(let b=a+1;b<=28;b++)
 for(let u=1;u<=28;u++)if(u!==a&&u!==b)for(let v=u+1;v<=28;v++)if(v!==a&&v!==b){
  const e=calc([a,b,-u,-v],k);if(!e.s)continue;
  const rr=rows.get(e.s)||[];rr.push(e);rows.set(e.s,rr);
 }
 for(const [s,R] of rows){
  if(R.length<2)continue;
  for(const e of R)for(const f of R){
   const x=e.N,y=f.N;
   if(new Set(e.b.concat(f.b).map(Math.abs)).size===8)octets++;
   for(const c of [-1,0,1]){
    assert.equal(3*A(x,y,s,c),P3(x+y,s,c)+Q3(x,s,c)+Q3(y,s,c));exact++;
   }
  }
  for(let i=0;i<Math.min(5,R.length);i++)for(let j=i+1;j<Math.min(8,R.length);j++)
  for(let k=0;k<Math.min(6,R.length);k++)for(let h=k+1;h<Math.min(10,R.length);h++){
   const [x,X,y,Y]=[R[i].N,R[j].N,R[k].N,R[h].N];
   for(const c of [-1,0,1]){
    const v=A(x,y,s,c)+A(X,Y,s,c)-A(x,Y,s,c)-A(X,y,s,c);
    assert.equal(v,(x-X)*(y-Y)*2*(x+X+y+Y+c*s));
    if(v===0){if(x===X||y===Y)vertexAlias++;else flat++;}
    rects++;
   }
  }
 }
}
const magnitude=(p,a,b,l)=>{
 let x=0,y=0;
 for(let z=0;z<p;z++){const e=2*Math.PI*mod(mod(a*z*z,p)*z+mod(b*z*z,p)+mod(l*z,p),p)/p;
 x+=Math.cos(e);y+=Math.sin(e);}
 return Math.hypot(x,y);
};
for(const p of [5,7,11,13,17,23,31,43]){
 for(let a=1;a<p;a++)for(let b=0;b<p;b++)for(let l=0;l<p;l++){
  assert.ok(magnitude(p,a,b,l)<=2*Math.sqrt(p)+1e-7);primeFrequencies++;
 }
}
for(const p of [5,7,11,13]){
 for(let m=2;m<=4;m++){
  const d=p**m;
  for(const l of [0,1,2,p,p*p,p*p+1,p**3]){
   const val=magnitude(d,1,0,l);
   assert.ok(val<=(m===2?2*p:2*p**(2*m/3))+1e-6);
   if(m===3&&l===0)assert.ok(Math.abs(val-p*p)<1e-6);
   if(l===p&&m>=3)assert.ok(val<1e-6);
   powerFrequencies++;
  }
 }
}
console.log(JSON.stringify({exact,octets,rects,flat,vertexAlias,primeFrequencies,powerFrequencies}));
