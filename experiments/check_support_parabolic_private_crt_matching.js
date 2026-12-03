#!/usr/bin/env node
"use strict";
function assert(x,m){if(!x)throw new Error(m);}
const mod=(x,p)=>((x%p)+p)%p;
const modN=(x,p)=>((x%p)+p)%p;
function prime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>=2;}
const f1=(u,p)=>{const v=u*u%p;return modN(v*v+6*v+204,p);};
const f2=(u,p)=>{const v=u*u%p;return modN((v*v%p)*v-3*v*v+150*v-123312,p);};
const d1=(u,p)=>modN(4*u*u*u+12*u,p);
const d2=(u,p)=>{const v=u*u%p;return modN(2*u*(3*(v*v%p)-6*v+150),p);};
const pair=(x,y)=>x**3n+y**3n;
const roots=(m,t)=>[50n*m*m-t*t+7n*m*t,50n*m*m-t*t-7n*m*t,t*t-8n*m*m,t*t+6n*m*m];
const ssum=rs=>rs.reduce((a,x)=>a+x**3n,0n);
function rawClean(rs,r){
  const P=BigInt(r), C=new Set();
  for(const x of rs){
    const u=mod(x,P), v=u<P-u?u:P-u;
    if(u===0n||C.has(v))return false;
    C.add(v);
  }
  return true;
}
function bank(a,b,f,d){
  const S=[];
  for(let p=a;p<=b;p++)if(p%3===2&&prime(p)){
    const L=Array.from({length:p},(_,i)=>i).filter(x=>f(x,p)===0&&d(x,p)!==0);
    if(L.length)S.push({p,L});
  }
  return S;
}
const pbank=bank(503,1499,f1,d1),qbank=bank(1511,2503,f2,d2);
assert(pbank.length>=5&&qbank.length>=5,"simple inert prime factors in separated banks");
function edges(m){
  const M=BigInt(m), A=roots(M,3n*M), a=pair(A[0],A[1]),d=pair(A[2],A[3]), K=a+d;
  assert(a===246328n*M**6n&&d===3376n*M**6n,"exact anchored score");
  let E=[];
  const lo=Math.ceil(1501*m/500), hi=Math.floor(376*m/125), T=new Map();
  for(const {p,L} of pbank)if(m%p!==0)for(const u of L)
    for(let t=lo+modN(u*m-lo,p);t<=hi;t+=p) {
      if(!T.has(t))T.set(t,[]);
      T.get(t).push({p});
    }
  for(const [t,pp] of T){
    const qq=qbank.filter(({p,L})=>m%p!==0&&L.some(u=>modN(t-u*m,p)===0));
    if(!qq.length)continue;
    const B=roots(M,BigInt(t)), b=pair(B[0],B[1]),c=pair(B[2],B[3]);
    assert(ssum(B)===K&&b+c===K&&b!==a&&b!==d,"literal native fixed level");
    for(const {p} of pp)for(const {p:q} of qq) {
      const P=BigInt(p),Q=BigInt(q);
      if((b-a)%P!==0n||(b-a)%(P*P)===0n||(b-d)%P===0n)continue;
      if((b-d)%Q!==0n||(b-d)%(Q*Q)===0n||(b-a)%Q===0n)continue;
      if(!rawClean([...A,...B],p)||!rawClean([...A,...B],q))continue;
      E.push({t,p,q,B,b,c});
    }
  }
  return {m,A,a,d,K,E};
}
function checkpow(z,r){let e=0;for(const p=BigInt(r);z%p===0n;z/=p)e++;return e;}
function independentScores(rs){
  const V=[];
  for(let p=2;p<2000;p++)if(prime(p)){
    const e=rs.map(z=>checkpow(z,p)%3);
    if(e.some(x=>x))V.push(e);
  }
  // This only certifies cases with a small-prime rank witness; no factoring assumptions.
  let rank=0;
  for(let j=0;j<4;j++){
    const i=V.findIndex((r,k)=>k>=rank&&r[j]!==0);
    if(i<0)continue;
    [V[rank],V[i]]=[V[i],V[rank]];
    if(V[rank][j]===2)V[rank]=V[rank].map(z=>2*z%3);
    for(let k=rank+1;k<V.length;k++) {
      const a=V[k][j];if(a)V[k]=V[k].map((z,t)=>modN(z-a*V[rank][t],3));
    }
    rank++;
  }
  return rank===4;
}
let C=null,H=[];
for(let m=700000;m<=703000;m++){
  const F=edges(m), rows=[];
  for(const e of F.E){
    if(!independentScores([F.a,F.d,e.b,e.c]))continue;
    if(rows.some(e0=>e0.t===e.t||e0.p===e.p||e0.q===e.q))continue;
    if(rows.some(e0=>((e0.b-F.a)* (e0.b-F.d))%BigInt(e.p)===0n ||
                    ((e0.b-F.a)*(e0.b-F.d))%BigInt(e.q)===0n ||
                    ((e.b-F.a)*(e.b-F.d))%BigInt(e0.p)===0n ||
                    ((e.b-F.a)*(e.b-F.d))%BigInt(e0.q)===0n))continue;
    if(rows.some(e0=>!rawClean([...F.A,...e.B,...e0.B],e.p)||
                    !rawClean([...F.A,...e.B,...e0.B],e.q)||
                    !rawClean([...F.A,...e.B,...e0.B],e0.p)||
                    !rawClean([...F.A,...e.B,...e0.B],e0.q)))continue;
    if(![...rows,e].every(qr=>rawClean([...F.A,...rows.flatMap(v=>v.B),...e.B],qr.p)&&rawClean([...F.A,...rows.flatMap(v=>v.B),...e.B],qr.q)))continue;
    rows.push(e);
  }
  if(rows.length>=5){C=F;H=rows;break;}
}
assert(C&&C.m===700003&&H.length===5,"recover frozen actual anchored five-edge matching");
const all=[...C.A,...H.flatMap(e=>e.B)];
assert(new Set(all).size===all.length&&all.every(x=>x>0n),"literal global positive endpoint privacy");
function bins(R,k) {
  const U=new Set();
  for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)U.add(R[i]**BigInt(k)+R[j]**BigInt(k));
  return U;
}
function cube(n) {
  let a=0n,b=n+1n;
  while(b-a>1n){const c=(a+b)>>1n;if(c**3n<=n)a=c;else b=c;}
  return a**3n===n;
}
for(const x of C.A) assert(!cube(C.K-x**3n),"no positive anchoring ternary score is a cube");
for(const e of H){
  assert(rawClean(all,e.p)&&rawClean(all,e.q),"literal raw/score sign privacy of selected support across each used prime");
  for(const k of [1,2]){
    const a=bins(C.A,k),b=bins(e.B,k);
    assert([...a].every(x=>!b.has(x)),"no opposite original pair first/second-moment collision");
  }
}
console.log("m="+C.m+", K="+C.K+", anchors="+C.A.join(","));
for(const {t,p,q,B} of H)console.log("t="+t+", p="+p+", q="+q+", middle roots="+B.join(","));
console.log("All used native prime valuations exactly one; private labels, positive disjoint roots, score cubeclass rank four.");
