// Run: node experiments/check_support_native_matching_kummer_group.js
"use strict";

function m(x,p){return ((x%p)+p)%p}
function inv(x,p){let a=p-2,r=1;while(a){if(a&1)r=m(r*x,p);x=m(x*x,p);a>>=1;}return r;}
function add(A,B,p){if(!A)return B;if(!B)return A;const [x,y]=A,[z,w]=B;if(x===z&&m(y+w,p)===0)return null;const l=x===z?m(3*x*x*inv(2*y,p),p):m((w-y)*inv(m(z-x,p),p),p);const X=m(l*l-x-z,p);return [X,m(l*(x-X)-y,p)]}
function neg(A,p){return A?[A[0],m(-A[1],p)]:null}
function shape(x,y,s,p){const t=inv(m(x+y,p),p);return [m(12*s*t,p),m(36*s*(x-y)*t,p)]}
function vf(n){const v=new Map;for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){e++;n/=p;}if(e%3)v.set(p,e%3);}if(n>1)v.set(n,1);return v;}
function independent(a){const v=a.map(vf);const p=[...new Set(v.flatMap(r=>[...r.keys()]))];const A=v.map(r=>p.map(q=>r.get(q)||0));let i=0;for(let c=0;c<p.length;c++){const z=A.findIndex((r,j)=>j>=i&&r[c]);if(z<0)continue;[A[i],A[z]]=[A[z],A[i]];if(A[i][c]===2)A[i]=A[i].map(x=>m(2*x,3));for(let j=i+1;j<A.length;j++){const t=A[j][c];A[j]=A[j].map((x,k)=>m(x-t*A[i][k],3));}i++;}return i===a.length;}

function ok(t,s){if(!t)throw Error(s);}
const p=23,s=1,E=[[19,20],[4,8],[9,25],[7,12]];
const score=E.map(([x,y])=>x**3+y**3);
ok(score[0]-score[1]===14283&&score[2]-score[3]===14283,"same true exact nonzero t");
ok(score.every(v=>m(v,p)===1),"same unit residue");
ok(new Set(E.flat().map(x=>m(x,p))).size===8,"physical raw and pure cube score isolation");
ok(independent(score),"four independent actual score cubeclasses");
const pts=E.map(([x,y])=>shape(x,y,s,p));
for(const [x,y] of pts)ok(m(y*y-x*x*x+432*s*s,p)===0,"literal marked point lies on same E_s");
const a=add(pts[0],neg(pts[1],p),p), b=add(pts[2],neg(pts[3],p),p);
ok(a&&b&&a.join(",")===b.join(",")&&a.join(",")==="10,4","true identical nonzero marked elliptic difference");
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
function order(P,q){let X=P,n=1;while(X){X=add(X,P,q);if(++n>q+1+2*Math.ceil(Math.sqrt(q)))throw Error("point order bound");}return n;}
function size(c,q){let n=1;for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(m(y*y-x*x*x-c,q)===0)n++;return n;}
const ords=[];
for(let i=0;i<E.length;i++){
 const d=score[i], qs=[7,11,13,17,19,23,29,31,37].filter(q=>d%q!==0&&(E[i][0]+E[i][1])%q!==0);
 const local=qs.map(q=>{const cc=m(-432*d*d,q);return {q,card:size(cc,q),ord:order(shape(E[i][0],E[i][1],m(d,q),q),q)}});
 // Good reduction injects torsion prime-to-q; using all other good primes
 // excludes primary parts even at the prime of a selected mod-q order.
 const any=local.some(({q,ord})=>{
  let n=ord;for(let e=2;e<=ord;e++)if(n%e===0){
    while(n%e===0)n/=e;
    let bound=0;for(const {q:r,card} of local)if(r!==e)bound=gcd(bound,card);
    if(bound%e!==0)return true;
  }
  return false;
 });
 // Record the exact obstruction to absolute torsion for the fixture.
 ok(any,"actual marked point infinite order from coprime good reductions");
 ords.push(local[0].ord);
}
console.log("OK",JSON.stringify({score,p,t:14283,nativeDifference:a,selectedGoodOrders:ords}));
