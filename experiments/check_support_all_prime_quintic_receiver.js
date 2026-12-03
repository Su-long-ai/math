'use strict';function run(){
let models=0,tors=0,scaled=0,fiber=0,cut=0,shifts=0;const ck=(v,s)=>{if(!v)throw Error(s);};
for(const p of [7,11,13,17,19,23,29,31,37,41,43]){
const md=x=>(x%p+p)%p, mul=(a,b)=>md(a*b), pw=(a,n)=>{let o=1;while(n){if(n&1)o=mul(o,a);a=mul(a,a);n>>=1}return o;},inv=a=>pw(a,p-2),f=(a,k)=>md(a*a*a+k*a);
function add(a,b,A){if(!a)return b;if(!b)return a;const [x,y]=a,[u,v]=b;if(x===u&&md(y+v)===0)return null;let m=x===u?mul(md(3*x*x+A),inv(2*y)):mul(md(v-y),inv(u-x));let z=md(m*m-x-u);return[z,md(m*(x-z)-y)];}
for(const k of [0,1,2,md(-2)]){
 const A=md(-48*k*k);const den=D=>md(pw(D,2)*md(16*pw(k,3)+27*pw(D,2)));
 for(let h=1;h<p;h++){let zero=0;for(let D=0;D<p;D++)if(den(D)===den(md(D-h)))zero++;ck(zero<=3,'translated j denominator difference cubic');shifts++;}
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){const gap=md(x-y),D=md(f(x,k)-f(y,k));if(!D||!gap||!den(D))continue;
 let X=mul(12*D,inv(gap)),Y=mul(3*md(x+y),X),u=md(X-4*k),B=md(-128*pw(k,3)-432*D*D);
 ck(md(pw(u,3)+mul(A,u)+B-pw(Y,2))===0,'short model');models++;
 const v=pw(Y,2),psi3=md(3*pw(u,4)+6*mul(A,pw(u,2))+12*mul(B,u)-pw(A,2)),t4=md(pw(u,6)+5*mul(A,pw(u,4))+20*mul(B,pw(u,3))-5*mul(pw(A,2),pw(u,2))-4*mul(mul(A,B),u)-8*pw(B,2)-pw(A,3));
 const psi5=md(32*mul(pw(v,2),t4)-pw(psi3,3));let point=[u,Y],five=add(add(add(point,point,A),add(point,point,A),A),point,A);ck((five===null)===(psi5===0),'true fifth torsion');tors++;
 // For all pure changes of a score, scaling the actual finite-pole gap is compulsory.
 if(!k)for(let c=1;c<p;c++){ck(md(f(md(c*x),0)-f(md(c*y),0))===mul(pw(c,3),D),'pure shifted scale');scaled++;if(pw(c,3)!==1)continue;const want=mul(c,gap);for(let b=0;b<p;b++){const a=md(b+want);if(md(f(a,0)-f(b,0))!==D)continue;ck((a===mul(c,x)&&b===mul(c,y))||(a===md(-c*y)&&b===md(-c*x)),'source score privacy fixes cube-twisted gap');fiber++;}}
 }
 // Honest slope matching thresholds for the nonpure equal-score chart are independent of p splitting.
 if(k)for(let j=1;j<p;j++){let a=0;for(let D=1;D<p;D++){if(!den(D))continue;let X=md(mul(12*D,inv(j))-4*k),B=md(-128*pw(k,3)-432*D*D),v=md(pw(X,3)+A*X+B);let P=md(3*pw(X,4)+6*mul(A,pw(X,2))+12*mul(B,X)-pw(A,2)),T=md(pw(X,6)+5*mul(A,pw(X,4))+20*mul(B,pw(X,3))-5*mul(pw(A,2),pw(X,2))-4*mul(mul(A,B),X)-8*pw(B,2)-pw(A,3));if(md(32*mul(pw(v,2),T)-pw(P,3))===0)a++;}ck(a<=12,'explicit degree-12 bad-D menu');cut++;}
}}
return{actualChordShortModels:models,actualGroupFiveTests:tors,actualPureGapScalings:scaled,intrarowPureGapAmbiguities: fiber,positiveNonpureFixedGapScoreMenus:cut,nonzeroTranslatedInvariantMenus:shifts};}if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));