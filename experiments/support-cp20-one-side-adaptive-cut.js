#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function field(p,k=0){
 const m=x=>(x%p+p)%p, f=x=>m(x**3+k*x);
 function pw(x,e){let t=1;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)t=m(t*x);return t;}
 const div=(a,b)=>{assert(m(b));return m(m(a)*pw(b,p-2));};
 return {m,f,div,Q:(x,y)=>m(x*x+x*y+y*y+k)};
}

const twoPrime={"p":509,"t":3563,"raw":[[6,62,20,61],[8,24,5,22],[35,84,54,78],[52,104,13,108],[101,177,32,187],[190,498,382,421]],"otherP":173,"otherC":150};

const {p, t, raw, otherP, otherC}=twoPrime,{m,f,div,Q}=field(p);
assert.equal(t%p,0);
assert(raw.every(([x,w,y,v])=>x**3+w**3-y**3-v**3===t));
assert(raw.every(([x,w])=>(x**3+w**3)%otherP===otherC));
for(const q of [p,otherP]){
 const {m,f}=field(q);
 for(const fn of [m,f])assert.equal(new Set(raw.flat().flatMap(x=>[fn(x),m(-fn(x))])).size,24*2);
}
const N=new Map(),G=([x,w,y])=>m(f(x)-f(y));
for(const x of raw.flat())for(const y of raw.flat())if(x!==y){const z=m(f(x)-f(y));N.set(z,(N.get(z)||0)+1);}
const zeta=(x,y,a,b)=>{
 const j=m(x-y),r=m(a-b),g=m(f(x)-f(y)),d=m(f(a)-f(b)),
 C=m(m(a-x)*Q(b,y)-m(b-y)*Q(a,x)),
 J=m(j-r),v=m(m(f(a)-f(x))*m(m(j*j)*Q(a,b)-g*r));
 if(!J||g===d||!C||!v)return null;
 return {a,b,Z:div(r*m(g-d),J),V:div(v,m(j*g)*C)};
};
function port(c,o,i,a){
 const O=[];for(const u of o.slice(0,2))for(const v of o.slice(2))O.push(zeta(c[0],c[2+i],u,v));
 return O[a]||O.find(Boolean);
}
const T=[];
for(const s of [2,3])for(const u of [4,5]){
 const tt=[];
 for(const c of [0,1]){
  const l=port(raw[c],raw[s],0,(s+2)%4),r=port(raw[c],raw[u],1,0);
  tt.push({a:l.a,b:r.a,Z:m(r.Z-l.Z),V:div(r.V,l.V),w:1/(N.get(G(raw[c]))**2*N.get(G(raw[s]))*N.get(G(raw[u])))});
 }
 const [a,b]=tt;assert.equal(a.a,b.a);assert.equal(a.b,b.b);
 const H=m(a.Z-b.Z),V=div(a.V,b.V);assert(H&&V!==1);
 T.push({s,u,H,V,w:a.w*b.w});
}
assert.equal(T.length,4);
const log=new Int32Array(p).fill(-1);
for(let g=2;g<p;g++){
 let x=1,i=0;do{log[x]=i++;x=m(x*g);}while(x!==1);
 if(i===p-1)break;log.fill(-1);
}
assert(log[2]>=0);
const near=(a,b)=>assert(Math.abs(a-b)<1e-11*(1+Math.max(Math.abs(a),Math.abs(b))));
const phase=(z,xi,chi)=>2*Math.PI*(m(xi*z.H)/p+(chi*log[z.V]%(p-1))/(p-1));
for(const z of T)for(const e of [1,4,19,57,220]){
 let mean=0;for(let xi=0;xi<p;xi++)mean+=Math.cos(phase(z,xi,e))**2/p;
 near(mean,.5);
}
let exactCount=0,positiveRight=0;
for(let xi=1;xi<=25;xi++)for(const chi of [1,3,23,149]){
 const X=T.map(z=>2*z.w*Math.cos(phase(z,xi,chi)));
 const rows=[new Array(2).fill(0),new Array(2).fill(0)];
 for(const cs of [0,1,2,3])for(const rsm of [0,1,2,3]){
  const signs=[rsm&1?1:-1,rsm&2?1:-1],S=[0,0],Q=[0,0],Z=[0,0];
  for(let z=0;z<4;z++){
   const i=z>>1,j=z&1,v=cs===3?X[z]:0;S[i]+=signs[j]*v;
   if(signs[j]===1)Q[i]+=v;else Z[i]+=v;
   rows[i][0]+=v*v/16;
  }
  for(let i=0;i<2;i++){near(S[i],Q[i]-Z[i]);rows[i][1]+=S[i]*S[i]/16;}
  const L=S.reduce((a,b)=>a+Math.abs(b),0),P=Q.reduce((a,b)=>a+Math.abs(b),0),N=Z.reduce((a,b)=>a+Math.abs(b),0);
  assert(L<=P+N+1e-12);
  if(L>1e-6&&Math.max(P,N)>=L/2)positiveRight++;
  exactCount++;
 }
 rows.forEach(z=>near(z[0],z[1]));
}
assert(positiveRight>0);
console.log(JSON.stringify({actualFourOuterPairs:T,haarCosSquaredChecks:20,physicalMaskCells:exactCount,nonzeroRightCertificate:positiveRight},null,2));
