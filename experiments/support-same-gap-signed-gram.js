#!/usr/bin/env node
const assert = require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const f=(a,c)=>a*a*a+c*a;
const Q=(a,b,c)=>a*a+a*b+b*b+c;
const e=(a,p)=>[Math.cos(2*Math.PI*mod(a,p)/p),Math.sin(2*Math.PI*mod(a,p)/p)];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const conj=([a,b])=>[a,-b];
const add=([a,b],[c,d])=>[a+c,b+d];
const norm=([a,b])=>a*a+b*b;
const zero=[0,0];
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6, [a,b]);
function bdet(x,y,z,w,c) {return (z-x)*Q(w,y,c)-(w-y)*Q(z,x,c);}
function phiParts([x,y],[z,w],c) {return [f(z,c)-f(x,c),(x-y)*Q(z,w,c)-(z-w)*Q(x,y,c),bdet(x,y,z,w,c)];}
function inverse(a,p) {for(let b=1;b<p;b++)if(mod(a*b,p)===1)return b;throw Error('inv');}
const j=E=>E[0]-E[1];
const k=E=>E[2]-E[3];
const G=(E,c)=>f(E[0],c)-f(E[1],c);
const t=(E,c)=>G(E,c)-f(E[2],c)+f(E[3],c);
function lit(E,F,c,p,a,mellin=false) {
 const J=mod(j(E),p),K=mod(k(E),p),r=mod(j(F),p),s=mod(k(F),p),g=mod(G(E,c),p),S=mod(G(F,c),p);
 if(!J||!K||!r||!s||r===J||s===K)return zero;
 const vv=[...phiParts(E.slice(0,2),F.slice(0,2),c),...phiParts(E.slice(2),F.slice(2),c)];
 if(vv.some(v=>mod(v,p)===0)) return zero;
 const d=mod((g-S)*(J*inverse(J-r,p)+K*inverse(K-s,p)-1),p);
 let ans=e(a*d,p);
 if(mellin) {
   // A Legendre test of both literal intershore numerator/denominator words;
   // vertical factors are unary and may be restored independently.
   const n=vv.reduce((u,v)=>mod(u*v,p),1);
   if(!Array.from({length:p-1},(_,z)=>z+1).some(z=>mod(z*z,p)===n))ans=[-ans[0],-ans[1]];
 }
 return ans;
}
let boundary=0,ortho=0,curves=0;
for(const p of [5,7,11,17])for(const c of [0,1,mod(-3*inverse(16,p),p)])for(const J of [1,2]){
 for(let z=0;z<p;z++)for(let w=0;w<p;w++){
   const d=z-w;
   const c2=2*d+J,c1=d*(z+w)-J*(3*z-w)-J*J,c0=bdet(0,-J,z,w,c);
   for(let x=0;x<p;x++){assert.equal(mod(bdet(x,x-J,z,w,c),p),mod(c2*x*x+c1*x+c0,p));boundary++;}
   if([c2,c1,c0].every(a=>mod(a,p)===0)) {
     assert.equal(mod(d,p),mod(-J*inverse(2,p),p));
     assert.equal(mod(z,p),mod(-J*inverse(4,p),p));
     assert.equal(mod(16*c+3*J*J,p),0);
   }
 }
 for(let i=0;i<30;i++){
    const h=1+mod(2*i+1,p-1),h2=1+mod(3*i+4,p-1),g=mod(i*i+1,p),g2=mod((i+1)*(i+1),p);
    const hist=Array(p).fill(0);
    for(let R=0;R<p;R++)for(let s=1;s<p;s++)if(s!==h&&s!==h2)for(let S=0;S<p;S++) {
       const a=(g-g2)*R+(g-S)*h*inverse(h-s,p)-(g2-S)*h2*inverse(h2-s,p);
       hist[mod(a,p)]++;ortho++;
    }
    if(g===g2&&h===h2)assert.equal(hist[0],(p-2)*p*p);
    else assert.ok(hist.every(a=>a===hist[0]), JSON.stringify([p,J,h,h2,g,g2,hist]));
 }
}
// Recover true same exact t nontrivial source-source ordinary marks. No
// modular or rational solution is substituted for one physical row.
for(const native of [false,true])for(const c of [0,1,-5]){
 const N=100,L=Array.from({length:N},(_,i)=>i+1),dict=new Map();
 for(const x of L)for(const y of L)if(x!==y){
    const s=f(x,c)-f(y,c); if(!dict.has(s))dict.set(s,[]);dict.get(s).push([x,y]);
 }
 let witness=null;
 for(const u of [368,313,121,35,39,72,243,111,621,1537,203,1,63,16,260,289]){
    const rows=[];for(const [s,l] of dict){const d=dict.get(s-u);if(d)for(const a of l)for(const b of d){
       const z=a.concat(b);if(new Set(z).size===4) rows.push(z);
    }}
    for(const p of [5,7,11,13,17,23]) for(const E of rows)for(const E1 of rows){
      if((u%p===0)!==native||E===E1||new Set(E.concat(E1)).size!==8||j(E)===j(E1)||mod(j(E)-j(E1),p)||!mod(j(E),p)||!mod(G(E,c)-G(E1,c),p))continue;
      const live=rows.filter(F=>{
        if(new Set(E.concat(F)).size!==8||new Set(E1.concat(F)).size!==8)return false;
        return norm(lit(E,F,c,p,1,true))>0.9&&norm(lit(E1,F,c,p,1,true))>0.9;
      });
      const mate=live.find(F=>live.some(F1=>new Set(F.concat(F1)).size===8));
      if(mate){witness=[p,u,[E,E1],[mate,live.find(F1=>new Set(mate.concat(F1)).size===8)]];break;}
    }
    if(witness)break;
 }
 if(!witness)continue;
 const [p,level,left,right]=witness;
 [...left,...right].forEach(E=>assert.equal(t(E,c),level));
 assert.notEqual(j(left[0]),j(left[1]));assert.equal(mod(j(left[0])-j(left[1]),p),0);
 let positive=0;
 for(const a of [1,2])for(const chi of [false,true]){
    const M=left.map(E=>right.map(F=>lit(E,F,c,p,a,chi)));
    const A=M.map(row=>M.map(rr=>row.reduce((u,r,h)=>add(u,mul(r,conj(rr[h]))),zero)));
    const all=A.flat().reduce((u,v)=>u+norm(v),0);
    let marked=0,coarse=0,exact=0;
    for(let i=0;i<2;i++)for(let h=0;h<2;h++)if(!mod(j(left[i])-j(left[h]),p)){
       const val=norm(A[i][h]);coarse+=val;
       if(j(left[i])===j(left[h]))exact+=val;else marked+=val;
    }
    near(coarse-exact,marked);assert.ok(coarse+1e-6>=all/p);
    let flat=0;
    for(let i=0;i<2;i++)for(let h=0;h<2;h++)if(i!==h)
     for(let f1=0;f1<2;f1++)for(let f2=0;f2<2;f2++)
       flat+=mul(mul(M[i][f1],conj(M[h][f1])),mul(M[h][f2],conj(M[i][f2])))[0];
    near(flat,marked);if(marked>1e-8)positive++;
 }
 assert.ok(positive>0);
 curves++;
 console.log('κ, q, t, true left, true right:',JSON.stringify([c,...witness]));
}
assert.equal(curves,6);
console.log({boundary,ortho,curves});
