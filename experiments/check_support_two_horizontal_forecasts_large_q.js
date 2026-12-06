#!/usr/bin/env node
function run(log){
 const ok=(k,s)=>{if(!k)throw Error(s);},abs=x=>x<0n?-x:x,Q=(x,y)=>x*x+x*y+y*y,f=x=>x**3n,mod=(x,q)=>(x%q+q)%q;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
 function F(a,b=1n){ok(b!==0n,"denominator");let d=(b<0n?-1n:1n)*gcd(a,b);return[a/d,b/d];}
 const T={a:(x,y)=>F(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),m:(x,y)=>F(x[0]*y[0],x[1]*y[1]),n:x=>[-x[0],x[1]],i:x=>F(x[1],x[0]),z:x=>x[0]===0n,C:()=>F(0n)};
 function sub(A,x,y){return A.a(x,A.n(y));}
 function div(A,x,y){return A.m(x,A.i(y));}
 function quad(A,B,C){
  // w^2+B w+C=0.
  const N=x=>A.n(x), s=(x,y)=>sub(A,x,y), mul=(x,y)=>{
    const p=A.m(x[1],y[1]);
    return [s(A.m(x[0],y[0]),A.m(C,p)),s(A.a(A.m(x[0],y[1]),A.m(x[1],y[0])),A.m(B,p))];
  };
  const star=x=>[s(x[0],A.m(B,x[1])),N(x[1])];
  const norm=x=>mul(x,star(x))[0];
  return {
    a:(x,y)=>[A.a(x[0],y[0]),A.a(x[1],y[1])],m:mul,n:x=>[N(x[0]),N(x[1])],
    i:x=>{const z=A.i(norm(x)),x0=star(x);return[A.m(x0[0],z),A.m(x0[1],z)];},
    z:x=>A.z(x[0])&&A.z(x[1]),C:x=>[x??A.C(),A.C()],norm
  }
 }
 const E=[61795321n,59273063n,30267096n,1114829n],Ft=[96567969745n,96565641263n,4023616896n,1308605n],q=5693n;
 const [x,y,u,v]=E,[X,Y,U,V]=Ft,g=f(x)-f(y),gp=f(X)-f(Y),sigma=g-gp,t=g-f(u)+f(v),b=u-v,bp=U-V,j=x-y,jp=X-Y,s0=x+y,s0p=X+Y,alpha=x-X,beta=y-Y;
 ok(t===gp-f(U)+f(V)&&t%39097n===0n&&sigma%q!==0n,"actual original D0,t,q with pruned score equality");
 const K=F(Q(x,y),y-x), alt=F(sigma*(alpha*b-beta*bp),(alpha-beta)*(b-bp));
 const Ho=F((g-f(X)+f(U))*(j*b-(X-U)*(Y-V)),(j-X+U)*(b-Y+V));
 const alt0=T.n(T.m(F((j+jp)*(s0-s0p),2n),K));
 const alt1=T.m(F(sigma,2n),F(b+bp,b-bp));
 const altRef=T.a(alt0,alt1);
 function red(r,q){for(let i=1n;i<q;i++)if(mod(r[1]*i,q)===1n)return mod(r[0]*i,q);throw Error("unit");}
 ok(red(alt,q)===red(altRef,q),"literal alternate horizontal reduction in the actual q conic");
 const A=F(red(alt,q)),C=F(red(Ho,q));
 const Yalg=quad(T,sub(T,F(X),K),T.a(F(X*X),T.m(K,F(X)))),Yf=[F(0n),F(1n)],kX=f0=>Yalg.C(f0);
 const jPf=sub(Yalg,kX(F(X)),Yf),sPf=Yalg.a(kX(F(X)),Yf),gPf=Yalg.n(Yalg.m(kX(K),Yalg.m(jPf,jPf)));
 const sigmaF=sub(Yalg,kX(F(g)),gPf);
 const H0=Yalg.n(Yalg.m(kX(T.m(K,F(1n,2n))),Yalg.m(Yalg.a(kX(F(j)),jPf),sub(Yalg,kX(F(s0)),sPf))));
 const R=div(Yalg,Yalg.m(kX(F(2n)),sub(Yalg,kX(A),H0)),sigmaF);
 const s=div(Yalg,Yalg.m(kX(F(b)),sub(Yalg,R,kX(F(1n)))),Yalg.a(R,kX(F(1n))));
 const disc=div(Yalg,sub(Yalg,Yalg.m(kX(F(4n)),sub(Yalg,gPf,kX(F(t)))),Yalg.m(s,Yalg.m(s,s))),Yalg.m(kX(F(3n)),s));
 const W=quad(Yalg,kX(F(0n)),Yalg.n(disc)),w=[kX(F(0n)),kX(F(1n))],lift=x=>W.C(kX(F(x))),liftY=W.C(Yf),liftS=W.C(s);
 const u0=div(W,W.a(w,liftS),lift(2n)), v0=div(W,sub(W,w,liftS),lift(2n));
 const cub=x=>W.m(x,W.m(x,x));
 const uh=sub(W,lift(X),u0), vh=sub(W,liftY,v0);
 const n00=W.m(W.a(lift(g-f(X)),cub(u0)),sub(W,lift(j*b),W.m(uh,vh)));
 const d00=W.m(sub(W,lift(j),uh),sub(W,lift(b),vh));
 const oldNorm=Yalg.norm(W.norm(sub(W,n00,W.m(W.C(kX(C)),d00))));
 ok(oldNorm[0]!==0n&&red(oldNorm,q)===0n,"nonzero characteristic-zero nested norm reads actual q from true fifth root");
 log("PASS two actual q horizontal values "+red(alt,q)+","+red(Ho,q)+" on true original octet; resultant evaluation is nonzero and divisible by q="+q);
}
run(console.log);
