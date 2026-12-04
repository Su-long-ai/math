'use strict';const pts=new Map; const A=Array.from({length:27},(_,i)=>i+1);
const C=[];for(const x of A)for(const y of A)if(x!==y){const j=x-y,G=x**3-y**3;C.push({x,y,j,G});}for(const e of C)for(const i of C){const t=e.G-i.G;if(!t||new Set([e.x,e.y,i.x,i.y]).size!==4)continue;if(!pts.has(t))pts.set(t,[]);pts.get(t).push([e.j,i.j,e.G,e.x,e.y,i.x,i.y]);}
const feature=([j,k,g])=>[1,j,k,g,j*j,j*k,j*g,k*k,k*g,g*g].map(BigInt);
function det(M){const A=M.map(r=>r.slice());const n=A.length;let prev=1n,sgn=1n;for(let h=0;h<n-1;h++){let a=h;while(a<n&&!A[a][h])a++;if(a===n)return 0n;if(a!==h){[A[a],A[h]]=[A[h],A[a]];sgn*=-1n;}let p=A[h][h];for(let i=h+1;i<n;i++)for(let j=h+1;j<n;j++){let z=p*A[i][j]-A[i][h]*A[h][j];if(z%prev)throw Error('nonexact');A[i][j]=z/prev;}prev=p;}return sgn*A[n-1][n-1];}
function prime(p){for(let a=2;a*a<=p;a++)if(p%a===0)return false;return p>=2;}

const primes=Array.from({length:85},(_,i)=>i+17).filter(prime);let seed=138093;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const all=[...pts].sort((a,b)=>b[1].length-a[1].length);let draws=0,nonzero=0,priced=0,one;
function check(Q,V,tag,t,N){
 const D=det(V);draws++;if(!D)return;nonzero++;for(const p of primes){let d=det(V.map(r=>r.map(x=>x%BigInt(p))));if((d-D)%BigInt(p))throw Error('modular determinant mismatch');if(! (D%BigInt(p))){priced++;if(!one&&tag==='quadric'&&p>=43)one={t,N,p,D:String(D)};}}
}
for(const [t,R] of all.slice(0,12)){for(let s=0;s<80;s++){const Q=Array.from({length:10},()=>R[0|rand()*R.length]);check(Q,Q.map(feature),'quadric',t,R.length);}}
let bundleExample,bundleCount=0;
for(const [t,R] of all.slice(0,12)){const good=R.filter(e=>e[0]!==2);for(let i=0;i<100;i++){const T=Array.from({length:6},()=>good[0|rand()*good.length]);
 const V=T.map(([j,k,g])=>{const S=(j-2)**2;return [j*k*S,k*S,S,j*k*g,k*g,g].map(BigInt);});
 for(const p of primes){if(T.some(e=>(e[0]-2)%p===0))continue;const d=det(V);if(!d||d%BigInt(p))continue; const coeff=[];for(let h=0;h<6;h++){let v=det(V.slice(0,5).map(r=>r.filter((_,i)=>i!==h)));coeff.push(((h%2?-v:v)%BigInt(p)+BigInt(p))%BigInt(p));}
 if(coeff.every(c=>!c)||(!coeff[2]&&!coeff[5])||(!coeff[0]&&!coeff[3]))continue;for(const r of V){if(r.reduce((z,x,h)=>z+x*coeff[h],0n)%BigInt(p))throw Error('bundle obstruction');}bundleCount++;
 if(!bundleExample&&p>=37)bundleExample={t,raw:T.map(r=>r.slice(3)),p,coeff:coeff.map(Number),D:String(d)}; }
 }}
if(!one||!bundleExample)throw Error('missing true witness');console.log(JSON.stringify({draws,nonzero,priced,quadric:one,bundleCount,bundleExample}));