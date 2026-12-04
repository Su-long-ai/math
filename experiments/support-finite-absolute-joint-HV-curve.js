'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const mod=(z,p)=>(z%p+p)%p;
const inv=(z,p)=>{let e=p-2,a=mod(z,p),r=1;assert(a!==0,'unit');while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;};
const f=(x,k)=>x*x*x+k*x,df=(x,k)=>3*x*x+k;
const pp=(x=0,y=0,z=0)=>[x,y,z];
const add=(A,B,p)=>A.map((a,i)=>mod(a+B[i],p));
const dif=(A,B,p)=>A.map((a,i)=>mod(a-B[i],p));
const times=(A,B,p)=>A.map((_,n)=>mod(A.slice(0,n+1).reduce((r,a,i)=>r+a*B[n-i],0),p));
const sc=(A,b,p)=>A.map(a=>mod(a*b,p));
const fc=(A,k,p)=>add(times(times(A,A,p),A,p),sc(A,k,p),p);
const Q=(A,B,k,p)=>add(add(add(times(A,A,p),times(A,B,p),p),times(B,B,p),p),pp(k),p);
let coeff=0, exceptional=0, splitExamples=[];
const real=[[4,7,43,45],[6,61,112,118],[9,15,28,33],[12,24,37,42]];
for(const p of [13,17,19,23,29,31,37]){
 let rows=real.map(x=>x.map(a=>a%p)).filter(([x,y,u,v])=>
  mod(f(x,0)-f(y,0)-f(u,0)+f(v,0),p)===0&&x+y!==p&&u+v!==p&&x!==y&&u!==v&&[x,y,u,v].every(a=>a!==0));
 let fixture=null;
 for(let x=1;x<p&&!fixture;x++)for(let y=1;y<p&&!fixture;y++)if(y!==x&&mod(x+y,p)){
  const j=mod(x-y,p),G=mod(f(x,0)-f(y,0),p);
  for(let u=1;u<p&&!fixture;u++)for(let v=1;v<p;v++){
   const kk=mod(u-v,p);
   if(kk&&kk!==j&&mod(j+kk,p)&&mod(u+v,p)&&mod(j**3-kk**3,p)===0&&
     mod(f(u,0)-f(v,0),p)===G&&mod(f(x,0)-f(u,0),p)&&mod(x-u,p)&&mod(y-v,p)&&mod(2*G+j**3,p)){
    const J=mod(x-u,p),K=mod(y-v,p);
    if(mod(J*J-K*K,p))fixture=[x,y,u,v];
   }
  }
 }
 if(fixture){rows.push(fixture);splitExamples.push([p,fixture]);}
 for(const [x,y,u,v] of rows){
  const j=mod(x-y,p),k=mod(u-v,p),G=mod(f(x,0)-f(y,0),p),b1=mod(df(x,0)-df(y,0),p);
  if(!b1)continue;
  for(let h=1;h<p;h++)for(let s=1;s<p;s++)if(s!==k){
   const G1=mod(h*inv(j,p),p),G2=mod(h*s*inv(j*j*(k-s),p),p);
   const al=mod((G1-df(y,0))*inv(b1,p),p);
   const be=mod((G2-3*x*al*al+3*y*(al-1)*(al-1))*inv(b1,p),p);
   const A=pp(x,al,be),B=pp(y,al-1,be),X=pp(x),Y=pp(y);
   const GA=dif(fc(A,0,p),fc(B,0,p),p);
   assert(GA[0]===G&&GA[1]===G1&&GA[2]===G2,'formal additive fixed H boundary score');
   const D=dif(times(dif(A,X,p),Q(B,Y,0,p),p),times(dif(B,Y,p),Q(A,X,0,p),p),p);
   const N=dif(sc(Q(A,B,0,p),j,p),times(dif(A,B,p),Q(X,Y,0,p),p),p);
   const U=dif(fc(A,0,p),fc(X,0,p),p);
   assert(D[1]===mod(df(x,0)+df(y,0)-G1,p)&&D[2]===mod(3*(x+y)*al-3*y-G2,p),'true denominator first and second coefficient');
   coeff++;
   if(mod(h-2*G-j**3,p)===0){assert(D[1]===0&&U[1]!==0&&N[1]===mod(j*j,p),'exceptional denominator has unit linear U,N');exceptional++;}
  }
 }
}
assert(splitExamples.length>0,'genuine split-field same gap cubes examples');
console.log(JSON.stringify({coeff,exceptional,splitExamples}));