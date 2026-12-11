// Exact finite regression, not an asymptotic density result.
"use strict";
const { strict: A } = require("node:assert");
const mod = (x,p) => ((x%p)+p)%p;
const sum = x => x.reduce((a,b)=>a+b,0);
const cube = x => x*x*x;
const f=(x,b)=>cube(x)+b*x;
function inv(x,p){for(let y=1;y<p;y++) if(mod(x*y,p)===1)return y;throw Error("nonunit");}
const level=(X,b)=>sum(X.map(x=>f(x,b)));
const shadow=X=>cube(X[0])+cube(X[1]);
const binary=(X,b)=>f(X[0],b)+f(X[1],b);
const primes = Array.from({length:1499},(_,i)=>i+2).filter(x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;});
const b=-502, c=3834, P=[-24,-20,-11,-23], Q=[31,15,4,12], R2=[7,-5,-7,-11];
A.equal(level(P,b),c); A.equal(level(Q,b),c);
A.equal(new Set(P.concat(Q).map(Math.abs)).size,8);
A.equal(sum(R2.map(cube))+4*b*sum(R2),8*c);
A.deepEqual(P.map((x,i)=>x+Q[i]),R2);
function secant(X,Y,b,c,p){
  const h=X.map((x,i)=>Y[i]-x), C3=sum(h.map(cube)), C2=3*sum(h.map((z,i)=>X[i]*z*z));
  if(mod(C3,p)===0)return;
  const lam=mod((-C3-C2)*inv(mod(C3,p),p),p); if(lam===0||lam===1)return;
  const Z=X.map((x,i)=>mod(x+lam*h[i],p)); A.equal(mod(level(Z,b),p),mod(c,p));
  return Z;
}
const pair=(X,b,p)=>[mod(shadow(X),p),mod(binary(X,b),p)];
const different=(x,y)=>x[0]!==y[0]||x[1]!==y[1];
for(const [p,type] of [[47,"shadow"],[109,"true-score"]]){
  const px=pair(P,b,p), qx=pair(Q,b,p);
  const Z=secant(P,Q,b,c,p); A(Z); A.deepEqual(Z,R2.map(x=>mod(x*inv(2,p),p)));
  A.equal(px[0]===qx[0],type==="shadow"); A.equal(px[1]===qx[1],type==="true-score");
  if(type==="true-score") A.notEqual(pair(Z,b,p)[1],px[1]);
  A(different(pair(Z,b,p),px)); A(different(pair(Z,b,p),qx));
  console.log(type,"p",p,"owner pair tags",px,qx,"third",pair(Z,b,p));
}
const forms=X=>Array.from({length:4},(_,i)=>X.slice(i,i+1)).flatMap((_,i)=>Array.from({length:4-i-1},(z,t)=>t+i+1).map(j=>[X[i],X[j],...X.filter((_,l)=>l!==i&&l!==j)]));
let spl=0,sample;
for(const X of forms(P))for(const Y of forms(Q))for(const p of primes){
  if(p<67||p%3!==1||mod(b*c,p)===0)continue;
  const xx=pair(X,b,p), yy=pair(Y,b,p);
  if(xx[0]!==yy[0]||xx[1]===yy[1]||!xx[0]||xx[0]===mod(c,p))continue;
  if(!mod(shadow(X.slice(2)),p)||!mod(shadow(Y.slice(2)),p))continue;
  if([xx[1],yy[1],mod(c-xx[1],p),mod(c-yy[1],p)].some(t=>!mod(t*(27*t*t+16*b*b*b),p)))continue;
  const atoms=X.concat(Y).flatMap(x=>[x,-x]);
  if(new Set(atoms.map(x=>mod(x,p))).size!==16||new Set(atoms.map(x=>mod(f(x,b),p))).size!==16)continue;
  const Z=secant(X,Y,b,c,p);if(!Z)continue;
  A(different(pair(Z,b,p),xx));A(different(pair(Z,b,p),yy));
  ++spl; sample??={p,X,Y,xx,yy,Z,third:pair(Z,b,p)};
}
A(spl>0,"need a genuine split shadow-only physical cut with raw and score residue privacy");
console.log("split shadow-only recut witnesses",spl,JSON.stringify(sample));
function coeff(F,p) {
 const h0=mod(F(0),p), h1=mod(F(1),p),h2=mod(F(2),p);
 const a=mod((h2-2*h1+h0)*inv(2,p),p), b0=mod(h1-a-h0,p);
 A.equal(mod(F(3),p), mod(9*a+3*b0+h0,p)); return [a,b0,h0];
}
let discr=0,pole=0,obstruct=0;
for(const p of [7,13,19,31]){
 const mu3=Array.from({length:p-1},(_,i)=>i+1).filter(a=>mod(cube(a),p)===1);
 A.equal(mu3.length,3);
 for(const a of mu3)for(const d of mu3){
  const al=inv(a,p), dl=inv(d,p);
  for(let x1=0;x1<p;x1++)for(let x2=0;x2<p;x2++){
    const g=mod(cube(x1)+cube(x2),p), w=mod(x1+a*x2,p);
    if(!g) continue; A(w);
    const u=mod(-3*w**4+12*g*w,p), sqrtu=mod(3*w*(2*x1-w),p);
    A.equal(mod(sqrtu*sqrtu,p),u);
    const bb=mod(1+x1+2*x2,p)||1;
    for(let k=1;k<p;k++){
      const z=mod(k*w,p);
      const Q0=[x1,x2,mod(x1+3*k,p),mod(dl*(z-x1-3*k),p)];
      const cc=mod(level(Q0,bb),p);
      if(!cc||cc===g) continue;
      const L=y=>f(y,bb)+f(dl*(z-y),bb)-(cc-g-bb*(x1+x2));
      const [aa,dd,ee]=coeff(L,p);
      const quartic=[bb*bb*(1-dl)**2,12*k*(cc-g),-6*bb*(k*k*(1+dl)+k*(1+al)),0,-3*k**4].map(x=>mod(x,p));
      const sym=mod(sum(quartic.map((coef,j)=>coef*w**j))-2*bb*k*(1-al)*sqrtu,p);
      A.equal(mod(dd*dd-4*aa*ee,p),sym); ++discr;
      const projectivePole=Y=>-3*sum(Q0.map((x,i)=>x*Y[i]**2))+sum(Q0.map((x,i)=>(3*x*x-bb)*Y[i]))+bb*sum(Q0);
      const [aP,bP]=coeff(y=>projectivePole([x1,x2,y,dl*(z-y)]),p);
      const reduced=mod(bP-aP*inv(aa,p)*dd,p), p3=Q0[2], p4=Q0[3];
      const check=3*z*(dl*dl*p4-p3)+3*(p3*p3-dl*p4*p4)-bb*(1-dl)+bb*(p3+dl*dl*p4)*(1-dl)*inv(z,p);
      A.equal(reduced,mod(check,p)); ++pole;
      // Necessary coefficient tests for a square in the upper quadratic function field.
      const rootCoeff=mod(-2*bb*k*(1-al),p);
      if(al!==1){
        if(quartic[2]===0&&mod(cc-(1+cube(k))*g,p)===0){
          A.equal(dl,1); A.equal(quartic[0],0); A(rootCoeff);
        }
      } else {
        A(quartic[1]); // degree four polynomial, absent cubic term: excludes polynomial square.
        A(!(quartic[0]===0&&quartic[2]===0&&mod(cc-(1+cube(k))*g,p)===0)); // R proportional to U.
      }
      ++obstruct;
    }
  }
 }
}
A(discr>1000); A.equal(discr,pole); A.equal(discr,obstruct);
console.log({discriminants:discr,poleLinearRemainders:pole,coefficientObstructions:obstruct});

