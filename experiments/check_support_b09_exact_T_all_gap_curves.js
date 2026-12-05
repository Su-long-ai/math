"use strict";
const mod=(x,p)=>(x%p+p)%p;
function check(b,s){if(!b)throw Error(s);}
function pow(a,k,p){let z=1;a=mod(a,p);while(k){if(k&1)z=z*a%p;a=a*a%p;k>>=1;}return z;}
const div=(a,b,p)=>mod(mod(a,p)*pow(b,p-2,p),p);
function verification(p){
 const mon=(i,x)=>new Map([[i,mod(x,p)]]), c=x=>mon(0,x), get=(a,i)=>a.get(i)??0;
 const add=(a,b)=>{let out=new Map(a);for(let [i,x] of b)out.set(i,mod(get(out,i)+x,p));return out;};
 const neg=a=>new Map([...a].map(([i,x])=>[i,mod(-x,p)])),sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>{let out=new Map();for(let [i,x] of a)for(let [j,y] of b)out.set(i+j,mod(get(out,i+j)+x*y,p));return out;};
 const sq=a=>mul(a,a), scale=(a,x)=>mul(a,c(x));
 const Q=(a,b,k)=>add(add(add(sq(a),mul(a,b)),sq(b)),c(k));
 const P=(a,k)=>mul(a,add(sq(a),c(k)));
 const pure=(a,k)=>mod(a*a*a+k*a,p);
 let tested=0;
 for(let k of [0,1,5])for(let x=0;x<p;x++)for(let T of [1,2,p-1])for(let D=0;D<p;D++){
   const r=mon(-1,1), delta=add(mon(2,div(T,2,p)),mon(3,D));
   const s=add(r,delta),u=add(mon(2,div(T,3,p)),mon(3,div(2*x*T,3,p)));
   const z=add(sub(r,c(x)),u),w=sub(z,s),y=sub(c(x),r);
   const N=sub(mul(r,Q(z,w,k)),mul(s,Q(c(x),y,k)));
   const B=sub(mul(sub(z,c(x)),Q(w,y,k)),mul(sub(w,y),Q(z,c(x),k)));
   const score=sub(sub(P(z,k),P(w,k)),sub(P(c(x),k),P(y,k)));
   for(let e=-3;e<0;e++)check(get(B,e)===0&&get(N,e)===0&&get(score,e)===0,"no hidden higher Laurent pole");
   check(get(score,0)===T&&get(score,1)===0,"literal T score to first jet");
   check(get(B,0)===0&&get(N,0)===0,"tuned const cancellation in both actual cofactors");
   check(get(B,1)===mod(2*D-x*T,p)&&get(N,1)===mod(3*x*T-2*D,p),"two genuinely different first jets");
   tested++;
 }
 // Any two distinct cubic preimages related by a factor 3 force k=-13β².
 for(let k=0;k<p;k++)for(let x=0;x<p;x++){
   const f0=pure(x,k),roots=Array.from({length:p},(_,a)=>a).filter(a=>pure(a,k)===f0);
   if(roots.length!==3)continue;
   const bad=new Set();
   for(const a of roots)for(const b of roots)if(a!==b&&mod(a-3*b,p)===0){
     check(roots.includes(mod(-4*b,p))&&mod(k+13*b*b,p)===0,"genuine finite cubic fibre exception");
     bad.add(b);
   }
   if(bad.size===0)for(let T of [1,2,p-1])for(let D=0;D<p;D++){
     const offenders=roots.filter(a=>mod(2*D-a*T,p)===0||mod(3*a*T-2*D,p)===0);
     check(offenders.length<=1,"B/N union loses at most one α after unary exception");
   }
 }
 return tested;
}
const n=verification(17)+verification(19)+verification(31);
if(typeof console!=="undefined")console.log("all-gap-curve tuned Laurent and finite mask checks PASS",n);
