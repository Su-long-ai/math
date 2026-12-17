// Exact finite replay of genuine determinant collision and root recovery.
import assert from 'node:assert/strict';
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
function sf(x,ps=primes){if(x<1)return false;for(const p of ps)if(x%p===0){x/=p;if(x%p===0)return false;}return x===1;}
function gcd(x,y){while(y)[x,y]=[y,x%y];return Math.abs(x);}
function mod(x,p){return ((x%p)+p)%p;}
function add(M,k,v){if(!M.has(k))M.set(k,[]);M.get(k).push(v);}
let rec=0,left=0,forms=0,rooted=0;
for(const D of [5,7,11])for(const C of [2,3,13])for(const j of [1,2,3]){
 const h=C*D*j,H=h/D,T=1400;
 const X=Array.from({length:Math.floor(T/C)},(_,i)=>i+1).filter(x=>x%D&&sf(C*x)&&sf(C*x-h));
 const Z=Array.from({length:Math.floor(T/D)},(_,i)=>i+1).filter(z=>z%C&&sf(D*z)&&sf(D*z-h));
 const B=Array.from({length:T},(_,i)=>i+1).filter(v=>v%C&&v%D&&sf(v)),bs=new Set(B);
 for(const x of X.slice(0,7))for(const W of B.slice(-18)){
  const k=W-C*x;
  const z0=Z.filter(z=>bs.has(D*z+k));
  if(z0.length<2)continue;
  const map=new Map();
  for(const W2 of B.slice(-25)) if(W2!==W){
   const t=W-W2,S=h-t;
   const zf=z0.filter(z=>bs.has(D*z+k-t));
   if(!S)continue;
   for(const z of zf){
    const v=D*z+k,d=z*(v-t)-(z-H)*v;
    assert.equal(d,S*z+H*k);assert.notEqual(d-H*k,0);
    add(map,d,[t,z]);
   }
   for(let i=0;i<zf.length;i++)for(let l=i+1;l<zf.length;l++){
    const u=zf[i],z=zf[l],v=D*z+k,d1=S*u+H*k,d2=S*z+H*k;
    const A=z*(v-t), B0=(z-H)*v;
    assert.equal(A-B0,d2);
    const q=z-u,u0=(d2-d1)/q;
    const tt=v-A/z, hh=tt+u0, DD=hh/(z-B0/v);
    assert.equal(tt,t);assert.equal(hh,h);assert.equal(DD,D);
    assert.equal(k,v-DD*z);rec++;
   }
  }
  for(const [d,list] of map)for(const [t,z] of list)assert.equal((d-H*k)/(h-t),z);
  rooted+=map.size;
  for(const z of z0){
   const b=C*x-D*z,V=B.filter(v=>bs.has(v+b)).slice(0,35);
   const cells=new Map();
   for(const v of V)for(const w of V)if(v!==w)add(cells,z*w-(z-H)*v,[v,w]);
   const g=gcd(z,H),step=Math.max(z,z-H)/g;
   for(const list of cells.values()){
    assert(list.length<=1+T/step);
    for(const [v,w] of list){
     assert.equal(mod(v-list[0][0],z/g),0);
     assert.equal(mod(w-list[0][1],(z-H)/g),0);
    }
    forms++;
   }
   left++;
  }
 }
}
assert(rec>10&&rooted>50&&forms>100);
let primeChecks=0,zeroPattern=0,nonzeroPattern=0,resonant=0,ratios=0;
const y=[2,3,5,7],ZS=[15,21,30,42,70].filter(x=>sf(x,y));
const W0=224,Wlist=[54,63,72,84,96,105].filter(x=>sf(x,y)),h0=210;
const Ss=Wlist.map(w=>h0-W0+w).filter(x=>x!==0);
for(const k of [2,3]){
 const all=[];
 function fill(a=[]){if(a.length===k){for(const s of Ss)all.push([s,a,a.map(z=>s*z)]);return;}for(const z of ZS)fill([...a,z]);}
 fill();
 for(let i=0;i<all.length;i++)for(let j=0;j<all.length;j+=(k===3?7:1)){
  const [s,z,u]=all[i],[t,w,v]=all[j];
  const exact=u.map((d,k)=>d===v[k]);
  const equalRatios=z.every((a,l)=>a*w[0]===z[0]*w[l]);
  if(equalRatios)ratios++;
  for(const p of [11,13,17,19,23]){
   if(u.every((d,l)=>mod(d-v[l],p)===0)){
    if(s%p===0||t%p===0){assert(s%p===0&&t%p===0);resonant++;}
    else for(let a=0;a<k;a++)for(let b=0;b<k;b++)
     assert.equal(mod(z[a]*w[b]-z[b]*w[a],p),0);
    if(exact.some(Boolean))zeroPattern++;else nonzeroPattern++;
    primeChecks++;
   }
  }
 }
}
assert(primeChecks>0&&ratios>0&&nonzeroPattern>0);
assert.equal((5/12)*(3/20)/2,1/32);
console.log(JSON.stringify({rec,left,forms,rooted,primeChecks,zeroPattern,nonzeroPattern,resonant,ratios}));
