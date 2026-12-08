
'use strict';
function test() {
 const A=(z,m)=>{if(!z)throw Error(m||'assert');};
 const md=(z,p)=>(z%p+p)%p;
 const cube=x=>x*x*x;
 const p=251,M=800,K1=73,K2=31,Sm=K1-K2;
 const inv=Array(p).fill(0);inv[1]=1;for(let x=2;x<p;x++)inv[x]=md(-Math.floor(p/x)*inv[p%x],p);
 const root=Array(p).fill(-1);for(let x=0;x<p;x++)root[md(cube(x),p)]=x;
 A(!root.includes(-1),'cubing permutation');
 const length=Math.ceil(2*cube(M)/p)+1,counts=new Uint16Array(length);
 function chords(K){
  const a=[];
  for(let x=1;x<=M;x++){const y0=root[md(cube(x)-K,p)];
    if(md(x,p)===0||y0===0||md(x+y0,p)===0)continue;
    for(let y=y0;y<=M;y+=p)a.push([x,y,cube(x)-cube(y)]);
  }
  return a;
 }
 const up=chords(K1),lo=chords(K2);
 for(const [x,u,g] of up)for(const [X,U,b] of lo){const d=g-b;if(d>0)counts[(d-Sm)/p]++;}
 const candidates=[];
 for(let z=0;z<length;z++)if(counts[z]>=12)candidates.push([counts[z],z*p+Sm]);
 candidates.sort((a,b)=>b[0]-a[0]);
 const lor=new Map();for(const e of lo){if(!lor.has(e[2]))lor.set(e[2],[]);lor.get(e[2]).push(e);}
 const cubes=x=>md(cube(md(x,p)),p);
 const mark=E=>E[0]-E[1]-E[2]+E[3];
 const fp=x=>md(x,p);
 const live=E=>fp(mark(E))!==0;
 function label(E,F){
  const [x,u,X,U]=E,[y,v,Y,V]=F,j=fp(x-y),k=fp(u-v),r=fp(X-Y),s=fp(U-V);
  return [fp(cubes(x)-cubes(y)-cubes(X)+cubes(Y)),fp(j*k-r*s),fp(j-r),k,s,fp(k-s)]
     .reduce((acc,q)=>fp(acc*q),1);
 }
 function H(E,F){const [x,u,X,U]=E,[y,v,Y,V]=F;
   return fp(Sm*(fp(X-U)*inv[fp(mark(E))]+fp(y-v)*inv[fp(mark(F))]));
 }
 const badSet=new Set([fp(K1),fp(-K1),fp(K2),fp(-K2)]);
 const conflict=(x,y)=>fp(x-y)===0||fp(x+y)===0||badSet.has(fp(cubes(x)-cubes(y)));
 let S, roster;
 for(const [count,stamp] of candidates){
  const raw=[];
  for(const [x,u,g] of up)for(const [X,U] of (lor.get(g-stamp)||[])){
   const E=[x,u,X,U];
   if(live(E)&&!conflict(x,X)&&!conflict(x,U)&&!conflict(u,X)&&!conflict(u,U))raw.push(E);
  }
  const m=6,select=[];
  function dfs(i){
   if(select.length>=m)return true;
   if(select.length+raw.length-i<m)return false;
   for(let j=i;j<raw.length;j++){
    const E=raw[j];
    if(select.some(F=>E.some(x=>F.some(y=>conflict(x,y)))||
      cube(E[0])-cube(E[1])===cube(F[0])-cube(F[1])||!label(E,F)||!label(F,E)||!H(E,F)||!H(F,E)))continue;
    select.push(E);
    if(dfs(j+1))return true;
    select.pop();
   }
   return false;
  }
  if(dfs(0)){S=stamp;roster=select;break;}
 }
 A(roster,'no true integer cell');
 const m=roster.length,physical=roster.flat().slice(),padStart=physical.length,n=40;
 for(let z=1;z<p&&physical.length<n;z++)if(!physical.some(x=>conflict(x,z)))physical.push(z);
 A(physical.length===n,'polynomial-height padding');
 let trueCell=0;
 for(const x of physical)for(const u of physical)if(x!==u&&fp(cube(x)-cube(u))===K1)
  for(const X of physical)for(const U of physical)if(new Set([x,u,X,U]).size===4&&cube(x)-cube(u)-cube(X)+cube(U)===S)trueCell++;
 A(trueCell===m,'extra true row after padding');
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){
   const [x,u,X,U]=roster[i],[y,v,Y,V]=roster[j],t=cube(x)-cube(u)-cube(y)+cube(v);
   A(t!==0&&t%p===0&&label(roster[i],roster[j])&&H(roster[i],roster[j]),'true lag/liveness');
 }
 const gcd=(x,y)=>y===0?Math.abs(x):gcd(y,x%y);
 A(physical.reduce(gcd)===1,'no common scaling');
 let gen;
 for(let b=2;b<p;b++){let u=1,j=0;do{u=fp(u*b);j++;}while(u!==1);if(j===p-1){gen=b;break;}}
 const logs=[];for(let u=1,j=0;j<p-1;j++,u=fp(u*gen))logs[u]=j;
 const L=roster.map((E,i)=>roster.map((F,j)=>i===j?-1:logs[label(E,F)]));
 let T=0;
 for(let h=1;h<p-1;h++){
  let T0=0;
  for(let i=0;i<m;i++)for(let j=0;j<m;j++){
   let re=0,im=0;
   for(let k=0;k<m;k++)if(L[i][k]>=0&&L[j][k]>=0){
    const th=2*Math.PI*h*(L[i][k]-L[j][k])/(p-1);re+=Math.cos(th);im+=Math.sin(th);
   }
   T0+=re*re+im*im;
  }
  T=Math.max(T,T0);
 }
 A(T<4*m**3,'all-character cap in fixture');
 // Exact congruence-moment identity on a small independent interval:
 const P=5,small=7,diffs=new Map(),N=new Map();
 for(let x=1;x<=small;x++)for(let y=1;y<=small;y++)if((x-y)%P===0){
   const g=(cube(x)-cube(y))/P;
   diffs.set(g,(diffs.get(g)||0n)+1n);
 }
 for(let x=1;x<=small;x++)for(let u=1;u<=small;u++)for(let X=1;X<=small;X++)for(let U=1;U<=small;U++){
   const k=JSON.stringify([[x%P,u%P,X%P,U%P],cube(x)-cube(u)-cube(X)+cube(U)]);
   N.set(k,(N.get(k)||0n)+1n);
 }
 const pair=new Map();
 for(const [d,w] of diffs)for(const [e,v] of diffs)pair.set(d+e,(pair.get(d+e)||0n)+w*v);
 let quartic=0n;for(const w of pair.values())quartic+=w*w;
 A(quartic===[...N.values()].reduce((s,c)=>s+c*c,0n),'exact marked eighth moment');
 return {p,n,m,K1,K2,S,raw:roster,M,maxActual:Math.max(...physical),padding:n-padStart,exactLags:m*(m-1),activeCharacters:p-2,
    maxTrace:T,physicalSelf:m*(m-1)*(2*m-3),shortCongruenceMoment:String(quartic)};
}
console.log(JSON.stringify(test(),null,2));
