"use strict";
function check(a,b){if(!a)throw Error(b);}
const md=(x,p)=>(x%p+p)%p;
function pw(a,k,p){let z=1;a=md(a,p);while(k){if(k&1)z=z*a%p;a=a*a%p;k>>=1;}return z;}
function div(a,b,p){check(md(b,p)!==0,"unit divide");return md(md(a,p)*pw(b,p-2,p),p);}
const P=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
const rev=E=>E.map(([x,y])=>[y,x]);
function phi(a,b,k,p){
 const [x,y]=a,[z,w]=b,j=x-y,r=z-w;
 const U=md(P(z,k)-P(x,k),p),N=md(j*Q(z,w,k)-r*Q(x,y,k),p),B=md((z-x)*Q(w,y,k)-(w-y)*Q(z,x,k),p);
 return U*N*B===0?0:div(U*N,B,p);
}
function hol(E,F,k,p){
 let t=[phi(E[0],E[1],k,p),phi(F[0],F[1],k,p),phi(E[0],F[0],k,p),phi(E[1],F[1],k,p)];
 return t.some(x=>!x)?0:div(t[0]*t[1],t[2]*t[3],p);
}
function pair(E,F,k,p){
 const score=a=>P(a[0],k)-P(a[1],k),T=md(score(E[1])-score(E[0]),p);
 if(T!==md(score(F[1])-score(F[0]),p))return null;
 const H=hol(E,F,k,p),Hr=hol(rev(E),rev(F),k,p);
 if(!H||!Hr)return null;
 const [x,y,u,v]=E.flat(),[z,w,Z,W]=F.flat();
 const A=md(P(z,k)-P(x,k),p), B=md(P(w,k)-P(y,k),p);
 const C=md(P(Z,k)-P(u,k),p), D=md(P(W,k)-P(v,k),p), S=md(P(u,k)-P(x,k),p), R=md(P(Z,k)-P(z,k),p);
 const h=div(S-T,S,p), hr=div(R-T,R,p);
 check(md(C-A+B-D,p)===0&&md(R-(S-B+D),p)===0,"same literal T identities");
 check(div(Hr,H,p)===div(h*hr*A*C,B*D,p),"unary gauges and inverse H ratio");
 if(T){
   let om=div(Hr,H*h,p),K=md(S-B,p);
   check(md(A*(D+A-B)*(D+K-T)-om*B*D*(D+K),p)===0,"actual native quadratic");
 }else{
   let om=div(Hr,H,p);
   if(om!==1)check(D===div(A*(A-B),om*B-A,p),"zero carry W chart");
   else check(md((A-B)*(A+D),p)===0,"unit-quotient physical seams");
 }
 return [H,Hr,T];
}
function randomized(p){
 let s=55663, n0=0,n1=0;
 const rnd=()=>{s=(Math.imul(s,1103515245)+12345)>>>0;return (s>>>8)%p;};
 for(let i=0;i<170000;i++){
   const k=rnd(),E=[[rnd(),rnd()],[rnd(),rnd()]],F=[[rnd(),rnd()],[rnd(),rnd()]];
   if(new Set([-1,1].flatMap(t=>[...E.flat(),...F.flat()].map(x=>md(t*P(x,k),p)))).size!==16)continue;
   let v=pair(E,F,k,p);
   if(v){if(v[2])n1++;else n0++;}
 }
 check(n0>=1&&n1>=40,"tested both actual carry residue regimes");
 return n0+n1;
}
function laurent(p){
 const c=x=>new Map([[0,md(x,p)]]), mon=(j,x)=>new Map([[j,md(x,p)]]), v=(a,j)=>a.get(j)??0;
 const add=(a,b)=>{let z=new Map(a);for(let[i,x]of b)z.set(i,md(v(z,i)+x,p));return z;};
 const sub=(a,b)=>add(a,new Map([...b].map(([i,x])=>[i,md(-x,p)])));
 const mul=(a,b)=>{let z=new Map();for(let[i,x]of a)for(let[j,y]of b)z.set(i+j,md(v(z,i+j)+x*y,p));return z;};
 const qp=(a,b,k)=>add(add(add(mul(a,a),mul(a,b)),mul(b,b)),c(k));
 const den=(x,y,z,w,k)=>sub(mul(sub(z,x),qp(w,y,k)),mul(sub(w,y),qp(z,x,k)));
 const det=(x,y,z,w,k)=>sub(mul(sub(x,y),qp(z,w,k)),mul(sub(z,w),qp(x,y,k)));
 let cases=0;
 for(let rho=2;rho<p;rho++)if(pw(rho,3,p)===1){
  const w=mon(-1,1);
  for(let k of [0,2,5])for(let x=1;x<p;x++)if(md(3*x*x+k,p))for(let T of [1,2,p-1]){
    const ap=div(k*(1-rho),3*rho*rho,p),bp=div(-T,3*rho*rho,p);
    const W=add(add(mon(-1,rho),mon(1,ap)),mon(2,bp));
    const cx=c(x), y=md(x+1,p),u=md(x+2,p),U=c(u),V=c(x+3);
    const firstZ=mon(-1,-rho), firstW=c(x+3);
    check(v(det(cx,w,firstZ,firstW,k),-3)===md(rho-rho*rho,p)&&v(den(cx,w,firstZ,firstW,k),-3)===md(rho*rho-rho,p),"first specialized component literal signs");
    const QW=qp(W,w,k);
    check(v(QW,-2)===0&&v(QW,0)===0&&v(QW,1)===div(-T,rho-1,p),"primitive branch exact tail cofactor");
    for(let g=0;g<p;g++)if(md(P(g,k)-P(x,k),p)===0&&g!==u){
      const Z=c(g),bce=den(cx,w,Z,W,k),nce=det(cx,w,Z,W,k);
      const bbe=den(U,V,Z,W,k),nbe=det(U,V,Z,W,k),bac=den(cx,c(y),cx,w,k),nac=det(cx,c(y),cx,w,k);
      check(v(nce,-3)===md(rho-rho*rho,p),"target vertical det leading");
      if(g===x) check(v(bce,-1)===md(-(rho-1)*(3*x*x+k),p),"same-head alternate vertical denominator");
      else check(v(bce,-2)===0&&v(bce,0)===0&&v(bce,1)===div(-(g-x)*T,rho-1,p),"different-head vanishing denominator order");
      check(v(bbe,-2)===md((g-u)*rho*rho,p)&&v(nbe,-2)===md(-rho*rho,p),"other literal horizontal finite unit");
      check(v(bac,-1)===md(-(3*x*x+k),p)&&v(nac,-2)===md(x-y,p),"canceled head factor residual");
      cases++;
    }
  }
 }
 return cases;
}
const n=randomized(37)+randomized(43)+laurent(37)+laurent(43);
const E=[[1,3],[4,2]],F=[[8,5],[13,12]],X=[[7,3],[15,8]],Y=[[6,2],[19,16]];
check(pair(E,F,0,23)[2]!==0&&pair(X,Y,2,37)[2]===0,"independent actual score charts");
if(typeof console!=="undefined")console.log("dual native reversal principal regression PASS",n);
