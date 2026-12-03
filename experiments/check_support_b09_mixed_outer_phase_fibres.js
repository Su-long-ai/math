"use strict";
// Run: node experiments/check_support_native_fixed_carry_two_port_fibre.js
function test() {
  const A=(z,m)=>{if(!z)throw Error(m);};
  const m=(a,p)=>(a%p+p)%p, f=(x,k=0)=>x**3+k*x, R=(a,b,k=0)=>a*a+a*b+b*b+k;
  const inv=p=>{const v=Array(p).fill(0);v[1]=1;for(let i=2;i<p;i++)v[i]=m(-Math.floor(p/i)*v[p%i],p);return v;};
  function port([x,y],[a,v],p,I,k=0) {
    const j=x-y,q=a-v,h=j-q,rr=a-x,s=v-y,g=m(f(x,k)-f(y,k),p),d=m(f(a,k)-f(v,k),p),t=m(g-d,p);
    if(![j,q,h,rr,s,g,d,t].every(x=>m(x,p)))return null;
    const N=m(m(f(a,k)-f(x,k),p)*m(j*j*R(a,v,k)-g*q,p),p);
    const D=m(m(j*g,p)*m(rr*R(v,y,k)-s*R(a,x,k),p),p);
    if(!N||!D)return null;
    return {H:m(m(rr*t,p)*I[m(h,p)],p),R:m(m(q*t,p)*I[m(h,p)],p),Q:m(N*I[D],p),t};
  }
  const clean=(S,p)=>new Set(S.map(x=>m(x*x,p))).size===S.length;
  function safe([x,y,u,v],p) {
    return clean([x,y,u,v],p) &&
      [x-y-u+v,x-y+u-v,x+y-u,x+y-v,u+v-x,u+v-y,x+y+u+v].every(t=>m(t,p));
  }
  function record([x,y,u,v],[a,b,w,z],p,I,k=0) {
    const X=port([x,y],[a,b],p,I,k),Y=port([z,w],[v,u],p,I,k),Z=port([u,v],[w,z],p,I,k);
    if(!X||!Y||!Z)return null;
    const H=m(X.H+Y.H,p),Q=m(X.Q*Y.Q,p),G=m(f(x,k)-f(y,k),p),D=m(f(a,k)-f(b,k),p);
    const j=x-y,q=a-b,l=u-v,s=w-z,aa=a-x,bb=b-y,cc=w-u,dd=z-v;
    const v1=m(f(v,k)-f(z,k),p),v2=m(f(u,k)-f(w,k),p);
    const G2=m(f(u,k)-f(v,k),p),D2=m(f(w,k)-f(z,k),p);
    const L=port([x,a],[y,b],p,I,k),K=port([z,v],[w,u],p,I,k);
    A(v1&&v2&&G&&D,"gauge units");
    A(Y.t===m(-X.t,p) && Z.t===Y.t,"native oppositely oriented active levels");
    A(H===m(m(X.t*(bb*dd-aa*cc),p)*I[m((j-q)*(l-s),p)],p),"literal cleared graph voltage");
    A(Q===m(m(m(X.Q*Z.Q,p)*m(G2*I[D2],p),p)*m(v1*I[v2],p),p),"true phase with the original row gauge");
    A(L&&K&&m(Q*L.Q*K.Q,p)===1&&m(H+L.R+K.R,p)===0,"transverse actual recut label is rational conjugate");
    return [H,Q,m(m(G*D2,p)*m(I[D]*I[G2],p),p)];
  }
  let trials=0,max=0,zeros=0,k0trial=0,k1trial=0;
  for(const [p,k] of [[47,0],[59,-3],[83,0],[101,4]]) {
    const I=inv(p),L=Array.from({length:p},()=>[]);
    for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x!==y)L[m(f(x,k)+f(y,k),p)].push([x,y]);
    let sources=0;
    const Good=([x,u,b,c])=>{
      const a=x-b,d=c-u,S=x+b,T=u+c;
      if(!clean([x,u,b,c],p)|| ![a-d,a+d,S-T,S+T,5*S-T,S-5*T].every(x=>m(x,p)))return false;
      const c2=m(a*S,p),c1=m(5*(a*T+d*S),p),c0=m(d*T,p),A0=m(c2+c1,p),B0=m(c0-c2,p);
      return !!(m(c2-c1+c0,p)&&m(A0*A0+A0*B0+B0*B0,p));
    };
    for(let x=0;x<p&&sources<25;x++)for(let u=0;u<p&&sources<25;u++)for(let b=0;b<p&&sources<25;b++) {
      const c=m(11*x+7*u+3*b+10,p);
      if(!Good([x,u,b,c]))continue;
      const C=m(f(x,k)+f(u,k),p),E=m(f(b,k)+f(c,k),p);
      if(C===E)continue;
      sources++;
      const counts=new Map;
      for(const X of L[C])for(const Y of L[E]) {
        const src=[x,Y[0],u,Y[1]],trg=[X[0],b,X[1],c];
        if(!clean([...src,...trg],p))continue;
        const a=record(src,trg,p,I,k);if(!a)continue;
        const rev=record(trg,src,p,I,k);A(rev&&rev[0]===m(-a[0],p)&&rev[1]===m(a[1]*a[2],p),"literal reverse with nonzero modular carry");
        if(!a[0])zeros++;
        const key=a.slice(0,2).join(":"),ct=1+(counts.get(key)||0);
        counts.set(key,ct);max=Math.max(max,ct);trials++;if(k===0)k0trial++;else k1trial++;
      }
    }
  }
  A(trials>70000&&zeros>0&&max<=495&&k0trial&&k1trial,"substantial all-voltage pure/nonpure sweep");
  const symbol=symbolicLimit().map(x=>x.diff[0]);
  A(String(symbol)==="-2550843461142,17638467268608,-11595654668070","universal homogeneous anti-conjugate cuts on one true taxicab source");
  const p=47,I=inv(p),q=83;
  const V=[[6,26,13,45],[1,17,31,37],[5,8,23,40]];
  A(clean(V.flat(),p)&&clean(V.flat(),q),"same true roots private in both native fields");
  const pairs=[];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const [x,u,a,b]=V[i],[y,v,c,d]=V[j],src=[x,y,u,v],trg=[a,c,b,d];
    const t=f(x)+f(u)-f(y)-f(v),h=f(x)+f(u)-f(a)-f(b);
    A(t>0&&t%p===0&&t%q!==0&&h===-75530&&h%q===0&&h%p!==0,"exact CRT source");
    const r=record(src,trg,p,I);A(r,"actual live directed phases");
    pairs.push(r.slice(0,2));
  }
  const [a,b,c]=pairs;
  A(m(a[0]+c[0],p)!==b[0]&&m(a[1]*c[1],p)!==b[1],"literal native phase/voltage not a one-cell CRT curl");
  return {symbol,trials,zero_voltage_ports:zeros,observed_max_crossed_outer_fibre:max,native_cell_twist_obstruction:pairs};
}
function symbolicLimit(){
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],sub=(a,b)=>add(a,neg(b)),
 mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],conj=a=>[a[0]-a[1],-a[1]],scalar=(a,k)=>[a[0]*k,a[1]*k],P=a=>[a,0n],
 Z=[0n,1n],Z2=[-1n,-1n],I=[1n,0n],rp=[I,Z,Z2];
function calc(x,y,u,v,r){
 const rho=neg(rp[r]),sigma=mul(Z,rho),invrho=neg(rp[(3-r)%3]);
 const j=x-y,k=u-v,G=x**3n-y**3n;
 const beta2=add(sub(P(y),scalar(Z,x)),mul(mul(Z2,invrho),sub(P(v),scalar(Z2,u))));
 const f1=sub(P(2n*G),scalar(mul(Z,beta2),j*j)),f2=add(P(2n*G),scalar(mul(rho,beta2),k*k));
 const N=mul(neg(rho),mul(f1,f2)),D=scalar(mul(Z2,beta2),6n*j*k*G);
 const diff=sub(mul(N,conj(D)),mul(conj(N),D));
 return {N:N.map(String),D:D.map(String),diff:diff.map(String),beta2:beta2.map(String)}
}
return [0,1,2].map(r=>calc(12n,9n,1n,10n,r)); }

const result=test();
if(typeof console!=="undefined")console.log(JSON.stringify(result));
