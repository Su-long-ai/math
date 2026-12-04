'use strict';
const p=109n, red=x=>(x%p+p)%p, check=(x,m)=>{if(!x)throw Error(m);};
const inv=a=>{for(let h=1n;h<p;h++)if(red(a*h)===1n)return h;throw Error('nonunit');};
const z=2n, roots=[1n,45n,63n];
const Q=(u,v)=>u*u+u*v+v*v;
const D=(x,y,u,v)=>(u-x)*Q(v,y)-(v-y)*Q(u,x);
const N=(x,y,u,v)=>(x-y)*Q(u,v)-(u-v)*Q(x,y);
const pc=(z,w,h)=>w*(w-1n)*h**3n-(1n+w)*(w-z)*h*h-(1n+z)*(w-z)*h-z*(z-1n);
const ac=(z,w)=>(1n-z)*(1n+w+w*w);
const bc=(z,w)=>(1n-w)*Q(1n,z);
function disc(z,w){
 const a=w*(w-1n),b=-(1n+w)*(w-z),c=-(1n+z)*(w-z),d=-z*(z-1n);
 return b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d;
}
function deriv(f,w){
 // Exact centered polynomial interpolation modulo p for the fixed degree-6 function.
 let s=0n;for(let i=0n;i<=6n;i++){
  let n0=1n,d0=1n;
  if(i===0n){let a=0n;for(let j=1n;j<=6n;j++)a=red(a-inv(j));s+=a*f(w);continue;}
  for(let j=1n;j<=6n;j++){if(j!==i){n0=red(n0*(-j));d0=red(d0*(i-j));}}
  d0=red(d0*i);
  s+=red(n0*inv(d0)*f(w+i));
 }
 return red(s);
}
function status(w){
 const a=red(ac(z,w)),b=red(bc(z,w)), d=red(disc(z,w));
 return {w:String(w),d:String(d),DU:roots.filter(h=>red(pc(z,w,h))===0n).map(String),
  NU:roots.filter(h=>red(a*h-b)===0n).map(String),
  DN:a?red(pc(z,w,red(b*inv(a))))===0n:null};
}
const A=[90n,17n,4n,13n,83n,11n].map(status);
for(let i=0;i<2;i++)check(A[i].d!=='0'&&A[i].DU.join()==String(roots[i+1])&&!A[i].NU.length&&!A[i].DN,'isolated simple D-U collision');
check(A[2].d!=='0'&&!A[2].DU.length&&A[2].NU.join()==='1'&&!A[2].DN,'isolated N-U identity collision');
for(let i=3;i<=4;i++)check(A[i].d!=='0'&&!A[i].DU.length&&A[i].NU.join()==='63'&&!A[i].DN,'isolated N-U primitive collision');
check(A[5].d==='0'&&deriv(w=>disc(z,w),11n)!==0n&&!A[5].DU.length&&!A[5].NU.length&&!A[5].DN,'isolated simple D-D collision');
for(const w of [90n,17n])check(deriv(s=>pc(z,s,red(w*inv(z))),w)!==0n,'D–U transverse at primitive slope');
for(const [w,k] of [[4n,1n],[13n,63n],[83n,63n]])check(deriv(s=>k*ac(z,s)-bc(z,s),w)!==0n,'N–U transverse');
for(const w of [0n,1n,45n,63n]){const a=status(w);check(a.d!=='0'&&!a.DU.length,'clean universal outer D,U');}
const T=red(Q(1n,z)*inv(z-1n));
check(red(-T*T-(1n+z)*T-z*(z-1n))!==0n,'N infinity inner root distinct from D inner roots');
check(red(disc(z,1n))!==0n,'both finite roots at boundary 1 simple');
const nAt=v=>(1n-z)*v*v+(1n+2n*z)*v-z-2n*z**3n;
check(red((1n+2n*z)**2n-4n*(1n-z)*(-z-2n*z**3n))!==0n,'two D-N affine fibre collision points distinct');
check(red(nAt(1n)*nAt(2n*z-1n))!==0n,'both affine D-N collisions are first order');
let c=0;
for(let x=-5n;x<=5n;x++)for(let y=-5n;y<=5n;y++)for(let u=-5n;u<=5n;u++)for(let v=-5n;v<=5n;v++){
 const j=x-y,r=u-v;
 check(D(x,y,u,v)+N(x,y,u,v)===(j-r)*(u-y)*(v-x),'literal exact N+D');
 c++;
}
console.log(JSON.stringify({certificatePrime:String(p),actualBranchCertificate:A,nonzeroDiscDerivativeAt11:String(deriv(w=>disc(z,w),11n)),exactLiteralCrossChecks:c}));
