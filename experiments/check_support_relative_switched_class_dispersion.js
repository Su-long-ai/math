// node experiments/check_support_relative_switched_class_dispersion.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
const f=(x,k)=>x**3n+k*x;
function sf(d){
 let a=abs(d),n=d<0n?-1n:1n;ck(a!==0n,'nonzero native squareclass');
 for(let p=2n;p*p<=a;p++)while(a%(p*p)===0n)a/=p*p;
 return n*a;
}
{
 const rows=[];
 for(let s=5n;s<=14n;s++){
  const t=18n*s**6n,x=t-3n,y=t+3n,z=18n*s**4n;
  ck(x**3n-y**3n+z**3n===-54n&&z**3n===18n*t*t,'same genuine constant-gap Mahler ternary level');
  rows.push({s,t,x,y,z});
 }
 let count=0,classes=new Set;
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j){
  const a=rows[i],b=rows[j],d=b.z**3n-a.z**3n,G=(b.x-a.x)*(b.y-a.y)*d;
  ck(G===18n*(b.t-a.t)**3n*(b.t+a.t),'same actual relative score factor');
  ck(sf(-(b.x-a.x)*(b.y-a.y))===-1n,'ordinary switched squareclass is genuinely constant');
  const D=sf((b.t-a.t)*(b.t+a.t)*18n);classes.add(D);
  const at=-a.t;
  ck(18n*(at-a.t)**3n!==0n&&(at-b.t)*(at+b.t)!==0n,
     'score zero at opposite geometric fibre is simple and private');
  if(i===0)ck(sf(G)===D,'literal class checked independently');
  count++;
 }
 ck(classes.size>8&&count===90,'true relative labels on a squareclass-saturated line');
 console.log('real raw ternary same-gap return: relative score-factor private tests',count,classes.size);
}
{
 const k=6n;
 let n=0,bad=0;
 for(let x=12n;x<=30n;x++)for(let y=12n;y<=30n;y++){
  const on=x-y===6n,T=x-3n,score=f(x,k)-f(y,k);
  const same=f(T+3n,k)-f(T-3n,k)===score;
  ck(same===on,'counterpart on real equal-axis line at fixed x can share actual score only on the line');
  if(same)bad++;n++;
 }
 ck(bad>3&&n>250,'finite equal-axis private-score-fibre test needs on/off cases');
 console.log('true real quadratic line score comparison at fixed x',n,bad);
}
{
 const k=-7n;
 let n=0;
 for(let x=12n;x<=24n;x++){
  const R=x-3n,W=f(R,k);
  for(let y=1n;y<=35n;y++){
   ck(f(y,k)-W===(y-R)*(y*y+y*R+R*R+k),'monic score-image preimage factorization');
   ck((f(y,k)===W)===(y===R),'coincident score image has only the one actual real graph root');
   n++;
  }
  ck(-3n*R*R-4n*k<0n,'alternative algebraic fibre roots are nonreal on the fixed tail');
 }
 console.log('actual coincident score-image graph uniqueness',n);
}
