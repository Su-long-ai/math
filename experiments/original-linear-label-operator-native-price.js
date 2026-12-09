// node experiments/original-linear-label-operator-native-price.js
'use strict';
const A=[1,2,3,4,5,7,8,10,12,15,16,18,21,23,27,33],f=x=>x*x*x-11*x, q=5,ps=[17,19,23,29,31,37,41,43,47],mod=(x,d)=>(x%d+d)%d,ck=(x,s)=>{if(!x)throw Error(s)};
const pair=new Map(),L=new Map(),P=new Map(),B=new Map();
for(const a of A)for(const y of A)for(const u of A)for(const v of A){const C=f(a)-f(y)-f(u)+f(v),H=a-y-u+v,g=f(a)-f(y),k=C+'/'+H,lp=[f(a)+f(y)+f(u)+f(v),a+y+u+v].join('/');
L.set(k,(L.get(k)||0)+1);P.set(lp,(P.get(lp)||0)+1);if(!C||new Set([a,y,u,v]).size<4)continue;
const b=C+'/'+mod(g,q);if(!B.has(b))B.set(b,new Map());const l=B.get(b);if(!l.has(H))l.set(H,new Map());const ar=l.get(H);ar.set(g,(ar.get(g)||0)+1);}
const sq=m=>[...m.values()].reduce((z,n)=>z+n*n,0),J=sq(L);ck(J===sq(P),'true horizontal signed-cut second energy equals all-positive two-dimensional moment');
let foldedSquare=0,direct=0,nonzero=0,primeTotal=0,maxNames=0,budget=0;
for(let [b,Ls] of B){let hs=[...Ls.keys()].sort((a,b)=>a-b),K=hs.length;
let rows=hs.map(h=>[...Ls.get(h).values()].reduce((a,v)=>a+v,0));foldedSquare+=rows.reduce((z,m)=>z+m*m,0);
for(let i=0;i<K;i++){let inds=new Set([(i+1)%K,(i+3)%K]);for(let j of inds){direct+=rows[i]*rows[j];for(let [g,m] of Ls.get(hs[i]))for(let [gp,n] of Ls.get(hs[j])){let t=g-gp;if(!t)continue;
nonzero+=m*n;let count=ps.filter(p=>t%p===0).length;maxNames=Math.max(maxNames,count);primeTotal+=count*m*n;}}}}
ck(foldedSquare<=J&&direct<=2*foldedSquare,'arbitrary block-adaptive degree-two h transition paid on original weights');
ck(primeTotal>0 && primeTotal<=maxNames*nonzero && nonzero<=direct,'attach only true nonzero lag divisors after freezing the transition');
console.log(JSON.stringify({n:A.length,q,bigPrimes:ps,J,numberOfOldBlocks:B.size,foldedSquare,direct,nonzero,primeTotal,maxNames}));