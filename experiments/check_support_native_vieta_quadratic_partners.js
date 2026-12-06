// Run: node experiments/check_support_native_vieta_quadratic_partners.js
function check(x,message){if(!x)throw Error(message);}
function abs(x){return x<0n?-x:x;}
function mod(x,p){return (x%p+p)%p;}
function sf(x){
 if(x===0n)return 0n;let a=abs(x),s=x<0n?-1n:1n;
 for(let p=2n;p*p<=a;p++){let parity=false;while(a%p===0n){a/=p;parity=!parity;}if(parity)s*=p;}
 return s*a;
}
function f(x,k){return x**3n+k*x;}
function lag(x,y,X,Y,k){
 const u=x-X,v=y-Y,H=x+X,J=y+Y,t=f(x,k)+f(y,k)-f(X,k)-f(Y,k);
 const W=u**3n+v**3n;if(!W||!t)return;
 const A=3n*(H*u*u+J*v*v),B=3n*(H*H*u+J*J*v)+4n*k*(u+v),C=H**3n+J**3n+4n*k*(H+J);
 check(B===4n*t-W,"Vieta quadratic exact coefficient");
 for(const tau of [-3n,-1n,0n,1n,4n]){
  const direct=f(H+tau*u,4n*k)+f(J+tau*v,4n*k);
  check(direct===W*tau**3n+A*tau**2n+B*tau+C,"physical line parametric coefficients");
  check(W*(direct-C)+A*B===(W*tau+A)*(W*tau*tau+B),"exact rational-level factor");
 }
 const Z=W*(W-4n*t),d=sf(Z);
 if(d!==0n){
  let j=0n, high=abs(Z/d)+1n;
  while(high-j>1n){const m=(j+high)/2n;if(m*m<=Z/d)j=m;else high=m;}
  check(d*j*j===Z&&(W-2n*t)**2n-d*j*j===4n*t*t,"fixed Pell norm");
 }
 return {t,W,A,B,d,DeltaNum:-B};
}
function fixture(){
 const a=lag(15n,37n,9n,48n,0n),b=lag(10n,18n,5n,40n,0n),p=23n;
 check(a.t===-57293n&&b.t===a.t&&a.W===-1115n&&b.W===-10523n,"true eight-root score and gap fixtures");
 check(a.d===-254283555n&&b.d===-2300843427n,"distinct actual negative square classes");
 for(const D of [a,b]){
  check(mod(D.W,p)!==0n&&mod(D.DeltaNum-D.W,p)===0n,"same old q Hensel gates");
  let z=1n,Q=p;
  for(let i=0;i<4;i++){
   const hits=[];for(let j=0n;j<p;j++)if(mod((z+j*Q)**2n*D.W-D.DeltaNum,Q*p)===0n)hits.push(z+j*Q);
   check(hits.length===1,"unique actual lift to next digit");z=hits[0];Q*=p;
  }
  check(mod(z,p)===1n&&mod(z*z*D.W-D.DeltaNum,Q)===0n,"same rational-coeff quadratic lift");
 }
}
fixture();
let total=0;
for(let k of [0n,-7n,5n])for(let x=1n;x<=9n;x++)for(let y=1n;y<=9n;y++)
for(let X=1n;X<=9n;X++)for(let Y=1n;Y<=9n;Y++)
 if(new Set([x,y,X,Y]).size===4&&lag(x,y,X,Y,k))total++;
console.log("PASS real eight-root fixture, 4 old-prime Hensel digits each, "+total+" signed integer secants");
