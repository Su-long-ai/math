(() => {
"use strict";
const check=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,p)=>((x%p)+p)%p;
const product=(a,b)=>{
 const r=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];
 return r;
};
const polyEval=(a,x)=>a.reduceRight((r,b)=>r*x+b,0);
function T3(X,Y,A){
 const S=A-X+2*Y,P=Y**2-(A-X)*(Y-2*X);
 return product([-A,1],[P,-S,1]);
}
function T4(X,Y,A){
 const N=(x,d)=>[x*x-d*x+d*d,-2*x+d,1];
 return product(N(X,A-Y),N(Y,A-X));
}
function squareTests(X,Y,A,B){
 const h=Y-X,m=A-B,K=A+B-X-Y,u=A-X,v=B-X,H=m-h,C=u*u-v*v-h*h,D=u**3-v**3-h**3;
 const psi=C*C-H*D, Q1=3*K*K+(m-h)**2,Q2=3*K*K+(m+h)**2;
 const I=3*C*C-4*H*D,J=3*C*h*h-2*D*h-2*H*h**3;
 check(psi===(A-Y)*polyEval(T3(X,Y,A),B),"exact cubic square detector in actual B");
 check(Q1*Q2===16*polyEval(T4(X,Y,A),B),"exact quartic square detector in actual B");
 check(4*(J*J+I*h**4)===m*m*h*h*Q1*Q2,"exact score quadratic discriminant");
 return {psi,Q:Q1*Q2};
}
for(const E of [[49,37,28,45],[1,2,3,13],[55,85,93,87],[9,18,20,5],[1,4,2,3]]) squareTests(...E);
const T7=(X,Y,A)=>product(T3(X,Y,A),T4(X,Y,A));
const C3=new Map(),C4=new Map(),C7=new Map();
for(let X=1;X<=19;X++)for(let Y=1;Y<=19;Y++)for(let A=1;A<=19;A++){
 if(new Set([X,Y,A]).size<3)continue;
 for(const [t,map] of [[T3,C3],[T4,C4],[T7,C7]]){
  const key=t(X,Y,A).join();map.set(key,(map.get(key)||0)+1);
 }
}
const maxima=[Math.max(...C3.values()),Math.max(...C4.values()),Math.max(...C7.values())];
check(maxima[0]<=6&&maxima[1]<=24&&maxima[2]<=210,"actual integer front inverse capacities");

function cmul(a,b,p){return product(a,b).map(x=>mod(x,p));}
function cpow(a,e,p){let r=1;for(;e;e>>=1,a=mod(a*a,p))if(e&1)r=mod(r*a,p);return r;}
function inv(a,p){return cpow(a,p-2,p);}
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
function rem(a,b,p){
 a=trim(a.slice());
 while(a.length>=b.length){
  const c=mod(a.at(-1)*inv(b.at(-1),p),p),j=a.length-b.length;
  for(let i=0;i<b.length;i++)a[j+i]=mod(a[j+i]-c*b[i],p);
  trim(a);
 }
 return a;
}
function squareFree(t,p){
 let a=t.map(x=>mod(x,p)),b=trim(a.slice(1).map((x,i)=>mod(x*(i+1),p)));
 while(b.length)[a,b]=[b,rem(a,b,p)];
 return a.length===1;
}
function leg(v,p){v=mod(v,p);if(!v)return 0;return cpow(v,(p-1)/2,p)===1?1:-1;}
const l=97,lp=101,M=l*lp;
let gramSummary=[];
for(const [poly,weight] of [[T3,([X,Y,A])=>A-Y],[T4,()=>16]]){
 // These distinct true front labels agree at just one of the two
 // auxiliary primes. The local Gram bound must allow that case.
 const U=[49,37,28],U2=[49+l,37,28],A=poly(...U),B=poly(...U2);
 check(A.every((x,i)=>mod(x-B[i],l)===0)&&!A.every((x,i)=>mod(x-B[i],lp)===0),
   "actual front labels one-prime but not two-prime equal");
 for (const prime of [l,lp])check(squareFree(A,prime)&&squareFree(B,prime),"test polys good at both primes");
 const kernel=(b,p)=>leg(weight(U)*polyEval(A,b),p)*leg(weight(U2)*polyEval(B,b),p);
 // Evaluate at residues explicitly before multiplying to keep the
 // exact Number integer arithmetic below its representable range.
 let GL=0,GP=0,G=0;
 for(let b=0;b<l;b++)GL+=kernel(b,l);
 for(let b=0;b<lp;b++)GP+=kernel(b,lp);
 for(let b=0;b<M;b++)G+=kernel(b%l,l)*kernel(b%lp,lp);
 check(G===GL*GP,"exact CRT two-test Gram factorization");
 check(Math.abs(GP)<=Math.floor((2*A.length-3)*Math.sqrt(lp)),"bounded-degree off-label character Gram");
 gramSummary.push([GL,GP,G]);
}
const p=311,q=67003,C=[49,37,28,45],D=[1,2,3,13];
const prime=x=>x>1&&Array.from({length:Math.floor(Math.sqrt(x))-1},(_,i)=>i+2).every(i=>x%i);
const score=([X,Y])=>X**3-Y**3,level=([X,Y,A,B])=>X**3-Y**3+A**3-B**3;
const all=[...C,...D];
check(prime(p)&&prime(q)&&new Set(all).size===8,"true original prime labels and eight distinct roots");
check(level(C)===-2177&&level(D)===level(C)&&level(C)%p===0&&level(C)%q!==0&&
   score(C)!==score(D)&&mod(score(C)-score(D),q)===0,"original native and switched marks stay attached");
for(const prime of [p,q]){
 check(new Set(all.flatMap(x=>[mod(x**3,prime),mod(-(x**3),prime)])).size===16&&
 new Set(all.map(x=>mod(3*x*x,prime))).size===8,"both original signed scores and derivatives separated");
}
check(squareTests(...C).psi===204**2,"true exact-square switch on same marked eight roots");
check(squareTests(1,4,2,3).Q===8**2,"exact real rational quadratic score-branch fixture");
// A genuinely common NONRATIONAL branch field on the original same eight roots.
const E=[20,19,3,8],F=[10,16,26,24],p2=41,q2=223;
const T2=level(E),u2=score(E)-score(F);
check(T2===656&&level(F)===T2&&T2%p2===0&&u2===4237&&u2%q2===0,
  "true common-field original marks");
const de=squareTests(...E).psi,df=squareTests(...F).psi;
check(de===5*40**2&&df===5*32**2&&de*df===6400**2,
  "two genuine distinct physical switches have the same moving quadratic field");
for(const l of [p2,q2])check(new Set([...E,...F].flatMap(x=>[mod(x**3,l),mod(-(x**3),l)])).size===16,"same-field pair is not a signed-score alias");
const s0=score(E)+E[2]**3,c0=score(F);
check(T2===s0-E[3]**3&&u2===s0-c0-E[2]**3,"two original divisor labels genuinely one-sided in resliced cells");
const result={maximum_integer_front_collisions:maxima,common_nonrational_field_fixture:{p:p2,q:q2,t:T2,field_squareclass:5},complete_CRT_grams:gramSummary,
 original_prime_marks:[p,q],true_native_level:-2177,first_shape_discriminant_square:41616,
 separate_true_score_branch_square:64};
if(typeof console!=="undefined")console.log(result);
return result;
})()
