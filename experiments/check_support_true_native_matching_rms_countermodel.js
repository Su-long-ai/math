
'use strict';
function check() {
 const a=(ok,...why)=>{if(!ok)throw Error(why.join(' ')||'assert');};
 const mod=(x,p)=>(x%p+p)%p;
 const gcd=(x,y)=>{while(y){[x,y]=[y,x%y];}return x<0n?-x:x;};
 const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);a(d!==0n,'rational pole');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];};
 const R={i:Q,plus:([n,d],[s,t])=>Q(n*t+s*d,d*t),minus:([n,d],[s,t])=>Q(n*t-s*d,d*t),times:([n,d],[s,t])=>Q(n*s,d*t),div:([n,d],[s,t])=>Q(n*t,d*s)};
 const fp=p=>{const i=x=>mod(x,p),inv=Array(p).fill(0);inv[1]=1;for(let j=2;j<p;j++)inv[j]=i(-Math.floor(p/j)*inv[p%j]);return {i,plus:(x,y)=>i(x+y),minus:(x,y)=>i(x-y),times:(x,y)=>i(x*y),div:(x,y)=>{a(y!==0,'pole');return i(x*inv[y]);}};};
 const cube=(x,o)=>o.times(o.times(x,x),x);
 const sig=(x,o)=>o.plus(o.minus(o.minus(x[0],x[1]),x[2]),x[3]);
 function tangent(A,y,z,o){
  const {i,plus,minus,times,div}=o,s=A.map(x=>times(x,x));
  const v=[div(minus(plus(times(s[1],y),times(s[2],z)),s[3]),s[0]),y,z,i(1)];
  const L=div(times(i(3),sig(v.map((x,j)=>times(A[j],times(x,x))),o)),sig(v.map(x=>cube(x,o)),o));
  return v.map((x,j)=>minus(A[j],times(L,x)));
 }
 const P=o=>[1,2,3,4].map(x=>o.i(x));
 const anchor=o=>tangent(P(o),o.i(24),o.i(-5),o);
 function phi(r,o){
  const {i,plus,minus,times,div}=o;
  const Y=tangent(P(o),r[0],r[1],o),Z=tangent(anchor(o),r[2],i(11),o);
  const d=Z.map((x,j)=>minus(x,Y[j])),L=div(times(i(3),sig(d.map((x,j)=>times(x,times(Y[j],Y[j]))),o)),sig(d.map(x=>cube(x,o)),o));
  return d.map((x,j)=>plus(Y[j],times(L,x)));
 }
 const center=[-30,11,-30],W=phi(center.map(x=>Q(x)),R);
 a(W.every(([n])=>n>0n));a(sig(W.map(x=>cube(x,R)),R).join('/')==='30/1');
 a(anchor(R).map(x=>x.join('/')).join(',')==='28967/29177,58210/29177,87561/29177,116702/29177');
 const jp=1009,F=fp(jp),i=x=>[F.i(x),0,0,0];
 const dual={i,plus:(u,v)=>u.map((x,j)=>F.plus(x,v[j])),minus:(u,v)=>u.map((x,j)=>F.minus(x,v[j])),
  times:(u,v)=>[F.times(u[0],v[0]),...u.slice(1).map((x,j)=>F.plus(F.times(x,v[0]),F.times(u[0],v[j+1])))],
  div:(u,v)=>{const d=F.div(u[0],v[0]);return [d,...u.slice(1).map((x,j)=>F.div(F.minus(x,F.times(d,v[j+1])),v[0]))];}};
 const J=phi(center.map((x,j)=>{const u=i(x);u[j+1]=1;return u;}),dual).slice(0,3).map(v=>v.slice(1));
 const [r,s,t]=J;
 const det=F.i(r[0]*(s[1]*t[2]-s[2]*t[1])-r[1]*(s[0]*t[2]-s[2]*t[0])+r[2]*(s[0]*t[1]-s[1]*t[0]));a(det!==0);
 const p=503,A=fp(p),B=BigInt(p),m=8,fc=x=>cube(x,A),score=(E)=>A.i(fc(E[0])-fc(E[1])),U=E=>sig(E,A);
 function label(E,W){
  const [x,u,X,Z]=E,[y,v,Y,V]=W,j=A.i(x-y),k=A.i(u-v),r=A.i(X-Y),s=A.i(Z-V);
  return [A.i(fc(x)-fc(y)-fc(X)+fc(Y)),A.i(j*k-r*s),A.i(j-r),k,s,A.i(k-s)].reduce(A.times,1);
 }
 function h(E,W){return A.times(30,A.plus(A.div(A.i(E[2]-E[3]),U(E)),A.div(A.i(W[0]-W[1]),U(W))));}
 let seed=77841;
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p;};
 const bins={};let roster,K;
 for(let q=0;q<120000&&!roster;q++){
  const par=[rng(),rng(),rng()];let E;try{E=phi(par,A);}catch{continue;}
  const g=score(E),d=E.map(x=>Math.min(x,p-x));
  if(g===0||g===30||A.i(2*g-30)===0||U(E)===0||d.includes(0)||new Set(d).size!==4)continue;
  const L=bins[g]??=[];
  if(L.some(({E:Z})=>Z.some(x=>d.includes(Math.min(x,p-x)))||!label(E,Z)||!label(Z,E)||!h(E,Z)||!h(Z,E)))continue;
  L.push({par,E});if(L.length===m){roster=L;K=g;}
 }
 a(roster,'no sample');
 const tofp=([n,d])=>A.div(A.i(Number(n%B)),A.i(Number(d%B)));
 const den=B**5n+1n,lifted=[],oldScores=new Set();
 function exactFullCell(rows){
  const v=rows.flat(),c=v.map(x=>cube(x,R)),z=v.map(tofp),dict=new Map();
  const f=(x,y)=>R.minus(c[x],c[y]);
  for(let x=0;x<v.length;x++)for(let y=0;y<v.length;y++)if(x!==y&&score([z[x],z[y]])===A.i(K-30)){
    const key=f(x,y).join('/');if(!dict.has(key))dict.set(key,[]);dict.get(key).push([x,y]);
  }
  let ctr=0;
  for(let x=0;x<v.length;x++)for(let y=0;y<v.length;y++)if(x!==y&&score([z[x],z[y]])===K)
   for(const [u,vv] of (dict.get(R.minus(f(x,y),Q(30)).join('/'))||[]))if(u!==x&&u!==y&&vv!==x&&vv!==y)ctr++;
  return ctr;
 }
 for(const {par,E} of roster){
  let W;
  for(let q=0;q<80&&!W;q++){
   const P=par.map((r,j)=>{const N=BigInt(center[j])*den;return Q(N+BigInt(A.i(r-Number(N%B)))+B*BigInt(j===0?q:0),den);});
   const V=phi(P,R);a(V.every((x,j)=>x[0]>0n&&tofp(x)===E[j]));
   const k=R.minus(cube(V[0],R),cube(V[1],R)).join('/');
   if(!oldScores.has(k)&&exactFullCell(lifted.concat([V]))===lifted.length+1){W=V;oldScores.add(k);}
  }
  a(W,'no rational lift');lifted.push(W);
 }
 let D=1n;for(const [,d] of lifted.flat())D=D/gcd(D,d)*d;a(D%B!==0n);
 const ints=lifted.map(E=>E.map(([n,d])=>n*(D/d))),f=x=>x**3n,S=30n*f(D);
 a(ints.every(([x,u,X,U])=>f(x)-f(u)-f(X)+f(U)===S));
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){
  const [x,u,X,U]=ints[i],[y,v,Y,V]=ints[j],diff=f(x)-f(u)-f(y)+f(v);
  a(diff!==0n&&diff%B===0n);
  const j0=x-y,k=u-v,r=X-Y,s=U-V;
  const L=(f(x)-f(y)-f(X)+f(Y))*(j0*k-r*s)*(j0-r)*k*s*(k-s);
  a((L-D**9n*BigInt(label(roster[i].E,roster[j].E)))%B===0n);
 }
 let gen;
 for(let b=2;b<p;b++){let u=1,n=0;do{u=A.times(u,b);n++;}while(u!==1);if(n===p-1){gen=b;break;}}
 const logs=[];for(let u=1,n=0;n<p-1;n++,u=A.times(u,gen))logs[u]=n;
 const L=roster.map(({E},i)=>roster.map(({E:F},j)=>i===j?-1:logs[label(E,F)]));
 let T=0;
 for(let h=1;h<p-1;h++){
  let T0=0;
  for(let i=0;i<m;i++)for(let j=0;j<m;j++){
   let re=0,im=0;
   for(let k=0;k<m;k++)if(L[i][k]>=0&&L[j][k]>=0){
    const theta=2*Math.PI*h*(L[i][k]-L[j][k])/(p-1);
    re+=Math.cos(theta);im+=Math.sin(theta);
   }
   T0+=re*re+im*im;
  }
  T=Math.max(T,T0);
 }
 a(T<4*m**3,'all-character trace cap',T);
 return {Jp:jp,J,jacobian:det,p,m,K1:K,K2:A.i(K-30),exactLags:m*(m-1),allNonprincipal:p-2,maxTrace:T,traceOver_m3:T/m**3,Ddigits:String(D).length,nativeRows:roster.map(x=>x.E)};
}
console.log(JSON.stringify(check(),null,2));
