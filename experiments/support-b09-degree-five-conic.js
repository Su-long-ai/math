// Exact coefficient tests of the two nondegenerate degree-five tangent residuals.
const Z=[0n,0n],one=[1n,0n],w=[0n,1n],w2=[-1n,-1n],z=x=>[BigInt(x),0n];
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],eq=([a,b],[c,d])=>a===c&&b===d;
const p=(...x)=>new Map(x),pv=x=>p([0,z(x)]),get=(A,k)=>A.get(k)||Z;
const pa=(A,B)=>{const C=new Map(A);for(const [i,b] of B)C.set(i,add(get(A,i),b));return C;};
const pn=A=>p(...[...A].map(([i,a])=>[i,neg(a)]));
const ps=(A,B)=>pa(A,pn(B));
const pm=(A,B)=>{let C=p();for(const[i,a]of A)for(const[j,b]of B)C.set(i+j,add(get(C,i+j),mul(a,b)));return C;};
const sc=(A,c)=>pm(A,pv(c)),sh=(A,j)=>pm(A,p([j,one]));
const check=(q,m)=>{if(!q)throw Error(m)};
function F(x,T,L,kind,X,Y) {
 const S=ps(X,Y),W=pa(X,Y),S2=pm(S,S),Q=pa(ps(S2,S),pv(1));
 let e1,e2,e3,K3,P1,P2,P3;
 if(kind===0) {
  e1=-2n*x;e2=-2n*x*x;e3=-2n*T/3n-2n*x**3n;K3=2n*T/3n-2n*x**3n;
  P1=sc(ps(S,pv(1)),2n*x);P2=sc(S,2n*x*x);
  P3=pa(pa(sc(S2,-e3),sc(ps(sc(S,2),sc(S2,4)),T/3n)),pa(pv(2n*x**3n),sc(Q,K3)));
 } else {
  e1=x;e2=x*x;e3=-2n*x**3n-2n*T/3n-L;K3=2n*T/3n-2n*L;
  P1=sc(S2,-x);P2=sc(S2,x*x);
  P3=pa(pa(sc(S2,-e3-2n*x**3n),sc(ps(sc(S,2),sc(S2,4)),T/3n)),sc(Q,K3));
 }
 const D=pa(pv(1),pm(p([0,z(-2)],[1,z(e1)],[2,z(e2)],[3,z(e3)]),S));
 const P=pa(pa(ps(S,pv(2)),sh(P1,1)),pa(sh(P2,2),sh(P3,3)));
 return ps(pm(D,W),P);
}
let primitive=0,real=0,pure=0;
for(let x=-12n;x<=12n;x+=3n)if(x) for(let beta=-12n;beta<=12n;beta+=3n)for(let t0=-4n;t0<=4n;t0++)if(t0){
 const T=6n*t0,k=-(x*x+x*beta+beta*beta);
 for(const [r,r2]of [[w,w2],[w2,w]]){
  const tau=mul(z(k/3n),add(r,neg(r2))),nu=mul(z(-T/3n),r),chi=mul(z(k*k/9n),add(mul(z(2),r2),one));
  const y=p([0,r],[2,tau],[3,nu],[4,chi]),u=p([1,z(beta)]);
  const f=F(x,T,0n,0,u,y);
  for(let j=0;j<=3;j++)check(eq(get(f,j),Z),"nonpure primitive coefficients");
  // P4/e4 are deliberately unset; remaining t^4 coefficient may depend on r but not on beta vs its conjugate.
  const other=-x-beta;
  check(eq(get(f,4),get(F(x,T,0n,0,p([1,z(other)]),y),4)),"fourth primitive reduction is constant on both Q roots");
  primitive++;
 }
 const a=p([0,z(-1)],[3,z(T/3n)]),b=p([1,z(-x)],[3,z(-T/6n)]);
 check(eq(get(F(x,T,0n,0,a,b),3),z(-T/3n)),"nonpure actual real tail obstruction");
 real++;
 for(let L=-3n;L<=3n;L++){
  for(const [r,r2]of [[w,w2],[w2,w]]){
   const a=p([1,z(x)],[3,mul(z(L),r2)]),ap=p([1,mul(z(x),r2)]),b=p([0,r],[3,mul(z(-T/3n),r)]);
   const q=F(x,T,L,1,a,b),q2=F(x,T,L,1,ap,b);
   for(let j=0;j<=3;j++)check(eq(get(q,j),Z)&&eq(get(q2,j),Z),"two pure primitive branches survive first jets");
   check(eq(get(q,4),get(q2,4)),"pure fourth coefficient cancels after actual X correction");
   pure++;
  }
  check(eq(get(F(x,T,L,1,a,b),3),z(-T/3n+4n*L)),"pure real tail obstruction");
 }
}
console.log(JSON.stringify({primitive,real,pure}));
