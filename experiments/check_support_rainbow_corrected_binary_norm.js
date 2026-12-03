"use strict";
const actual=[
 [27,437,174,238],[170,462,142,330],[245,369,39,55],[414,416,126,424],
].map(a=>a.map(BigInt));
const q=[10711,27127,84967,26647].map(BigInt),p=4397n,t=64723840n;
const pairs=[[0,1],[2,1],[2,3],[0,3]];
function f(x){return x*x*x;}
function ord(k,i){let w=0;for(;k%i===0n;k/=i)w++;return w;}
function score(L){return f(L[0])+f(L[1])-f(L[2])-f(L[3]);}
if(!actual.every(row=>score(row)===t)||t%p||new Set(actual.flat()).size!==16)throw Error("false native rows");
const data=pairs.map(([i,j],e)=>{
 let H;
 return [0,2].map(off=>{
  const [x,u]=actual[i].slice(off,off+2),[a,b]=actual[j].slice(off,off+2);
  const L=x+u-a-b,U=x*x+u*u-a*a-b*b,K=(x-a)*(x-b)*(u-a)*(u-b),
        h=f(x)+f(u)-f(a)-f(b),D=L**4n+3n*U**2n;
  if(H===undefined)H=h;
  if(D<=0n||D!==12n*K+4n*h*L||h!==H||!h||h%q[e]||h%p===0n||t%q[e]===0n||K%q[e]===0n)
   throw Error("invalid exact/right field norm");
  return {L,U,K,h,norm12:D,valuation13:ord(D,13n),valuation3:ord(D,3n)};
 });
});
if(new Set(data.flat().map(x=>x.norm12)).size!==8)throw Error("distinct moment norms fixture");
if(data[0][0].valuation13-data[2][0].valuation13!==1||data[0][1].valuation13-data[2][1].valuation13!==1)
 throw Error("expected actual opposite edges in different exact fourth-power classes even over Q(sqrt(-3))");
console.log(JSON.stringify({data},(_,k)=>typeof k==="bigint"?String(k):k));
