"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
function F(a,b=1n){assert(b!==0n,"zero denom");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const sc=(a,b)=>mul(a,F(b));
const sq=a=>mul(a,a), cb=a=>mul(sq(a),a);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const mod=(x,q)=>(x%q+q)%q;
const vp=(x,p)=>{assert(x!==0n,"zero valuation");let i=0;while(x%p===0n){++i;x/=p}return i};
const val=(x,p)=>vp(x[0],p)-vp(x[1],p);

function ang(P,B,p){
 const [x,v]=P,[y,u]=B,L=x+v,L0=y+u,J=x-v,J0=y-u,H=mod(L-L0,p),D=mod(J-J0,p);
 const A=mod(H*H+3n*D*D,p),C=mod(H*J0-D*L0,p);
 const a0=mod(H*L0+3n*D*J0,p);
 return mod(3n*D*inv(H,p)-(2n*a0+A)*inv(C,p),p);
}
const pow=(x,e,p)=>{let a=1n;for(x=mod(x,p);e;e>>=1n,x=x*x%p)if(e&1n)a=a*x%p;return a};
function inv(x,p){assert(mod(x,p)!==0n,"unit denominator");return pow(x,p-2n,p)}
function arm(P,B){
 const [x,v]=P,[y,u]=B,g=x-y,d=u-v,H=x*x+x*y+y*y,K=u*u+u*v+v*v;
 return {s:g*H-d*K,N:d*H-g*K,H:x+v-y-u,delta:x*x-x*v+v*v-y*y+y*u-u*u};
}
const a0=[30n,142n],a1=[52n,73n],z=151n;
const [v,X,Y]=[23n,12n,103n],t=F(289n,13103n), dv=div(add(F(X*X),sc(t,Y*Y)),F(v*v));
const Q=sub(sub(sc(sq(dv),v),F(X)),sc(sq(t),Y));
const R=sub(sub(cb(dv),F(1n)),cb(t)),lam=div(sc(Q,-3n),R);
const v2=add(F(v),mul(lam,dv)), X2=add(F(X),lam),Y2=add(F(Y),mul(lam,t));
const D0=211534674324187738607n;
assert([v2,X2,Y2].every(a=>a[1]===D0),"common denominator actual tangent target");
assert(eq(sub(sub(cb(v2),cb(X2)),cb(Y2)),F(v**3n-X**3n-Y**3n)),"actual exact tangent cubic");
const E0=a0.map(x=>x*D0), E1=a1.map(x=>x*D0),F0=[v*D0,z*D0],F1=[X*D0,Y*D0],G0=[v2[0],z*D0],G1=[X2[0],Y2[0]], source=arm(E0,E1);
assert(arm(F0,F1).s===source.s&&arm(G0,G1).s===source.s&&F0[1]===G0[1],"same five actual integer roots and common s");
for(const [B,C] of [[F0,F1],[G0,G1]]){
 const all=[...E0,...E1,...B,...C],s=source.s,U=arm(B,C);
 assert(new Set(all).size===8&&all.every(a=>a>0n),"actual positive physical octet");
 for(const q of [47n,59n,67n])assert(new Set(all.flatMap(x=>[mod(x,q),mod(-x,q)])).size===16,"actually signed clean at each mark");
 assert(source.H%47n===0n&&U.delta%47n===0n&&s%47n!==0n,"actual own arm mark plus switched norm");
 assert(U.H%59n===0n&&source.delta%59n===0n&&s%59n!==0n,"actual opposing own mark plus switched norm");
 assert(ang(B,C,67n)===6n,"same exact angular residue at split prime");
}
assert(ang(E0,E1,67n)===11n,"early full four integer roots determine same real angular source mod p");
function ecAdd(P,Q,b,p){
 if(!P)return Q;if(!Q)return P;
 const [x,y]=P,[X,Y]=Q;
 if(x===X&&mod(y+Y,p)===0n)return null;
 const w=x===X?mod(3n*x*x*inv(2n*y,p),p):mod((Y-y)*inv(X-x,p),p);
 const a=mod(w*w-x-X,p),d=mod(w*(x-a)-y,p);
 assert(mod(d*d-a**3n-b,p)===0n,"finite elliptic arithmetic");
 return [a,d];
}
for(const [p,order] of [[67n,57],[73n,19]]){
 const m=ang(E0,E1,p),a=mod(m*m+3n,p),P=[a,mod(a*m,p)],b=mod(-3n*a*a,p);
 let Q=null,P10;
 for(let j=1;j<=order;j++){Q=ecAdd(Q,P,b,p);if(j===10)P10=Q;if(j<order)assert(Q,"exact first order not smaller");}
 assert(Q===null,"actual early rational point exact finite order (two primes exclude torsion)");
 if(p===67n){
  const T=ecAdd(P10,[0n,mod(8n*a,p)],b,p);
  assert(T[0]===25n&&T[1]===7n&&mod(T[1]*inv(a,p),p)===6n,"same genuine early [10]P1+T branch");
  const roots=[];let R=null;
  for(let k=1;k<=10;k++){
   R=ecAdd(R,P,b,p);
   if(![2,5,10].includes(k))continue;
   for(const j of [8n,-8n]){
    const Q=ecAdd(R,[0n,mod(a*j,p)],b,p);assert(Q&&Q[0],"good source branch neither infinity nor torsion zero");
    roots.push(mod(Q[1]*inv(a,p),p));
   }
  }
  assert(new Set(roots).size===6&&roots.includes(6n),"good angular sextic p (group 2,5,10)");
 }
}
function Ac(B,C){
 const s=source.s,x=source.N,y=arm(B,C).N;
 assert([x,y,x-s,x+s,y-s,y+s,x-y,s].every(t=>mod(t,67n)!==0n),"live true Abel trace at actual angular split prime");
 return [0n,1n,-1n].map(c=>mod(2n*(x+y)*(x*y-s*s)-c*s*(x-y)**2n,67n));
}
assert(Ac(F0,F1).join(",")==="42,8,9"&&Ac(G0,G1).join(",")==="24,25,23","both actual A_c triples differ at their common split angular contact");
console.log("same original fifth root, genuine 47/59 own marks, common position [10]P1+T mod 67, A residues",Ac(F0,F1).join(","),Ac(G0,G1).join(","));
