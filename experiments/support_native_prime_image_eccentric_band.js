'use strict';
const assert=require('node:assert/strict'),TAU=2*Math.PI;
const mod=(a,b)=>((a%b)+b)%b;
const absz=z=>Math.hypot(z[0],z[1]);
const mul=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]];
const sumz=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const e=x=>[Math.cos(TAU*x),Math.sin(TAU*x)];
const eps=(a,b,s=1e-8)=>Math.abs(a-b)<=s*Math.max(1,Math.abs(a),Math.abs(b));
function inverse(p,m){for(let i=1;i<m;i++)if((i*p)%m===1)return i;throw Error('not invertible');}
function mkphase(coeff){return a=>coeff.reduce((w,v)=>sumz(w,e(mod(v*a,1))),[0,0]);}
const N=30,m=N+1,M=m**3,P=[127,149,173],lo=.02,hi=.07;
const cube=Array.from({length:N},(_,i)=>(i+1)**3);
const first=mkphase(cube),rat=cube.map(a=>a*(m+1)**3/M),aliasRes=cube.map(a=>mod(a*(m+1)**3,M));
function second(alpha,j){
  let x=0,y=0;
  for(let i=0;i<N;i++){
    const p=TAU*(mod(aliasRes[i]*j,M)/M+rat[i]*alpha);
    x+=Math.cos(p);y+=Math.sin(p);
  }
  return [x,y];
}
const images=[];
for(let i=0;i<P.length;i++)for(let k=i+1;k<P.length;k++){
  const p=P[i],q=P[k],a=lo*q/N**3,b=hi*p/N**3,alpha=(a+b)/2;
  assert(a<b);assert(alpha>hi/N**3);
  assert(alpha/p>=lo/N**3&&alpha/p<=hi/N**3);
  assert(alpha/q>=lo/N**3&&alpha/q<=hi/N**3);
  const aLift=first(alpha/p),bLift=first(alpha/q);
  assert(absz(aLift)>.9*N&&absz(bLift)>.9*N);
  const c=first(alpha),P_inv=inverse(p,M),Q_inv=inverse(q,M);
  let both=0,hiImage=0,retP=0,retQ=0,totalSecond=0,sumRestricted8=0;
  for(let j=0;j<M;j++){
    const pAlias=mod(P_inv*j,M),qAlias=mod(Q_inv*j,M);
    assert.equal(mod(p*pAlias,M),j);assert.equal(mod(q*qAlias,M),j);
    const zp=second(alpha/p,pAlias),zq=second(alpha/q,qAlias),z=second(alpha,j);
    totalSecond+=absz(z)**2;
    const ep=absz(zp)<=N/4,eq=absz(zq)<=N/4;
    if(ep){retP++;assert(absz(sumz(aLift,zp))>.65*N);}
    if(eq){retQ++;assert(absz(sumz(bLift,zq))>.65*N);}
    if(ep&&eq){
      both++;
      const amp=absz(sumz(c,z));
      if(amp>=.8*N)hiImage++;
      sumRestricted8+=(amp/N)**8;
    }
  }
  assert(eps(totalSecond/M,N,1e-9));
  assert(both>M/3&&hiImage<both/3);
  images.push({p,q,alias:M,retP,retQ,both,hiImage,avgNormalizedEighthOnCommon:sumRestricted8/both,firstImageFraction:absz(c)/N});
}
const roots=[-5,-3,-1,0,1,2,4,7],values=roots.map(a=>a*a*a-7*a),F=mkphase(values);
const zF=x=>absz(F(x))**2, r=new Map();
for(const a of values)for(const b of values)r.set(a-b,(r.get(a-b)||0)+1);
let anchor=0,crt=0;
for(const u of [0,.013,.148,.232,.489,.932]){
  const p=11,q=13;
  let L=[0,0],R=0;
  const W=(p,c)=>{
    let z=[0,0];
    for(let j=0;j<p;j++)z=sumz(z,mul(e(-c*(u+j)/p),[zF((u+j)/p)/p,0]));
    let exp=[0,0];
    for(const [d,n] of r)if((d-c)%p===0)exp=sumz(exp,mul(e((d-c)/p*u),[n,0]));
    assert(eps(z[0],exp[0])&&eps(z[1],exp[1]));
    return z;
  };
  for(const [c,m] of r){const v=W(p,c),w=W(q,c);L=sumz(L,mul(v,[m*w[0],-m*w[1]]));}
  for(let i=0;i<p;i++)for(let j=0;j<q;j++){
    const a=(u+i)/p,b=(u+j)/q;R+=zF(a)*zF(b)*zF(b-a)/(p*q);
  }
  assert(eps(L[0],R)&&eps(L[1],0));anchor++;
  const names=[3,5,7,11],D=names.reduce((x,y)=>x*y,1);
  let crt1=0;
  for(let j=0;j<D;j++)crt1+=names.reduce((r,p)=>r*zF((u+j)/p),1)/D;
  const crt2=names.reduce((r,p)=>r*Array.from({length:p},(_,j)=>zF((u+j)/p)).reduce((x,y)=>x+y,0)/p,1);
  assert(eps(crt1,crt2));crt++;
}
console.log(JSON.stringify({N,images,anchor,crt}));


