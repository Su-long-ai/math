(() => {
"use strict";
const check=(ok,info)=>{if(!ok)throw Error(info);};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;}
function P(x,k){return x*x*x+k*x;}
function disc(a,b,c,d){return b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d;}
function data(roots,k){
 const [X,Y,A,B]=roots,h=Y-X,a0=A-X,b0=B-X,H=a0-b0-h;
 const C=a0*a0-b0*b0-h*h,D=a0**3n-b0**3n-h**3n;
 const a=P(X,k)-P(Y,k),t=a+P(A,k)-P(B,k),l=A-B,L=l*(A-Y);
 return {X,Y,A,B,H,C,D,a,t,l,L};
}
function verify(label, k, z, expectedT, pure){
 const {H,C,D,a,t,l,L}=data(label,k);
 check(t===expectedT&&t!==0n&&a!==0n&&t!==a,"actual nonzero scores and level");
 check(gcd(l,H)!==0n&&t%gcd(l,H)===0n,"exact primitive companion gap");
 const z1 = z + t-a;
 // Fixed supplied F0(a',Z)=Z-z-(a'-a). Its exact hit has Z=z;
 // specializing a'=t tests Z=z1. For a monic linear F0 the
 // resultant is direct evaluation of the branch polynomial.
 const B = pure ? (Z)=>
      (81n*C*C*H*H-108n*D*H**3n)*Z*Z+(108n*C**3n-162n*D*C*H)*t*Z-27n*D*D*t*t
    : (Z)=>disc(D,3n*Z*C,(3n*Z*Z+k)*H,-t);
 const g = pure ? Z=>-27n*(Z-t)**2n : Z=>-4n*k**3n-27n*(P(Z,k)-t)**2n;
 check(B(z)===0n&&g(z)!==0n,"exact nonvirtual rational branch label");
 check((B(z1)-B(z))%l===0n,"true a=t congruence for fixed moving label");
 check((B(z1)-H**6n*g(z1))%L===0n&&g(z1)!==0n,"exact virtual resultant at a=t");
 check((t**6n*g(z1))%l===0n,"companion gap divides fixed nonzero virtual resultant budget");
 return {t:t.toString(),branch:z.toString(),lambda:l.toString(),virtualOffFibre:true};
}
const nonpure=verify([286n,322n,358n,334n],-104475n,143n,-115884n,false);
const pure=verify([20n,21n,22n,27n],0n,-14256n,-10296n,true);
const pN=data([286n,322n,358n,334n],-104475n);
// The nonpure exact branch has relative double root r=-1/2.
const b=143n,L=(3n*b*b-104475n)*pN.H;
check(-pN.D+6n*b*pN.C-4n*L-8n*pN.t===0n,"exact nonpure branch value");
check(3n*pN.D-12n*b*pN.C+4n*L===0n,"exact nonpure repeated root");
check(-3n*pN.D+6n*b*pN.C!==0n,"nonpure double root not triple");
// The pure cube branch has repeated normalized slope u=-1/6.
const pP=data([20n,21n,22n,27n],0n);
check(3n*pP.D-36n*pP.C+108n*pP.H===0n,"exact pure critical derivative");
check((-pP.D+18n*pP.C-108n*pP.H)*(-14256n)===216n*pP.t,"exact finite pure cube branch");
const result={nonpure,pure,exact_resultant_to_fixed_divisor:true};
if(typeof console!=="undefined")console.log(result);
return result;
})()
