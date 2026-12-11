import assert from 'node:assert/strict';
const all=p=>Array.from({length:p},(_,i)=>i);
for(const p of [5,7,11])for(const k of [0,2]){
 const F=all(p),m=x=>((x%p)+p)%p, ip=F.map(x=>F.find(y=>m(x*y)===1)),q=(x,y)=>m(x*ip[m(y)]);
 const sq=new Set(F.slice(1).map(x=>m(x*x))), ch=x=>!m(x)?0:sq.has(m(x))?1:-1;
 const disc=(A,B,C,D)=>m(B*B*C*C-4*A*C*C*C-4*B*B*B*D-27*A*A*D*D+18*A*B*C*D);
 let checked=0, blocks=0, actualDistinctSplitSameScore=0;
 for(const a of F)for(const z of F){
   const A=m(a-z), Q=m(a*a+a*z+z*z+k);
   for(const b of F){
     if(A){
       const d=m(12*b+9*z*z-4*Q);
       const zeroCount=F.filter(w=>m((b-w)**2-3*A*(a*b-z*w-q(A*Q,3)))===0).length;
       assert.equal(zeroCount,1+ch(d));
       const rootPoly=[1,m(-2*b+3*A*z),m(b*b-3*A*a*b+A*A*Q)];
       for(const c of F)if(c!==b)assert.notEqual(rootPoly[1],m(-2*c+3*A*z));
     }
     for(const w of F){
       const B=m(b-w),C=m(a*b-z*w-q(A*Q,3)),H=m(B*B-3*A*C);
       for(const j of F){
         const h=F.map(()=>0),g=F.map(()=>0),rootDirect=F.map(()=>0),rootSeparated=F.map(()=>0);
         for(const D of F){
           h[m(-j*D)]+=ch(disc(A,B,C,D));
           let r=Number(!A);
           for(const t of F)r+=Number(!m(A*t**3+B*t*t+C*t+D));
           rootDirect[m(-j*D)]+=r-1;
         }
         if(!j)g[0]=A?ch(-27)*(p*Number(!H)-1):0;
         else if(A){
           const D0=q(18*A*B*C-4*B**3,54*A*A), c=q(j*j*H**3,729*A**4);
           for(const v of F.slice(1))g[m(v+q(c,v)-j*D0)]+=ch(-27);
         }else if(B){
           const e=q(-j*a*a*B,4);
           for(const v of F)g[m(e+v*v)]+=ch(j*B);
         }
         for(const i of F)assert.equal(h[i]-g[i],h[0]-g[0]);
         if(j)for(const t of F)rootSeparated[m(j*(A*t**3-q(A*Q,3)*t+b*(t*t+a*t)-w*(t*t+z*t)))]+=1;
         else rootSeparated[0]=A?0:p;
         for(const i of F)assert.equal(rootDirect[i]-rootSeparated[i],rootDirect[0]-rootSeparated[0]);
         checked++;
       }
       if(A)for(const D of F){
          let r=0;for(const t of F)r+=Number(!m(A*t**3+B*t*t+C*t+D));
          const K=ch(disc(A,B,C,D)), sing=Number(K===0);
          const triple=Number(!H&&!m(27*A*A*D-B**3));
          const third=(2-r+K-triple)/3, mixed=(1-K-sing)/2,split=1-sing-mixed-third;
          assert.ok([0,1].includes(third)&&[0,1].includes(mixed)&&[0,1].includes(split));
          if(!sing)assert.deepEqual([third,mixed,split],[Number(r===0),Number(r===1),Number(r===3)]);
       }
       blocks++;
     }
   }
 }
 const bins=new Map();
 for(const a of F)for(const b of F)for(const c of F)for(const d of F)if(a<b&&b<c&&c<d){
  const x=[a,b,c,d],s=m(x.reduce((u,v)=>u+v**3+k*v,0)), h=m(-x.reduce((u,v)=>u+v,0));
  if(!bins.has(s))bins.set(s,new Map());
  const z=bins.get(s); if(!z.has(h))z.set(h,[]);z.get(h).push(x);
 }
 for(const Z of bins.values())for(const [a,X] of Z)for(const [b,Y] of Z)if(a!==b)
   for(const x of X)for(const y of Y)if(x.every(d=>!y.includes(d)))actualDistinctSplitSameScore++;
 console.log({p,k,checked,blocks,actualDistinctSplitSameScore});
}
