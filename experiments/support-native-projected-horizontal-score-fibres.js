"use strict";
const ok=(v,s)=>{if(!v)throw Error(s);};
const p=30029,mod=x=>(x%p+p)%p;
const inv=a=>{a=mod(a);ok(a!==0,'inverse of zero');let z=1;for(let j=p-2;j;j>>=1,a=a*a%p)if(j&1)z=z*a%p;return z;};
const f=x=>mod(mod(x)**3),t0=x=>x[0]**3-x[1]**3-x[2]**3+x[3]**3;
const R=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]];
const sg=R.flat().flatMap(x=>[x,-x]);
for(const h of [mod,f])ok(new Set(sg.map(h)).size===sg.length,'actual raw and score signed isolation');
ok(R.every(e=>t0(e)===-43992485&&mod(t0(e))===0),'genuine old exact t');
const mul=(a,b)=>mod(a*b);
const field2=(a,b=0)=>[mod(a),mod(b)];
const plus=(x,y)=>field2(x[0]+y[0],x[1]+y[1]),diff=(x,y)=>field2(x[0]-y[0],x[1]-y[1]);
const M=(x,y)=>field2(x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]);
const pow2=(x,k)=>k===2?M(x,x):M(M(x,x),x);
const ones=[[1,0],[0,1],[-1,p-1]];
const cube=Array(p), sq=Array(p);
for(let x=0;x<p;x++){cube[f(x)]=x;const u=mul(x,x);if(sq[u]===undefined)sq[u]=[];sq[u].push(x);}
const liveQ=([x,y,u,v], [X,Y,U,V])=>{
  const all=[x,y,u,v,X,Y,U,V]; if(new Set(all.flatMap(r=>[mod(r),mod(-r)])).size!==16)return undefined;
  const j=mod(x-y),k=mod(u-v),r=mod(X-Y),s=mod(U-V);
  if(!j||!k||!r||!s||j===r||k===s)return undefined;
  const G=mod(f(x)-f(y)),GG=mod(f(X)-f(Y)),H=mul(mul(G-GG,j*k-r*s),inv((j-r)*(k-s)));
  const K=mul(f(X)-f(x),inv(f(V)-f(v)));
  if(!K)return;
  return {H,K,J:mul(K,K)};
};
const moment=([x,y,u,v])=>{
 const d=mod(x-y-u+v),Q=mod(x*x-y*y-u*u+v*v);return {d,Q,rho:d?mul(Q,inv(d)):null};
};
function exceptional(K,lambda){
 if(K===p-1)return true;
 const one=field2(1);
 for(const omega of ones) for(const eta of ones){
  const o=field2(...omega),e=field2(...eta);if(o[0]===1&&o[1]===0&&e[0]===1&&e[1]===0)continue;
  for(const xi of ones){
   const a=M(field2(...xi),field2(cube[K]));
   const side=plus(M(diff(pow2(o,2),one),pow2(a,2)),diff(pow2(e,2),one));
   const d=plus(M(diff(one,o),a),diff(one,e));
   const test=diff(side,M(field2(lambda),pow2(d,2)));
   if(test[0]===0&&test[1]===0)return true;
  }
 }
 return false;
}
function nsolve(A,B,C){
 A=mod(A);B=mod(B);C=mod(C);
 if(!A){
  if(!B)return !C?Array.from({length:p},(_,i)=>i):[];
  return [mul(-C,inv(B))];
 }
 return (sq[mod(B*B-4*A*C)]||[]).map(x=>mul(x-B,inv(2*A)));
}
let degenerateSliceChecks=0;
for(const k of [0,1,-3,7]) for(let X=0;X<71;X++)for(let V=0;V<71;V++){
 const md=x=>(x%71+71)%71, c=X+V,A=X*X+V*V;
 if(md(c*c-3*A-2*k)===0){
  ok(md(X**3+V**3+k*c)===0,'lambda=1/3 exceptional slice removed by signed score isolation');
  degenerateSliceChecks++;
 }
}
const receipts=[];
for(let e=0;e<2;e++)for(let j=2;j<4;j++){
 const E=R[e],F=R[j],a=moment(E),b=moment(F),o=liveQ(E,F);
 if(!a.d||!b.d||a.d===b.d||!o)continue;
 const l=mul(b.rho-a.rho, inv(a.d-b.d)),z=mod(a.rho+l*a.d);
 ok(z===mod(b.rho+l*b.d),'true identical old projection');
 if(mod(3*l*l+1)===0||[o.K,mod(-o.K)].some(K=>exceptional(K,l)))continue;
 const results=[]; let considered=0;
 for(const K of sq[o.J]){
  for(let V=0;V<p;V++){
   const X=cube[mod(f(E[0])+K*(f(V)-f(E[3])))],Sp=mod(X+V),A=mod(X*X+V*V);
   for(const Sm of nsolve(1-3*l,(1+3*l)*Sp-3*z,Sp*Sp-3*A)){
    const d=mod(Sp-Sm);if(!d)continue;
    const Qm=mod(A-z*d+l*d*d);
    for(const del of (sq[mod(2*Qm-Sm*Sm)]||[])){
     const Y=mul(Sm+del,(p+1)/2),U=mod(Sm-Y);
     if(mod(f(X)-f(Y)-f(U)+f(V))!==0)throw Error('exact native residual');
     const C=[X,Y,U,V],mt=moment(C);
     ok(mod(mt.rho+l*mt.d)===z,'literal target z from residual');
     considered++;
     const b=liveQ(E,C);if(b&&b.H===o.H&&b.J===o.J)results.push(C);
    }
   }
  }
 }
 ok(results.some(Y=>Y.every((x,i)=>x===mod(F[i]))),'exact old physical receiver retained');
 receipts.push({source:E,target:F,l,z,H:o.H,J:o.J,considered,completeNativeResults:results.length});
}
ok(receipts.length>0,'at least one nonexceptional actual example');
console.log(JSON.stringify({p,t:-43992485,degenerateSliceChecks,receipts}));

