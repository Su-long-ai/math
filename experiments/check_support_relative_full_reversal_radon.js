'use strict';
const assert=require('assert');
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x}
function F(a,b=1n){assert(b!==0n);const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const sub=(a,b)=>F(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);
const mod=(a,m)=>((a%m)+m)%m;
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert.equal(a,1n);return mod(u,m)}
const red=(a,m)=>mod(a[0]*inv(a[1],m),m);
let actual=0,jet=0,oddZero=0,oddPole=0,exactLines=0,threeParts=[0,0,0],pureSplit=0;
function scoreCase(k,E,F0,p) {
 const [x,y,u,v]=E.map(BigInt), [X,Y,U,V]=F0.map(BigInt), f=x=>x**3n+k*x, Q=(x,y)=>x*x+x*y+y*y+k;
 const phi=([x,y],[X,Y])=>F((f(X)-f(x))*((x-y)*Q(X,Y)-(X-Y)*Q(x,y)),(X-x)*Q(Y,y)-(Y-y)*Q(X,x));
 const vv=(A,B,C,D)=>div(mul(phi(A,C),phi(B,D)),mul(phi(A,B),phi(C,D)));
 const W=(A,B,C,D)=>div(vv(A,B,C,D),vv(...[A,B,C,D].map(p=>p.slice().reverse())));
 const w0=W([x,y],[u,v],[X,Y],[U,V]),w1=W([v,y],[u,x],[X,Y],[U,V]),w2=W([x,u],[y,v],[X,Y],[U,V]);
 const [P,J,Y0,V0,r,s,y0,v0]=[x,u,y,v,X,U,Y,V].map(f);
 const t=P-Y0-J+V0, h=P+V0-r-v0;assert.equal(t,r-y0-s+v0);
 const A=P-r,B=V0-r,c=P-J,cp=V0-J,d=Y0-V0;
 const plus=div(w0,w1),minus=div(w0,w2);
 assert.deepStrictEqual(plus,F(d*cp*(P-r)*(P-v0),c*(Y0-P)*(V0-r)*(V0-v0)));
 assert.deepStrictEqual(plus,F((c-t)*cp*A*(B-h),c*(cp-t)*B*(A-h)));
 assert.deepStrictEqual(minus,F(d*(P-Y0)*(J-s)*(J-y0),c*(J-V0)*(Y0-s)*(Y0-y0)));
 const Pc=F(d*cp*(P-r),c*(Y0-P)*(V0-r));
 assert.equal((plus[1]*Pc[0]*(P-V0))%(V0-v0),0n);
 const pp=div(plus,F(d*cp,c*(Y0-P))), T=r+v0,S=r*v0;
 assert.deepStrictEqual(pp,F(P*P-P*T+S,V0*V0-V0*T+S));
 if(h!==0n){
   const direction=F(P*V0-S,h);
   assert.equal((direction[1]*(P-r)*(V0-r))%h,0n);
   for(const Z of [direction])assert.deepStrictEqual(
     mul(sub(F(r),Z),sub(F(v0),Z)),mul(sub(F(P),Z),sub(F(V0),Z)));
   exactLines++;
 }
 const I=35n*Pc[0]*Pc[1]*(P-V0), invariants=[x-V,v-V,Q(x,V),Q(v,V)];
 const I1=I*(3n*x*x+k)*(3n*v*v+k);
 for(const q of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n,103n,107n,109n]){
   if(I%q===0n)continue;
   const p0=vp(P-v0,q),p1=vp(V0-v0,q);
   assert(!(p0&&p1));assert.equal(vp(plus[0],q),p0);assert.equal(vp(plus[1],q),p1);
   if(p0%2)oddZero++;if(p1%2)oddPole++;
   if(I1%q!==0n){
    const vs=invariants.map(V=>vp(V,q));assert(vs.filter(x=>x>0).length<=1);
    assert.equal(p0,vs[0]+vs[2]);assert.equal(p1,vs[1]+vs[3]);
    if(vs[2]%2)threeParts[0]++;
    if(vs[3]%2)threeParts[1]++;
    if((vs[0]+vs[1])%2)threeParts[2]++;
    if(k===0n&&vs[2]+vs[3]){assert.equal(q%3n,1n);pureSplit++;}
   }
 }
 if(p){
  const M=p*p;assert.equal(mod(t*h,p),0n);assert.equal(mod(t,p),0n);assert.equal(mod(h,p),0n);
  const scalar=red(sub(plus,F(1n)),M);assert.equal(scalar%p,0n);
  const early=mod(t/p*(inv(cp,p)-inv(c,p)),p);
  const u=mod(P-(P+V0)*inv(2n,p),p),v=mod(r-(P+V0)*inv(2n,p),p);
  const alpha=mod(2n*u*inv(u*u-v*v,p),p);
  assert.equal(mod(scalar/p,p),mod(early+(h/p)*alpha,p));
  jet++;
 }
 actual++;
}
scoreCase(1n,[1248,238,2938,4092],[3258,2536,2770,3636],29n);
scoreCase(-5n,[1074,496,2429,2815],[1280,222,749,1951],29n);
scoreCase(17n,[4032,3598,1754,4252],[728,150,6084,6806],29n);
scoreCase(2n,[2002,1568,1446,2600],[1540,194,660,2486],29n);
scoreCase(-1n,[2844,2410,2196,3254],[2354,1200,3070,3696],29n);
for(let j=0n;j<15n;j++){
 const z=15n+1459n*j;
 scoreCase(0n,[1,54,45,63],[11n,24n*z*z,4n*(6n*z**3n-1n),4n*(6n*z**3n+1n)],1459n);
}
let gauss=0,radon=0,jetFourier=0,largestNorm=0;
for(const p of [5,7,11,13,17,23,29,31,37,41,43]){
 const m=x=>((x%p)+p)%p, ch=new Int8Array(p), root=Array.from({length:p},(_,i)=>[Math.cos(2*Math.PI*i/p),Math.sin(2*Math.PI*i/p)]);
 ch.fill(-1);ch[0]=0;for(let j=1;j<p;j++)ch[j*j%p]=1;
 const It=Array.from({length:p},(_,x)=>Array.from({length:p},(_,j)=>j).find(j=>m(x*j)===1)||0);
 const pairs=[];for(let r=0;r<p;r++)for(let w=r+1;w<p;w++)pairs.push([r,w]);
 for(let it=0;it<80;it++){
  const [r,w]=pairs[(it*13+5)%pairs.length],xi=m(it*7+Math.floor(it/3)),eta=m(it*11+Math.floor(it/4));
  let re=0,im=0;
  for(let A=0;A<p;A++)for(let B=0;B<p;B++){
   const sign=ch[m(r*r-A*r+B)]*ch[m(w*w-A*w+B)], [a,b]=root[m(-xi*A-eta*B)];
   re+=sign*a/p;im+=sign*b/p;
  }
  let exp0;
  if(!eta)exp0=xi?root[m(-xi*(r+w))]:[0,0];
  else {const z=m(-xi*It[eta]), a=m((r-z)*(w-z));exp0=root[m(eta*(z*z-a))].map(x=>x*ch[a]);}
  assert(Math.hypot(re-exp0[0],im-exp0[1])<1e-9);gauss++;
 }
 for(let it=0;it<10;it++){
  const C=Array.from({length:p*p},(_,i)=>Math.sin(i*(it+.75))+Math.cos(i*1.23)*.43);
  const A=Array.from({length:p},(_,i)=>C.slice(i*p,(i+1)*p).reduce((a,b)=>a+b,0));
  const right=p*C.reduce((a,b)=>a+b*b,0)+A.reduce((a,b)=>a+b,0)**2-A.reduce((a,b)=>a+b*b,0);
  let left=0;
  for(let z=0;z<p;z++)for(let a=0;a<p;a++){
   let b=0;for(let T=0;T<p;T++)b+=C[T*p+m(a+z*T-z*z)];
   left+=b*b;
  }
  assert(Math.abs(right-left)<1e-7);radon++;
 }
 const cols=new Map(),rows=new Map();
 for(let u=1;u<p;u++)for(let v=0;v<p;v++){
  if(!m(u*u-v*v))continue;
  const k=m(2*u*It[m(u*u-v*v)]),a=u*p+k,b=v*p+k;
  cols.set(a,(cols.get(a)||0)+1);rows.set(b,(rows.get(b)||0)+1);jetFourier++;
 }
 assert(Math.max(...cols.values(),...rows.values())<=2);
 const N=pairs.length,K=new Int8Array(N*N);for(let i=0;i<N;i++){let sum=0;for(let j=0;j<N;j++){
  const [x,y]=pairs[i],[r,w]=pairs[j];const h=ch[m(x-r)]*ch[m(x-w)]*ch[m(y-r)]*ch[m(y-w)]; K[i*N+j]=h;sum+=h;
 }assert.equal(sum,(3-p)/2);}
 let x=Float64Array.from({length:N},(_,i)=>Math.sin(i*123.456)),norm;
 for(let t=0;t<13;t++){
  let Y=new Float64Array(N);for(let i=0;i<N;i++){let z=0;const off=i*N;for(let j=0;j<N;j++)z+=K[off+j]*x[j];Y[i]=z;}
  norm=Math.sqrt(Y.reduce((a,b)=>a+b*b,0));for(let i=0;i<N;i++)x[i]=Y[i]/norm;
 }
 largestNorm=Math.max(largestNorm,norm/p);assert(norm<=p+1e-7);
}

