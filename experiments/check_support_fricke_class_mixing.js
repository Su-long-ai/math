'use strict';
const ok=(s,m)=>{if(!s)throw new Error(m);};
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>((x%p)+p)%p;
const f=(x,k)=>x*x*x+k*x;
const C=(h,t,k)=>h*(4n*t-h*h*h-4n*k*h);
const G=(u,z,S,k)=>-3n*z*z*z-3n*u*z*z+3n*u*u*z+4n*S-u*u*u-4n*k*u;
const H=(u,z,S,k)=>(u-z)*G(u,z,S,k);
const dH=(u,z,S,k)=>-G(u,z,S,k)+(u-z)*(-9n*z*z-6n*u*z+3n*u*u);
function chi(x,p){x=mod(x,p);if(x===0n)return 0;let a=1n,b=x,e=(p-1n)/2n;while(e){if(e%2n)a=a*b%p;b=b*b%p;e/=2n;}return a===1n?1:-1;}
function myCRT(a,p,b,q){for(let x=a;x<p*q;x+=p)if(x%q===b)return x;throw new Error('CRT');}
const k=2n,[x,w,y,z,c,d,v,s]=[29n,31n,40n,39n,1n,2n,3n,9n];
const t=f(x,k)-f(w,k)+f(y,k)-f(z,k),tp=f(c,k)-f(d,k)+f(v,k)-f(s,k);
const u=x-w+y,S=f(x,k)-f(w,k)+f(y,k),h=u-z;
ok(t===-723n&&t===tp&&new Set([x,w,y,z,c,d,v,s]).size===8,'exact actual separated scalar equality');
const p=241n,q=257n;
ok(t%p===0n&&(f(x,k)-f(w,k)-f(c,k)+f(d,k))%q===0n&&t%q!==0n,'true native t-prime and true switched prime');
ok(C(h,t,k)===2883n&&C(h,t,k)===3n*31n**2n&&H(u,z,S,k)===C(h,t,k),'true nonpure Fricke class3');
ok(f(u,k)-S===3n*(x-w)*(y-w)*(x+y)&&f(u,k)!==S,'exact literal front fibre factor');
for(const ell of [13n,17n,19n,23n,29n,31n,37n,241n,257n]){
 const l=chi(H(u,z,S,k),ell)*chi(3n,ell);
 ok(l===(ell===31n?0:1),'corrected Fricke class3 signature at every unramified genuine test');
 for(let r=0n;r<ell;r++){
  if(mod(f(r,k)-S,ell)===0n)continue;
  ok(mod(H(r,r,S,k),ell)===0n&&mod(dH(r,r,S,k),ell)!==0n,'distinguished root is simple on each retained row');
  let count=0;
  for(let rr=0n;rr<ell;rr++)if(mod(H(rr,r,S,k),ell)===0n)count++;
  ok(count<=4,'at most four root-sharing exceptional residue rows');
 }
}
for(const p1 of [13n,17n])for(const p2 of [19n,23n]){
 let local=[0,0], crt=0;
 for(let a=0n;a<p1;a++){
  local[0]+=chi(H(u,a,S,k)*H(u+1n,a,S,k),p1);
  for(let b=0n;b<p2;b++){
   const c2=myCRT(a,p1,b,p2),v2=H(u,c2,S,k)*H(u+1n,c2,S,k);
   crt+=chi(v2,p1)*chi(v2,p2);
  }
 }
 for(let b=0n;b<p2;b++)local[1]+=chi(H(u,b,S,k)*H(u+1n,b,S,k),p2);
 ok(crt===local[0]*local[1],'exact paired-probe Gram CRT factorization');
}
console.log('Verified actual separated nonpure native/switched eight-root class3, simple-root row separation, and exact two-prime Gram identity.');
