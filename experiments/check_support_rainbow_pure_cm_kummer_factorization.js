"use strict";
const roots=[[27,437,174,238],[170,462,142,330],[245,369,39,55],[414,416,126,424]].map(x=>x.map(BigInt));
const es=[[0,1],[2,1],[2,3],[0,3]],Q=[10711n,27127n,84967n,26647n];
function m(x,q){return (x%q+q)%q;}
function pow(a,k,q){let z=1n;for(a=m(a,q);k;k>>=1n,a=a*a%q)if(k&1n)z=z*a%q;return z;}
function vp(a,q){return (!m(a,q))?0:pow(a,(q-1n)/2n,q)===1n?1:-1;}
function f(x){return x*x*x;}
function verify(q,P,Q,C){
 const red=x=>m(x,q),inv=x=>{if(!red(x))throw Error("bad field inverse");return pow(x,q-2n,q);};
 const [a,b]=P.map(red),[c,d]=Q.map(red),S=red(a+b),s=red(c+d);
 const K=red((a-c)*(a-d)*(b-c)*(b-d));
 if(!C||!K||!S||!s||red(f(a)+f(b))!==C||red(f(c)+f(d))!==C)return false;
 let omega=1n;
 for(let w=2n;w<q;w++)if(red(w*w+w+1n)===0n){omega=w;break;}
 if(omega===1n)throw Error("need split cube");
 const E=-432n*C*C;
 const pt=(u,v,s)=>[red(12n*C*inv(s)),red(36n*C*(u-v)*inv(s))];
 const T=pt(a,b,S),Z=pt(c,d,s),[x,y]=T,[z,w]=Z;
 if(red(y*y-x*x*x-E)||red(w*w-z*z*z-E))throw Error("not actual binary points on E_C");
 if(red(x*x*x-z*z*z)===0n)return false;
 function add(P,Q){
  const [x,y]=P,[u,v]=Q;if(x===u)throw Error("irrelevant diagonal addition");
  const t=red((v-y)*inv(u-x)),z=red(t*t-x-u);
  return [z,red(t*(x-z)-y)];
 }
 let L=1n;
 for(const zeta of [omega,red(omega*omega)]){
  const U=[red(zeta*x),y],V=[U[0],red(-y)];
  L=red(L*add(Z,U)[0]*add(Z,V)[0]);
 }
 const B0=red((z**3n-x**3n)*inv(z*z)),c0=red(S*S*inv(3n*12n**3n*C*C));
 if(red(c0*c0*B0*B0*L)!==K||vp(K,q)!==vp(L,q))throw Error("CM coordinate-square identity");
 return true;
}
let cases=0;
for(const q of [37n,61n,109n])for(const C of [1n,2n,3n]){
 const pairs=[];
 for(let x=1n;x<q;x++)for(let y=x+1n;y<q;y++)if(m(f(x)+f(y),q)===C)pairs.push([x,y]);
 for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++)if(verify(q,pairs[i],pairs[j],C))cases++;
}
const actual=es.map(([i,j],e)=>[0,2].map(k=>{
 const q=Q[e],A=roots[i].slice(k,k+2),B=roots[j].slice(k,k+2),C=m(f(A[0])+f(A[1]),q);
 if(!verify(q,A,B,C))throw Error("actual old binary CM identity");
 return String(C);
}));
console.log(JSON.stringify({cases,actual}));
