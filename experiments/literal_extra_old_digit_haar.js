#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const ee=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const close=(a,b)=>assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-7,[a,b]);
function inv(a,p){for(let x=1;x<p;++x)if(mod(a*x,p)===1)return x;return 0;}
const good=([A,B,C,D],p)=>A*B*C*D!==0&&A!==C&&B!==D&&mod(B*C-A*D,p)&&mod(A*B-C*D,p);
function roots(p,k){for(let x=1;x<p;++x)for(let y=1;y<p;++y)for(let u=1;u<p;++u)for(let v=1;v<p;++v){const D=[x,y,u,v].map(a=>mod(3*a*a+k,p));if(good(D,p))return [x,y,u,v];}return null;}
let check=0, exc=0, slopes=0, actual=0;
for(const [p,k] of [[11,0],[13,1],[17,1],[19,1]]){
 const [A,B,C,D]=(p===13?[1,1,4,5]:roots(p,k)).map(a=>inv(3*a*a+k,p));let log;
 for(let t=2;t<p;++t){const L=new Map();let z=1;for(let j=0;j<p-1;++j){L.set(z,j);z=mod(z*t,p);}if(L.size===p-1){log=L;break;}}
 const form=(a,b)=>[mod((a-b)*(A*B*a*a-C*D*b*b),p),mod((A*a-C*b)*(B*a-D*b),p)];
 const reps=Array.from({length:p},(_,i)=>[1,i]).concat([[0,1]]);
 const live=reps.filter(([a,b])=>form(a,b).every(x=>x));slopes+=live.length;
 for(const n of [1,(p-1)/2,p%3===1?(p-1)/3:1]){
  const ch=(s,m=n)=>mod(s,p)?ee(m*log.get(mod(s,p))/(p-1)):[0,0];
  const tau=(m)=>{let s=[0,0];for(let i=1;i<p;++i)s=plus(s,mul(ch(i,m),ee(i/p)));return s;};
  for(const xi of [1,2]){
   let count=0;
   for(let nu=0;nu<p;++nu)for(let v=0;v<p;++v){
    let K=[0,0],KR=[0,0],L=[0,0],LR=[0,0],P=[];
    for(const [a,b] of live){
     const [F,D0]=form(a,b),H=mod(F*inv(D0,p),p),l=mod(nu*a+v*b,p),T=mod(xi*H-l,p);
     KR=plus(KR,ch(T*inv(H,p)));
     if(mod(2*n,p-1)===0)LR=plus(LR,mul(ch(D0),[T===0?p-1:-1,0]));
     else LR=plus(LR,mul(ch(D0),ch(T,-2*n)));
     for(let t=1;t<p;++t){
      K=plus(K,mul(ch(t*H,-n),ee(t*T/p)));
      L=plus(L,mul(ch(t*t*D0),ee(t*T/p)));
     }
    }
    close(K,mul(tau(-n),KR));
    if(mod(2*n,p-1)===0)close(L,LR);else close(L,mul(tau(2*n),LR));
    if(!nu&&!v)close(K,mul(mul(tau(-n),ch(xi)),[live.length,0]));
    if(mod(3*n,p-1)===0&&mod(2*n,p-1)!==0){
     for(const [a,b] of reps){const [F,D0]=form(a,b);if(mod(xi*F-(nu*a+v*b)*D0,p)===0)P.push([a,b]);}
     if(P.length===1){const [u,w]=P[0], sample=reps.find(([a,b])=>mod(w*a-u*b,p));
      const get=([a,b])=>mod(xi*form(a,b)[0]-(nu*a+v*b)*form(a,b)[1],p);
      const l=([a,b])=>mod(w*a-u*b,p),scalar=mod(get(sample)*inv(l(sample)**3,p),p);
      if(reps.every(v0=>mod(get(v0)-scalar*l(v0)**3,p)===0))++count;
     }
    }
    ++check;
   }
   assert.ok(count<=3);exc+=count;
  }
 }
}
for(const p of [11,13]){
 const M=100, f=x=>x**3, seen=new Map(),A=[];
 for(let x=1;x<=M;++x)if(x%p)for(let u=1;u<=M;++u)if(x!==u&&mod(x-u,p)===0)A.push([x,u,f(x)-f(u)]);
 outer:for(const [x,u,g0] of A)for(const [y,v,g1] of A){
   const t=g0-g1;if(!t||mod(t,p*p)||new Set([x,y,u,v]).size!==4)continue;
   const others=seen.get(t)||[];
   for(const [X,Y,U,V] of others){
    if(new Set([x,y,u,v,X,Y,U,V]).size!==8)continue;
    const dd=[x,y,X,Y].map(a=>mod(3*a*a,p));if(!good(dd,p))continue;
    const [A0,B0,C0,D0]=dd.map(a=>inv(a,p)),z=mod((f(x)-f(u))/p,p),zz=mod((f(X)-f(U))/p,p);
    const a=(x-u)/p,b=(y-v)/p,c=(X-U)/p,d=(Y-V)/p;
    const F=mod((z-zz)*(a*b-c*d),p),Dr=mod((a-c)*(b-d),p);
    if(!F||!Dr)continue;
    assert.equal(mod(a-A0*z,p),0);assert.equal(mod(b-B0*z,p),0);
    assert.equal(mod(c-C0*zz,p),0);assert.equal(mod(d-D0*zz,p),0);
    const h=(f(x)-f(u)-f(X)+f(U))/p, num=BigInt(h)*BigInt(a*b-c*d),den=BigInt((a-c)*(b-d));
    assert.equal(mod(Number(num),p),F);assert.equal(mod(Number(den),p),Dr);
    console.log('true fixture',p,t,[x,y,X,Y,u,v,U,V].join(','));++actual;break outer;
   }
   if(others.length<12){others.push([x,y,u,v]);seen.set(t,others);}
  }
}
assert.equal(actual,2);
console.log('true extra old digit PASS:',check,'mixed Fourier identities;',slopes,'live directions;',exc,'cubic spectral exceptions;',actual,'private integer fixtures.');
