#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const m=(x,p)=>((x%p)+p)%p;
function tables(p) {
 const inv=Array(p).fill(0);inv[1]=1;for(let i=2;i<p;i++)inv[i]=m(-Math.floor(p/i)*inv[p%i],p);
 const d=(x,y)=>{assert.ok(m(y,p));return m(x*inv[m(y,p)],p);};
 const cub=Array.from({length:p},(_,z)=>m(z*z*z,p)),root=Array(p);cub.forEach((z,i)=>root[z]=i);
 const add=(A,B)=>{if(!A)return B;if(!B)return A;const [x,y]=A,[u,v]=B;
   if(x===u && m(y+v,p)===0)return null;
   const t=x===u?d(3*x*x,2*y):d(v-y,u-x),X=m(t*t-x-u,p);return [X,m(t*(x-X)-y,p)];};
 const scale=(A,k)=>{let R=null;while(k){if(k&1)R=add(R,A);A=add(A,A);k>>=1;}return R;};
 const norm=(x,y)=>{const z=root[m(cub[x]+cub[y],p)];assert.ok(z);
   return [d(12*z,x+y), d(36*(x-y),x+y)];};
 const sign=(A)=>{const R=scale(A,(p+1)/2);return R? -1:1;};
 return {d,cub,root,add,scale,norm,sign};
}

const stats={fields:0,fourier:0,entries:0,exactPairs:0};let maxFourier=0,maxCubicFourier=0;
for(const p of [11,17,23,29,41,53,71,101]) {
 const {d,cub,root,add,scale,norm,sign}=tables(p);
 for(let x=1;x<Math.min(p,9);x++)for(let y=1;y<Math.min(p,8);y++){
  if(m(x-y,p)===0||m(x+y,p)===0)continue;
  const G=m(cub[x]+cub[y],p),P=norm(x,y);
  const tau=norm(0,1),negTau=[tau[0],m(-tau[1],p)];
  const c1=m(-9*x*y*y,p),c2=m(-9*x*x*y,p),L=d(c2,c1),L3=m(L**3,p),lc=d(c1,3*L);
  assert.ok(m(lc-(y**3-8*x**3),p)||m(lc*L3-(x**3-8*y**3),p));
  for(const K of [1,2,p-1]){
   function ev(a){
    const b=d(K-a*x*x,y*y),w=m(cub[a]+cub[b],p),T=m(a*a*x+b*b*y,p);
    if(!w)return null;
    const u=d(3*T,w),X=m(x-u*a,p),Y=m(y-u*b,p),S=m(cub[X]+cub[Y],p);
    if(!S)return null;
    return {C:add(scale(P,2),norm(X,Y))};
   }
   const a0=d(K,x*x-y*y),b0=d(K-a0*x*x,y*y);
   assert.equal(b0,m(-a0,p));assert.ok(m(3*a0*a0*(y*y-x*x),p));
   const states=Array.from({length:p},(_,a)=>ev(a));
   const q=states.map(x=>x?sign(x.C):0);
   const idx=(C)=>{const T=scale(C,(p+1)/3);if(!T)return 0;
    if(JSON.stringify(T)===JSON.stringify(tau))return 1;
    assert.equal(JSON.stringify(T),JSON.stringify(negTau));return 2;};
   const qc=states.map(x=>x?idx(x.C):null);
   assert.ok(q.filter(x=>x===0).length<=6);
   for(let u=0;u<p;u++){
    let a=0,b=0;
    for(let i=0;i<p;i++){const z=2*Math.PI*m(u*i,p)/p;a+=q[i]*Math.cos(z);b+=q[i]*Math.sin(z);}
    maxFourier=Math.max(maxFourier,Math.hypot(a,b)/Math.sqrt(p));
    a=0;b=0;for(let i=0;i<p;i++)if(qc[i]!==null){const z=2*Math.PI*(m(u*i,p)/p+qc[i]/3);a+=Math.cos(z);b+=Math.sin(z);}
    maxCubicFourier=Math.max(maxCubicFourier,Math.hypot(a,b)/Math.sqrt(p));stats.fourier++;
   }
   stats.fields++;stats.entries+=p;
  }
 }
}
const rows=[[65275n,32518n,65229n,32702n],[2163n,226n,2117n,410n]],p=23,pb=23n,t=574631310n;
const {d,cub,add,scale,norm,sign}=tables(p),bp=a=>m(Number(a%pb),p);
const fix=[[[2,15],[9,16]],[[18,14],[2,15]]];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const E=rows[i],F=rows[j],x=E[0],y=E[1],u=F[2],v=F[3];
 const G=E[0]**3n+E[1]**3n,H=F[0]**3n+F[1]**3n,K=d(bp(t/pb),3);
 assert.equal(E[0]**3n+E[1]**3n-E[2]**3n-E[3]**3n,t);
 assert.equal(F[0]**3n+F[1]**3n-F[2]**3n-F[3]**3n,t);
 assert.equal(G%(pb*pb),H%(pb*pb));
 assert.equal(bp(x-u),0);assert.equal(bp(y-v),0);
 const a=bp((x-u)/pb),b=bp((y-v)/pb);
 assert.equal(JSON.stringify([a,b]),JSON.stringify(fix[i][j]));
 assert.equal(d(bp((x**3n+y**3n-u**3n-v**3n)/pb),3),K);
 assert.equal(m(bp(x)**2*a+bp(y)**2*b,p),K);
 const rawA=(x-u)/pb, rawB=(y-v)/pb, W=rawA**3n+rawB**3n,T=rawA**2n*(x+u)+rawB**2n*(y+v);
 assert.ok(bp(W));
 const Rx=d(bp((x+u)*W-3n*T*rawA),bp(2n*W)),Ry=d(bp((y+v)*W-3n*T*rawB),bp(2n*W));
 const V=add(add(norm(bp(x),bp(y)),norm(bp(u),bp(v))),norm(Rx,Ry));
 assert.equal(JSON.stringify(V),'[18,8]');assert.equal(sign(V),-1);stats.exactPairs++;
}

