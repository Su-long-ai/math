"use strict";
const m=(x,p)=>(x%p+p)%p;
function check(b,s){if(!b)throw Error(s);}
function pow(a,k,p){let z=1;a=m(a,p);while(k){if(k&1)z=z*a%p;a=a*a%p;k>>=1;}return z;}
const div=(a,b,p)=>m(m(a,p)*pow(b,p-2,p),p);
const f=(x,k)=>x*x*x+k*x;
const Q=(x,y,k)=>x*x+x*y+y*y+k;
function fac(a,b,k,p){
    const [x,y]=a,[z,w]=b,r=x-y,s=z-w;
    return [f(z,k)-f(x,k),r*Q(z,w,k)-s*Q(x,y,k),(z-x)*Q(w,y,k)-(w-y)*Q(z,x,k)].map(v=>m(v,p));
}
function bform(p){
 let n=0;
 for(let k of [0,2,5])for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++)for(let w=0;w<p;w++){
  const r=m(x-y,p),s=m(z-w,p),t=div(x+y,2,p),h=div(z+w,2,p);
  const B=(2*s+r)*t*t-(s+2*r)*h*h+2*(s-r)*t*h+div(s**3-r**3,4,p)+k*(s-r);
  check(m(B,p)===fac([x,y],[z,w],k,p)[2],"literal B midpoint identity");
  n++;
 }
 return n;
}
function alphaChecks(p){
 let n=0;
 for(let k=0;k<p;k++)for(let x=0;x<p;x++){
   if(m((3*x*x+k)*(-3*x*x-4*k),p)===0)continue;
   const rts=Array.from({length:p},(_,a)=>a).filter(a=>m(f(a,k)-f(x,k),p)===0);
   for(const a of rts)for(let r=1;r<p;r++){
     check(m(f(a-r,k)-f(x-r,k)-3*r*(a-x)*(r-a-x),p)===0,"secondary cubic-head shift");
     if(a!==x&&m(f(a-r,k)-f(x-r,k),p)===0)check(m(r-a-x,p)===0,"single head alias");
     n++;
   }
 }
 return n;
}
function leading(p){
 let n=0;
 for(let s=1;s<p;s++){
  for(let B=0;B<p;B++){
   let A=m(B+s,p);
   if(m(A**3-B**3,p)!==1)continue;
   let lead=A*(B*B-B+1)-(B+1)*A*A;
   check(m(lead-A*(1-s-(2+s)*B),p)===0,"target-vertical leading leading");
   check(m(-s*A*B-s*(div(s*s,4,p)-div((A+B)**2,4,p)),p)===0,"horizontal B leading");
   if(pow(s,3,p)===4) check(m(1+div(s*s,2,p),p)!==0,"double initial pole viable");
   n++;
  }
  if(pow(s,3,p)===1 && s!==1){
   for(let k=1;k<p;k++)for(let x=0;x<p;x++){
     const w0=m(-s*x,p),c=div(k*(1-s),3*s*s,p);
     check(c!==0 && m(3*s*s*w0+3*x,p)===0,"finite target tail leading");
     check(m(s*(3*w0*w0+k)+3*s*s*c-3*x*x-k,p)===0,"finite target tail subleading");
     check(m(s*(3*w0*w0+k)-s*s*c-3*x*x-div(k*(4*s-1),3,p),p)===0,"remaining true cross B coefficient");
     n++;
   }
  }
 }
 return n;
}
function real(E,F,k,T,p,lambda,mu,zeroCarry){
 const score=a=>f(a[0],k)-f(a[1],k);
 check(score(E[1])-score(E[0])===T&&score(F[1])-score(F[0])===T,"same actual exact T");
 check((m(T,p)===0)===zeroCarry,"native T zero/nonzero");
 const points=[...E.flat(),...F.flat()];
 const priv=g=>new Set(points.flatMap(x=>[-1,1].map(s=>m(s*g(x),p)))).size===16;
 check(priv(x=>x)&&priv(x=>f(x,k)),"actual globally signed-isolated endpoints");
 const pairs=[[E[0],E[1]],[F[0],F[1]],[E[0],F[0]],[E[1],F[1]]];
 const phis=pairs.map(([a,b])=>{let [u,n,b0]=fac(a,b,k,p);check(u*n*b0!==0,"literal full live port");return div(u*n,b0,p);});
 const r=F[0][0]-F[0][1],s=F[1][0]-F[1][1];
 check(m(s-lambda*r-mu,p)===0,"original actual target gap line");
 const h=div(phis[0]*phis[1],phis[2]*phis[3],p);
 if(typeof console!=="undefined")console.log("live exact-T, p, lambda, mu, H",T,p,lambda,mu,h);
 return h;
}
const c=bform(11)+alphaChecks(19)+leading(37);
check(real([[1,3],[4,2]],[[8,5],[13,12]],0,82,23,8,0,false)===15,"nonzero carry fixture");
const z=real([[7,3],[15,8]],[[6,2],[19,16]],2,2553,37,10,0,true);
check(z===real([[7,3],[15,8]],[[6,2],[19,16]],2,2553,37,2,-5,true),"same original pair on affine/proportional charts");
if(typeof console!=="undefined")console.log("principal exact-T native gap affine regression PASS",c);
