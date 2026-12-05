"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const ck=(b,s)=>{if(!b)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
function inv(a,p){let r0=p,r1=mod(a,p),t0=0n,t1=1n;while(r1){const k=r0/r1;[r0,r1]=[r1,r0-k*r1];[t0,t1]=[t1,t0-k*t1];}ck(r0===1n,"inverse nonunit");return mod(t0,p);}
function sqrt(x){ck(x>=0n,"negative sqrt");let a=0n,b=x+1n;while(a+1n<b){const c=(a+b)/2n;if(c*c<=x)a=c;else b=c;}ck(a*a===x,"noninteger exact square root");return a;}
function test(){
 const cube=x=>x*x*x,rows=new Map();
 let found;
 outer: for(let a=1;a<=26;a++)for(let b=1;b<=26;b++)for(let c=1;c<=26;c++)for(let d=1;d<=26;d++){
  if(new Set([a,b,c,d]).size!==4)continue;
  const g=cube(a)-cube(b),w=cube(c)-cube(d),D=g-w,j=a-b,jp=c-d;
  if(D<=0||j===jp||j*(a+b)**2===jp*(c+d)**2)continue;
  const R={g,w,D,j,jp,head:c,raw:[a,b,c,d],U:f(jp,j-jp)};
  let L=rows.get(D);if(!L){L=[];rows.set(D,L);}
  if(L.length>=2){
   for(let q of [5,7,11,13])if(D%q){
    for(let B of L)if(B.head!==R.head&&(R.head-B.head)%q===0&&B.g!==g&&!B.raw.some(x=>R.raw.includes(x))&&!eq(B.U,R.U)){
     for(let T of L)if((T.head-B.head)%q&&!T.raw.some(x=>R.raw.includes(x)||B.raw.includes(x))&&!eq(T.U,R.U)&&!eq(T.U,B.U)){
      // Opposite row = reverse-swap(T), its first score is D−g_T.
      const t1=R.g-(D-T.g),t2=B.g-(D-T.g);if(t1%q&&t2%q){found={R,B,T,q,D,t1,t2};break outer;}
     }
    }
   }
  }
  L.push(R);
 }
 ck(found,"true twelve distinct raw roots");
 const {R,B,T,q,D,t1,t2}=found;
 let h=1000+Number(mod(BigInt(R.head-T.head-1000),BigInt(q)));
 ck((R.head-T.head-h)%q===0&&(B.head-T.head-h)%q===0&&(R.head-B.head)%q===0,"actual common h and before-target q divisor");
 const prime=[];
 for(let p=41;p<3000;p++){let r=2;while(r*r<=p&&p%r)r++;if(r*r>p)prime.push(BigInt(p));}
 function packets(A,t){
  let sums=[];
  for(let c of [1001n,1002n,1003n]){
   const val=sub(div(f(D),sub(A.U,f(c))),div(f(D),sub(T.U,f(c))));
   let N=0,P=1n;
   for(let p of prime){if(val[1]%p===0n||BigInt(D*t)%p===0n)continue;const h=mod(val[0]*inv(val[1],p),p);
    if(h>=1n&&h<=36n){P*=p;N++;if(P>2n*abs(val[0])*val[1])break;}
   }
   ck(P>2n*abs(val[0])*val[1],"legitimate superlinear reciprocal modulus");
   sums.push({num:N,height:String(P)});
  }
  return sums;
 }
 return {D,smallQ:q,h,t1,t2,source1:R.raw,source2:B.raw,target:T.raw,superlinear1:packets(R,t1),superlinear2:packets(B,t2)};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
