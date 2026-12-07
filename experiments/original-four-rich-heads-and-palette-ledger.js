// Exact finite sanity checks for the conditional early-menu and head-cover ledgers.
'use strict';
let tests=0, rows=0, menus=0, patterns=0;
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const sum=(it)=>Array.from(it).reduce((s,v)=>s+v,0);
const norm2=m=>sum([...m.values()].map(v=>v*v));
for(const A of [[1,2,3,4,5,6,7,8],[1,3,4,7,8,11,13,15,18],[2,4,5,9,12,13,15,17,20,22]])
for(const kap of [0,1,5]){
  const f=x=>x*x*x+kap*x, n=A.length, mr=new Map(), spl=new Map(), tri=new Set();
  let t=true;
  const ds=new Map(); for(const x of A)for(const y of A)if(x!==y)add(ds,f(x)-f(y));const Ld=Math.max(1,...ds.values());
  const bf=new Map();for(const u of A)for(const v of A)if(u!==v)add(bf,-f(u)-f(v));const Lb=Math.max(...bf.values());
  const pred=(x,y,u,v)=>{
    const a=(x+2*y)%4, b=(x*y)%5;
    return u+v===2*y+a || u-v===b || u*u+v*v===y*y+x*x;
  };
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    if(new Set([x,y,u,v]).size<4)continue;
    const C=f(x)+f(y)-f(u)-f(v);if(!C)continue; add(mr,C); rows++;
    if(pred(x,y,u,v)){add(spl,C);tri.add([y,u,v].join(','));}
  }
  let I=0;for(const[c,w]of spl)I+=w*mr.get(c);const T=norm2(mr),s=norm2(spl);
  let total=0,maxsize=0;
  for(const x of A)for(const y of A){let q=0;for(const u of A)for(const v of A)if(pred(x,y,u,v))q++;total+=q;maxsize=Math.max(q,maxsize);}
  if(s>n*n*Lb*total||I*I>T*s)throw Error('two-prefix');
  const r=new Map();for(const s of tri){const[y,u,v]=s.split(',').map(Number);add(r,f(y)-f(u)-f(v));}
  const dominated=new Map();for(const x of A)for(const[K,N]of r)add(dominated,K+f(x),N);
  if(norm2(dominated)>n*norm2(r)+Ld*sum(r.values())**2||s>norm2(dominated))throw Error('early triples');
  for(const[c,N]of spl)if(N>dominated.get(c))throw Error('missing genuine score');
  if(maxsize>4*n)throw Error('plane/quadric size');tests++;menus+=n*n;
}
for(let r=0;r<16;r++)for(let o=0;o<16;o++){
 const c=x=>x.toString(2).replaceAll('0','').length;
 if(c(o)<=1&&(r|o)===15&&c(r)<3)throw Error('four-head');
 if(o===0&&(r|o)===15&&r!==15)throw Error('pure four-head');patterns++;
}
console.log(JSON.stringify({tests,rows,menus,patterns}));