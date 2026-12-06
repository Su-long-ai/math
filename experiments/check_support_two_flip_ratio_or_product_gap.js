"use strict";
const mod=(x,m)=>(x%m+m)%m;
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){const z=x%y;x=y;y=z;}return x;}
const assert=(x,s)=>{if(!x)throw Error(s);};
const f=(x,k)=>x**3n+k*x, S=([a,b,c,d],k)=>f(b,k)+f(c,k), t=([a,b,c,d],k)=>f(a,k)+f(d,k)-f(c,k)-f(b,k);
function check(E,F,k,s0,t0){
 const [x,y,u0,v]=E,[a,b,c,d]=F,m0=253n,q=11n,j=x-y,k0=u0-v,r=d-b,u=c-a,g=f(x,k)-f(y,k),G=f(d,k)-f(b,k),P=j*k0,W=2n*g-t0,Z=2n*G-t0;
 assert(t(E,k)===t0&&t(F,k)===t0&&mod(S(E,k),m0)===s0&&mod(S(F,k),m0)===s0,"same real matching group and old t");
 assert(E.every((x,i)=>mod(x-F[i],q)===0n)&&new Set([...E,...F]).size===8&&new Set([...E,...F].map(x=>mod(x,m0))).size===8,"real two-slot chart and globally injective dictionary");
 const Nm=(g-G)*(P-r*u),Np=(g+G-t0)*(P-r*u),Dm=(j-r)*(k0-u),Dp=(j+u)*(k0+r); 
 assert([Nm,Np,Dm,Dp].every(x=>mod(x,q)!==0n),"two native true unscaled phases units");
 let aR=Nm*Dp,bR=Np*Dm,cR=gcd(aR,bR);aR/=cR;bR/=cR;
 const A=W*(bR*(k0+r)+aR*(j-r)),B=W*(bR*j*(k0+r)-aR*k0*(j-r)),C=bR*(k0+r)-aR*(j-r),D=bR*j*(k0+r)+aR*k0*(j-r);
 const R=A*D-B*C,value=C*u+D;
 assert(mod(C,q)!==0n&&R!==0n&&value!==0n&&Z*value===A*u+B&&R%value===0n,"actual single-ratio linear denominator and divisor price");
 let mm=Nm*Np,nn=Dm*Dp,g0=gcd(mm,nn);mm/=g0;nn/=g0;
 const Hr=(j-r)*(k0+r),U0=nn*W*W*r*r+4n*mm*Hr,V0=-2n*nn*W*W*P*r-4n*mm*Hr*(k0-j),K0=nn*W*W*P*P-4n*mm*Hr*P;
 const disc=V0*V0-4n*U0*K0;
 assert(nn*(Z*(P-r*u))**2n===U0*u*u+V0*u+K0,"true product quadratic in the missing gap");
 assert(mod(U0,q)!==0n&&mod(disc,q)!==0n&&disc===16n*mm*Hr**2n*(mm*(j+k0)**2n-nn*W*W*P),"actual nonzero product determinant and leading coefficient");
 return {r:String(r),u:String(u),ratio:[String(aR),String(bR)]};
}
const pure=check([1263n,1233n,742n,645n],[680n,56n,709n,348n],0n,16n,-253n);
const nonpure=check([684n,560n,680n,554n],[90n,76n,86n,70n],2n,106n,-3036n);
console.log("Real two-H ratio and product plus fixed gap:",JSON.stringify({pure,nonpure}));
