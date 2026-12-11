'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const mod=(a,p)=>((a%p)+p)%p;
const dot=(u,v)=>u.reduce((s,w,i)=>s+w*v[i],0);
const vv=(v)=>v.reduce((a,b)=>a+b**3,0);
function denom(P,Q){
 const d=P.map((a,i)=>Q[i]-a), g=d.reduce((s,x)=>gcd(s,x),0), D=vv(d), B=3*dot(P,d.map(x=>x*x));
 if(!D)return null;
 return Math.abs(D)/gcd(D,(B+D)*g);
}
function rank(A,p){
 A=A.map(e=>e.map(v=>mod(v,p)));let k=0;
 for(let i=0;i<A[0].length&&k<A.length;++i){
   let s=k;while(s<A.length&&!A[s][i])++s;
   if(s===A.length)continue;
   [A[k],A[s]]=[A[s],A[k]];
   const t=A[k][i];
   for(let j=k+1;j<A.length;++j)if(A[j][i]){
     const h=A[j][i];
     for(let l=i;l<A[j].length;++l)A[j][l]=mod(t*A[j][l]-h*A[k][l],p);
   }
   k++;
 }
 return k;
}
const mono=k=>{let A=[];for(let i=0;i<=k;++i)for(let j=0;j<=k-i;++j)A.push([i,j,k-i-j]);return A;};
const fact=[1,1,2,6];
function cubic(P,Q,S){
 const U=P.map((x,i)=>Q[i]-x), V=P.map((x,i)=>S[i]-x);
 return mono(3).map(m=>{
   const c=6/(fact[m[0]]*fact[m[1]]*fact[m[2]]);
   return [m,c*P.reduce((s,x,i)=>s+U[i]**m[0]*V[i]**m[1]*x**m[2],0)-(m[2]===3?vv(P):0)];
 });
}
function smooth(poly,p){
 const deg4=mono(4).map(e=>e.join('/'));
 return rank([0,1,2].flatMap(j=>mono(2).map(N=>{
   let out=Array(15).fill(0);
   for(const [m,c] of poly)if(m[j]){
     const e=m.map((a,i)=>a+N[i]-(i===j?1:0));
     out[deg4.indexOf(e.join('/'))]+=m[j]*c;
   }
   return out;
 })),p)===15;
}
const gB=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
function norm(v){
 const g=v.reduce(gB,0n);assert(g);
 const s=v.find(x=>x!==0n)>0n?g:-g;
 return v.map(x=>x/s);
}
const ep=(T,m)=>T.reduce((z,t,i)=>z*t**BigInt(m[i]),1n);
const ph=(poly,X)=>poly.reduce((z,[m,a])=>z+BigInt(a)*ep(X,m),0n);
const dph=(poly,X)=>[0,1,2].map(i=>poly.reduce((z,[m,c])=>!m[i]?z:z+BigInt(c*m[i])*ep(X,m.map((v,j)=>v-(i===j?1:0))),0n));
const dt=(X,Y)=>X.reduce((z,v,i)=>z+v*Y[i],0n);
const eq=(X,Y)=>X.every((x,i)=>x===Y[i]);
function star(poly,X,Y){
 if(eq(X,Y)){
  const d=dph(poly,X),i=d.findIndex(x=>x!==0n);assert(i>=0);
  for(let j=0;j<3;++j)if(i!==j){
   const Z=[0n,0n,0n];Z[i]=-d[j];Z[j]=d[i];
   const nZ=norm(Z);
   if(eq(nZ,X))continue;
   const a=-ph(poly,nZ), b=dt(dph(poly,nZ),X);
   const W=X.map((x,k)=>a*x+b*nZ[k]);
   if(W.some(t=>t!==0n))return norm(W);
  }
  throw new Error('no tangent line direction');
 }
 const a=-dt(dph(poly,Y),X), b=dt(dph(poly,X),Y);
 return norm(X.map((x,i)=>a*x+b*Y[i]));
}
const vp=(x,p)=>{if(!x)return 1e6;let v=0;while(x%p===0n){x/=p;v++;}return v;};
const N=28,primeList=[29,31,37,41,43,47];const rows=new Map();
for(let a=1;a<=N;++a)for(let b=a+1;b<=N;++b)for(let x=1;x<=N;++x)if(x!==a&&x!==b)for(let y=x+1;y<=N;++y)if(y!==a&&y!==b){
 const P=[a,b,-x,-y],c=vv(P);
 if(!c)continue;
 const mask=(1<<(a-1))|(1<<(b-1))|(1<<(x-1))|(1<<(y-1));
 const row=rows.get(c)??[];row.push({P,mask});rows.set(c,row);
}
let cases=new Map();const record=[];
function coords(A,B,C){return [A.P,B.P,C.P];}
function strictPair(P,Q){
 const A=P.map(x=>BigInt(x)**3n).concat(Q.map(x=>-(BigInt(x)**3n)));
 for(let n=1;n<255;++n){let s=0n;for(let j=0;j<8;++j)if(n&(1<<j))s+=A[j];if(!s)return false;}
 return true;
}
outer:for(const [c,rowsC] of rows){
 if(rowsC.length<3)continue;
 const d=rowsC.map((r,i)=>rowsC.map((s,j)=>j<=i||r.mask&s.mask?0:denom(r.P,s.P)));
 for(let i=0;i<rowsC.length;++i)for(let j=i+1;j<rowsC.length;++j){
  const p0=primeList.filter(p=>d[i][j]&&d[i][j]%p===0);
  if(!p0.length)continue;
  const [P,Q]=coords(rowsC[i],rowsC[j],rowsC[j]),U=Q.map((x,h)=>x-P[h]);
  if(!strictPair(P,Q))continue;
  for(let k=j+1;k<rowsC.length;++k){
   if(!d[i][k]||!d[j][k])continue;
   const S=rowsC[k].P,V=S.map((x,h)=>x-P[h]);
   for(const p of p0){
    const bits=[1,Number(d[i][k]%p===0),Number(d[j][k]%p===0)];
    if(bits[1]===0&&bits[2]===1)continue;
    const typ=bits.reduce((a,b)=>a+b,0);
    if(cases.has(typ))continue;
    if(rank([U,V],p)!==2||U.some(z=>mod(z,p)===0))continue;
    let distinct=true;
    for(let h=0;h<4;++h)for(let l=h+1;l<4;++l)if(mod(P[h]*U[l]-P[l]*U[h],p)===0)distinct=false;
    if(!distinct)continue;
    const F=cubic(P,Q,S);
    if(!smooth(F,p))continue;
    if(!strictPair(P,S)||!strictPair(Q,S))continue;
    cases.set(typ,{c,P,Q,S,p,F,b:[d[i][j],d[i][k],d[j][k]],bits});
    if(cases.size===3)break outer;
   }
  }
 }
}
assert(cases.has(1)&&cases.has(2)); // do not assert a third configuration is supplied in this short box
const P0=[0n,0n,1n],Q0=[1n,0n,1n],S0=[0n,1n,1n];
for(const [typ,{c,P,Q,S,p,F,b,bits}] of [...cases].sort(([a],[b])=>a-b)){
 const qq=BigInt(p);
 for(const X of [P0,Q0,S0])assert.equal(ph(F,X),0n);
 const E=star(F,P0,Q0),H=star(F,P0,S0),J=star(F,Q0,S0),T=star(F,P0,P0);
 const W=star(F,E,H),Ws=star(F,T,J);
 assert(eq(W,Ws));
 const bc=[E,H,J].map(X=>{let z=X[2];if(z<0n)z=-z;return Number(z);});
 assert.deepEqual(b.map(x=>vp(BigInt(x),qq)),bc.map(x=>vp(BigInt(x),qq))); // equality at the primitive q only
 for(const X of [E,H,J,T,W])assert.equal(ph(F,X),0n);
 const val=[E,H,J,W].map(X=>vp(X[2],qq));
 if(typ>=2)assert(val[3]>=Math.min(val[0],val[1]));
 if(typ===3){
  const U=Q.map((x,i)=>x-P[i]),V=S.map((x,i)=>x-P[i]);
  assert.equal(mod(vv(U),p),0);assert.equal(mod(vv(V),p),0);
  assert.equal(mod(dot(U,V.map(w=>w*w))-dot(U.map(w=>w*w),V),p),0);
  assert.equal(mod(3*dot(P,V.map(w=>w*w))+3*dot(P.map(w=>w*w),V),p),0);
 }
 record.push({typ,c,P,Q,S,p,physicalB:b,bits,valuations:val,medial:W.map(String)});
}
console.log('actual smooth original integer secant triangle shared-label patterns',record);
