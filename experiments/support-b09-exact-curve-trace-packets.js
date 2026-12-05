'use strict';
// Exact bookkeeping/leading-coefficient regression for the one-word receiver.
// This is not an irreducibility test. Run with node.
const check = (p, name) => { if (!p) throw new Error(name); };
const A = [...Array(2).keys()];
let packets=0, identity=0, boundary=0, simple=0;
for (const r of A) for (const q of A) for (const s of A) for (const p of A)
 if (-3*r-2*q+2*s-3*p===0) {
  check(r===0 && p===0 && q===s, "first trace"); packets++;
 }
for (const pure of A) {
 let deg=new Set();
 for (const a of A) for(const b of A) for(const c of pure ? A : [0])
 for (const p of A) for (const q of A) {
  const value=p-q-a+(pure?-b+2*c:b);
  const d=2*a+(pure?2*b+2*c:4*b)+p+q;
  if(value || !d) continue;
  deg.add(d);
  if(d===2) check(a===0 && b===0 && c===0 && p===1 && q===1,"degree two packet");
  if(d===6 || d===8) check(a===1 && b===1 && c===pure && p===q,"late packet");
  packets++;
 }
 check([...deg].sort((x,y)=>x-y).join(",")==="2,3,5,6,8","degree list");
}
const p=1009;
const mod=x=>(x%p+p)%p, inv=x=>{x=mod(x);check(x!==0,"inverse");let a=1,e=p-2;while(e){if(e&1)a=mod(a*x);x=mod(x*x);e>>=1;}return a;};
const roots=[...Array(p).keys()].filter(r=>mod(r*r*r)===1);
check(roots.length===3,"primitive roots");
function mul(a,b){let c=new Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c}
function sub(a,b){let c=new Array(Math.max(a.length,b.length));for(let i=0;i<c.length;i++)c[i]=mod((a[i]||0)-(b[i]||0));return c}
function plus(a,b){return sub(a,b.map(x=>-x))}
function pow(a,k){return k===0?[1]:mul(a,pow(a,k-1))}
function qpoly(a,b,K){return plus(plus(plus(pow(a,2),mul(a,b)),pow(b,2)),[K])}
function sw(X,Y,x,y,K){return sub(mul(sub(X,[x]),qpoly(Y,[y],K)),mul(sub(Y,[y]),qpoly(X,[x],K)))}
let seed=9147;
const rand=()=>{seed=(48271*seed)%2147483647;return (seed%1801)-900};
for(let i=0;i<2200;i++){
 const [x,y,u,v,U,V,J,K,T,Ca]=Array.from({length:10},rand);
 if(!mod(J)) continue;
 const beta=mod(-V-J), fp=mod(3*U*U+K);
 const qb=mod(U*U+U*V+V*V+K);
 if(!mod(U-V) || !mod(x-u) || !mod(u-U) || !mod(2*V+U) || !mod(qb)) continue;
 const Q=(a,b)=>mod(a*a+a*b+b*b+K);
 const f=a=>mod(a*a*a+K*a);
 const Cb=mod(beta+qb*inv(U-V)+U+Q(-beta,V)*inv(beta+V));
 let weight=0, third=0;
 const L0=mod(J*Q(x,U));
 for(const rho of roots){
   const iRho=inv(rho);
   const gamma=mod((beta+V)*(rho*(x+beta)-iRho*Cb-Ca));
   weight=mod(weight+rho*gamma);
   if(rho!==1) {
     third=mod(third+rho*L0*rho*rho*inv(3));
     const Bc=sw([0,1],[0,rho],x,y,K), Bb=sw([0,1],[0,rho],U,V,K);
     check(Bc[3]===mod(rho*(rho-1)) && Bc[3]===Bb[3],"primitive top");
     check(Bc[2]===mod((1+rho)*(y-rho*x)),"primitive second");
     check(mod(Bb[2]-Bc[2])===mod((1+rho)*(V-y+rho*(x-U))),"primitive relative");
     const yl=mod(V+rho*(u-U));
     const aa=mod(u*u+u*V+V*V+K-(u-U)*(u-U));
     const bb=mod((u-U)*(U+2*V));
     check(Q(u,yl)===mod(aa+bb*rho),"sliding line constant/basis");
     boundary+=4;
   }
 }
 check(weight===mod(3*J*Cb),"regular tail second trace");
 check(third===mod(2*L0*inv(3)),"primitive actual third trace");
 check(mod(third-T*inv(18))===mod((12*L0-T)*inv(18)),"mixed actual third trace");
 identity+=3;
 const diagonal=sw([0,1],[0,1],x,y,K);
 check(diagonal[3]===0 && diagonal[2]===mod(-2*(x-y)), "parallel leading");
 check(diagonal[1]===mod(-(x-y)*(x+y)), "parallel correction");
 const Z=mod(U-3*J*inv(2));
 check(mod(f(Z)-f(x)+3*J*inv(2)*Q(Z,U))===mod(f(U)-f(x)), "large root identity");
 const D=mod(f(U)-f(x)), split=mod(3*J*fp+2*D);
 if(split && fp && D){
   const delta=mod(2*D*fp*inv(split));
   check(mod(-2*D*(delta-fp)-3*J*fp*delta)===0,"real U switch");
   check(delta!==0 && delta!==fp,"live real U reference");
   simple++;
 }
 boundary+=3;
}
check(2+2+2+2+8+5===21 && 19+3+8+2===32,"pole ledger");
console.log(JSON.stringify({packets,identity,boundary,simple,coverDegree:21,ambientDegreeLower:32}));
