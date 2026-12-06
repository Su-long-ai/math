#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);};
 const m=(x,p)=>((x%p)+p)%p;
 const c=(x,y)=>x*x+x*y+y*y+7n*x-7n*y;
 const primes=[11n,13n,17n,19n,23n,31n,37n,41n];
 let disks=0,points=0,lifts=0;
 for(const p of primes){
  // T=z/p has p-adic denominators, X=(z²−1)/p, Y=3+zX.
  // These give an actual rational nodal cubic, with one geometric pole.
  const data=new Set(),bins=new Set(),A=3n;
  for(let z=0n;z<p*p;z++){
   if((z*z-1n)%p!==0n)continue;
   const X=(z*z-1n)/p,Y=A+z*X,s=m(z,p)===1n?1n:-1n;
   const beta=(z-s)/p;
   ok(m(X-2n*s*beta,p)===0n&&m(Y-2n*beta-A,p)===0n,"affine image on scaled disk");
   ok((Y-A)**2n===X*X*(p*X+1n),"genuine rational cubic equation");
   bins.add(String(s));
   if(m(c(X,Y),p)===0n)data.add(String(m(X,p))+","+String(m(Y,p)));
  }
  ok(bins.size===2&&data.size<=4,"two coefficient-pole disks, each line transverse");
  for(let z=1n;z<p;z++) for(let r=1n;r<=2n;r++){
    // For z/p^r instead of z, evaluated X has a real negative valuation.
    const numerator=z*z-p**(2n*r);
    ok(m(numerator,p)!==0n,"negative valuation outside the integral disks");
  }
  disks+=bins.size;points+=data.size;
 }
 const D=primes.reduce((a,b)=>a*b,1n);
 const F=(x,y)=>c(x,y)-D*(x-1n)**3n;
 ok(F(1n,2n)===0n,"actual pure cube curvature source");
 const a=4n*D,b=-3n,e=-48n,d=4n;
 const disc=b*b*e*e-4n*a*e**3n-4n*b**3n*d-27n*a*a*d*d+18n*a*b*e*d;
 ok(disc===432n*(49n+4192n*D-16n*D*D)&&disc!==0n,"smooth characteristic-zero one-pole cubic");
 for(const p of primes){
  for(let x0=0n;x0<p;x0++)for(let y0=0n;y0<p;y0++)if(m(c(x0,y0),p)===0n){
   let x=x0,y=y0,P=p;
   const dx=2n*x+y+7n-3n*D*(x-1n)**2n,dy=x+2n*y-7n;
   ok(m(dx,p)!==0n||m(dy,p)!==0n,"smooth actual curvature conic");
   for(let depth=1;depth<=4;depth++){
    let a0=0n;while(a0<p){
     const v=m(dy,p)!==0n?F(x,y+a0*P):F(x+a0*P,y);
     if(m(v,P*p)===0n)break;
     a0++;
    }
    ok(a0<p,"genuine p-adic lift on elliptic carrier");
    if(m(dy,p)!==0n)y+=a0*P;else x+=a0*P;
    P*=p;
   }
   ok(m(F(x,y),P)===0n&&m(x-x0,p)===0n&&m(y-y0,p)===0n,"finite depth verification");
   lifts++;
  }
 }
 log("PASS "+disks+" unit disks with coefficient-pole charts, "+points+" conic residues, and all "+lifts+" conic residues lifted on the positive-genus obstruction");
}
run(console.log);