// The immutable 16-root endpoint's physical parameter family, with the
// same two actual prime-square probe numerators; test only the new signed
// translation comparison, not its asymptotic counting lower.
const actPrime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(j=>p%j!==0);
const BM=(a,p)=>(a%p+p)%p;
function BI(a,p){let u=BM(a,p),v=p,b=1n,c=0n;while(v){const q=u/v;[u,v]=[v,u-q*v];[b,c]=[c,b-q*c];}assert.equal(u,1n);return BM(b,p);}
function near(p,d){const z=p*p;let k=(z+d/2n)/d;if(k%p===0n)k+=(z>=k*d?1n:-1n);assert(k>0n&&k%p!==0n);return k;}
let true16=0,edited16=0,proper8=0,coherentAlias=0;
for(const N of [130,190,260]){
  const m=N+7,m3=BigInt(m)**3n;
  const A=[...Array.from({length:N},(_,i)=>m*(i+1)),...Array.from({length:N},(_,i)=>(m+1)*(i+1))];
  const C=x=>x*x*x, w=[];
  for(let p=5*N;p<10*N;p++)if(p%3===2&&actPrime(p)){
    const occ=new Map();
    for(const u of A){const s=u%p;occ.set(s,(occ.get(s)||0)+1);}
    for(let u=1;2*u*u<p;u++)for(let v=1;2*v<u;v++){
      const X=Math.floor(Math.sqrt(p-2*u*u-v*v));if(X<=0||X>=u-2*v||X*X+2*u*u+v*v!==p)continue;
      const a=u+2*v,b=v-2*u,c=u-2*v,d=-v-2*u;
      const h=[X+a,X+b,X-a,X-b,X+c,X+d,X-c,X-d];
      if(new Set(h.map(Math.abs)).size!==8||h.some(x=>x===0||Math.abs(x)>N)||h.some(x=>occ.get(Math.abs(x)*m%p)!==1))continue;
      const words=h.map((x,i)=>C(x)*(i<4?1:-1));let good=true;
      for(let M=1;M<255;M++){
        const z=words.reduce((s,t,j)=>s+(((M>>j)&1)?t:0),0);
        if((z%p===0)!==(M===51||M===204)){good=false;break;}
      }
      if(!good)continue;
      assert.equal(words.reduce((a,b)=>a+b,0),0);
      const E=[X+a,-X-b,a-X,X-b],F=[X+c,-X-d,c-X,X-d],s=18*v;
      const t=C(E[0])-C(E[1])-C(F[0])+C(F[1]);
      assert.equal(t,p*s);
      assert.equal(t,C(E[2])-C(E[3])-C(F[2])+C(F[3]));
      assert(t%(p*p)!==0);
      w.push({p:BigInt(p),h:E.concat(F).map(x=>x*m),s:BigInt(s),t:BigInt(t)*m3});
      proper8++;
    }
  }
  for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++){
    const U=w[i],V=w[j],p=U.p,q=V.p,s=U.s;
    if(p===q||s!==V.s||new Set(U.h.concat(V.h)).size!==16)continue;
    true16++;
    let S=1n;while(2n*S<=s)S*=2n;
    const kp=near(p,12n*S),kq=near(q,48n*S),ap=BM(kp*BI(m3,p*p),p*p),aq=BM(kq*BI(m3,q*q),q*q);
    assert(ap%p!==0n&&aq%q!==0n);
    assert.equal(BM(ap*U.t/p,p*p),kp*s);
    assert.equal(BM(aq*V.t/q,q*q),kq*s);
    const numerator=kp*q*q-kq*p*p, denominator=p*p*q*q;
    assert(numerator>0n&&2n*numerator<denominator);
    assert(numerator*1024n*BigInt(N)**3n>(p+q)*denominator);
    const phase=Number(numerator*s)/Number(denominator);
    assert(phase>.06&&phase<.13&&Math.cos(TAU*phase)>.6);
    edited16++;
  }
  // Same original eccentric band, finite real alias and physical-score
  // checks. These samples do not stand in for the exact alias average.
  const z=(1/4096+1/1024)/2/N**3;
  for(let a=0;a<64;a++){
    const h=Number(m3), j=Math.floor(a*h/64);
    let re=0,im=0;
    for(let i=1;i<=N;i++){
      const f=BigInt((m+1)*i)**3n, t=TAU*(Number(f*BigInt(j)%m3)+Number(f)*z)/h;
      re+=Math.cos(t);im+=Math.sin(t);
    }
    if(Math.hypot(re,im)>N/4)continue;
    coherentAlias++;
    assert(w.every(Q=>Math.cos(TAU*Number(Q.t/m3)*z)>.999));
  }
}
assert(true16===7&&edited16===7&&coherentAlias>0);
console.log(JSON.stringify({true16,translatedDisjoint16:edited16,proper8,coherentAlias}));
