"use strict";
const assert=require("node:assert/strict");
const A=[2,3,4,5,6,8,9,11,12,14,17,18,21,23];
const primes=[5,7,11,13,17,19,23];
const mod=(x,p)=>(x%p+p)%p;
const get=(M,u)=>M.get(u)||0;
function add(M,u,c){M.set(u,get(M,u)+c);}
function conv(A,B){const M=new Map();for(const [a,x] of A)for(const [b,y] of B)add(M,a+b,x*y);return M;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function divs(n){const out=[];for(let d=1;d*d<=n;d++)if(n%d===0){out.push(d);if(d*d!==n)out.push(n/d);}return out;}
function eff(n){
  let r=1;
  for(let p=2;p*p<=n;p++)if(n%p===0){
    let k=0;while(n%p===0){n/=p;k++;}
    r*=p**Math.ceil(k/3);
  }
  return r*n;
}
function run(kappa){
  const f=x=>x*x*x+kappa*x, F=new Map();
  A.forEach(x=>add(F,f(x),1));
  const rev=new Map([...F].map(([x,c])=>[-x,c]));
  const R2=conv(F,rev),R3=conv(F,R2),R4=conv(R2,R2),R5=conv(F,R4);
  const T=[...R4.values()].reduce((s,c)=>s+c*c,0), T4=get(R4,0);
  function collision(U){let c=0;for(const m of U)c+=get(R3,m)*get(R5,m);return c;}
  assert.equal(collision(R3.keys()),T);
  let anchored=0;
  for(const x of A)for(const [u,c] of R4)anchored+=c*get(R3,f(x)-u);
  assert.equal(anchored,T);
  const powers=[];
  for(const a of [2,3,4]){
    const B=f(4)-4**a, K=Array.from({length:17},(_,i)=>i-8).filter(i=>i!==0);
    const bases=[4,5,6,7,8,9,10,12,15],marks=[];
    for(const k of K)for(const q of bases){
      const m=B+k*q**a;
      if(!get(R3,m)||!get(R5,m))continue;
      marks.push({m,k,q});
    }
    const U=[...new Set(marks.map(r=>r.m))];
    assert(U.length>0&&marks.some(r=>r.q===4&&r.k===1&&r.m===f(4)));
    let direct=0;
    for(const x of A)for(const [u,c] of R4)if(U.includes(f(x)-u))direct+=c*get(R3,f(x)-u);
    assert.equal(direct,collision(U));
    const diff=new Map(),weighted=new Map();
    for(const m of U)for(const m1 of U){
      add(diff,m-m1,1);
      const b=(s)=>mod(get(R3,s)+2,7)-3;
      add(weighted,m-m1,b(m)*b(m1));
    }
    for(const p of marks)for(const q of marks)assert.equal(p.m-q.m,p.k*p.q**a-q.k*q.q**a);
    const codegree=Math.max(0,...[...diff].filter(([d])=>d!==0).map(r=>r[1]));
    const bL2=U.reduce((s,m)=>s+(mod(get(R3,m)+2,7)-3)**2,0);
    const bL4=[...weighted.values()].reduce((s,v)=>s+v*v,0);
    assert(bL4<=(1+codegree)*bL2*bL2);
    powers.push({a,B,realLabels:U.length,marked:marks.length,codegree,count:direct,bL4});
  }
  const aps=[];
  for(const [q,H,B] of [[1,75,f(4)-10],[7,60,-f(4)],[29,45,f(9)-29]]){
    const U=Array.from({length:H},(_,i)=>B+q*i);
    const schur=Math.max(...U.map(t=>U.reduce((s,u)=>s+get(R2,t-u),0)));
    const r3L2=U.reduce((s,u)=>s+get(R3,u)**2,0),r5L2=U.reduce((s,u)=>s+get(R5,u)**2,0);
    assert(r3L2<=schur*T4&&r5L2<=schur*T);
    const c=collision(U);
    assert(c*c<=r3L2*r5L2);
    aps.push({stride:q,length:H,schur,r3L2,r5L2,count:c});
  }
  const N2=new Map(primes.map(p=>[p,[...R2].filter(([u])=>mod(u,p)===0).reduce((s,r)=>s+r[1],0)]));
  const poly=(x,y,v)=>(v-f(y))*(v+2*f(x)+1);
  let nativeDirect=0,nativeShared=0;
  for(const x of A)for(const y of A)for(const z of A)for(const w of A){
    const m=f(y)-f(z)+f(w),u=f(x)-m;
    if(!u)continue;
    for(const p of primes)if(mod(u,p)===0){
      if(mod(m,p)===0){assert.equal(mod(f(x),p),0);nativeShared+=get(R4,u);}
      if(poly(x,y,f(x))!==0&&mod(poly(x,y,m),p)===0){
        assert.equal(mod(poly(x,y,f(x)),p),0);
        nativeDirect+=get(R4,u);
      }
    }
  }
  let nativeSieved=0,sharedSieved=0,eligibleMarks=0;
  for(const x of A)for(const y of A)for(const p of primes){
    if(poly(x,y,f(x))!==0&&mod(poly(x,y,f(x)),p)===0){
      eligibleMarks++;
      const roots=Array.from({length:p},(_,i)=>i).filter(r=>mod(poly(x,y,r),p)===0);
      assert(roots.length<=2);
      for(const [d,c] of R2){
        const m=f(y)+d,u=f(x)-m;
        if(u&&mod(u,p)===0&&roots.includes(mod(m,p)))nativeSieved+=c*get(R4,u);
      }
    }
    if(mod(f(x),p)===0)for(const [d,c] of R2){
      const m=f(y)+d,u=f(x)-m;
      if(u&&mod(m,p)===0)sharedSieved+=c*get(R4,u);
    }
  }
  assert.equal(nativeDirect,nativeSieved);
  assert.equal(nativeShared,sharedSieved);
  assert(nativeDirect>0&&nativeShared>0);
  assert(nativeDirect<=2*eligibleMarks*Math.max(...N2.values())*T4);
  let commonOriginal=0,commonDivisor=0;
  for(const x of A)for(const [m,v] of R3){
    const u=f(x)-m;if(!u||!m)continue;
    const h=gcd(u,m);
    const hit=eff(h)>=9, hitList=divs(Math.abs(f(x))).some(d=>m%d===0&&eff(d)>=9);
    assert.equal(hit,hitList);
    if(hit)commonOriginal+=v*get(R4,u);
    if(hitList)commonDivisor+=v*get(R4,u);
  }
  assert.equal(commonOriginal,commonDivisor);
  for(const D of [8,27,32,45,64,100,175,225,2401,4096]){
    const fibre=new Map();
    for(let x=-3*D;x<=3*D;x++){
      const r=mod(f(x),D);
      if(!fibre.has(r))fibre.set(r,new Set());
      fibre.get(r).add(mod(x,eff(D)));
    }
    let rem=D,num=0;
    for(let p=2;p*p<=rem;p++)if(rem%p===0){num++;while(rem%p===0)rem/=p;}
    if(rem>1)num++;
    for(const v of fibre.values())assert(v.size<=3**num);
  }
  return {kappa,raw:A.length,T,T4,powers,aps,eligibleMarks,nativeDirect,nativeShared,commonOriginal};
}
console.log(JSON.stringify({actualThreeFiveResidual:"PASS",finiteOnly:true,receipts:[run(0),run(-3)]}));
