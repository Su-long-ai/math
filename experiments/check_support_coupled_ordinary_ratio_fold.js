// node experiments/check_support_coupled_ordinary_ratio_fold.js
"use strict";
const ck=(c,m)=>{if(!c)throw Error(m);};
const m=(x,p)=>(x%p+p)%p;
const f=x=>x**3n;
function prime(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
function iso(part,all,p,fn){
 const v=x=>m(fn(x),p);
 return part.every(x=>v(x)&&all.every(y=>x===y||(v(x)!==v(y)&&m(v(x)+v(y),p)!==0n)));
}
function inv(x,p){
 let a=m(x,p),b=p,u=1n,v=0n;
 while(b){const q=a/b;[a,b,u,v]=[b,a%b,v,u-q*v];}
 ck(a===1n,"q unit");return m(u,p);
}
function run(){
 const raw=[26n,93n,55n,99n,4n,58n,97n,104n];
 const [x,y,u,v,c,d,a,b]=raw;
 const [j,k,r,s]=[x-y,u-v,c-d,a-b], [g,h,H,J]=[f(x)-f(y),f(u)-f(v),f(c)-f(d),f(a)-f(b)];
 const t=g-h,Delta=g-H, mm=j-k,nn=r-s;
 const p=23n,pp=47n,ell=31n,Q=1907n,S=1931837917n;
 ck([p,pp,ell,Q,S].every(prime)&&new Set(raw).size===8,"real prime marks and private original palette");
 ck(t===17143n&&H-J===t&&Ieq(h-J,Delta)&&t%ell===0n&&t%p&&t%pp&&mm===-p&&nn===-pp,"true scores ordinary marks");
 for(const [P,part] of [[p,raw.slice(0,4)],[pp,raw.slice(4)],[Q,raw],[S,raw]])for(const fn of [f,x=>x])
  ck(iso(part,raw,P,fn),"whole original signed-isolation");
 ck(m((j+k)*(g+h),p)&&m((r+s)*(H+J),pp),"exact own-pole unit conditions");
 const X=mm*r-nn*j, Y=(j+k)*(g+h)*nn-(r+s)*(H+J)*mm;
 ck(X===-Q&&Y===-4n*S&&m(X,S)&&m(Delta,S),"reciprocal/ordinary marks aren't fake score marks");
 const C=m((j+k)*(g+h)*inv(mm,S),S);
 ck(C===m((r+s)*(H+J)*inv(nn,S),S)&&C!==0n,"true per-record coupled projection");
 ck(m(Delta*(j+k)*(r+s),S)===m(C*X,S),"original cubic differential and determinant genuinely coupled");
 return Object.fromEntries(Object.entries({t,own:[p,pp],shared:ell,Q,S,Delta,X,Y,C}).map(([k,x])=>[k,Array.isArray(x)?x.map(String):String(x)]));
}
const Ieq=(a,b)=>a===b;
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
