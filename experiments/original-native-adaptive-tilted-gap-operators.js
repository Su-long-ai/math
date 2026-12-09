// node experiments/original-native-adaptive-tilted-gap-operators.js
'use strict';
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v), gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), mod=(a,p)=>(a%p+p)%p;
function part(A,k,u,v,p0){const f=x=>x**3+k*x, n=A.length, chords=A.flatMap(x=>A.map(y=>[x,y,f(x)-f(y),u*x+v*y]));
 let ts=new Map(), pair=new Map(), qq=new Map(),res=new Map(),reg=new Map(), cs=0,disc=0,lim=Math.max(...A)-Math.min(...A);
 for(const [x,y,V,h] of chords)for(const [z,w,U,H] of chords){const t=V-U;if(!ts.has(t))ts.set(t,new Map());add(ts.get(t),h);
 if(h!==H)continue;add(qq,t);if(!t)continue;const d=(x-z)/v;if(!Number.isInteger(d)||!d||y-w!==-u*d||t%d)throw Error('genuine divisor');
 const R=4*t/d-(v**3+u**3)*d*d-4*k*(u+v);
 if(R!==3*(v*(x+z)**2+u*(y+w)**2))throw Error('tilted center norm');
 if(R===0){add(res,x+','+y);cs++;}else add(reg,t); }
 if([...res.values()].some(z=>z>2))throw Error('physical zero norm gate');for(const m of ts.values())for(const x of m.values())disc+=x*x;
 let scores=new Map();for(const [x,y,z] of chords)add(scores,z);
 let four=new Map();for(const [a,h] of scores)for(const [b,j] of scores)add(four,a-b,h*j);
 let spec=0;for(const [l,q] of qq)spec+=q*(four.get(-l)||0);if(disc!==spec)throw Error('exact pinned Fourier budget');
 const pal=new Map(),pl=[p0,p0+2,p0+6].filter(x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true;});
 for(const p of pl){const seen=new Set();pal.set(p,new Set(A.filter(x=>{let r=mod(x,p);if(seen.has(r))return false;seen.add(r);return true;})));}
 // True t-conditioned native affine permutations change with the actual t,p. Do not count lifted residue products.
 let marked=0,s1=0,s2=0,cells=0;const slots=new Map();
 for(const [x,y,h1,z] of chords)for(const [b,w,h2] of chords){let t=h1-h2;if(!t)continue;for(const p of pl){if(t%p||[x,y,b,w].some(a=>!pal.get(p).has(a)))continue;
 const tag=t+','+p;if(!slots.has(tag))slots.set(tag,[t,p,new Map()]);add(slots.get(tag)[2],z);}}
 for(const [t,p,m] of slots.values()){let c=new Map(),names=new Map();for(const [g,q] of m){add(c,mod(g,p),q);add(names,mod(g,p));s1+=q*q;}
 if(Math.max(...names.values())>n)throw Error('signed-injective fibre');let sq=0,z=0;for(const [g,q] of c){sq+=q*q;z+=q*(c.get(mod(2*g+Math.trunc(t/p),p))||0);}
 if(z>sq)throw Error('permutation unitary');s2+=sq;marked+=z;cells++;}
 if(marked>s2||s2>n*s1||s1>pl.length*disc)throw Error('aggregated cut');
 return {k,u,v,cells,zeroNorm:cs,budget:disc,native:marked};}
let T=[];for(const [A,k,p] of [[[1,3,7,12,15,17,26,29],0,5],[[-8,-7,-5,-3,1,4,8],-9,7],[[-14,-8,-5,-2,0,3,9,12,15],2,11]])for(const [u,v] of [[1,-1],[1,1],[1,-4],[-4,1],[2,3],[3,-2]])T.push(part(A,k,u,v,p));
console.log(JSON.stringify({fixtures:T.length,nonzeroDegeneracy:T.map(x=>x.zeroNorm).reduce((a,b)=>a+b,0),trueNativeCovered:T.reduce((s,x)=>s+x.native,0),taggedFamilies:T.reduce((s,x)=>s+x.cells,0)}));