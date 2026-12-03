"use strict";
const ck=(a,m)=>{if(!a)throw Error(m);};
const mod=(v,p)=>(v%p+p)%p;
function pw(a,n,p){let v=1;for(a=mod(a,p);n;n>>=1,a=a*a%p)if(n&1)v=v*a%p;return v;}
const inv=(a,p)=>pw(a,p-2,p);
function Phi(S,U,k,p){return mod(S*(3*U-S*S+2*k)*inv(2,p),p);}
const lam=(L,U,k,p)=>mod(mod(L*L+2*k,p)**2+3*U*U,p);
let formal=0,affine=0,mixed=0;
for(const p of [7,11,13,17])for(const k of [0,1,2,3]){
 // Recompute the actual two distinct transverse factors over test fields where the needed square root lives.
 if(!k){
  const a=Array.from({length:p},(_,i)=>i).find(i=>mod(3*i*i+1,p)===0);
  if(a!==undefined){
   ck(a!==0&&2*a%p!==0,"pure tangent branches are distinct");
   for(let L=0;L<p;L++)for(let U=0;U<p;U++)
    ck(mod(3*(U+a*L*L)*(U-a*L*L),p)===lam(L,U,k,p),"pure factor identity");
   formal++;
  }
 }else{
  const a=Array.from({length:p},(_,i)=>i).find(i=>mod(3*i*i+4*k,p)===0);
  if(a!==undefined){
   const b=mod(-inv(6*a,p),p),c=mod(-b*b*inv(2*a,p),p),e=mod(-b*c*inv(a,p),p);
   // g(L) := a+b L²+c L⁴+e L⁶, square root of -(4κ+L²)/3 to order six.
   ck(mod(3*a*a+4*k,p)===0&&mod(6*a*b+1,p)===0&&mod(3*(b*b+2*a*c),p)===0
      &&mod(6*(a*e+b*c),p)===0&&2*a%p!==0,"nonpure formal transverse linear branches");
   formal++;
  }
 }
 // Exhaust affine maps after the leading score comparison rules out A in the first coordinate.
 for(let g=1;g<p;g++)for(let a=1;a<p;a++)for(let z=0;z<p;z++)for(let L0=0;L0<p;L0++)for(let U0=0;U0<p;U0++){
  const shift=Phi(L0,U0,k,p);
  const target=(s,u)=>Phi(g*s+L0,z*s+a*u+U0,k,p);
  if(mod(target(0,1)-shift,p)||mod(target(1,1)-Phi(1,1,k,p)-shift,p)||mod(target(1,0)-Phi(1,0,k,p)-shift,p))continue;
  let preserve=true;for(let s=0;s<4;s++)for(let u=0;u<4;u++)if(mod(target(s,u)-Phi(s,u,k,p)-shift,p))preserve=false;
  if(!preserve)continue;
  if(k){const eta=mod(a*a,p);
   if(mod(4*k*g*g+3*z*z-4*k*eta,p)||mod(3*z*a,p))continue;
  }else if(z||mod(pw(g,4,p)-a*a,p))continue;
  ck(!shift&&!L0&&!U0&&!z&&mod(g*a,p)===1&&pw(g,3,p)===1&&(!k||g===1&&a===1),
     "affine metric plus true score catches all offsets and automorphisms");
  affine++;
 }
 if(!k)for(let gh=1;gh<p;gh++)for(let A=0;A<p;A++)for(let a2=0;a2<p;a2++)for(let a1=0;a1<p;a1++){
  const c=mod(4*gh**3*(2*a2*A+a1),p);
  ck((c===0)===(mod(2*a2*A+a1,p)===0),"pure mixed L³U reads the exact shear derivative");
  mixed++;
 }
}
const rr=[[168,174,10,182],[166,160,32,167],[162,172,8,175],[3,159,7,34]],
      T=3979938, p=39019,k=-1;
const f=x=>x*x*x-x;
const sum=(R,o)=>f(R[o])+f(R[o+1]);
ck(new Set(rr.flat()).size===16&&rr.every(R=>sum(R,0)-sum(R,2)===T)&&T%p===0,"literal private fixed-t residues");
const mom=(R,o)=>[mod(R[o]+R[o+1],p),mod(R[o]**2+R[o+1]**2,p)],X=rr.map(R=>[mom(R,0),mom(R,2)]);
const gg=(x,y)=>lam(x[0][0]-y[0][0],x[0][1]-y[0][1],k,p)+lam(x[1][0]-y[1][0],x[1][1]-y[1][1],k,p);
const c=mod(gg(X[0],X[2]),p);
function feat(x){
 const tmp=([s,u])=>[mod(-4*s*s*s-8*k*s,p),mod(6*s*s,p),mod(-4*s,p),mod(-6*u,p)];
 return [...tmp(x[0]),...tmp(x[1]),1,mod(lam(...x[0],k,p)+lam(...x[1],k,p)-8*k*k-c,p)];
}
function evalvec(x){
 const tmp=([s,u])=>[s,mod(s*s,p),mod(s*s*s,p),u];
 return [...tmp(x[0]),...tmp(x[1]),mod(lam(...x[0],k,p)+lam(...x[1],k,p),p),1];
}
const dot=(x,y)=>mod(x.reduce((n,z,i)=>n+z*y[i],0),p),V=X.map(feat),Z=X.map(evalvec);
let pairs=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++){ck(dot(V[i],Z[j])===mod(gg(X[i],X[j])-c,p),"actual numerical edge relation has rank-ten separator");if(!dot(V[i],Z[j]))pairs++;}
function rank(M,p){
 M=M.map(r=>r.slice());let R=0;
 for(let j=0;j<10&&R<M.length;j++){
  const i=M.findIndex((v,i)=>i>=R&&v[j]);if(i<0)continue;
  [M[i],M[R]]=[M[R],M[i]];const h=inv(M[R][j],p);M[R]=M[R].map(x=>mod(x*h,p));
  for(let i=R+1;i<M.length;i++)if(M[i][j]){const b=M[i][j];M[i]=M[i].map((x,a)=>mod(x-b*M[R][a],p));}
  R++;
 }
 return R;
}
const aa=[3n,5n,13n,2n],bb=[7n,17n,3n,11n],L=aa.reduce((x,y)=>x+y),R=bb.reduce((x,y)=>x+y);
let mass=0n;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(!dot(V[i],Z[j]))mass+=aa[i]*bb[j];
let witness=null;
for(let m=1;m<16;m++){
 const D=V.filter((_,i)=>(m>>i)&1),k=rank(D,p);
 const li=V.map((x,i)=>rank(D.concat([x]),p)===k?i:-1).filter(i=>i>=0);
 const ri=Z.map((y,i)=>D.every(x=>!dot(x,y))?i:-1).filter(i=>i>=0);
 for(const i of li)for(const j of ri)ck(!dot(V[i],Z[j]),"actual coefficient-span left/right rectangle");
 const l=li.reduce((n,i)=>n+aa[i],0n),r=ri.reduce((n,i)=>n+bb[i],0n);
 if(l*4n*R>=mass&&r*(4n*L*R)**10n>=R*mass**10n)witness={li,ri,l:String(l),r:String(r)};
}
ck(formal>=6&&affine>10&&mixed>1000&&pairs>0&&witness,"nonvacuous genuine alignment tests");
console.log(JSON.stringify({formal,affine,mixed,p,T,pairs,mass:String(mass),witness}));