"use strict";
const A=(b,m)=>{if(!b)throw Error(m);}, abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function rat(a,b=1n){A(b!==0n,"zero denominator");const g=(b<0n?-1n:1n)*gcd(a,b);return [a/g,b/g];}
const plus=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],minus=(a,b)=>plus(a,neg(b)),
      times=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),over=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),
      pow=(a,k)=>rat(a[0]**k,a[1]**k),eq=(a,b)=>a[0]*b[1]===b[0]*a[1],int=a=>rat(BigInt(a)),key=a=>a.join("/");
const sout=(a,b)=>a+b,kap=-1n,f=x=>x**3n+kap*x,score=(R,o)=>f(R[o])+f(R[o+1]);
function tags(R,S,off){
 const x=R[off],u=R[off+1],a=S[off],b=S[off+1],L=x+u-a-b,U=x*x+u*u-a*a-b*b,m=(L*L+2n*kap)**2n+3n*U*U;
 const y=minus(int(3),rat(16n*kap*kap,m)),j=over(times(int(256),pow(y,3n)),plus(y,int(1)));
 A(eq(j,rat(64n*(3n*m-16n*kap*kap)**3n,m*m*(m-4n*kap*kap))),"original Jacobian j");
 return {m,y,j,L,U};
}
const rr=[
 [168n,174n,10n,182n],[166n,160n,32n,167n],
 [162n,172n,8n,175n],[3n,159n,7n,34n]
];
const T=3979938n,p=39019n,edges=[[0,2],[1,2],[1,3],[0,3]],q=[71n,131n,7829n,66553n];
const mod=(x,p)=>(x%p+p)%p;
const privacy=(L,p)=>new Set(L.map(v=>mod(v*v,p))).size===L.length&&new Set(L.map(v=>mod(f(v)**2n,p))).size===L.length;
function live(R,S,p){
 const E=(x,y)=>x*x+x*y+y*y+kap;
 function port(x,y,a,b){
  const j=x-y,g=a-b,r=a-x,s=b-y,G=f(x)-f(y),D=f(a)-f(b);
  return [j,g,j-g,r,s,G,D,G-D,f(a)-f(x),f(b)-f(y),j*j*E(a,b)-G*g,r*E(b,y)-s*E(a,x)].every(v=>mod(v,p));
 }
 const [x,u,y,v]=R,[a,w,b,z]=S;
 return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
A(new Set(rr.flat()).size===16&&rr.every(r=>score(r,0)-score(r,2)===T)&&T%p===0n&&privacy(rr.flat(),p),"sixteen real private fixed-t roots");
let qLive=0,pLive=0;
for(let e=0;e<4;e++){
 const [i,j]=edges[e],R=rr[i],S=rr[j],h=score(R,0)-score(S,0);
 A(h!==0n&&h===score(R,2)-score(S,2)&&h%q[e]===0n&&T%q[e]!==0n&&h%p!==0n&&privacy(R.concat(S),q[e]),"real transverse divisors");
 if(live(R,S,q[e]))qLive++;if(live(R,S,p))pLive++;
}
A(qLive===4&&pLive===4,"native first and switched ports on all true marked edges");
const jj=rr.map((R,r)=>rr.map((S,s)=>r===s?null:[tags(R,S,0),tags(R,S,2)]));
A(eq(jj[0][2][0].j,jj[1][2][0].j),"actual adjacent upper edge equality");
const values=jj.flat().filter(Boolean).flat();let arithmetic=0,ratioIdentity=0;
for(const X of values)for(const Y of values){
 const R=over(X.j,Y.j),P=times(X.j,Y.j),u=over(X.y,Y.y),z=times(X.y,Y.y),Ku=int(16n*kap*kap);
 const b=over(int(256n**2n),P),
       S=minus(minus(times(b,pow(z,3n)),z),int(1)),
       prod=over(pow(Ku,2n),minus(plus(int(12),times(int(4),z)),times(times(int(3),b),pow(z,3n))));
 A(eq(S,plus(X.y,Y.y))&&eq(prod,int(X.m*Y.m)),"integer product inverse");
 if(!eq(R,int(1))){
  const c=minus(times(times(int(3),R),u),times(int(4),pow(u,3n))),
        N=times(times(Ku,u),minus(R,pow(u,2n))),
        reconstructed=over(N,plus(c,R));
  A(eq(reconstructed,int(Y.m)),"integer ratio inverse");arithmetic++;
 }else {ratioIdentity++;if(!eq(X.y,Y.y))A(Y.m<4n*kap*kap,"identity ratio exceptional finite branch");}
}
const coeff=(f,r,c)=>r===c?0n:BigInt(((f+3)*(r+3)+(f+7)*(c+19)+(r+1)*(c+2))%31+1)*((r+f)%2?-1n:1n);
function rw(i,r){return rr.map((_,c)=>coeff(i,r,c)**2n).reduce(sout,0n);}
function cw(i,c){return rr.map((_,r)=>coeff(i,r,c)**2n).reduce(sout,0n);}
function checkBound(V,L,R,J,m){A(V*V<=BigInt(J*J)*L*R,m);}
const sumRow=(i,j)=>rr.map((_,r)=>rw(i,r)*rw(j,r)).reduce(sout,0n),sumCol=(i,j)=>rr.map((_,c)=>cw(i,c)*cw(j,c)).reduce(sout,0n);
let tests=[];
for(let pattern=0;pattern<16;pattern++){
 const lab=(i,r,c)=>jj[r][c][(pattern>>i)&1].j;
 const buckets=new Map(),pools=Array.from({length:4},()=>[]);
 for(let i=0;i<4;i++)for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(r!==c)pools[i].push([r,c,key(lab(i,r,c))]);
 let deg=1;
 for(const L of pools)for(const [r,c,z] of L){deg=Math.max(deg,L.filter(v=>v[0]===r&&v[2]===z).length,L.filter(v=>v[1]===c&&v[2]===z).length);}
 const op=(product,a,b)=>product?times(a,b):over(a,b);
 for(let product=0;product<2;product++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)for(let r=0;r<4;r++)if(r!==c&&r!==d){
  for(const [i,k] of [[0,3],[1,2]]){
   const z=op(product,lab(i,r,c),lab(k,r,d));if(!product&&eq(z,int(1)))continue;
   const id=[product,c,d,i,key(z)].join(",");buckets.set(id,(buckets.get(id)||0)+1);
  }
 }
 const bdeg=Math.max(deg,...buckets.values());
 let a=0n,o=0n,h=0n,e=0n,b=0n,sign=0n;
 for(let r=0;r<4;r++)for(let s=0;s<4;s++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)if(r!==c&&s!==c&&r!==d&&s!==d){
  const X=lab(0,r,c),Y=lab(1,s,c),Z=lab(2,s,d),V=lab(3,r,d);
  const w=coeff(0,r,c)*coeff(1,s,c)*coeff(2,s,d)*coeff(3,r,d),z=abs(w);
  if(eq(X,Y))a+=z;if(eq(X,Z))o+=z;
  if(eq(over(X,V),over(Y,Z))){if(eq(X,V))e+=z;else h+=z;sign+=w;}
  if(eq(times(X,V),times(Y,Z)))b+=z;
 }
 checkBound(a,sumRow(0,3),sumRow(1,2),deg,"adjacent original row budget");
 checkBound(o,sumCol(0,1),sumCol(2,3),deg,"opposite original col budget");
 checkBound(e,sumCol(0,1),sumCol(3,2),deg,"identity ratio original col budget");
 checkBound(h,sumRow(0,3),sumRow(1,2),bdeg,"nonidentity ratio original row budget");
 checkBound(b,sumRow(0,3),sumRow(1,2),bdeg,"product original row budget");
 A(abs(sign)<=e+h,"same signed coefficients, absolute deletion");
 tests.push({pattern,deg,bdeg,a,o,h,e,b,sign});
}
A(arithmetic>300&&tests.some(x=>x.a&&x.o&&x.h&&x.b),"regression nonvacuous");
console.log(JSON.stringify({rr,T,p,q,qLive,pLive,alias:key(jj[0][2][0].j),arithmetic,ratioIdentity,sample:tests[0],patterns:tests.length},(_,x)=>typeof x==="bigint"?String(x):x));