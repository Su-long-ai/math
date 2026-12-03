'use strict';
function check(){
const zz=x=>BigInt(x), abs=x=>x<0n?-x:x;
const n=28, primes=[7n,11n,13n,17n,19n,23n], ck=(x,msg)=>{if(!x)throw Error(msg)};
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a;}
function F(a,b=1n){if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g];}
const times=(x,y)=>F(x[0]*y[0],x[1]*y[1]),minus=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),equal=(x,y)=>x[0]===y[0]&&x[1]===y[1],md=(x,p)=>(x%p+p)%p;
let actual=0,modChecks=0,nontrivial=0,hZero=0,degreeChecks=0;
for(const k of [0n,2n,-3n]){
const f=a=>a*a*a+k*a, R=(a,b)=>a*a+a*b+b*b+k;
const samples=[[2,8,12,17],[7,3,9,6],[4,6,7,10],[2,3,4,6],[1,5,6,10],[10,3,13,4],[20,17,14,12],[16,6,14,4],[20,6,18,12],[22,9,19,8],[11,2,16,5],[4,2,10,5],[18,6,8,4],[2,6,7,9],[3,5,10,14],[8,6,12,14]].map(r=>r.map(zz));
const score=(a,b)=>f(a)-f(b), T=new Map(samples.map(([x,y,v,u])=>[score(x,y)-score(v,u),[]]).filter(([t])=>t!==0n));
const chords=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)if(i!==j){let x=zz(i),y=zz(j);chords.push([x,y,score(x,y)]);}
for(const [x,y,g] of chords)for(const [v,u,g2] of chords){const t=g-g2, arr=T.get(t);if(arr&&new Set([x,y,v,u]).size===4)arr.push([x,y,v,u]);}
function port(X,Y,a,b){const G=score(X,Y),D=score(a,b),j=X-Y,q=a-b,r=a-X,s=b-Y,delta=G-D,N=(f(a)-f(X))*(j*j*R(a,b)-G*q),den=j*G*(r*R(b,Y)-s*R(a,X));if(!G||!D||!delta||!r||!s||!(s-r)||!N||!den)return null;return {G,D,z:F(r,s-r),theta:F(N,den)};}
for(const [t,arr] of T)for(const [x,y,v,u] of arr)for(const [a,b,c,d] of arr){if(new Set([x,y,v,u,a,b,c,d]).size!==8)continue;const P=port(x,y,a,b),E=port(v,u,c,d),back=port(c,d,v,u),back1=port(a,b,x,y);if(!P||!E||!back||!back1)continue;ck(E.G===P.G-t&&E.D===P.D-t,'actual shifted scores');const H=times(F(P.G-P.D),minus(P.z,E.z)),Q=times(P.theta,back.theta),reverse=times(back1.theta,E.theta);
ck(equal(Q,times(F(-E.G,E.D),times(P.theta,E.theta))),'old folded quotient');
ck(equal(reverse,times(F(P.G*E.D,P.D*E.G),Q)),'nontrivial exact reversal');if(!equal(Q,reverse))nontrivial++;
const det=(a-x)*(d-u)-(c-v)*(b-y), lp=(b-y)-(a-x),lq=(d-u)-(c-v);
ck(H[1]*(P.G-P.D)*det===H[0]*lp*lq,'exact determinant voltage');if(H[0]===0n)hZero++;else ck((H[0]*lp*lq)%(P.G-P.D)===0n,'true divisibility for reduced voltage numerator');
for(const p of primes)if(t%p===0n&&P.D%p&&E.D%p&&P.G%p&&E.G%p&&Q[1]%p&&reverse[1]%p){ck(md(Q[0]*reverse[1]-reverse[0]*Q[1],p)===0n,'old reduction restores reversal');modChecks++}actual++;}
}
for(let L=1;L<=20;L++)for(let q=0;q<=L;q++)for(let r=0;r<=L;r++){const d=2*L+q;ck(d>=3*q,'real chord gap bound');if(q<L)ck(2*(3*L-q)>d,'equal-leading Q pole bound');if(q>0&&q<L&&4*q===3*L)ck(L%4===0&&q%3===0,'3:4 escape only');for(let m=0;m<=r;m++)if(r<L){ck(2*L+m+L-r>2*r+m,'parallel incomparability');degreeChecks++;}}
return {exactEightDistinctPairs:actual,nontrivialExactReversalGauges:nontrivial,oldPrimeComparisons:modChecks,zeroVoltageComparisons:hZero,degreeInequalityChecks:degreeChecks};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check()));