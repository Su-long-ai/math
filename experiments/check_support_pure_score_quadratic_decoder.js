(() => {
"use strict";
const check=(b,s)=>{if(!b)throw Error(s);};
const mod=(x,p)=>((x%p)+p)%p;
const cube=x=>x*x*x;
function scoreInfo(edge){
 const [X,Y,A,B]=edge.map(BigInt),h=Y-X,m=A-B,K=A+B-X-Y,u=A-X,v=B-X;
 const H=m-h,C=u*u-v*v-h*h,D=u**3n-v**3n-h**3n;
 const a=cube(X)-cube(Y),t=a+cube(A)-cube(B);
 const I=3n*C*C-4n*H*D,J=3n*C*h*h-2n*D*h-2n*H*h**3n;
 const QX=X*X+X*Y+Y*Y, QC=A*A+A*B+B*B, phi=QX*(A+B)-QC*(X+Y);
 check(2n*J===2n*h**4n-m*h*(3n*K*K+m*m+h*h),"J centre identity");
 check(I===h**4n-2n*J-m**4n,"I+2J and alpha fourth power");
 check(D*a+t*h**3n+3n*C*a*X+3n*t*h*h*X+3n*H*a*X*X+3n*t*h*X*X===0n,"actual pure quadratic score fibre");
 const d=S=>I*S*S+2n*J*t*S-h**4n*t*t;
 for(const S of [0n,t,a,1n,37n,-55n]){
    check(d(S)===-(h**4n)*(S-t)**2n-m**4n*S*S+
        m*h*(3n*K*K+m*m+h*h)*S*(S-t),"exact raw score discriminant");
    check((d(S)+h**4n*(S-t)**2n)%m===0n&&(d(S)+m**4n*S*S)%h===0n,
      "both exact virtual reductions on independent physical gaps");
 }
 check((d(a)===0n)===(phi===0n),"actual critical score iff the pure cofactor-sum condition");
 return {a,t,phi,d,X,Y,A,B,h,m,QX,QC,I,J};
}
const e=scoreInfo([55,85,93,87]),f=scoreInfo([72,74,26,66]),q=449n,p=599n;
check(e.t===-301896n&&f.t===e.t&&e.t%p===0n&&mod(e.a-f.a,q)===0n&&e.a!==f.a,
  "real pure pair retains both original marked primes");
check(mod(e.d(e.a),q)!==0n&&mod(f.d(f.a),q)!==0n,"both actual switched colours are noncritical");
let difference=mod(e.I*f.h**4n-f.I*e.h**4n,q)!==0n||mod(e.J*f.h**4n-f.J*e.h**4n,q)!==0n;
check(difference,"distinct own score branch sets at the original q despite common physical branch orbit");
const diagonal=scoreInfo([9,18,20,5]);
check(diagonal.phi===0n&&diagonal.t===2772n&&diagonal.a!==0n,"genuine exact diagonal is possible");
check(diagonal.QX===567n&&diagonal.QC===525n&&
  diagonal.t===21n*(diagonal.X**2n-diagonal.Y**2n+diagonal.A**2n-diagonal.B**2n)&&
  (diagonal.t*diagonal.X**2n)%diagonal.QX===0n,
 "rooted divisor certificate at a genuine exact critical score");
const result={real_primes:[599,449],actual_same_noncritical_score_mod449:Number(mod(e.a,q)),
  distinct_quadratic_score_branch_sets:true,two_virtual_gap_congruences:true,
  true_diagonal_fixture:{roots:[9,18,20,5],exact_t:2772,cofactor_divisor:567}};
if(typeof console!=="undefined")console.log(result);
return result;
})()
