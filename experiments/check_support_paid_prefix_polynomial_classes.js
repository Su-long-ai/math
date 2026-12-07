'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p,abs=x=>x<0n?-x:x;
function order(z,p){let a=0;assert(z);while(z%p===0n){z/=p;a++;}return a;}
const F=x=>x*x*x;
function recuts([x,y,u,v]){
 const a=x,b=-y,c=-u,d=v;
 const h=(a,b)=>a*a-a*b+b*b;
 const N=(a,b,c,d)=>-(c+d)*h(a,b)-(a+b)*h(c,d);
 return[F(a)+F(b)+F(c)+F(d),N(a,b,c,d),N(a,c,b,d)];}
function literal([x,y,u,v],[X,Y,U,V]){
 const j=x-y,k=u-v,r=X-Y,s=U-V,C=F(x)-F(y)-F(X)+F(Y),D=(j-r)*(k-s),N=j*k-r*s;
 return {C,D,N,k,s,A:C*D*N*k*s,H:[C*N,D],W:[C*N*k*s,D]};}
function K(t,x,y,b){return t*t*(x-y)**2n*b*b-2n*t*(x+y)*(x*y-t*t)*b+(x*y+t*t)**2n;}
function disc(t,x,y){return (2n*t*(x+y)*(x*y-t*t))**2n-4n*t*t*(x-y)**2n*(x*y+t*t)**2n;}
function early(t,x,u,v){const B=(x*x+t*t)**2n,D=4n*t*x*(x*x-t*t);
 return (u-v)**2n*B*B-2n*(u+v)*(u*v-1n)*B*D+(u*v+1n)**2n*D*D;}

