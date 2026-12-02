// node experiments/support_global_exact_lift_norm.js
"use strict";
function test(){
 const eq=(b,m)=>{if(!b)throw Error(m)}, cases=[[1,0,8,0],[2,3,-5,9]], out=[];
 for(const [a,b,c,d]of cases){let n1=0,n0=0,nz=0,firstTests=0,exc=0;const P=x=>((a*x+b)*x+c)*x+d,Q=(x,y)=>a*(x*x+x*y+y*y)+b*(x+y)+c;
 for(const p of [11,13,17])for(let x=1;x<=22;x++)for(let y=1;y<=22;y++)if(y!==x)for(let z=1;z<=22;z++)if(z!==x&&z!==y)for(let w=1;w<=22;w++)if(w!==x&&w!==y&&w!==z){
 const j=x-y,h=z-w,q=Q(x,y),v=Q(z,w),t=j*q-h*v; if(!t||t%p||j%p===0||h%p===0)continue;
 const m=1;let k=1;while((k*j-m*h)%p)k++;
 const U=(k*j-m*h)/p,V=(k*v-m*q)/p,T=t/p;
 eq(k*T===U*q-h*V,"carry identity");
 const W=k*x-p*U;
 const ex=k**3*(P(x)-t) - (a*W**3+b*W*W*k+c*W*k*k+d*k**3);
 eq(Number.isSafeInteger(ex)&&ex%h===0,"universal rational shift divisor");
 if(ex===0){exc++;const g=(u,v)=>v?g(v,u%v):Math.abs(u);
 eq(a%(k/g(k,W))===0,"rational root theorem on exceptional exact shift");}else firstTests++;
 if(U!==0){n1++;const L=m*U,N=k*V,B0=m*k*T-p*U*V;
 // identity cleared by 3(aL)^2: 3(aLj-2N)^2+[L(3a(x+y)+2b)]^2 equals fixed scalar
 const lhs=3*(a*L*j-2*N)**2+(L*(3*a*(x+y)+2*b))**2;
 const rhs=12*a*L*B0-12*a*c*L*L+12*N*N+4*b*b*L*L;
 for(const v0 of [lhs,rhs])eq(Number.isSafeInteger(v0),"active fixture requires exact safe integers");
 eq(lhs===rhs,"fixed positive definite norm");
 }else{n0++;eq(V!==0&&h*V===-k*T,"vertical direction fixes both gaps");
 const X=r=>3*a*r+b,J=X(x)-X(y),H=X(z)-X(w),S=X(x)+X(y),D=X(z)+X(w),K=9*a*c-3*b*b,T0=27*a*a*t;
 const C=4*T0-(J**3-H**3)-4*K*(J-H);
 eq(C===3*(J*S*S-H*D*D),"exact indefinite norm control");
 if(C===0){nz++;eq(J!==H&&4*T0===(J-H)*(J*J+J*H+H*H+4*K),"exceptional gap divisor");}
 }}
 eq(n1>100&&n0>0,"exercise both lift branches");out.push({polynomial:[a,b,c,d],nonzero_U:n1,zero_U:n0,zero_norm:nz,nonzero_first_divisor:firstTests,rational_preimage_hits:exc});}
 return out;
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());