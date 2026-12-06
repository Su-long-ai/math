#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(a,p)=>(a%p+p)%p;
const root=(a,p)=>[Math.cos((2*Math.PI*mod(a,p))/p),Math.sin((2*Math.PI*mod(a,p))/p)];
const add=([a,b],[c,d])=>[a+c,b+d], mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], sc=(a,[b,c])=>[a*b,a*c];
const diff=(a,b)=>add(a,sc(-1,b)), abs=([a,b])=>Math.hypot(a,b),zero=[0,0];
function inv(a,p){for(let b=1;b<p;b++)if(mod(a*b,p)===1)return b;throw Error('inv');}
function logs(p){
 for(let g=2;g<p;g++){const t={};let v=1;for(let i=0;i<p-1;i++){t[v]=i;v=mod(v*g,p);}
 if(Object.keys(t).length===p-1)return t;
 }throw Error('gen');
}
let tests=0,shear=0,local=0,max=0;
for(const p of [7,11,13,17]){
 const L=logs(p),e=Array.from({length:p},(_,n)=>root(n,p));
 const F=Array.from({length:p},(_,n)=>n);
 const ch=Array.from({length:p-1},(_,k)=>F.map(v=>v?root(k*L[v],p-1):zero));
 const u=F.slice(2),nz=F.slice(1), nn=p-1;
 const S=(i,j)=>{const out=F.map(()=>zero);
   for(const a of u)for(const b of u){const c=mod(inv(1-a,p)+inv(1-b,p)-1,p);
      if(c)out[c]=add(out[c],mul(ch[i][a],ch[j][b]));
   }
   return out;
 };
 const Freq=Array.from({length:p-1},(_,k)=>nz.reduce((s,x)=>add(s,mul(ch[k][x],e[x])),zero));
 // Direct D-transforms of the full finite unit-centered phase.
 const byD=Array.from({length:nn},(_,k)=>[0,1,2].map(a=>{
   const mean=a?sc(1/nn,mul(Freq[k],ch[mod(-k,nn)][a])):zero;
   return F.map(rho=>F.map(c=>c===0?zero:nz.reduce((s,d)=>add(s,
       mul(diff(mul(ch[k][mod(c*d,p)],e[mod(a*c*d,p)]),mean),e[mod(-rho*d,p)])),zero)));
 }));
 for(let i=0;i<nn;i++)for(let j=0;j<nn;j++){
   const s=S(i,j),n=s.reduce(add,zero);
   for(let k=1;k<nn;k++)for(const a of [0,1,2]){
     const mean=a?sc(1/nn,mul(Freq[k],ch[nn-k][a])):zero;
     for(const rho of F){
       let direct=zero, via=zero;
       for(const c of nz){
         direct=add(direct,mul(s[c],byD[k][a][rho][c]));
         if(rho)via=add(via,mul(s[c],mul(ch[k][c],ch[nn-k][mod(a*c-rho,p)])));
       }
       via=rho?add(mul(Freq[k],via),mul(n,mean)):zero;
       assert.ok(abs(diff(direct,via))<1e-5,JSON.stringify([p,i,j,k,a,rho,direct,via]));
       max=Math.max(max,abs(via)/p**1.5);tests++;
     }
   }
 }
 const s0=S(0,0),psi=F.map(c=>c===0?zero:root(c*c*c+2*c,p));
 for(const a of [1,2,3]){
   const k=F.map(d=>d?sc(1/(nn*nn),nz.reduce((z,c)=>
     add(z,mul(s0[c],mul(psi[c],add(e[mod(a*d*c,p)],[1/nn,0])))),zero)):zero);
   assert.equal(k[0],zero);
   assert.ok(k.reduce((z,x)=>z+abs(x)**2,0)<2);
   for(const b of nz){assert.ok(abs(k[b])<=1);shear++;}
 }
}
for(const p of [5,7,11]){
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a||b)for(let c=1;c<p;c++){
   const allowed=[];
   for(let X=2;X<p;X++){
      const Y=mod(c+1-X,p);
      if(Y===0||Y===1)continue;
      if(mod(a*Y*(Y-1)-b*X*(X-1),p)===0)allowed.push(X);
   }
   assert.ok(allowed.length<=2);local++;
 }
}
console.log({tests,shear,local,maxHybridEigenOverQ32:max});