function crt(cells){let r=0n,M=1n;for(const [a,p] of cells){let v=0n;while(mod(r+M*v,p)!==a){v++;assert(v<p);}r+=M*v;M*=p;}return r;}
function cubeFloor(n){let a=0n,b=n+1n;while(b-a>1n){let m=(a+b)/2n;if(m**3n<=n)a=m;else b=m;}return a;}
const E0=[170000n,170387n,245430n,271387n],X0=172000n,a0=34500n,b0=207000n;
const target=(R,z)=>[X0*R**3n,b0*z**3n-a0*R**3n,b0*R*z*z,b0*z**3n+a0*R**3n];
assert.equal(344n**3n+2n*69n**3n,340n**3n+2n*101n**3n);
const earlyG=F(E0[0])-F(E0[1]),earlyH=F(E0[2])-F(E0[3]),B=F(X0)-earlyG, j0=E0[0]-E0[1];
const Cj=F(X0-j0)-B;
assert.equal(Cj,795022614000n);assert.equal(earlyH-Cj,-5204999612764603n);
assert.equal(B,5122077340150603n);assert.equal(F(a0)+B,5163140965150603n);
assert.equal(cubeFloor(B),172378n);assert.equal(cubeFloor(F(a0)+B),172837n);
assert(172378n**3n<B&&172837n**3n<F(a0)+B);
const pe=recuts(E0),pf=recuts(target(1n,1n)),t0=5170575250000000n;
assert.equal(pe[0],t0);assert.equal(pf[0],t0);
assert.equal(pe[1],-2178008013513360n);assert.equal(pe[2],-1983461618242990n);
assert.equal(pf[1],-2995272750000000n);assert.equal(pf[2],-2913749250000000n);
assert(disc(t0,pe[1],pf[1])*disc(t0,pe[2],pf[2]));
assert(recuts(target(1n,0n))[1]!==pf[1]);
const ps=[73n,109n],Q=ps[0]*ps[1],D=Q*Q,R=1000000n*D+1n;
const E=E0.map(x=>x*R**3n),e=recuts(E),t=e[0];
const physical=Array.from({length:40},(_,i)=>target(R,R+BigInt(i+1)*D)),tv=physical.map(recuts);
const liters=physical.map(Ft=>literal(E,Ft));
assert.equal(t,t0*R**9n);
const ordRow=([x,y,u,v])=>x-y-u+v;
assert.equal(ordRow(E),25570n*R**3n);
for(let i=0;i<physical.length;i++){
 const v=physical[i], [x,y,u,w]=E,[X,Y,U,V]=v,j=x-y,k=u-w,r=X-Y,s=U-V;
 assert.equal(X,X0*R**3n);assert.equal(tv[i][0],t);
 assert.equal(new Set([...E,...v]).size,8);
 for(const h of [...E,...v])assert(170000n*R**3n<=h&&h<=272000n*R**3n);
 assert(ordRow(E)!==ordRow(v));
 assert(j*(x+y)**2n-r*(X+Y)**2n);assert(k*(u+w)**2n-s*(U+V)**2n);
 assert(liters[i].A);
 if(i)for(let j=0;j<4;j++)assert.equal(mod(v[j]-physical[0][j],D),0n);
 for(const p of ps)assert(mod(liters[i].A,p));
}
let lifts=[[],[],[]];
for(const p of ps){
 const rr=[[],[]];
 for(const v of tv)for(let i=0;i<3;i++)assert.equal(mod(v[i]-tv[0][i],p*p),0n);
 for(const [s,x,y] of [e,tv[0]]){
  const g=x-y,L=2n*s-x-y;assert(mod(s*x*y*(x*x-s*s)*(y*y-s*s)*g*(L*L-25n*g*g),p));
 }
 for(let i=1;i<=2;i++){
  for(let b=0n;b<p;b++)if(mod(K(t,e[i],tv[0][i],b),p)===0n)rr[i-1].push(b);
  assert.equal(rr[i-1].length,2);
 }
 for(const [index,i,res] of [[0,1,rr[0][0]],[1,1,rr[0][1]],[2,2,rr[1][0]]]){
  let off=0n;while(mod(K(t,e[i],tv[0][i],res+p*off),p*p)===0n)off++;
  assert(off<p);lifts[index].push([res+p*off,p*p]);
 }
 for(const v of physical){
  const a=[...E,...v].map(x=>mod(x,p)).map(y=>y+y<p?y:p-y);
  assert(!a.includes(0n));assert.equal(new Set(a).size,8);
 }
}
let [T1,T2,T3]=lifts.map(crt);let h=false;
for(let i=0n;i<=4n&&!h;i++)for(let j=0n;j<=4n&&!h;j++)if(early(t,e[1],T1+i*D,T2+j*D)!==0n){
 T1+=i*D;T2+=j*D;h=true;
}
assert(h);
let simple=0,incidences=0;
for(const p of ps){
 assert(mod(T1-T2,p));assert.equal(mod(early(t,e[1],T1,T2),p),0n);
 for(const v of tv){
  assert(early(t,v[1],T1,T2));assert.equal(mod(early(t,v[1],T1,T2),p),0n);incidences++;
  for(const [i,T] of [[1,T1],[1,T2],[2,T3]]){assert.equal(order(K(t,e[i],v[i],T),p),1);simple++;}
 }
}
function prime(p){for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return true;}
function pow(a,k,p){let r=1n;a=mod(a,p);while(k){if(k%2n)r=r*a%p;a=a*a%p;k/=2n;}return r;}
const witnesses={};
for(const L of [2n,3n,5n,7n]){
 const P=[];for(let p=3n;p<1600n;p++)if((p-1n)%L===0n&&prime(p))P.push(p);
 function sig(a){return P.map(p=>{const v=order(a,p);return [BigInt(v)%L,pow(a/p**BigInt(v),(p-1n)/L,p)].join(':');}).join(',');}
 const cs=new Set(liters.map(f=>sig(f.A))).size;
 assert.equal(cs,40);witnesses[String(L)]=cs;
}
console.log({Q:String(Q),depth:2,R:String(R),targets:tv.length,calibrations:[T1,T2,T3].map(String),simple,incidences,witnesses});