let depthBlocks=0,depthOrth=0,depthMixed=0,depthCompression=0,depthShift=0;
function vp(x,p){let v=0;while(x%p===0n){x/=p;v++;}return v}
function logUnit(x,p,L){
 const Q=p**BigInt(L),z=mod(x-1n,Q);assert.equal(z%p,0n);
 let s=0n;
 for(let i=1;i<=2*L+2;i++){
  let m=BigInt(i), v=vp(m,p),pp=p**BigInt(v);m/=pp;
  const zpow=z**BigInt(i);assert.equal(zpow%pp,0n);
  s+=(i%2?1n:-1n)*zpow/pp*inv(m,Q);
 }
 return mod(s,Q);
}
for(const p of [7n,11n,13n]){
 for(const a of [1,2,3])for(const k of [2,3]){
  const pa=p**BigInt(a),L=a+k,Q=p**BigInt(L), n=p**BigInt(k-1), shift=n/p, w0=4n;
  for(const [P0,r0] of [[1n,0n],[0n,1n],[1n,3n],[2n,3n],[2n,5n],[5n,6n]]){
   const A0=P0-r0,B0=w0-P0-r0,u=mod(P0-w0*inv(2n,p),p),v=mod(r0-w0*inv(2n,p),p);
   if(mod(A0*B0*u*v*(u*u+v*v),p)===0n)continue;
   const alpha=inv(A0,Q)-inv(B0,Q), beta=mod(-(inv(A0,p)**2n)-(inv(B0,p)**2n),p), gamma=mod(inv(A0,p)**2n-inv(B0,p)**2n,p);
   const phase=(x,l,y,m)=>{
    const A=A0+p*(x-y),B=B0-p*(x+y),d=l-m;
    const t=mod(A*(B+pa*m)*inv(B+pa*l,Q)*inv(A-pa*d,Q),Q);
    const z=mod(logUnit(t,p,L)-pa*alpha*d,Q);
    assert.equal(z%(pa*p),0n);return z/(pa*p);
   };
   depthBlocks++;
   for(let i=0n;i<12n;i++){
    const x=mod(i*17n,n),l=mod(i*i+3n,n),y=mod(i*11n+2n,n),m=mod(i*i*i+4n,n);
    const F=phase(x,l,y,m);
    assert.equal(F,phase(x+n,l,y+n,m));depthCompression++;
    const mix=F-phase(0n,0n,y,m)-phase(x,l,0n,0n)+phase(0n,0n,0n,0n);
    const expected=-beta*x*m+gamma*l*y-(a===1?l*m*inv(A0,p)**2n:0n);
    assert.equal(mod(mix-expected,p),0n);depthMixed++;
   }
   for(const [x,l,X,U] of [[0n,0n,1n,0n],[0n,0n,0n,shift],[1n,2n,1n+shift,2n+shift]]){
    const d=Math.min(x===X?Infinity:vp(x-X,p),l===U?Infinity:vp(l-U,p)), pd=p**BigInt(d);
    const A=mod(gamma*(l-U)/pd,p),B=mod(-beta*(x-X)/pd-(a===1?(l-U)/pd*inv(A0,p)**2n:0n),p);
    assert(A||B);
    const dY=A?shift/pd:0n,dM=A?0n:shift/pd;
    for(let yi=0n;yi<5n;yi++)for(let mi=0n;mi<5n;mi++){
      const y=mod(yi*11n+2n,n),m=mod(mi*7n+4n,n);
      assert.equal(mod(phase(x,l,y+dY,m+dM)-phase(X,U,y+dY,m+dM)-phase(x,l,y,m)+phase(X,U,y,m),n),mod((A||B)*shift,n));
      depthShift++;
    }
    if(p===7n&&k===2){
     const arr=new Array(Number(n)).fill(0);
     for(let y=0n;y<n;y++)for(let m=0n;m<n;m++)arr[Number(mod(phase(x,l,y,m)-phase(X,U,y,m),n))]++;
     for(let i=0n;i<n;i++)assert.equal(arr[Number(i)],arr[Number(mod(i+shift,n))]);
     depthOrth++;
    }
   }
  }
 }
}
console.log(JSON.stringify({actual,jet,gauss,radon,jetFourier,largestNorm,depthBlocks,depthOrth,depthMixed,depthCompression,depthShift,oddZero,oddPole,exactLines,threeParts,pureSplit}));
