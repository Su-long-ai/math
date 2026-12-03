"use strict";
const p=5503, exactT=314953199n;
const m=x=>(x%p+p)%p,I=[0,1];
for(let x=2;x<p;x++)I[x]=m(-Math.floor(p/x)*I[p%x]);
const f=x=>m(m(x*x)*x),R=(x,y)=>m(x*x+x*y+y*y);
const sgn=x=>Math.min(m(x),p-m(x));
function physical(a,c,u){
 a=BigInt(a);c=BigInt(c);u=BigInt(u);
 const r=[a,6n*c*u**3n+c,6n*c*u**3n-c,6n*c*u**2n];
 if(r[0]**3n+r[1]**3n-r[2]**3n-r[3]**3n!==exactT)throw Error("exact carry");
 return r.map(x=>Number(x%BigInt(p)));
}
if(exactT%BigInt(p))throw Error("not a true prime divisor");
function phi(r,s){
 const c1=[r[0],r[2]],d1=[s[0],s[2]],c2=[r[3],r[1]],d2=[s[3],s[1]];
 function leg([x,y],[a,b]){
  const G=m(f(x)-f(y)),D=m(f(a)-f(b)),j=m(x-y),g=m(a-b);
  const U=m(f(a)-f(x)),V=m(f(b)-f(y)),A=m(j*j*R(a,b)-G*g),B=m((a-x)*R(b,y)-(b-y)*R(a,x));
  if([G,D,j,g,j-g,G-D,a-x,b-y,U,V,A,B].some(x=>m(x)===0))return null;
  return [G,D,m((a-x)*I[m(j-g)]),m(m(U*A)*I[m(j*G*B)])];
 }
 const x=leg(c1,d1),y=leg(c2,d2),neg=leg(d2,c2);
 if(!x||!y||!neg)return null;
 if(x[0]!==y[0]||x[1]!==y[1])throw Error("wrong native rows");
 const h=m((x[0]-x[1])*(x[2]-y[2])),q=m(x[3]*neg[3]);
 if(q!==m(m(-x[0]*I[x[1]])*m(x[3]*y[3])))throw Error("wrong second port");
 return [h,q];
}
const src=physical(121,539,1),deck=[[463,476],[649,275]],raw=new Set(),scores=new Set();
function clean(row,allowAnchor){
 const a=row.map(sgn),b=row.map(x=>sgn(f(x)));
 if(new Set(a).size!==4||new Set(b).size!==4||a.includes(0)||b.includes(0))return false;
 if(a.some((x,i)=>(!allowAnchor||i!==0)&&raw.has(x))||
    b.some((x,i)=>(!allowAnchor||i!==0)&&scores.has(x)))return false;
 for(let i=0;i<4;i++){raw.add(a[i]);scores.add(b[i]);}
 return true;
}
if(!clean(src,false))throw Error("source");
const banks=[[],[]];
for(let u=1;u<p;u++)for(let i=0;i<2;i++){
 const row=physical(...deck[i],u),J=phi(src,row),B=banks[i];
 if(J&&clean(row,B.length>0))B.push(J);
}
function hist(A,B){
 const count=new Map(); let max=0;
 for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){
  if(A===B&&i===j)continue;
  const [a,b]=A[i],[c,d]=B[j],key=m(a-c)+":"+m(b*I[d]);
  const num=(count.get(key)||0)+1;count.set(key,num);max=Math.max(max,num);
 }
 return [max,count.size];
}
const summary={leaves:banks.map(B=>B.length),within:banks.map(B=>hist(B,B)),cross:hist(...banks)};
if(JSON.stringify(summary)!==JSON.stringify({leaves:[105,121],within:[[1,10920],[1,14520]],cross:[2,12704]}))throw Error("phase deck changed");
console.log(JSON.stringify(summary));
