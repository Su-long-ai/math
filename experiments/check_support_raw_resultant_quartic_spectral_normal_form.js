'use strict';
function run(){let cases=0,freq=0,rows=0,rat=0,max=0;
const mod=(x,p)=>(x%p+p)%p,assert=(b,s)=>{if(!b)throw Error(s)},inv=(x,p)=>{for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error('inverse')};
for(const p of [5,7,11,13,17]){
 const e=Array.from({length:p},(_,t)=>[Math.cos(2*Math.PI*t/p),Math.sin(2*Math.PI*t/p)]);
 for(let z=1;z<p;z++){const i4=inv(4*z,p),i8=inv(8*z,p);
 for(let xi=0;xi<p;xi++)for(let eta=0;eta<p;eta++)for(let c=0;c<3;c++){
 const nu=mod(eta+c*c+xi,p),L=Array(p).fill(0),B=Array(p).fill(0),D=Array(p).fill(0),C=Array(p).fill(0);
 for(let d=0;d<p;d++){let h=d*d;if(mod(eta-nu-4*z*h,p)===0){
 for(let u=0;u<p;u++)B[mod(z*u*u-i4*eta*nu+xi*d,p)]+=p;
 D[mod(xi*d-i4*eta*nu,p)]++;C[mod(xi*d-i8*(eta*eta+nu*nu)+2*z*h*h,p)]++;
 }
 for(let v=0;v<p;v++)for(let w=0;w<p;w++)L[mod(z*(h*h-2*h*(v+w)+(v-w)**2)+xi*d+eta*w-nu*v,p)]++;}
 assert(D.every((v,i)=>v===C[i]),'dechirp');let ofs=L[0]-B[0];assert(L.every((v,i)=>v-B[i]===ofs),'double Fourier identity in cyclotomic ring');cases++;
 }
 for(let k=0;k<p;k++)for(let xi=0;xi<p;xi++){let a=0,b=0;for(let h=0;h<p;h++){let [x,y]=e[mod(2*z*h**4-4*z*k*h*h+xi*h,p)];a+=x;b+=y;}max=Math.max(max,Math.hypot(a,b)/Math.sqrt(p));freq++;}
 }
 for(let x=0;x<p;x++)for(let u=0;u<p;u++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
 let inv2=(p+1)/2,s=mod((x+u)*inv2,p),t=mod((a+b)*inv2,p),v=mod(((x-u)*inv2)**2,p),w=mod(((a-b)*inv2)**2,p),h=(s-t)**2;
 assert(mod((x-a)*(x-b)*(u-a)*(u-b),p)===mod(h*h-2*h*(v+w)+(v-w)**2,p),'physical identity');rows++;
 }
}
const p=101,f=x=>x*x*x-x,tt=1999800,Z=[4,8,17,25,35].map(v=>[v+200,10*v+999,10*v+1001,v]);const sy=x=>Math.min(mod(x,p),mod(-x,p));assert(new Set(Z.flat().map(sy)).size===4*Z.length&&new Set(Z.flat().map(x=>sy(f(x)))).size===4*Z.length,'global old dictionary');
for(let z of Z)assert(f(z[0])+f(z[1])-f(z[2])-f(z[3])===tt&&tt%p===0,'old genuine level');
for(let k of [0,2]){const RR=(i,j)=>{let x=Z[i][k],u=Z[i][k+1],a=Z[j][k],b=Z[j][k+1];return (x-a)*(x-b)*(u-a)*(u-b)};
 for(let z=1;z<=5;z++){let sum=0,gram=0;for(let i=0;i<5;i++)for(let l=0;l<5;l++){let re=0,im=0;for(let j=0;j<5;j++){let s=2*Math.PI*mod(z*(RR(i,j)-RR(l,j)),p)/p;re+=(j+1)*Math.cos(s);im+=(j+1)*Math.sin(s);
 for(let v=0;v<5;v++){let c=mod(RR(i,j)-RR(l,j)-RR(i,v)+RR(l,v),p);
 sum+=(i+1)*(l+1)*(j+1)*(v+1)*Math.cos(2*Math.PI*mod(z*c,p)/p);rat++;}}
 gram+=(i+1)*(l+1)*(re*re+im*im);}
 assert(Math.abs(sum-gram)<1e-7,'weighted raw four-corner curl');}}
assert(max<3.000001,'finite Weil check');return {cyclotomicTransforms:cases,quarticFrequencies:freq,actualOrderedResidueQuartets:rows,oldWeightedRectangles:rat,maxNormalized:max};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));