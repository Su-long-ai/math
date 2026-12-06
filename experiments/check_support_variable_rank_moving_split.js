#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function step(F,d){
   // Horner F(v+sqrt(d)); coefficients each lie in Z[sqrt(d)].
   let A=[0n],B=[0n];
   for(let i=F.length-1;i>=0;i--){
     const a=Array(A.length+1).fill(0n),b=Array(B.length+1).fill(0n);
     for(let j=0;j<A.length;j++){a[j]+=d*B[j];a[j+1]+=A[j];b[j]+=A[j];b[j+1]+=B[j];}
     a[0]+=F[i];A=a;B=b;
   }
   while(A.length>1&&!A[A.length-1]&&!B[B.length-1]){A.pop();B.pop();}
   const G=Array(2*A.length-1).fill(0n);
   for(let j=0;j<A.length;j++)for(let k=0;k<A.length;k++)G[j+k]+=A[j]*A[k]-d*B[j]*B[k];
   return G;
 }
 const pVal=(X,p)=>{let n=0;while(X!==0n&&X%p===0n){X/=p;n++;}return n;};
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
 function inv(x,p){let a=p,b=m(x,p),u=0,v=1;while(b){const h=Math.floor(a/b);[a,b]=[b,a-h*b];[u,v]=[v,u-h*v];}ok(a===1,"unit");return m(u,p);}
 const ev=(F,x,p)=>{let s=0;for(let i=F.length-1;i>=0;i--)s=m(s*x+F[i],p);return s;};
 function trim(A){while(A.length&&!A[A.length-1])A.pop();return A;}
 function rem(A,B,p){A=[...A];const b=inv(B[B.length-1],p);for(let i=A.length-B.length;i>=0;i--){const j=m(A[i+B.length-1]*b,p);for(let t=0;t<B.length;t++)A[i+t]=m(A[i+t]-j*B[t],p);}return trim(A);}
 function squareFree(F,p){let A=F.slice(),B=trim(F.slice(1).map((x,i)=>m((i+1)*x,p)));while(B.length)[A,B]=[B,rem(A,B,p)];return A.length===1;}
 const allPr=[];
 for(let p=43;p<30000;p+=2){let b=false;for(let i=3;i*i<=p;i+=2)if(p%i===0){b=true;break;}if(!b)allPr.push(p);}
 function pow(a,e,p){let r=1;a=m(a,p);while(e){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;}
 const chi=(a,p)=>pow(a,(p-1)/2,p);
 const source=[[3n,13n],[6n,16n]],target=[[4n,10n],[9n,15n]],f=x=>x**3n+2n*x, g=([x,y])=>f(x)-f(y);
 const cc=R=>[g(R),(R[0]-R[1])**2n],dif=(x,y)=>[x[0]*y[1]-y[0]*x[1],x[1]*y[1]];
 const [a,b,c,d]=[...source,...target].map(cc), A=405n,B=77n;
 const ab=dif(a,b),cd=dif(c,d),ac=dif(a,c),bd=dif(b,d);
 ok(g(source[0])-g(source[1])===g(target[0])-g(target[1]),"actual source lag");
 ok(A*ab[1]*cd[1]*ac[0]*bd[0]===B*ab[0]*cd[0]*ac[1]*bd[1],"actual measured 405/77");
 let testedGood=0,splitGood=0,groups=0,oddJ=0,shiftedFixtures=0,largestDegree=0;
 for(const Ds of [[2n,3n,5n,7n,11n],[-10n,219n,390n,7n,11n,17n,19n]]){
   let F=[0n,1n];
   for(const D of Ds)F=step(F,D);
   const deg=F.length-1,e=Ds.at(-1);
   ok(deg===2**Ds.length&&F[deg]===1n&&F[0]!==0n,"exact fixed moving degree");
   largestDegree=Math.max(largestDegree,deg);
   for(const di of Ds.slice(0,-1)){
      const num=256n*(e*e-di*e+di*di)**3n,den=e*e*di*di*(e-di)**2n;
      for(const p of [3n,5n,7n,11n,13n,17n,19n,73n])if(di%p===0n&&e%p!==0n){
         ok(pVal(num,p)-pVal(den,p)===-2,"mandated bad reduction at each selected squarefree prime");oddJ++;
      }
   }
   let ns=0,ss=0,fixture=false;
   for(const p of allPr){
     if(Ds.some(x=>x%BigInt(p)===0n))continue;
     const split=Ds.every(x=>chi(Number(m(x,BigInt(p))),p)===1);
     if((split&&ss>=2)||(!split&&ns>=9))continue;
     const Cp=F.map(x=>Number(m(x,BigInt(p))));
     if(!squareFree(Cp,p))continue;
     const roots=[];
     for(let x=0;x<p;x++)if(ev(Cp,x,p)===0)roots.push(x);
     ok(roots.length===(split?deg:0),"regular Frobenius roots iff all selected fields split");
     if(split){
       ss++;splitGood++;
       let vals=[0];
       for(const R of Ds){
         const q=Number(m(R,BigInt(p)));let v=1;while(m(v*v,p)!==q)v++;
         vals=vals.flatMap(x=>[m(x+v,p),m(x-v,p)]);
       }
       ok(new Set(vals).size===deg&&vals.every(v=>ev(Cp,v,p)===0),"exact sign-conjugate root allocation");
       if(!fixture&&B%BigInt(p)!==0n){
         const k=m(roots[0]-Number(A)*inv(Number(B),p),p),q=BigInt(p),X=A+BigInt(k)*B;
         const Fh=F.reduce((v,a,i)=>v+a*X**BigInt(i)*B**BigInt(deg-i),0n);
         ok(gcd(X,B)===1n&&Fh%q===0n,"same real ratio evaluated in an admissible translated fixed filter");
         shiftedFixtures++;fixture=true;
       }
     } else ns++;
     testedGood++;
     if(ns>=9&&ss>=2&&fixture)break;
   }
   ok(ss>=1&&ns>=5&&fixture,"both split and nonsplit prime coverage");groups++;
 }
 ok(groups===2&&largestDegree===128&&oddJ>=7,"beyond rank four and genuine conductor tests");
 log("PASS "+groups+" exact integer norm towers up to degree "+largestDegree+", "+testedGood+" good primes ("+splitGood+" fully split), "+oddJ+" true j-pole valuations, "+shiftedFixtures+" literal 405/77 shifted-interior fixtures");
}
run(console.log);
