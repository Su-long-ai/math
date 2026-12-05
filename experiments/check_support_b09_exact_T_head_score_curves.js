"use strict";
function check(x,s){if(!x)throw Error(s);}
const m=(x,p)=>(x%p+p)%p;
function pw(a,e,p){let r=1;a=m(a,p);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
const div=(a,b,p)=>{check(m(b,p)!==0,"unit");return m(m(a,p)*pw(b,p-2,p),p);};
const P=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
function checkLocal(p){
 let n=0,nAlt=0;
 for(let k=0;k<5;k++)for(let x=1;x<p;x++)for(let w=1;w<p;w++)if(x!==w){
  const b=3*w*w+k, a=3*x*x+k, q=Q(x,w,k), G=P(x,k)-P(w,k);
  if([a,b,a+b,a-b,q].some(u=>m(u,p)===0))continue;
  const slopes=[div(1,a,p),div(1,b,p)], [dx,dy]=slopes;
  const n1=m(-2*q*(dx-dy),p);
  check(div(n1*dx*dy,dx*dx-dy*dy,p)===div(-2*q,a+b,p),"literal all-head/tail diagonal first-order coefficient");
  for(let g=0;g<p;g++)if(g!==x&&m(P(g,k)-P(x,k),p)===0&&g!==w){
   const N=(x-w)*Q(g,w,k)-(g-w)*Q(x,w,k);
   check(m(N,p)===m(G*(div(x-w,g-w,p)-div(g-w,x-w,p)),p),"nontrivial same-score head branch");
   nAlt++;
  }
  n++;
 }
 check(nAlt>20,"finite field actual cubic preimage branches");
 return n+nAlt;
}
function pole(p){
 const mon=(e,x)=>new Map([[e,m(x,p)]]),c=x=>mon(0,x),get=(a,k)=>a.get(k)||0;
 const add=(a,b)=>{const r=new Map(a);for(const[e,v]of b)r.set(e,m(get(r,e)+v,p));return r;};
 const sub=(a,b)=>add(a,new Map([...b].map(([e,v])=>[e,m(-v,p)])));
 const mul=(a,b)=>{const r=new Map();for(const[e,v]of a)for(const[f,w]of b)r.set(e+f,m(get(r,e+f)+v*w,p));return r;};
 const polyQ=(a,b,k)=>add(add(add(mul(a,a),mul(a,b)),mul(b,b)),c(k));
 const B=(a,b,z,w,k)=>sub(mul(sub(z,a),polyQ(w,b,k)),mul(sub(w,b),polyQ(z,a,k)));
 const N=(a,b,z,w,k)=>sub(mul(sub(a,b),polyQ(z,w,k)),mul(sub(z,w),polyQ(a,b,k)));
 let n=0;
 for(let rho=1;rho<p;rho++)if(pw(rho,3,p)===1)for(let k of [0,2,5])for(let x=1;x<p;x++)for(let w of [1,2,3,4])if(x!==w){
   const G=P(x,k)-P(w,k)+7,Z=mon(-1,1);
   const W=add(add(mon(-1,rho),mon(1,div(k*(1-rho),3*rho*rho,p))),mon(2,div(-G,3*rho*rho,p)));
   let b=B(c(x),c(w),Z,W,k),a=N(c(x),c(w),Z,W,k);
   if(rho===1){
     check(get(b,-3)===0&&get(b,-2)===m(-2*(x-w),p),"same leading raw pole switched denominator");
     check(get(a,-2)===m(3*(x-w),p),"same leading raw pole literal N");
   }else{
     check(get(b,-3)===m(rho*rho-rho,p),"primitive leading switched denominator");
     check(get(a,-2)===0&&get(a,-1)===m(-(1-rho)*Q(x,w,k),p),"primitive leading literal N");
   }
   n++;
 }
 return n;
}
const n=checkLocal(37)+checkLocal(43)+pole(37)+pole(43);
if(typeof console!=="undefined")console.log("head-score curve diagonal and pole jets PASS",n);
