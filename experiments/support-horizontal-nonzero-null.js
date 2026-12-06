#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(a,p)=>(a%p+p)%p;
const root=(a,p)=>[Math.cos((2*Math.PI*mod(a,p))/p),Math.sin((2*Math.PI*mod(a,p))/p)];
const plus=([a,b],[c,d])=>[a+c,b+d], times=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], sc=(a,[b,c])=>[a*b,a*c];
const size=([a,b])=>Math.hypot(a,b);
const sub=(a,b)=>plus(a,sc(-1,b));
function inv(a,p){for(let b=1;b<p;b++)if(mod(a*b,p)===1)return b;throw Error('inv');}
function logs(p){
 for(let g=2;g<p;g++){const table={};let v=1;for(let i=0;i<p-1;i++){table[v]=i;v=mod(v*g,p);}
 if(Object.keys(table).length===p-1)return table;
 } throw Error('gen');
}
let eigs=0, axes=0, max=0;
for(const p of [5,7,11,13,17]){
 const ep=Array.from({length:p},(_,d)=>root(d,p));
 const L=logs(p), W=Array.from({length:p-2},(_,a)=>a+2);
 for(const a of [1,2])for(let i=0;i<p-1;i++)for(let j=0;j<p-1;j++){
   const direct=Array.from({length:p},()=>[0,0]),S=Array.from({length:p},()=>[0,0]);
   let N=[0,0];
   for(const u of W)for(const v of W){
    const c=mod(inv(1-u,p)+inv(1-v,p)-1,p);
    const gap=root(i*L[u]+j*L[v],p-1);
    if(!c)continue;
    N=plus(N,gap);S[c]=plus(S[c],gap);
    for(let d=1;d<p;d++){
      const z=times(gap,plus(ep[mod(a*d*c,p)],[1/(p-1),0]));
      for(let rho=0;rho<p;rho++)direct[rho]=plus(direct[rho],times(z,ep[mod(-rho*d,p)]));
    }
   }
   if(!i&&!j)for(let c=1;c<p;c++){
      assert.ok(size(sub(S[c],[p-4+(c===1||c===p-1),0]))<1e-7);
      axes++;
   }
   for(let rho=0;rho<p;rho++){
     const expected=rho?sub(sc(p,S[mod(rho*inv(a,p),p)]),sc(p/(p-1),N)):[0,0];
     assert.ok(size(sub(expected,direct[rho]))<1e-5,JSON.stringify([p,a,i,j,rho,expected,direct[rho]]));
     if(rho&&!i&&!j)assert.ok(size(direct[rho])<=p+1e-5);
     max=Math.max(max,size(direct[rho])/p**1.5);
     eigs++;
   }
 }
}
// Physical original complete field and score-lag normalization: these
// are exact rows, with the same real t=368, not a point freely chosen
// in the coarse multiplicative convolution coordinates.
const fixtures=[
 [0,17,[95,96,54,57],[2,62,33,65]],
 [1,17,[99,98,58,55],[13,27,16,28]],
 [-5,17,[100,99,31,7],[3,11,12,15]],
 [0,23,[95,96,54,57],[6,32,28,38]],
 [1,23,[99,98,58,55],[4,20,21,26]],
 [-5,23,[97,100,49,59],[6,41,86,89]]
];
let live=0;
for(const [c,p,E,F] of fixtures){
 const f=x=>x*x*x+c*x,t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 assert.equal(t(E),368);assert.equal(t(F),368);
 const [J,K,G]=[mod(E[0]-E[1],p),mod(E[2]-E[3],p),mod(f(E[0])-f(E[1]),p)];
 const [r,s,S]=[mod(F[0]-F[1],p),mod(F[2]-F[3],p),mod(f(F[0])-f(F[1]),p)];
 assert.ok(J&&K&&r&&s&&J!==r&&K!==s);
 const d=mod(G-S,p),c1=mod(J*inv(J-r,p)+K*inv(K-s,p)-1,p);
 const u=mod(r*inv(J,p),p),v=mod(s*inv(K,p),p);
 assert.equal(c1,mod((1-u*v)*inv(1-u,p)*inv(1-v,p),p));
 if(!d||!c1)continue;
 const acc=Array.from({length:p-1},(_,k)=>k+1).map(a=>plus(root(a*d*c1,p),[1/(p-1),0])).reduce(plus,[0,0]);
 assert.ok(size(acc)<1e-9);live++;
}
assert.ok(live>=4);
console.log({eigs,axes,live,max});