// True exceptional shadow-return despite different integer shadows, good split p,
// full signed raw/score privacy, and a simple finite physical secant.
{
  const b0=-9339601, c0=-270845244, p=79;
  const X=[1,12,11,5], Y=[3090,10,47,41];
  A.equal(level(X,b0),c0); A.equal(level(Y,b0),c0); A.notEqual(shadow(X),shadow(Y));
  const signed = X.map(x=>f(x,b0)).concat(Y.map(y=>-f(y,b0)));
  A.equal(sum(signed),0);
  for(let mask=1;mask<255;mask++) A.notEqual(sum(signed.filter((_,i)=>mask&(1<<i))),0);
  const critical=Array.from({length:p},(_,i)=>i).filter(i=>mod(3*i*i+b0,p)===0);
  A.equal(critical.length,2); // both geometric critical points are already in this split field.
  for(let j=0;j<=4;j++) A.notEqual(mod(j*f(critical[0],b0)+(4-j)*f(critical[1],b0)-c0,p),0);
  for(const t of [binary(X,b0),binary(Y,b0),c0-binary(X,b0),c0-binary(Y,b0)]){
    const u=mod(t,p), v=mod(b0,p);
    A(mod(u*(27*u*u+16*v*v*v),p));
  }
  const U=X.concat(Y).flatMap(x=>[x,-x]);
  A.equal(new Set(U.map(x=>mod(x,p))).size,16);
  A.equal(new Set(U.map(x=>mod(f(x,b0),p))).size,16);
  const xx=pair(X,b0,p), yy=pair(Y,b0,p);
  A.deepEqual(xx,[70,41]); A.deepEqual(yy,[70,58]);
  A(mod(c0*xx[0]*(c0-xx[0])*shadow(X.slice(2))*shadow(Y.slice(2)),p));
  const Z=secant(X,Y,b0,c0,p); A(Z);
  const zz=pair(Z,b0,p);
  A.equal(zz[0],xx[0]); A.notEqual(zz[1],xx[1]); A.notEqual(zz[1],yy[1]);
  A.deepEqual(Z,X.map((x,i)=>mod(x+51*(Y[i]-x),p)));
  console.log("genuine exceptional old shadow return",JSON.stringify({b0,c0,p,X,Y,xx,yy,Z,zz}));
}
