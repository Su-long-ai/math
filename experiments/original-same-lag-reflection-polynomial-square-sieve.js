// node experiments/original-same-lag-reflection-polynomial-square-sieve.js
'use strict';
const f=x=>x*x*x,ck=(x,s)=>{if(!x)throw Error(s)},mod=(a,p)=>(a%p+p)%p;
const n=26,t=19153,R=[];
for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)for(let y=1;y<=n;y++)for(let v=1;v<=n;v++)
 if(f(a)-f(b)-f(y)+f(v)===t&&new Set([a,b,y,v]).size===4){let s=(a-y)*(b-v),s1=(b+y)*(a+v);ck(s1-s===(a+b)*(y+v),'reflection difference');R.push({a,b,y,v,s,s1});}
const pset=[17,19,23,29,31,37,41,43],leg=(a,p)=>{a=mod(a,p);if(!a)return 0;for(let i=1;i<p;i++)if(mod(i*i,p)===a)return 1;return -1};
let sq=0,SS=0,diag=0,cross=0,reg=0,hchecked=0;
for(let X of R)for(let Y of R){let u=X.s-Y.s,v=X.s1-Y.s,product=u*v;if(!product)continue;if(product>0&&Math.floor(Math.sqrt(product))**2===product)sq++;
let arr=pset.map(p=>(X.s1-X.s)%p===0?0:leg(product,p));SS+=arr.reduce((a,b)=>a+b,0)**2;diag+=arr.reduce((a,b)=>a+b*b,0);
for(let i=0;i<pset.length;i++)for(let j=0;j<pset.length;j++)if(i!==j)cross+=arr[i]*arr[j];
let H=X0=>{let {a,b,y,v}=X0,l=a-b,e=y-v,r=Y.a-Y.b,s=Y.y-Y.v;return [(f(a)-f(b)-f(Y.a)+f(Y.b))*(l*e-r*s),(l-r)*(e-s)]};
let H0=H(X),X1={a:-X.b,b:-X.a,y:X.y,v:X.v},H1=H(X1);ck(H0[0]===H1[0]&&H0[1]===H1[1]&&f(X1.a)-f(X1.b)-f(X1.y)+f(X1.v)===t,'literal unchanged');
if(H0[0]&&H0[1])hchecked++;}
for(let X of R)for(let Y of R)for(let p of pset){let x=[mod(X.s,p),mod(X.s1,p)].sort((a,b)=>a-b),y=[mod(Y.s,p),mod(Y.s1,p)].sort((a,b)=>a-b);if(x[0]===x[1]||y[0]===y[1]||x.join()===y.join())continue;
let K=0;for(let v=0;v<p;v++)K+=leg((v-x[0])*(v-x[1]),p)*leg((v-y[0])*(v-y[1]),p);ck(Math.abs(K)<=3*Math.sqrt(p)+2,'off-exception one-dimensional complete quartic');reg++;}
ck(SS===diag+cross,'positive square-sieve');console.log(JSON.stringify({t,pNative:107,rows:R.length,sq,hchecked,SS,diag,cross,reg}));