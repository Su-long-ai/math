// Exact/reproducible arithmetic for support-shifted-native-gamma-shared-voltage.md.
// node experiments/check_support_shifted_native_gamma_shared_voltage.js
"use strict";
const assert=(yes,msg)=>{if(!yes)throw new Error(msg);};
function field(p) {
  const m=x=>((x%p)+p)%p;
  function exp(a,k){let b=1;a=m(a);for(;k;k=Math.floor(k/2),a=m(a*a))if(k%2)b=m(b*a);return b;}
  const div=(a,b)=>{assert(m(b)!==0,"zero divisor");return m(a*exp(b,p-2));};
  const f=x=>m(x*x*x), phi=x=>m(3*x*x);
  const R=(a,b)=>m(a*a+a*b+b*b);
  function code(z) {const [x,y,c,d]=z;return [m(f(x)+f(d)),m(phi(x)+phi(d)),m(phi(y)+phi(c)),m(f(x)-f(y))];}
  function port(x,y,a,b) {
    const j=x-y,r=a-b,dx=a-x,dy=b-y,G=m(f(x)-f(y)),D=m(f(a)-f(b)),q=m(G-D);
    assert([j,r,dx,dy,j-r,G,D,q].every(z=>m(z)!==0),"literal port not live");
    const th=div(m(f(a)-f(x))*m(j*j*R(a,b)-G*r),m(j*G)*m(dx*R(b,y)-dy*R(a,x)));
    assert(th!==0,"zero theta");
    return [div(q*dx,j-r),div(q*r,j-r),th];
  }
  function phases(e,h){
    const u=port(e[0],e[1],h[0],h[1]),v=port(e[2],e[3],h[2],h[3]);
    return [m(u[0]-v[0]),m(u[1]-v[1]),u[2],v[2]];
  }
  return {m,exp,div,f,phi,code,phases};
}
function fixture(e,f,eta,c0,c1,lam,th,N0,N1){
  const p=173,{m,exp,div,code,phases,f:P}=field(p);
  const roots=[...new Set([...e,...f])], score=x=>x*x*x;
  assert(roots.length===8 && roots.every(x=>x>0),"distinct physical roots");
  assert(new Set(roots.flatMap(x=>[m(x),m(-x)])).size===16,"signed raw privacy");
  assert(new Set(roots.flatMap(x=>[P(x),m(-P(x))])).size===16,"signed score privacy");
  const carry=z=>score(z[0])-score(z[1])-score(z[2])+score(z[3]);
  assert(carry(e)===4498 && carry(f)===4498 && m(carry(e))===0,"actual exact common carry");
  const E=code(e),F=code(f),H=phases(e,f),rev=phases(f,e);
  assert(E.join()===c0.join()&&F.join()===c1.join(),"original row/code");
  assert(H.join()===[113,101,...th].join(),"literal two-port");
  assert(m(H[0]+rev[0])===0&&H[1]===rev[1],"exact reversal signs");
  assert(E[0]!==F[0],"old shared selector kills");
  assert(div(E[1],F[1])===lam&&m(F[2]-lam*E[2])===0,"actual lambda");
  const row=g=>roots.reduce((sum,x)=>sum+roots.filter(y=>m(P(x)-P(y))===g).length,0);
  assert(row(E[3])===N0&&row(F[3])===N1,"original reference weights");
  const Q=div(-E[3]*H[2]*H[3],F[3]);assert(Q!==0,"actual nonzero Q");
  const chi=exp(Q,(p-1)/2); assert(chi===1||chi===p-1,"common quadratic decoration");
  const generator=Array.from({length:p-1},(_,k)=>k+1).find(g=>[2,43].every(d=>exp(g,(p-1)/d)!==1));
  const logQ=Array.from({length:p-1},(_,k)=>k).find(k=>exp(generator,k)===Q);
  assert(logQ>0,"the same faithful native character is not the principal value");
  const haar=k=>{let a=0,b=0;for(let s=0;s<p;++s){const v=2*Math.PI*m(k*s)/p;a+=Math.cos(v);b+=Math.sin(v);}return [a/p,b/p];};
  const prod=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  const native=(a,v,l)=>prod(prod(haar(F[0]-E[0]+a*H[0]+v*H[1]),haar(l*F[1]-E[1])),haar(div(F[2],l)-E[2]));
  for(const [a,v,l,value] of [[eta,0,lam,1],[0,0,lam,0],[eta,0,m(lam+1),0],[0,div(E[0]-F[0],H[1]),lam,1]]){
    const z=native(a,v,l);assert(Math.abs(z[0]-value)<1e-12&&Math.abs(z[1])<1e-12,"one shared full Haar");
  }
  assert(Math.abs(haar(F[0]-E[0])[0]*haar(eta*H[0])[0])<1e-20,"two independent additive projectors give a different answer");
  return {eta,lambda:lam,oldRows:[N0,N1],H:H.slice(0,2),th,Q,chi:chi===1?1:-1,faithfulCharacter:[generator,logQ,p-1]};
}
function poles(){
  const res={historicalPlus:[],historicalMinus:[],inertMultipliers:0,axisChecks:0};
  const prime=p=>{for(let d=2;d*d<=p;++d)if(p%d===0)return false;return true;};
  for(let p=5;p<=257;++p)if(prime(p)){
    const {m,exp,div}=field(p);
    const ee=(u,v)=>[m(u),m(v)],add=(q,r)=>ee(q[0]+r[0],q[1]+r[1]),neg=q=>ee(-q[0],-q[1]);
    const mul=(q,r)=>ee(q[0]*r[0]-q[1]*r[1],q[0]*r[1]+q[1]*r[0]);
    const eq=(q,r)=>q[0]===r[0]&&q[1]===r[1];
    const pow3=q=>mul(mul(q,q),q), scale=(a,q)=>ee(a*q[0],a*q[1]);
    function inverse(q){const D=m(q[0]*q[0]+q[1]*q[1]);return D===0?null:scale(exp(D,p-2),ee(q[0],-q[1]));}
    for (const w of p%4===3?[[0,1],[0,p-1]]:Array.from({length:p},(_,x)=>x).filter(x=>m(x*x+1)===0).map(t=>[t,0])) {
      for(let eta=0;eta<p;++eta){
        const z=scale(div(1,2),add(ee(-eta,0),scale(eta+2,w)));
        const historic=eq(pow3(z),add([1,0],neg(w)));
        if(eta===1&&historic)res.historicalPlus.push(p);
        if(eta===p-1&&historic)res.historicalMinus.push(p);
        if(p%4===3){++res.inertMultipliers;assert(!historic,"unexpected inert historical branch");}
        const bot=inverse(add(w,ee(-eta,0)));
        const axis=bot && eq(pow3(mul(add(ee(eta,0),w),bot)),[p-1,0]);
        if(axis)assert(m(3*eta*eta-1)===0,"full axis necessary exclusion");
        ++res.axisChecks;
      }
    }
  }
  assert(res.historicalPlus.join()==="53"&&[...new Set(res.historicalMinus)].join()==="5","native characteristic exceptions");
  res.historicalMinus=[...new Set(res.historicalMinus)];return res;
}
function test(){
  return {
    fixtures:[
      fixture([20,15,7,6],[37,19,34,2],1,[85,97,130,127],[145,140,53,25],39,[71,31],2,2),
      fixture([2,34,19,37],[6,7,15,20],-1,[145,140,53,148],[85,97,130,46],71,[42,4],2,2)
    ],
    poleEquations:poles()
  };
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(test(),null,2)+"\n");

if(typeof module!=="undefined")module.exports={field,test};
