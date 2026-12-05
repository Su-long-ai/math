'use strict';
const must=(test,name)=>{if(!test)throw Error(name);};
const p=101, m=x=>(x%p+p)%p;
const inverse=x=>{x=m(x);must(x!==0,"inverse");let a=1,e=p-2;while(e){if(e&1)a=m(a*x);x=m(x*x);e>>=1}return a};
const inv=Array.from({length:p},(_,x)=>x?inverse(x):0);
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return c};
const sub=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)-(b[i]||0)));
const add=(a,b)=>sub(a,b.map(z=>-z));
const qpoly=(a,b,K)=>add(add(add(mul(a,a),mul(a,b)),mul(b,b)),[K]);
const sw=(X,Y,U,V,K)=>sub(mul(sub(X,[U]),qpoly(Y,[V],K)),mul(sub(Y,[V]),qpoly(X,[U],K)));
const Q=(x,y,K)=>m(x*x+x*y+y*y+K), f=(x,K)=>m(x*x*x+K*x);
let switchChecks=0, basisChecks=0;
for(let j=1;j<p;j++)for(let U=0;U<p;U+=3) {
 const V=m(U-j), K=m(17*U+7*j);
 for(const k of [0,j,m(-2*j),m(1-U)]) {
  const s=sw([0,1],[-k,1],U,V,K);
  must(s[3]===0 && s[2]===m(-k-2*j),"parallel quadratic");
  must(s[1]===m(k*k+k*(3*U-V)+V*V-U*U),"parallel linear");
  if(k===m(-2*j))must(s[1]===m(-3*j*(U+V)),"common gap tuned switch");
  switchChecks++;
 }
}
for(let i=0;i<7500;i++){
 const [a,b,c,K]=[m(19*i+1),m(31*i+2),m(73*i+3),m(23*i+7)];
 if(new Set([a,b,c]).size<3 || new Set([f(a,K),f(b,K),f(c,K)]).size<3)continue;
 const d=m((b-a)*(c*c-a*a)-(c-a)*(b*b-a*a));
 must(d===m((b-a)*(c-a)*(c-b)) && d!==0,"upper Vandermonde");
 for(const [x,y] of [[a,b],[a,c],[b,c]]){
  must(Q(-x-y,x,K)===Q(x,y,K) && Q(x,y,K)!==0,"forbidden common root");
 }
 basisChecks++;
}
const N=72;
const chords=[];
for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)if(x!==y)chords.push({x,y,j:m(x-y),q:Q(x,y,0),d:x*x*x-y*y*y});
const phi=(a,b)=>{
 const sw=m((b.x-a.x)*Q(b.y,a.y,0)-(b.y-a.y)*Q(b.x,a.x,0));
 return m((a.j*b.q-b.j*a.q)*(f(b.x,0)-f(a.x,0))*inv[sw]);
};
const scoreMap=new Map();
for(const a of chords){if(!scoreMap.has(a.d))scoreMap.set(a.d,[]);scoreMap.get(a.d).push(a)}
let strongest, T0=0, paired=0, targets=0;
for(let i=1;i<=45;i++){
 const T=p*i, rows=[];
 for(const a of chords)for(const b of scoreMap.get(a.d+T)||[])if(new Set([a.x,a.y,b.x,b.y]).size===4) {
   const w=phi(a,b);
   if(w)rows.push({a,b,w});
 }
 if(!strongest || rows.length>strongest.length){strongest=rows;T0=T}
}
const rows=strongest;
must(rows.length>=50 && T0%p===0,"genuine nonempty T source");
const live=Array.from({length:rows.length},(_,i)=>Array.from({length:rows.length},(_,j)=>{
 const E=rows[i],F=rows[j];
 if(new Set([E.a.x,E.a.y,E.b.x,E.b.y,F.a.x,F.a.y,F.b.x,F.b.y]).size!==8)return 0;
 return m(E.w*F.w*inv[phi(E.a,F.a)]*inv[phi(E.b,F.b)]);
}));
let max=0, maxOwners=0, fans=0;
for(let z=0;z<750;z++){
 const ids=[z%rows.length,(7*z+2)%rows.length,(13*z+4)%rows.length];
 const E=ids.map(i=>rows[i]);
 if(new Set(E.map(e=>e.a.x)).size<3 || new Set(E.map(e=>e.b.x)).size<3 || new Set(E.map(e=>e.b.y)).size<3)continue;
 let dict=new Map();
 for(let j=0;j<rows.length;j++){
  const [h0,h1,h2]=ids.map(i=>live[i][j]);
  if(!h0||!h1||!h2)continue;
  targets++;
  const g1=m(h1*inv[h0]),g2=m(h2*inv[h0]);
  const key=g1*p+g2;
  const c=rows[j];
  // Exact ratio cancellation, not a numerator-only model.
  for(let k=1;k<=2;k++){
   const g=k===1?g1:g2;
   must(m(phi(E[k].b,c.b)*g*E[0].w*phi(E[k].a,c.a))===m(phi(E[0].b,c.b)*E[k].w*phi(E[0].a,c.a)),"literal relative equation");
  }
  if(!dict.has(key))dict.set(key,[]);
  const v=dict.get(key);v.push(c.a.x);
  max=Math.max(max,v.length);
 }
 for(const v of dict.values()) if(v.length>1){paired++;maxOwners=Math.max(maxOwners,new Set(v).size)}
 fans++;
}
must(fans>20 && targets>100,"genuine live three-source fan");
console.log(JSON.stringify({switchChecks,basisChecks,rows:rows.length,T:T0,p,fans,targets,repeatedLabels:paired,maxTargetsPerLabel:max,maxOwners}));
