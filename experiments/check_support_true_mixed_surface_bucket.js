'use strict';
const assert=(v,m)=>{if(!v)throw Error(m);};
const mod=(a,q)=>(a%q+q)%q;
const f=(x,k=0)=>x*x*x+k*x;
function pow(a,b,q){let y=1;for(a=mod(a,q);b;b=Math.floor(b/2),a=a*a%q){if(b%2)y=y*a%q;}return y;}
const inv=(a,q)=>{assert(mod(a,q)!==0,'nonunit');return pow(a,q-2,q);};
const choose=(n,k,q)=>{let z=1;for(let i=1;i<=k;i++)z=z*(n+1-i)%q*inv(i,q)%q;return z;};
const unitPoles=(q,k,D)=>{
 // Test the pole sets as degree-three split-root sets over a quadratic extension.
 let d=2;while(pow(d,(q-1)/2,q)!==q-1)d++;
 const mult=([x,y],[z,w])=>[mod(x*z+d*y*w,q),mod(x*w+y*z,q)];
 const key=([x,y])=>x+','+y;
 const R=new Set(), S=new Set();
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  if(x===0&&y===0 || (()=>{const [u,v]=mult([x,y],[x,y]);return mod(16*k**3+27*u,q)===0&&v===0;})()){
   R.add(key([x,y]));S.add(key([mod(x+D,q),y]));
  }
 }
 assert(R.size===3&&S.size===3&&[...R].some(s=>!S.has(s)),'equal nonpure potential bad sets');
};
let models=0,traces=0,cubeclasses=0;
for(const q of [5,7,11,13,17,19,23,29,31,37,43,47,61,67,73,79,97,103,109]){
 for(const k of [0,1,2,-1,-3]){
  if(k)for(const D of [1,2,-1])unitPoles(q,k,D);
  for(let x=0;x<q;x++)for(let y=0;y<q;y++){
   const h=mod(x-y,q),s=mod(x+y,q),r=mod(f(x,k)-f(y,k),q);
   if(!h||!r)continue;
   const X=mod(12*r*inv(h,q),q),Y=mod(3*s*X,q);
   assert(mod(Y*Y-X**3+12*k*X*X+432*r*r,q)===0,'actual chord -> Weierstrass');
   const a2=-12*k, a6=-432*r*r, b2=mod(4*a2,q), b6=mod(4*a6,q),b8=mod(4*a2*a6,q);
   const c4=mod(b2*b2,q), disc=mod(-b2*b2*b8-27*b6*b6,q);
   const c=mod(2985984,q);
   assert(disc===mod(-c*r*r*mod(16*k*k*k+27*r*r,q),q),'invariants');
   if(disc)assert(mod(pow(c4,3,q)*inv(disc,q),q)===mod(-4096*pow(k,6,q)*inv(r*r*mod(16*k*k*k+27*r*r,q),q),q),'j');
   models++;
  }
 }
 if(q%3!==1)continue;
 const trace=[];
 for(let r=1;r<q;r++){
  const c=mod(-432*r*r,q);
  let sum=0;
  for(let x=0;x<q;x++){
   const ell=pow(mod(x*x*x+c,q),(q-1)/2,q);sum+=ell===q-1?-1:ell;
  }
  trace[r]=-sum;
  const z=mod(choose((q-1)/2,(q-1)/3,q)*pow(-432,(q-1)/6,q)*pow(r,(q-1)/3,q),q);
  assert(z!==0&&mod(trace[r],q)===z,'elementary Hasse trace residue');
  traces++;
 }
 for(let r=1;r<q;r++)for(let s=1;s<q;s++){
  assert((trace[r]===trace[s])===(pow(r*inv(s,q),(q-1)/3,q)===1),'twists, trace and cubeclasses');
  cubeclasses++;
 }
}
const q=47,P=23,K=Number(1000n*(44n**3n+1n)**3n%47n);
const A=Array.from({length:44},(_,i)=>i+1);
assert(new Set(A.map(x=>mod(f(x),q))).size===A.length,'true residue injection');
const src=[32,7,29,40],tgt=[2,9,11,42],G=U=>f(U[0])-f(U[1]),L=U=>f(U[2])-f(U[3]);
const D=G(src)-L(src),r0=mod(G(tgt),q);
assert(D===G(tgt)-L(tgt)&&D%q&&new Set(src.concat(tgt)).size===8,'not real private level');
const rho=x=>mod(K+x,q)*inv(K-x,q)%q;
function J(r){return rho(r)*inv(rho(r-D),q)%q;}
const R=J(G(src))*inv(J(G(tgt)),q)%q;
assert(R!==1&&pow(R,P,q)===1,'not true order-P mark');
const c=mod(tgt[0]+tgt[2],q), C=Array.from({length:q},()=>[]);
for(const x of A)for(const y of A)if(x!==y)C[mod(f(x)-f(y),q)].push([x,y]);
const same=[];
let verticalPairs=0,horizontalPairs=0,markedResidues=0;
for(let r=1;r<q;r++){
 if([r-D,K+r,K-r,K+(r-D),K-(r-D)].some(a=>mod(a,q)===0))continue;
 if(pow(J(r),P,q)!==pow(J(G(src)),P,q))continue;
 markedResidues++;
 let h=0;
 for(const [x,y] of C[r])for(const [u,v] of C[mod(r-D,q)]){
  const F1=mod(x+u-c,q), F2=mod(F1+f(x)-f(y)-r0,q);
  const F3=mod(F1*((x-y)-(u-v)+1),q);
  if(F1===0&&F2===0){assert(r===r0,'unexpected common vertical fibre');verticalPairs++;}
  if(F1===0&&F3===0){h++;horizontalPairs++;}
 }
 if(h)same.push(r);
}
assert(verticalPairs>=1&&same.length>1&&same.includes(r0),'need actual vertical vs horizontal gate');
console.log({models,traces,cubeclasses,actualLevel:D,q,order:P,markedResidues,verticalPairs,horizontalPairs,horizontalResidues:same.length});
