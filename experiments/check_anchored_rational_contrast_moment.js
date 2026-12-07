/* True exact rational contrasts. Run with Node. */
"use strict";
function must(x,msg){if(!x)throw Error(msg);}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b];}return a;}
function q(a,b=1n){if(!b)throw Error("pole");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=([a,b],[c,d])=>q(a*d+b*c,b*d);
const key=([a,b])=>String(a)+"/"+String(b);
const eq=(a,b)=>key(a)===key(b);
const f=(x,k)=>x*x*x+k*x;
const bump=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const sum2=m=>Array.from(m.values()).reduce((p,q)=>p+q*q,0);
const a=[1n,2n,3n,4n,5n,8n,10n,12n,14n,19n,24n,31n,45n];
let six=0, projections=0, outer=0, huge=0;
for(const k of [0n,-3n,7n]) {
  const Y=a, U=a.map(t=>-t), V=a;
  const g=[z=>q(z*z+3n,z+2n), z=>z===-2n?null:q(z*z+1n,z+2n), z=>q(2n*z*z+z+1n,z+7n)];
  const sides=[Y,U,V], one=[];
  for(let i=0;i<3;i++) {
    const rows=new Map();
    for(const x of sides[i])for(const y of sides[i])for(const z of sides[i]) {
      const X=g[i](x),Y=g[i](y),Z=g[i](z);
      if(X===null||Y===null||Z===null)continue;
      bump(rows,String(f(x,k)+f(y,k)+f(z,k))+":"+key(add(add(X,Y),Z)));
      six++;
    }
    one.push(BigInt(sum2(rows)));
  }
  const cross=new Map();
  for(const y of Y)for(const u of U)for(const v of V) {
    const a=g[0](y),b=g[1](u),c=g[2](v);
    if(!a||!b||!c)continue;
    bump(cross,String(f(y,k)+f(u,k)+f(v,k))+":"+key(add(add(a,b),c)));
  }
  must(BigInt(sum2(cross))**3n<=one.reduce((a,b)=>a*b,1n),"three true rational columns Holder");

  const base=new Map(),pairs=new Map(),diff=new Map();
  for(const v of V)for(const w of V)bump(diff,String(f(v,k)-f(w,k)));
  for(const y of Y)for(const u of U) {
    const den=y+u-2n;if(!den)continue;
    const a=q(y*u+u*u+1n,den),s=f(y,k)+f(u,k);
    const t=key(a);
    if(!pairs.has(t))pairs.set(t,new Map());
    bump(pairs.get(t),String(s));
    for(const v of V){
      const K=s+f(v,k), h=add(a,q(7n*K-3n));
      const rev=add(h,q(3n-7n*K));
      must(eq(rev,a),"the exact affine score intercept shift");
      if(!base.has(K))base.set(K,new Map());
      bump(base.get(K),t);
      projections++;
    }
  }
  const m2=Array.from(base.values()).reduce((p,m)=>p+sum2(m),0);
  let direct=0;
  for(const rows of pairs.values())for(const [s,c] of rows)for(const [t,d] of rows)
    direct+=c*d*(diff.get(String(BigInt(s)-BigInt(t)))||0);
  must(m2===direct,"bivariate true score second moment");

  const trueTriples=new Map();
  for(const y of Y)for(const u of U)for(const v of V)bump(trueTriples,f(y,k)+f(u,k)+f(v,k));
  const mC=new Map();
  for(const x of a) for(const[K,m] of trueTriples)bump(mC,K+f(x,k),m);
  let T=0n,I=0n;
  for(const [C,m] of mC){
    T+=BigInt(m)**2n;
    for(const x of a){
      const J=1+Number((C+10000000n+x)%3n);
      const choices=Array.from((base.get(C-f(x,k))||new Map()).values()).sort((a,b)=>b-a);
      I+=BigInt(m)*BigInt(choices.slice(0,J).reduce((p,q)=>p+q,0));
    }
    outer++;
  }
  must(I*I<=T*BigInt(3*a.length*a.length*m2),"unmodified exact outer weights");

  // Gigantic g polynomial: equality implies equality of the small quadratic
  // column because its base exceeds all six-root moment differences.
  const big=10n**90n, hugePoly=t=>t+t*t*big+t*t*t*big*big+t*t*t*t*big*big*big;
  const collisions=new Map();
  for(const x of a)for(const y of a)for(const z of a){
    const k0=String(f(x,k)+f(y,k)+f(z,k))+":"+String(hugePoly(x)+hugePoly(y)+hugePoly(z));
    const p2=x*x+y*y+z*z;
    if(collisions.has(k0))must(collisions.get(k0)===p2,"small replacement moment on original collisions");
    collisions.set(k0,p2);huge++;
  }
}
console.log("PASS: "+six+" separate rational triples, "+projections+" true bivariate triples, "+
            outer+" exact outer levels, "+huge+" gigantic-coefficient records.");
