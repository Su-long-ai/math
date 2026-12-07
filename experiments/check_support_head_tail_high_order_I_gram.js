'use strict';
const assert=require('node:assert/strict');
const m=(x,p)=>(x%p+p)%p;
const f=(x,k)=>x*x*x+k*x;
function pow(a,e,p){let r=1;while(e){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;}
function primitive(p){for(let g=2;g<p;g++){const seq=[];let v=1;do{seq.push(v);v=m(v*g,p);}while(v!==1);if(seq.length===p-1)return seq;}throw Error('no generator');}
const R=(x)=>[x];
function P(p){
  const norm=q=>{const z=q.map(x=>m(x,p));while(z.length>1&&z.at(-1)===0)z.pop();return z;};
  const add=(q,r)=>norm(Array.from({length:Math.max(q.length,r.length)},(_,i)=>(q[i]??0)+(r[i]??0)));
  const sc=(q,c)=>norm(q.map(x=>x*c));
  const mul=(q,r)=>{const x=new Array(q.length+r.length-1).fill(0);for(let i=0;i<q.length;i++)for(let j=0;j<r.length;j++)x[i+j]+=q[i]*r[j];return norm(x);};
  const cub=q=>mul(mul(q,q),q);
  const rem=(q,r)=>{let x=norm(q);const inv=pow(r.at(-1),p-2,p);while(x.length>=r.length&&x.some(Boolean)){
      const pos=x.length-r.length,t=m(x.at(-1)*inv,p);
      for(let i=0;i<r.length;i++)x[i+pos]=m(x[i+pos]-t*r[i],p);
      x=norm(x);
    }return x;};
  const gcd=(q,r)=>{let a=norm(q),b=norm(r);while(b.some(Boolean)){const t=rem(a,b);a=b;b=t;}return norm(a);};
  return {add,sc,mul,cub,gcd,der:q=>norm(q.slice(1).map((c,i)=>(i+1)*c))};
}
function criterion(E,E1,k,p){
  const [x,u,X,U]=E,[x1,u1,X1,U1]=E1, ff=z=>m(f(z,k),p);
  const sig1=m(ff(x)-ff(u),p),sig2=m(ff(X)-ff(U),p),r=m(X1-X,p),s=m(U1-U,p);
  const C1=m(ff(x1)-ff(X1)+ff(X),p), A=m(x1-r,p),B=m(u1-s,p);
  if(!r||!s||C1===ff(x)||ff(A)===ff(x)||ff(u1)===ff(u)||ff(B)===ff(u))return false;
  const reg=c=>m(4*k**3+27*m(c,p)**2,p)!==0;
  if(!reg(C1)||!reg(C1-sig1)||!reg(ff(A)-sig1)||!reg(ff(B)+sig1)||!reg(ff(u1)+sig1))return false;
  const T=P(p),d=[x1,p-1],num=T.add(T.sc(d,u1),R(-r*s)),dd=T.cub(d),fnum=T.add(T.cub(num),T.sc(T.mul(num,T.mul(d,d)),k));
  const H=T.add(T.mul([-sig1,k,0,1],dd),T.sc(fnum,-1));
  if(T.gcd(H,T.der(H)).length!==1)return false;
  if(T.gcd([-ff(x),k,0,1],T.add(fnum,T.sc(dd,-ff(u)))).length!==1)return false;
  return true;
}
function word(E,F,k,p){
  const [x,u,X,U]=E,[y,v,Y,V]=F;
  const j=m(x-y,p),l=m(u-v,p),r=m(X-Y,p),s=m(U-V,p),C=m(f(x,k)-f(y,k)-f(X,k)+f(Y,k),p);
  return m(m(m(m(m(C*m(j*l-r*s,p),p)*m(j-r,p),p)*l,p)*s,p)*m(l-s,p),p);
}
function paircurve(K,k,p){
  const out=[];
  for(let x=0;x<p;x++)for(let u=0;u<p;u++)if(m(f(x,k)-f(u,k),p)===K)out.push([x,u]);
  return out;
}
let boxes=0, rows=0, gram=0, fixed=0, minor=0, state=229829;
function rand(max){state=Math.imul(state,1664525)+1013904223|0;return (state>>>0)%max;}
for(const p of [101,127,173,211,257,307])for(const k of [0,1,-111]){
  const E=[11,4,31,2],sig1=m(f(E[0],k)-f(E[1],k),p),sig2=m(f(E[2],k)-f(E[3],k),p);
  if(!sig1||!sig2||[sig1,sig2].some(c=>!m(16*k**3+27*c*c,p)))continue;
  const A=paircurve(sig1,k,p), B=paircurve(sig2,k,p), seq=primitive(p), log=new Map(seq.map((x,i)=>[x,i]));
  const fns=[x=>Math.cos(2*Math.PI*x/(p-1)),x=>Math.sin(2*Math.PI*x/(p-1))];
  for(let trial=0;trial<30;trial++){
    const A1=A[rand(A.length)],B1=B[rand(B.length)],EE=[...A1,...B1];
    if(new Set([...E,...EE].flatMap(x=>[m(x,p),m(-x,p)])).size!==16||!criterion(E,EE,k,p))continue;
    assert.equal(word(E,[...E.slice(0,2),...B[0]],k,p),0);
    for(const d0 of B){
      if(word(EE,[...E.slice(0,2),...d0],k,p))minor++;
    }
    const [x,u,X,U]=E;
    for(const [y,v] of A){ // literal base specialization I_E/s=C j² k³
      const spec=m(m(m(f(x,k)-f(y,k),p)*pow(m(x-y,p),2,p),p)*pow(m(u-v,p),3,p),p);
      const j=m(x-y,p),l=m(u-v,p),r=0,s=0;
      const C=m(f(x,k)-f(y,k)-f(X,k)+f(X,k),p);
      assert.equal(spec,m(m(m(C*m(j*l-r*s,p),p)*m(j-r,p),p)*m(l*m(l-s,p),p),p));
      fixed++;
    }
    let re=0,im=0;
    for(const a of A)for(const b of B){
      const r=word(E,[...a,...b],k,p),s=word(EE,[...a,...b],k,p);
      if(r&&s){const d=log.get(r)-log.get(s);re+=fns[0](d);im+=fns[1](d);}
      rows++;
    }
    const normalized=Math.hypot(re,im)/p;
    assert(normalized<40); // sanity only, not a claimed effective constant.
    gram=Math.max(gram,normalized);boxes++;
    if(trial>3)break;
  }
}
assert(boxes>=20&&fixed>1000&&minor>1000);
console.log('PASS: '+boxes+' good primitive-character full old-I Grams ('+rows+' targets); max |Gram|/p='+gram.toFixed(4)+'; '+fixed+' exact normalized lower-diagonal specializations and '+minor+' upper private-divisor checks.');
