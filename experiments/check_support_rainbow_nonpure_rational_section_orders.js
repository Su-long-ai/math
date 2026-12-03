"use strict";
const W=[[202,1019,1021,2],[217,1169,1171,17],[233,1329,1331,33],[779,6789,6791,579]].map(a=>a.map(BigInt));
const ES=[[0,1],[2,1],[2,3],[0,3]],vq=[1093n,3691n,877n,1229n],K=-1n;
const mod=(x,p)=>(x%p+p)%p;
function pow(x,j,p){let z=1n;for(x=mod(x,p);j;j>>=1n,x=x*x%p)if(j&1n)z=z*x%p;return z;}
function divis(n){const L=[];for(let x=2n;x*x<=n;x++)if(n%x===0n){L.push(x);while(n%x===0n)n/=x;}if(n>1n)L.push(n);return L;}
function data(q,S,A,C,s,k,needOrder){
 const m=x=>mod(x,q),inv=x=>{if(!m(x))throw Error("zero inverse");return pow(x,q-2n,q);};
 if(!m(s)||!m(C)||!m(S)||!m(S-s))throw Error("unsuitable source/target sum");
 const L=m(S-s),U=m(A-m(m(s*s-2n*k+2n*C*inv(s))*inv(3n))),
      lam=m((L*L+2n*k)**2n+3n*U*U),a2=m(24n*k),a4=m(36n*lam);
 if(!lam||!m(lam-4n*k*k))return null;
 const X=m(9n*U*U*inv(L*L)),Z=m(-9n*U*m(2n*L**4n+4n*k*L*L+3n*U*U)*inv(L**3n));
 if(m(Z*Z-X*X*X-a2*X*X-a4*X))throw Error("rational section not on actual reduced Jacobian");
 function add(P,Q){
  if(!P)return Q;if(!Q)return P;
  const [x,y]=P,[u,v]=Q;if(x===u&&!m(y+v))return null;
  const t=x===u?m((3n*x*x+2n*a2*x+a4)*inv(2n*y)):m((v-y)*inv(u-x));
  const z=m(t*t-a2-x-u);return [z,m(t*(x-z)-y)];
 }
 const squareRoot=(()=>{for(let y=1n;y<q;y++)if(m(y*y+3n)===0n)return y;return null;})();
 if(squareRoot!==null){
  const x0=m(-6n*L*L-12n*k+6n*squareRoot*U),y0=m(2n*squareRoot*L*x0);
  if(!x0||m(y0*y0-x0*x0*x0-a2*x0*x0-a4*x0))throw Error("geometric half-point not on original model");
  const twice=add([x0,y0],[x0,y0]);
  if(!twice||twice[0]!==X||twice[1]!==Z)throw Error("explicit doubled section mismatch");
 }
 if(!needOrder)return {L,U,lam,X,Z};
 let size=1n;
 for(let x=0n;x<q;x++){const f=m(x*(x*x+a2*x+a4));size+=!f?1n:pow(f,(q-1n)/2n,q)===1n?2n:0n;}
 let d=size;
 function mul(j){let P=[X,Z],Q=null;for(;j;j>>=1n,P=add(P,P))if(j&1n)Q=add(P,Q);return Q;}
 if(mul(size))throw Error("group order wrong");
 for(const g of divis(size))while(d%g===0n&&!mul(d/g))d/=g;
 return {q,S:m(S),s:m(s),order:d,size};
}
const f=x=>x*x*x-x;
const order=ES.map(([i,j],e)=>[0,2].map(off=>{
 const [x,u]=W[i].slice(off,off+2),[a,b]=W[j].slice(off,off+2),q=vq[e],C=f(x)+f(u);
 if(mod(C-f(a)-f(b),q))throw Error("lost actual q level");
 const R=data(q,x+u,x*x+u*u,C,a+b,K,true);
 if(!R||R.order<=8n)throw Error("expected genuine substantial point order");
 return R;
}));
let U0;
outer:for(let x=1n;x<12n;x++)for(let u=x+1n;u<15n;u++)for(let s=1n;s<101n;s++){
 const q=101n,C=f(x)+f(u),S=x+u, A=x*x+u*u;
 if(!mod(C,q)||S===s||mod(s*s+S*s-2n*C*pow(S,99n,q),q))continue;
 const z=data(q,S,A,C,s,K,false);
 if(!z)continue;
 if(z.X!==0n||z.Z!==0n||z.U!==0n)throw Error("specialization to fixed 2-torsion");
 U0={x,u,s,q,z};break outer;
}
if(!U0)throw Error("need smooth specialization witness");
console.log(JSON.stringify({order,U0},(_,x)=>typeof x==="bigint"?String(x):x));
