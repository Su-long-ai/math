// Standalone Node. Finite arithmetic regression for the two-way original
// projective ghost receiver, not a proof of a uniform geometric bound.
const mod=(x,p)=>(x%p+p)%p,ok=(x,s)=>{if(!x)throw Error(s);};
function pow(x,e,p){
 if(e<0)return pow(pow(mod(x,p),p-2,p),-e,p);
 let a=1;x=mod(x,p);while(e){if(e%2)a=a*x%p;x=x*x%p;e=Math.floor(e/2);}return a;
}
function norm(x,y,p){return mod(x*x-x*y+y*y,p);}
function score(f,R){return f(R[0])-f(R[1])-f(R[2])+f(R[3]);}
function good(R,p,f,G,L){
 const [a,y,A,Y]=R,j=mod(a-y,p),r=mod(A-Y,p),T0=mod(f(a)-f(A),p),T1=mod(f(y)-f(Y),p);
 return !!(mod(G*L*(G-L)*j*r*(j-r)*(j+r),p)&&
       mod(pow(G,6,p)-pow(L,6,p),p)&&mod(pow(j*G,6,p)-pow(r*L,6,p),p)&&mod(pow(j,6,p)-pow(r,6,p),p)&&
       norm(Y-y,A-a,p)&&norm(T0,-T1,p)&&norm(y+A,a+Y,p)&&
       new Set(R.flatMap(x=>[mod(x,p),mod(-x,p)])).size===8&&R.every(x=>mod(f(x),p)));
}
function eh(R,S,p,f,G,L){
 const [a,y,A,Y]=R,[b,v,Z,V]=S, j=a-y,r=A-Y,k=b-v,s=Z-V;
 const DD=mod((a-b-A+Z)*(y-v-Y+V),p),C=mod(G-L,p);
 const I=[C,j-r,k,s,k-s,j*k-r*s].reduce((z,w)=>mod(z*mod(w,p),p),1);
 if(!DD||!I||!R.every(x=>mod(f(x),p))||!S.every(x=>mod(f(x),p)))return null;
 const TN=mod(f(a)-f(A)-f(b)+f(Z),p)*mod((b-a)*(v-y)-(Z-A)*(V-Y),p);
 return {h:mod(TN*pow(DD,p-2,p),p),I,j,r,k,s};
}
function gam(S,p,f,G,L){
 const sc=S.map(x=>mod(f(x),p)), inv=pow(sc[3],p-2,p),g=sc.slice(0,3).map(s=>mod(s*inv,p));
 const v=mod(G*pow(mod(g[0]-g[1],p),p-2,p),p);
 ok(v===sc[3]&&mod(v*(g[2]-1),p)===L&&g.every((x,i)=>mod(x*v,p)===sc[i]),"projective true-score reconstruction");
 return g;
}
let charts=0,pairedLifts=0,queries=0,maxF=0,maxR=0,physical=0;
const patterns=[];
for(const a of [-1,0,1])for(const b of [-1,0,1])for(const c of [-1,0,1])patterns.push([a,b,c]);
for(const p of [17,19,23,29,31,37,43,53])for(const k of [0,1]){
 const a=1,d=2,f=x=>mod(x**3+k*x,p);
 const list=n=>{const arr=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(f(x)-f(y),p)===n)arr.push([x,y]);return arr};
 const S=[];for(const T of list(a))for(const U of list(d))S.push([...T,...U]);
 const R=S.filter(r=>good(r,p,f,a,d)).slice(0,15);
 for(const v of R){
  const out=[];for(const w of S){
    const F=eh(v,w,p,f,a,d),B=eh(w,v,p,f,a,d);if(!F||!B)continue;
    ok(mod(F.h+B.h,p)===0&&mod(F.I*F.j*F.r-B.I*F.k*F.s,p)===0,"wrong literal transposed factor");
    const gamma=gam(w,p,f,a,d);
    out.push({F,B,gamma});pairedLifts++;
  }
  for(const d0 of [-2,-1,1,2])for(const e of patterns){
   const u=new Map(),w=new Map();
   for(const {F,B,gamma} of out){
    const t=e.reduce((a,x,i)=>mod(a*pow(gamma[i],x,p),p),1);
    const J=F.h*p+mod(pow(F.I,d0,p)*t,p),K=B.h*p+mod(pow(B.I,d0,p)*t,p);
    u.set(J,1+(u.get(J)||0));w.set(K,1+(w.get(K)||0));
   }
   maxF=Math.max(maxF,...u.values(),0);maxR=Math.max(maxR,...w.values(),0);queries++;
  }
  charts++;
 }
}
for(const [p,kap,E,F] of [[167,0,[46,8,48,24],[150,128,131,99]],
              [181,0,[12,10,3,5],[14,13,4,7]], [113,0,[75,43,73,36],[86,1,89,41]],
              [103,-1,[39,68,27,65],[6,4,7,2]]]){
 const f=x=>x**3+kap*x, G=mod(f(E[0])-f(E[1]),p),L=mod(f(E[2])-f(E[3]),p);
 ok(score(f,E)===score(f,F)&&mod(f(E[0])-f(E[1])-f(F[0])+f(F[1]),p)===0,"not genuine native fixture");
 const Z=new Set([...E,...F].flatMap(x=>[mod(x,p),mod(-x,p)]));
 ok(Z.size===16&&!Z.has(0),"physical signed alias");
 if(!good(E,p,f,G,L)||!good(F,p,f,G,L))continue;
 const V=eh(E,F,p,f,G,L),W=eh(F,E,p,f,G,L);
 ok(V&&W&&mod(V.I*V.r*V.j-W.I*V.k*V.s,p)===0,"real twisted inverse fixture");
 gam(E,p,f,G,L);gam(F,p,f,G,L);physical++;
}
ok(charts&&pairedLifts&&physical,"no true fixture passed the prospective unary flags");
console.log(JSON.stringify({charts,pairedLifts,queries,maxF,maxR,physical}));
