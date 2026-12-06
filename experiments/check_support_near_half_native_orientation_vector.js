"use strict";
const FIX={"E":[4,88,124,150],"F":[7,28,151,162],"t":786968,"p":[23,47],"opts":[[0,1,4,5],[2,3]]};

const ck=(b,m)=>{if(!b)throw Error(m)};
const f=x=>x*x*x,S=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const rev=([x,y,u,v])=>[y,x,v,u],tr=([x,y,u,v])=>[x,u,y,v],sw=([x,y,u,v])=>[u,v,x,y],
rec=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
ck(new Set(FIX.E.concat(FIX.F)).size===8&&S(FIX.E)===FIX.t&&S(FIX.F)===FIX.t,"literal original eight roots and level");
const options=[];
for(let p of FIX.p){
 const m=x=>((x%p)+p)%p,Q=(a,b)=>m(a*a+a*b+b*b),f0=x=>m(f(x));
 const phi=([a,b],[c,d])=>[m(f0(c)-f0(a)),m((a-b)*Q(c,d)-(c-d)*Q(a,b)),m((c-a)*Q(d,b)-(d-b)*Q(c,a))];
 const vert=e=>phi(e.slice(0,2),e.slice(2)).every(Boolean);
 const H=([x,y,u,v],[X,Y,U,V])=>{let J=x-y,K=u-v,r=X-Y,s=U-V;return !!(m((f0(X)-f0(Y)-f0(x)+f0(y)))&&m(r*s-J*K)&&m(r-J)&&m(s-K));};
 const V=(e,b)=>vert(e)&&vert(b)&&phi(e.slice(0,2),b.slice(0,2)).every(Boolean)&&phi(e.slice(2),b.slice(2)).every(Boolean);
 const square=new Set(Array.from({length:p},(_,i)=>m(i*i))),code=[];
 ck(FIX.t%p===0&&[FIX.E,FIX.F].every(e=>!square.has(m(-3*(e[0]+e[3])**2-12*(e[0]-e[3])**2))&&vert(e)&&vert(tr(e))),"both genuine primes certify both true rows");
 for(let k=0;k<8;k++){
   let e=(k&4)?sw(FIX.E):FIX.E,b=(k&4)?sw(FIX.F):FIX.F;if(k&2)b=tr(b);if(k&1){e=rev(e);b=rev(b);}
   ck(S(e)===S(b)&&Math.abs(S(e))===FIX.t&&new Set(e.concat(b)).size===8,"orientation is a literal exact-level map");
   if(V(e,b)&&rec(e).every(o=>H(o,b)))code.push(k);
 }
 ck(code.join(",")===FIX.opts[options.length].join(","),"exact complete-unit chart list");options.push(code);
}
ck(options.every(a=>a.length)&&!options[0].some(k=>options[1].includes(k)),"joint chart vector exists, but no fixed chart across both native factors");
let scaleChecks=0;
for(let m of [24,32,40,48,56]){
  const ell=2**m,k=Math.floor(1.1*Math.sqrt(ell)),theta=Math.sqrt(ell)*Math.log(ell),j0=Math.ceil(32*Math.log(ell)),sigma=.1;
  ck(j0<Math.floor(.48*k),"o(k) admitted number of bad factors");
  ck(k*Math.log(16)+j0*Math.log(16)-j0*sigma*Math.sqrt(ell)<-2*theta,"positive explicit subproduct slack");
  ck((j0+2)*Math.sqrt(ell)<35*theta,"subpower product shrink");
  scaleChecks++;
}
console.log(JSON.stringify({t:FIX.t,p:FIX.p,options,roots:[FIX.E,FIX.F],scaleChecks,status:"PASS"}));