let directionFourier=0;
const complex=(a)=>[Math.cos(a),Math.sin(a)];
for(const p of [11,17,23,29,41]) {
 const {d,cub,norm,scale,add,sign}=tables(p);
 for(const [x,y] of [[1,2],[2,3],[3,4]]) {
  const P=norm(x,y);
  function g(a,b) {
   if(!a&&!b)return null;
   const w=m(cub[a]+cub[b],p);if(!w)return null;
   const u=d(3*(a*a*x+b*b*y),w),X=m(x-u*a,p),Y=m(y-u*b,p);
   if(!m(cub[X]+cub[Y],p))return null;
   return sign(add(scale(P,2),norm(X,Y)));
  }
  const gamma=Array.from({length:p+1},(_,k)=>k===p?g(0,1):g(1,k));
  const live=gamma.filter(x=>x!==null);
  const avg=live.reduce((u,v)=>u+v,0)/live.length;
  for(let X=0;X<p;X++)for(let Y=0;Y<p;Y++){
   let re=0,im=0;
   for(let a=0;a<p;a++)for(let b=0;b<p;b++){
    if(!a&&!b)continue;
    const k=a?d(b,a):p,v=gamma[k];if(v===null)continue;
    const [r,i]=complex(2*Math.PI*m(X*a+Y*b,p)/p);
    re+=(v-avg)*r;im+=(v-avg)*i;
   }
   const expected=!X&&!Y?0:(()=>{const k=Y?d(-X,Y):p,v=gamma[k];return v===null?0:p*(v-avg)})();
   assert.ok(Math.abs(re-expected)<1e-8&&Math.abs(im)<1e-8);directionFourier++;
  }
 }
}
const flatRows=[[16170n,8364n,16124n,7628n],[27210n,6202n,27164n,5466n]],
 flatT=177250553768n, flatP=[1,15], flatC=[18,15], differences=[];
for(const E of flatRows)for(const F of flatRows) {
 const [X,Y]=E,[,,U,V]=F,G=E[0]**3n+E[1]**3n,G2=F[0]**3n+F[1]**3n;
 assert.equal(E[0]**3n+E[1]**3n-E[2]**3n-E[3]**3n,flatT);
 assert.equal(JSON.stringify([bp(X),bp(Y)]),JSON.stringify(flatP));
 if(E!==F)assert.ok((G-G2)%(pb*pb));
 assert.ok((X-U)%pb===0n&&(Y-V)%pb===0n);
 const a=(X-U)/pb,b=(Y-V)/pb,W=a**3n+b**3n,T=a*a*(X+U)+b*b*(Y+V);
 assert.ok(bp(W));assert.equal(bp(T),0);
 const Rx=d(bp((X+U)*W-3n*T*a),bp(2n*W)),Ry=d(bp((Y+V)*W-3n*T*b),bp(2n*W));
 const Vx=add(add(norm(bp(X),bp(Y)),norm(bp(U),bp(V))),norm(Rx,Ry));
 assert.equal(JSON.stringify(Vx),JSON.stringify(flatC));assert.equal(sign(Vx),-1);
 differences.push([bp(a),bp(b)]);
}
console.log(JSON.stringify({stats,maxFourier,maxCubicFourier,directionFourier,flat:{t:String(flatT),differences,C:flatC}}));
