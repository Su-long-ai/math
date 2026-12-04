'use strict';let elliptic=0,points=0,negative=0,flat=0,singular=0;
for(let kap=-4;kap<=4;kap++)for(let x=1;x<=30;x++)for(let y=1;y<=30;y++)if(x!==y)for(let t=-20;t<=20;t++)if(t){
 const f=z=>z**3+kap*z,G=f(x)-f(y);if(!G||4*kap**3+27*f(x)**2===0)continue;elliptic++;
 let a=t*G,z=Math.round(Math.sqrt(Math.max(0,a)));if(z*z!==a)continue;let X=-t*y,Y=t*z,AA=kap*t*t,B=t**3*f(x);if(Y*Y!==X**3+AA*X+B||(-t*x)**3+AA*(-t*x)+B!==0)throw Error('twist');points++;if(t<0)negative++;
}
for(const q of [17,23,37,53]){const m=z=>(z%q+q)%q;const inv=x=>{for(let a=1;a<q;a++)if(m(a*x)===1)return a;throw Error('denominator')};
for(let l=1;l<q;l++)for(let c=0;c<q;c++)for(let k=1;k<q;k++)for(let s=1;s<q;s++)if(k!==s){
 const X=m(l*k+c),Y=m(-l*s-c);const H=m(X*Y+s*(X*X-Y*Y)*inv(k-s));
 if(H!==m(-c*l*k+c*l*s+l*l*s*s-c*c))throw Error('opposite affine');flat++;
}}
for(let t=1;t<=15;t++)for(let K=1;K<=15;K++)if(Math.round(Math.sqrt(t*K))**2!==t*K)for(let j=-10;j<=10;j++)for(let k=-5;k<=5;k++){const U=j-2-2*k;let val=K*U**2-t*(1-k)**2;if(!val){if(2*K*U!==0||k!==1)throw Error('unexpected nonsingular norm point');singular++;}}
console.log(JSON.stringify({elliptic,points,negative,flat,singular}));