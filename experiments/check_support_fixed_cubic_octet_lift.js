'use strict';
const assert=require('assert');
const abs=x=>x<0n?-x:x;
const mod=(x,m)=>((x%m)+m)%m;
function gcd(x,y){x=abs(x); y=abs(y);while(y)[x,y]=[y,x%y];return x}
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert.equal(a,1n);return mod(u,m)}
function crt(rr,mm){let x=0n,M=1n;for(let i=0;i<rr.length;i++){const m=mm[i];x+=M*mod((rr[i]-x)*inv(M,m),m);M*=m;}return [x,M];}
const pow=(a,k)=>a**BigInt(k);
function val(x,p){if(!x)return Infinity;let i=0;while(x%p===0n){x/=p;i++}return i}
const sum=a=>a.reduce((a,b)=>a+b,0n);
const F=(c,v)=>sum(c.map((s,i)=>s*v[i]*v[i]));
const B=(c,u,v)=>sum(c.map((s,i)=>s*u[i]*v[i]));
const refl=(c,P,v)=>P.map((x,i)=>F(c,v)*x-2n*B(c,P,v)*v[i]);

function native(p,k) {
  const P=Number(p),m=x=>((x%P)+P)%P, f=x=>m(x*x*x+k*x), pool=new Map();
  for(let a=1;a<P;a++)for(let b=a+1;b<P;b++){
    if((a+b)%P===0||!f(a)||!f(b)||f(a)===f(b)||f(a)===m(-f(b)))continue;
    const s=m(f(a)+f(b));if(!s)continue;
    if(!pool.has(s))pool.set(s,[]);pool.get(s).push([a,b]);
  }
  for(const [colour,L] of pool) {
    function rec(j,R) {
      if(R.length===4)return R;
      if(j===L.length)return null;
      const a=R.flat(), kit=new Set(a.flatMap(v=>[v,m(-v)])), skit=new Set(a.flatMap(v=>[f(v),m(-f(v))]));
      if(!L[j].some(x=>kit.has(x)||skit.has(f(x)))){
        const V=rec(j+1,[...R,L[j]]);
        if(V)return V;
      }
      return rec(j+1,R);
    }
    const V=rec(0,[]);
    if(V)return {colour,x:[...V[0],...V[3]].map(BigInt),y:[...V[1],...V[2]].map(BigInt)};
  }
  return null;
}
function search(p,k,S) {
  const sig=[1n,1n,-1n,-1n], a=[];
  for(let i=0;i<4;i++) {
    const [r,Q]=crt([((S.x[i]-S.y[i])*inv(2n,p)),sig[i]],[p,24n]);
    let A=sig[i]>0n?r:r-Q;
    while(a.some(u=>gcd(A,u)>1n)) A+=sig[i]*Q;
    a.push(A);
  }
  const H=sum(a.map(abs)), C=sum(a.map(d=>d**3n));
  if(!C)return null;
  assert.equal(C%3n,0n);assert.equal(sum(a)%3n,0n);
  const c=C/3n,K=-BigInt(k)*sum(a)/3n;
  const r=S.x.map((x,i)=>mod((x+S.y[i])*inv(2n,p),p));
  for(const b of [1n,1n+p]){
    const b0=Number(b), AA=a.map(Number), r0=r.map(Number), p0=Number(p),
      start=AA.map((d,i)=>r0[i]+p0*Math.ceil((Math.abs(d*b0)+1-r0[i])/p0));
    for(const len of [150,450,950,1500]){
      const table=new Map();
      let T=Number(K-c*b*b);
      for(let i=0;i<len;i++){
        const x=start[0]+p0*i;
        for(let j=0;j<len;j++){
          const y=start[1]+p0*j;
          table.set(AA[0]*x*x+AA[1]*y*y, i*len+j);
        }
      }
      for(let i=0;i<len;i++){
        const u=start[2]+p0*i;
        for(let j=0;j<len;j++){
          const v=start[3]+p0*j;
          const z0=table.get(T-AA[2]*u*u-AA[3]*v*v);
          if(z0===undefined)continue;
          const Z=[start[0]+p0*Math.floor(z0/len),start[1]+p0*(z0%len),u,v].map(BigInt);
          const X=Z.map((z,i)=>z+a[i]*b),Y=Z.map((z,i)=>z-a[i]*b);
          const f=x=>x**3n+BigInt(k)*x;
          assert.equal(sum(X.map(f)),sum(Y.map(f)));
          assert.deepStrictEqual(X.map(x=>mod(x,p)),S.x);
          assert.deepStrictEqual(Y.map(y=>mod(y,p)),S.y);
          assert(X.concat(Y).every(x=>x>0n));assert.equal(new Set(X.concat(Y).map(String)).size,8);
          const t=f(X[0])+f(X[1])-f(Y[0])-f(Y[1]);assert(t>0n&&mod(t,p)===0n);
          return {p:String(p),k,a:a.map(String),b:String(b),X:X.map(String),Y:Y.map(String),t:String(t)};
        }
      }
    }
  }
  return null;
}
const found=[];
for(const k of [1,-5,17,2,-1]){
  for(const p of [23n,29n,31n,41n,47n]){
    const S=native(p,k); if(!S)continue;
    const R=search(p,k,S);if(R){found.push(R);break;}
  }
}
assert(found.length>=3);
console.log(JSON.stringify(found));
