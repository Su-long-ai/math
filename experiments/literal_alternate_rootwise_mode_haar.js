#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(x,m)=>((x%m)+m)%m;
const abs2=a=>a[0]*a[0]+a[1]*a[1];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const conj=a=>[a[0],-a[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const E=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);
function inv(b,q){for(let x=1;x<q;++x)if(mod(x*b,q)===1)return x;return 0;}
function chars(ps){
  let ans=[()=>[1,0]];
  for(const p of ps){
    let dg;
    for(let a=2;a<p;++a){let x=1;const g=new Map();for(let j=0;j<p-1;++j){g.set(x,j);x=mod(x*a,p);}if(g.size===p-1){dg=g;break;}}
    const ext=[];
    for(const fold of ans)for(let j=0;j<p-1;++j)
      ext.push(x=>dg.has(mod(x,p))?mul(fold(x),E(j*dg.get(mod(x,p))/(p-1))):[0,0]);
    ans=ext;
  }
  return ans;
}
function bins(q,f,th){
 const h=Array.from({length:q},()=>Array.from({length:q},()=>[0,0]));
 for(let x=0;x<q;++x)for(let y=0;y<q;++y){
  const z=mod(f(x)-f(y),q),d=mod(x-y,q);h[z][d]=add(h[z][d],mul(th[x],conj(th[y])));
 }
 return h;
}
const coeff=(x,a)=>[Math.cos((x+1)*a)/(x%4+1),Math.sin((x+2)*(a+.41))/(x%5+1)];
const vector=(q,a)=>{const th=Array.from({length:q},(_,x)=>coeff(x,a)),n=Math.sqrt(th.reduce((s,x)=>s+abs2(x),0));return th.map(x=>x.map(y=>y/n));};
function gapFT(h,s,q){return h.reduce((R,x,d)=>add(R,mul(x,E(s*d/q))),[0,0]).map(x=>x/Math.sqrt(q));}
let phase=0,ordinary=0,mt=0,zeros=0,lag=0;
for(const [ps,kappa] of [[[5],0],[[7],2],[[5,7],1]]) {
 const q=ps.reduce((a,b)=>a*b,1),f=x=>x**3+kappa*x, A=vector(q,.19),B=vector(q,.72),cc=chars(ps);
 const H=bins(q,f,A),K=bins(q,f,B),units=Array.from({length:q},(_,i)=>i).filter(i=>inv(i,q));
 const i2=inv(2,q), nPairs=q<10?q*q:24;
 for(let c=0;c<nPairs;++c){
  const z=q<10?Math.floor(c/q):mod(c*c+5*c,q), w=q<10?mod(c,q):mod(c*c*c+c,q);
  const delta=mod(z-w,q), terms=[],rows=Array.from({length:q},()=>Array.from({length:q},()=>[0,0]));
  for(const b of units){const r=inv(b,q);for(let d=0;d<q;++d){
   const e=mod(d-b,q),a=mod(delta*mod((d+e)*i2,q)*r,q);
   const u=mul(H[z][d],conj(K[w][e]));
   terms.push({b,a,u});rows[b][a]=add(rows[b][a],u);if(d===0||e===0)++zeros;
  }}
  const predicted=rows.flat().reduce((s,x)=>s+abs2(x),0);
  let actual=0, pure=0;
  for(const chi of cc)for(let xi=0;xi<q;++xi){
   let u=[0,0];for(const g of terms)u=add(u,mul(g.u,mul(E(xi*g.a/q),chi(g.b))));
   actual+=abs2(u);if(xi===0)pure+=abs2(u);
  }
  near(actual/(cc.length*q),predicted);
  near(pure/cc.length,rows.reduce((s,r)=>s+abs2(r.reduce(add,[0,0])),0));
  ++phase;
  if(ps.length===1&&delta){
   const chi=cc[1]; let before=0, after=0;
   for(let xi=0;xi<q;++xi){let u=[0,0];for(const g of terms)u=add(u,mul(g.u,mul(E(xi*g.a/q),chi(g.b))));before+=abs2(u);}
   for(let r=0;r<q;++r)if(r!==1){let u=[0,0];for(let d=1;d<q;++d){const e=mod(r*d,q);u=add(u,mul(H[z][d],mul(conj(K[w][e]),chi(mod(d-e,q)))));}after+=abs2(u);}
   let a=[0,0];for(let v=1;v<q;++v)a=add(a,mul(H[z][0],mul(conj(K[w][v]),chi(-v))));
   near(before/q,after+abs2(a));++mt;
  }
 }
 for(const [T,V] of [[A,H],[B,K]])for(let s=0;s<q;++s){
  let actual=0;for(const hz of V)actual+=abs2(gapFT(hz,s,q));
  let p=0;
  for(let a=0;a<q;++a){let F=[0,0];for(let x=0;x<q;++x)F=add(F,mul(T[x],E((a*f(x)+s*x)/q)));p+=abs2(F)**2;}
  near(actual,p/(q*q));++ordinary;
 }
 for(const m of [q,2*q]){
  const arr=Array.from({length:7},(_,i)=>[i+1,(i%3+1)/3]),tmap=new Map();
  for(const [x,a] of arr)for(const [y,b] of arr)for(const [u,c] of arr)for(const [v,d] of arr){
   const t=f(x)-f(y)-f(u)+f(v), h=mod(x-y-u+v,q);if(mod(t,m))continue;
   if(!tmap.has(t))tmap.set(t,new Float64Array(q));
   tmap.get(t)[h]+=a*b*c*d;
  }
  let primitive=0,direct=0;
  for(const h of tmap.values()){
   for(const s of units){const c=[0,0];for(let j=0;j<q;++j){const z=E(s*j/q);c[0]+=h[j]*z[0];c[1]+=h[j]*z[1];} primitive+=abs2(c)/q;}
   for(let i=0;i<q;++i)for(let j=0;j<q;++j){
     let b=1;for(const p of ps)b*=mod(i-j,p)===0?p-1:-1;
     direct+=h[i]*h[j]*b/q;
   }
  }
  near(primitive,direct);++lag;
 }
}
console.log('rootwise alternate Haar PASS:',phase,'full Haar cells;',ordinary,'raw Fourier moments;',mt,'fixed-character ratio cells;',lag,'genuine lag variance tests;',zeros,'zero-gap inputs.');
