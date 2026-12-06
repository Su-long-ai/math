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

const Lp=P=>P[0]+P[1], Jp=P=>P[0]-P[1], Nc=([a,b])=>a*a-a*b+b*b;
const fp=(P,k)=>Lp(P)*(Nc(P)+k);
const qpow=(x,q)=>{if(!x)return Infinity;return vp(x,q)};
const iprime=q=>{if(q<2n)return false;for(let i=2n;i*i<=q;i++)if(q%i===0n)return false;return true};
function trial(P,B,k){
 const H=Lp(P)-Lp(B),J=Jp(P)-Jp(B),hn=fp(P,k)-fp(B,k), h0=hn-k*H;
 if(!H||!hn)return null;
 const A=H*H+3n*J*J, ui=H*Jp(B)-J*Lp(B), c=F(ui,A);
 if(ui===0n)return null;
 const a=F(H*Lp(B)+3n*J*Jp(B),A);
 const lambda=sub(neg(div(F(Lp(B)),F(H))),F(Nc(P)-Nc(B),A/4n));
 const R=B.map((x,i)=>add(F(x),sc(lambda,P[i]-x)));
 const LR=add(R[0],R[1]), JR=sub(R[0],R[1]);
 const r=div(add(sc(LR,H),sc(JR,3n*J)),F(A)); 
 assert(eq(c,div(sub(sc(JR,H),sc(LR,J)),F(A))),"same actual imaginary angle at endpoint and actual R");
 assert(eq(r,sub(add(sc(a,-2n),mul(c,F(3n*J,H))),F(1n))),"actual r from secant");
 const m=div(r,c);
 assert(eq(m,sub(F(3n*J,H),div(add(sc(a,2n),F(1n)),c))),"literal H poles from exact m");
 const K=sub(sub(sc(add(sq(m),F(4n)),H*H),sc(m,2n*H*J)),F(3n*J*J));
 assert(eq(F(16n*h0*H*A),add(F(H*H*A*A),sc(K,3n*ui*ui))),"verified exact h angular identity");
 const Q=add(F((2n*Lp(P))*H*H+3n*Jp(P)*H*J+3n*Lp(P)*J*J),sc(m,Jp(P)*H*H-Lp(P)*H*J));
 assert(eq(F(H*A),Q),"fixed physical endpoint binary identity");
 const s=sub(F(1n),r);
 const d= sc(c,3n), ba=sub(s,sc(c,3n)), aa=add(s,sc(c,2n));
 const de=sub(sc(mul(aa,d),4n),sq(ba));
 assert(!eq(de,F(0n)),"rational anchored conic nondegenerate");
 const x=P[0];
 const X=sub(sc(de,H),sc(d,8n*x));
 const Y=add(sc(d,2n*J),sc(ba,H));
 assert(eq(add(sq(X),mul(de,sq(Y))),sc(sq(d),64n*x*x)),"anchored Pell identity");
 const G=gcd(H,J), W0=A/(G*G), Hp=H/G;
 for(let q=5n;q<=97n;++q)if(iprime(q)){
  if(H%q===0n&&hn%q!==0n)assert(val(m,q)===-vp(H,q),"all true H prime powers outside 6h occur in denominator");
  if(W0%q===0n&&h0&&h0%q!==0n&&G%q!==0n&&m[1]%q!==0n&&K[0]%q!==0n)
   assert(vp(W0,q)%2===0,"primitive norm parity off known resultant");
 }
 return {m,c,K,H,J,h0,r};
}
let cnt=0, marked=0;
const rows=[[[4n,134n],[102n,107n],0n,71n],[[2n,160n],[120n,131n],0n,89n],
 [[2n,38n],[1n,56n],7n,17n],[[1n,66n],[2n,43n],0n,11n],
 [[34n,62n],[9n,41n],0n,23n],[[1n,66n],[34n,62n],0n,29n]];
for(const [P,B,k,q] of rows){
 const z=trial(P,B,k);assert(z&&z.K[0]&&z.h0&&z.h0%q!==0n,"actual own unit-chart");
 const e=vp(z.H,q), C=add(sq(z.m),F(3n));
 assert(e>0&&val(z.c,q)===0&&val(z.m,q)===-e&&val(C,q)===-2*e,"actual C cubic class ramifies at own inert q");
 console.log("actual angular class witness",q.toString(),"m",z.m.map(String).join("/"),"h0",z.h0.toString());
 marked++;
}
let general=0;
for(let x=1n;x<=12n;x++)for(let y=x+1n;y<=12n;y++)for(let X=1n;X<=12n;X++)for(let Y=X+1n;Y<=12n;Y++){
 const k=(x+Y)%2n===0n?0n:7n;
 if(trial([x,y],[X,Y],k)){cnt++;if(k!==0n)general++}
}
console.log("native fixtures",marked,"literal checked angular transitions",cnt,"nonpure",general);
