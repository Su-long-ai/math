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
function state(p) {
  const pool=new Map();
  for(let a=1n;a<p;a++)for(let b=a+1n;b<p;b++){
    if(a+b===p)continue;
    const s=mod(a**3n+b**3n,p);if(!s)continue;
    if(!pool.has(s))pool.set(s,[]);
    pool.get(s).push([a,b]);
  }
  for(const [s,L] of pool){
    const key=a=>String(a<p-a?a:p-a);
    function rec(j,Q){
      if(Q.length===4)return Q;
      if(j===L.length)return null;
      const bag=new Set(Q.flat().map(key));
      if(!L[j].some(v=>bag.has(key(v)))){
        const C=rec(j+1,[...Q,L[j]]);
        if(C)return C;
      }
      return rec(j+1,Q);
    }
    const P=rec(0,[]);
    if(P)return {s,x:[...P[0],...P[3]],y:[...P[1],...P[2]]};
  }
  throw Error('no fixture');
}
function hensel(c,h,j,p,k){
  h=h.slice();const D=inv(2n*c[j]*h[j],p);
  let pe=p;assert.equal(F(c,h)%p,0n);
  for(let z=1;z<k;z++,pe*=p){
    assert.equal(F(c,h)%pe,0n);
    h[j]+=pe*mod(-F(c,h)/pe*D,p);
  }
  assert.equal(F(c,h)%pow(p,k),0n);return h;
}
function local(c,P,m,p,e) {
  const lam=Math.min(...c.map((x,i)=>val(x*P[i],p)));
  const K=lam+3*e, lim=pow(p,K);
  const j=m.slice(0,4).findIndex((x,i)=>mod(x*c[i],p)!==0n);assert(j>=0);
  const step=pow(p,e), candidates=[m.slice()];
  for(let i=0;i<4;i++)if(i!==j)for(const s of [-1n,1n]){
    let V=m.slice();V[i]+=s*step;candidates.push(V);
    for(let ir=i+1;ir<4;ir++)if(ir!==j)for(const sr of [-1n,1n]){
      V=m.slice();V[i]+=s*step;V[ir]+=sr*step;candidates.push(V);
    }
  }
  const W=candidates.map(V=>hensel(c,V,j,p,K)).find(W=>val(B(c,P,W),p)<=lam+2*e);
  assert(W);const v=P.map((x,i)=>mod(x-W[i],lim)), T=refl(c,P,v);
  const k=val(T[4],p);assert(k<=lam+2*e);
  for(let i=0;i<4;i++)assert.equal(mod((T[i]-T[4]*m[i])/pow(p,k),step),0n);
  if(k>=lam+2*e)return {v,lim,k,lam,boundary:true};return {v,lim,k,lam,boundary:false};
}
function fixture(ps) {
  const modR=ps.reduce((a,b)=>a*b,1n), M=Number(modR), S=ps.map(state);
  const d=Array.from({length:4},(_,i)=>crt(S.map(L=>L.x[i]-L.y[i]),ps)[0]+modR*[1n,1n,-4n,-7n][i]);
  const c=[...d.map(x=>3n*x),sum(d.map(x=>x**3n))];
  const [a,b,u,v]=d.map(Number),limit=700,L=new Map();let P;
  for(let i=0;i<=limit;i++)for(let j=0;j<=limit;j++)if(i||j)L.set(a*i*i+b*j*j,[i,j]);
  for(let i=0;i<=limit&&!P;i++)for(let j=0;j<=limit&&!P;j++){
    const W=L.get(-u*i*i-v*j*j);if(W)P=[...W,i,j,0].map(BigInt);
  }
  assert(P);const g=P.reduce(gcd);P=P.map(x=>x/g);assert.equal(F(c,P),0n);
  const localData=ps.map((p,i)=>local(c,P,[...S[i].x.map((x,j)=>x+S[i].y[j]),1n],p,1));
  const A=localData.reduce((a,L)=>a*L.lim,1n)*1000000n+1n;
  let m2=10*M,m3=11*M,m4=40*M;
  let m1=Math.sqrt((-Number(c[4])-Number(c[1])*m2*m2-Number(c[2])*m3*m3-Number(c[3])*m4*m4)/Number(c[0]));
  assert(m1>Math.abs(Number(d[0])));
  const real=[m1,m2,m3,m4,1].map((m,i)=>Number(P[i])-m);
  assert(Math.abs(real.reduce((z,h,i)=>z+Number(c[i])*h*Number(P[i]),0))>1);
  const U=real.map((x,i)=>{
    const [res,T]=crt(localData.map(L=>A*L.v[i]),localData.map(L=>L.lim));
    const center=BigInt(Math.round(x*1e6))*A/1000000n;
    return center+mod(res-center+T/2n,T)-T/2n;
  });
  const W=refl(c,P,U), den=2n*W[4];assert.equal(F(c,W),0n);
  const terms=[...d.map((d,i)=>W[i]+W[4]*d),...d.map((d,i)=>W[i]-W[4]*d)];
  const common=terms.reduce((a,b)=>gcd(a,b),abs(den));
  const multiplier=inv(abs(den)/common,modR);
  const Y=terms.map(z=>z/common*multiplier*(den>0n?1n:-1n));assert(Y.every(z=>z>0n));
  assert.equal(new Set(Y.map(String)).size,8);
  const cubes=Y.map(z=>z**3n);
  assert.equal(sum(cubes.slice(0,4)),sum(cubes.slice(4)));
  const t=cubes[0]+cubes[1]-cubes[4]-cubes[5];assert(t>0n);assert.equal(mod(t,modR),0n);
  for(let i=0;i<ps.length;i++){let p=ps[i];assert.deepStrictEqual(Y.map(x=>mod(x,p)),[...S[i].x,...S[i].y]);}
  return {modulus:String(modR),maxDigits:Math.max(...Y.map(x=>String(x).length)),p:P.map(String),roots:Y.map(String)};
}
const F1=fixture([23n,29n]), F2=fixture([31n,41n]), F3=fixture([47n,59n]);
let tangent=0;
for(const F0 of [F1,F2,F3]){
  let Y=F0.roots.map(BigInt), d=Y.slice(0,4).map((x,i)=>x-Y[i+4]), P=Y.slice(0,4).map((x,i)=>x+Y[i+4]);P.push(1n);
  let c=[...d.map(x=>3n*x),sum(d.map(x=>x**3n))];assert.equal(F(c,P),0n);
  for(const p of [23n,29n,31n,41n,47n,59n]){
    if(c.slice(0,4).some(x=>mod(x,p)===0n)||P.slice(0,4).every(x=>mod(x,p)===0n))continue;
    for(const e of [1,2,3,4]){
      const T=local(c,P,P.map(x=>mod(x,pow(p,e))),p,e);
      assert.equal(T.k,T.lam+2*e);assert(T.boundary);tangent++;
    }
  }
}
console.log(JSON.stringify({fixtures:[F1,F2,F3],exactSecondOrderCases:tangent}));
