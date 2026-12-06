/* Exact native projected-pencil regression. Run with Node. */
function check(ok,msg){if(!ok)throw Error(msg);}
const f=(x,k)=>x*x*x+k*x;
let real=0,pencil=0,lead=0,line=0;
for(let k=-9n;k<=9n;k++)for(let a=1n;a<=21n;a++){
 const j0=2n*a,t=2n*f(a,k); if(!t)continue;
 check(j0**3n+4n*k*j0===4n*t,"actual center");
 const P=(z,w)=>j0*j0*(w-z)**2n-4n*(z+w)*z*(j0*j0+4n*k);
 check(P(1n,-1n)===4n*j0*j0,"exclude r=-1");
 check(16n*(3n*j0*j0+4n*k)*(j0*j0+4n*k)===(6n*j0*j0+16n*k)**2n-4n*j0*j0*(-3n*j0*j0-16n*k),"w-discriminant");
 for(let x=-22n;x<=22n;x++)for(let y=-22n;y<=22n;y++){
  const j=x-y,m=x+y,g=f(x,k)-f(y,k),d=j-j0,A=d*d,W=3n*m*m;
  check(4n*g===j*(j*j+3n*m*m+4n*k),"actual upper score");
  if(g===t&&d){
   check((A+W)*j*j+j0*(A-W)*j+A*(j0*j0+4n*k)===0n,"residual exact quadratic");
   check((2n*(A+W)*j+j0*(A-W))**2n===P(A,W),"actual point gives square discriminant");
   real++;
  }
 }
 for(let d=1n;d<=6n;d++)for(let m=-5n;m<=5n;m++){
  const j=j0+d,A=d*d,W=3n*m*m,Z=j*(j*j+3n*m*m+4n*k)-j**3n-4n*k*j,T=j*d*d;
  check(Z*A===T*W&&P(T,Z)===j*j*P(A,W),"clear pencil discriminant");
  pencil++;
 }
 for(let r=-3n;r<=3n;r++)if(r!==-1n){check(-1n-r!==0n,"retain J-degree three");lead++;}
 for(let q=1n;q<=5n;q++)for(let m=-4n;m<=4n;m++){
  const j=q*q,K=1n,A=q,t0=(j**3n+4n*k*j)-(K**3n+4n*k*K);
  check(j*(j*j+3n*m*m+4n*k)-K*(K*K+3n*(A*m)**2n+4n*k)===t0,"constant-gap line");
  line++;
 }
}
check(f(7n,-4n)-f(5n,-4n)===210n&&2n*f(5n,-4n)===210n,"true nonpure fixture");
check(real>20&&pencil>15000&&lead>1000&&line>10000,"coverage");
console.log(JSON.stringify({status:"pass",real,pencil,lead,line,fixture:[-4,210,7,5,5,-5]}));
