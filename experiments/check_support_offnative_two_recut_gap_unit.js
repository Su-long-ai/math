// Exact run: node experiments/check_support_offnative_two_recut_gap_unit.js
"use strict";
function ck(x, m){if(!x)throw Error(m);}
function mod(x,p){return (x%p+p)%p;}
function trim(p){p=p.slice();while(p.length>1&&!p[p.length-1])p.pop();return p;}
function det(a){let prev=1n,sgn=1n;for(let k=0;k<a.length-1;k++){
let j=k;while(j<a.length&&!a[j][k])j++;if(j===a.length)return 0n;
if(j!==k){[a[k],a[j]]=[a[j],a[k]];sgn=-sgn;}const pivot=a[k][k];
for(let i=k+1;i<a.length;i++){for(let l=k+1;l<a.length;l++){
const v=pivot*a[i][l]-a[i][k]*a[k][l];ck(v%prev===0n,"Bareiss exact");a[i][l]=v/prev;}a[i][k]=0n;}prev=pivot;
}return sgn*a.at(-1).at(-1);}
function res(P,Q){P=trim(P).reverse();Q=trim(Q).reverse();const d=P.length-1,e=Q.length-1;
const a=Array.from({length:d+e},()=>Array(d+e).fill(0n));
for(let i=0;i<e;i++)for(let j=0;j<=d;j++)a[i][i+j]=P[j];
for(let i=0;i<d;i++)for(let j=0;j<=e;j++)a[e+i][i+j]=Q[j];return det(a);}
function data(E,b,k){const [a,u,y,v]=E,A=a*a+a*u+u*u, d=A-(y*y+y*v+v*v),e=a+u-y-v,S=a+u;let P,Q,kind;
if(e&&d){P=[d*d,0n,0n,-2n*d*d+3n*e*d*S-3n*e*e*(A+k),3n*e*e*k,0n,d*d-3n*e*d*S+3n*e*e*A];
Q=[-d,0n,3n*e*b,d-3n*e*a];kind="generic";}
else if(e){P=[-A-k,k,0n,A];Q=[b,-a];kind="Dzero";}
else {ck(d,"both zero");P=[-1n,0n,0n,1n];Q=[-A-k,3n*b*b+k,3n*b*(S-2n*a),3n*a*a-3n*S*a+A];kind="ezero";}
return {P,Q,kind,e,d};}
function gaps(E){const [a,u,y,v]=E;return [a-u,y-v,a-y,u-v];}
function f(x,k){return x*x*x+k*x;}
function scores(E,k){const [a,u,y,v]=E;return [f(a,k)-f(u,k),f(y,k)-f(v,k)];}
function fixture(k0,p0,E0,F0,match){
const [k,p]=[BigInt(k0),BigInt(p0)],E=E0.map(BigInt),F=F0.map(BigInt),[a]=E,[b]=F;
ck(new Set(E.concat(F)).size===8,"eight private raw roots");const [G,B]=scores(E,k),[G1,B1]=scores(F,k);
ck(G-B===G1-B1&&G!==G1&&(G-G1)%p===0n&&mod(G*B,p)!==0n,"same exact C and actual nonzero lag");
const [j,r,J,R]=gaps(E),[jj,rr,JJ,RR]=gaps(F),one=j*rr-r*jj,two=J*RR-R*JJ;
ck(mod(j*J*(j-r),p)!==0n&&one%p===0n&&(two%p===0n)===match,"only intended guard equalities");
const T=data(E,b,k);if(T.kind==="generic")ck(mod(T.e*T.d,p)!==0n,"live source coefficients");
if(T.kind==="Dzero")ck(mod(T.e,p)!==0n,"live e");if(T.kind==="ezero")ck(mod(T.d,p)!==0n,"live d");
const result=res(T.P,T.Q);ck(result!==0n,"nonzero exact early resultant in test");
if(match){
 let l=1n;while(mod(l*j-jj,p)!==0n)l++;let m=b-l*a;
 ck(F.every((x,i)=>mod(x-m-l*E[i],p)===0n),"true affine similarity mod p");
 ck(result%p===0n,"same p divides early polynomial");
} else ck(result%p!==0n,"single guard does not force this early polynomial");
return {k:k0,p:p0,kind:T.kind,lag:String(G1-G),result:String(result)};
}
const out=[
fixture(0,7,[5,9,13,16],[10,1,6,8],true),
fixture(5,7,[1,19,17,22],[3,2,13,10],true),
fixture(0,7,[1,24,7,18],[2,3,26,21],true),
fixture(0,7,[2,19,14,9],[4,10,21,11],true),
fixture(0,11,[1,5,15,12],[2,11,8,4],false)
]; console.log(JSON.stringify(out));
