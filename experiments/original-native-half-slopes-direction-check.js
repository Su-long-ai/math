// node experiments/original-native-half-slopes-direction-check.js
'use strict';
const mod=(a,p)=>(a%p+p)%p;
function inv(a,p){a=mod(a,p);for(let b=1;b<p;b++)if(a*b%p===1)return b;throw Error('zero denominator');}
function ok(b,s){if(!b)throw Error(s);}
function four(A,f){let m=new Map();for(const a of A)for(const y of A)for(const b of A)for(const v of A){if(new Set([a,y,b,v]).size!==4)continue;let t=f(a)-f(y)-f(b)+f(v);if(!t)continue;if(!m.has(t))m.set(t,[]);m.get(t).push([a,y,b,v]);}return m;}
function calc(x,Y,f,p){let [a,y,b,v]=x,[A,q,B,V]=Y,l=a-b,e=y-v,L=A-B,k=q-V,d=l-L,s=e-k,z=f(a)-f(b),Z=f(A)-f(B),T=z-Z,N=l*e-L*k;
  if(!(mod(d,p)&&mod(s,p)&&mod(T,p)))return null;
  ok(z-(f(y)-f(v))===Z-(f(q)-f(V)),'wrong shared integer lag');
  const S=mod(T*inv(d,p),p),S2=mod(T*inv(s,p),p),h=mod(mod(T,p)*mod(N,p)*inv(d*s,p),p);
  ok(h===mod(l*S+e*S2-T,p) && h===mod(l*S+k*S2,p),'literal H identity');
  return [mod(d,p),mod(s,p),mod(T,p),S,S2,h];
}
const f=x=>x*x*x;
ok(JSON.stringify(calc([12,10,14,13],[3,5,4,7],f,181))==='[180,180,107,74,74,66]','original rank-seven physical fixture');
let found=[];
for(const c of [0,2,-7]){
  let ff=x=>x*x*x+c*x,A=Array.from({length:15},(_,i)=>1+i),m=four(A,ff),k=0,example=null;
  for(const [t,rows] of m){for(const p of [37,41,43,47,53,59])if(t%p===0){
    // Each measured coordinate (nonzero chord gap, chord score) has at most two modular endpoint pairs.
    let fibres=new Map();for(const a of A)for(const b of A)if(a!==b){let g=mod(a-b,p)+','+mod(ff(a)-ff(b),p);fibres.set(g,1+(fibres.get(g)||0));}
    ok(Math.max(...fibres.values())<=2,'binary projection overfinite');
    for(const x of rows)for(const Y of rows){if(new Set([...x,...Y]).size<8)continue;
      let r=calc(x,Y,ff,p);if(r){k++;if(!example)example={p,t,x,Y,reading:r};}}
  }}
  ok(k>0,'no true regular eight-root pair');found.push({c,k,example});
}
// Check characteristic-spectrum formula by summing actual complex characters on cones,
// including zero frequency, at all frequencies of the finite small field.
for(const p of [5,7,11]){
 const dirs=[];for(let a=0;a<p;a++)dirs.push([1,a,mod(a*a,p)]);dirs.push([0,0,1]); // XZ=Y^2
 const cos=Array.from({length:p},(_,a)=>Math.cos(2*Math.PI*a/p));
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++){
  let m=0,ft=0;for(const [a,b,c] of dirs){let u=mod(x*a+y*b+z*c,p);if(!u)m++;
    for(let k=1;k<p;k++)ft+=cos[k*u%p];}
  ok(Math.abs(ft-(p*m-dirs.length))<1e-8,'cone Fourier spectrum');
  if(x||y||z)ok(m<=2,'unexpected line component');
 }
 const S=Array.from({length:p},(_,s)=>s).filter(s=>s%3!==1).map(s=>[1,s]);S.push([0,1]);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x||y){
  let ft=0;for(const [a,b] of S)for(let k=1;k<p;k++)ft+=cos[mod(k*(x*a+y*b),p)];
  ok(Math.abs(ft)<=p+1e-8,'all-subset planar slope norm');
 }
}
console.log(JSON.stringify({status:'PASS',found}));
