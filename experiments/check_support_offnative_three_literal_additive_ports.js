// Exact executable regression. Run with Node; no dependencies.
"use strict";
const md=(a,p)=>(a%p+p)%p, f=(x,k)=>x*x*x+k*x;
function phase(E,F,k,p) {
 const [a,u,y,v]=E,[b,w,Y,V]=F,A=a-b,B=u-w,D=y-Y,L=v-V,j=a-u,r=b-w,h=y-v,s=Y-V;
 const g=f(a,k)-f(u,k),c=f(y,k)-f(v,k),z=f(a,k)-f(b,k),z1=f(y,k)-f(Y,k);
 const get=(x,xp,y,yp,t)=>[t,x*xp-y*yp,x-y,xp-yp].map(u=>md(u,p));
 return [get(A,B,D,L,z-z1),get(A,B,h,s,z-c),get(j,r,D,L,g-z1)];
}
function find(k,N,p) {
 const table=new Map(), examples=new Map();let records=0,checks=0;
 for(let a=1;a<=N;a++)for(let u=1;u<=N;u++)if(a!==u)
 for(let y=1;y<=N;y++)if(y!==a&&y!==u)for(let v=1;v<=N;v++)if(v!==a&&v!==u&&v!==y){
  const G=f(a,k)-f(u,k),C=G-f(y,k)+f(v,k),K=[C,md(G,p)].join(",");
  if(!C||!md(G,p)||!md(G-C,p)) continue;
  const F=[a,u,y,v],ts=table.get(K)??[];
  for(const [E,x] of ts) if (x!==G&&F.every(z=>!E.includes(z))) {
    records++;const ds=phase(E,F,k,p), [b,w,Y,V]=F,[a0,u0,y0,v0]=E;
    const set=ds.map(x=>x.some(q=>!q)); const A=a0-b,B=u0-w,D=y0-Y,L=v0-V,j=a0-u0,r=b-w,h=y0-v0,s=Y-V;
    if(md(A-h,p)&&md(f(a0,k)-f(b,k)-f(y0,k)+f(v0,k),p)){
      const recent=[md(s-B,p)===0,md(h*s-A*B,p)===0];
      if(set[1]!==recent.some(a=>a))throw Error("H01 certificate");
      if(set[1])checks++;
    }
    const G0=f(a0,k)-f(u0,k), sc=f(y0,k)-f(Y,k);
    const roots=[md(G0-sc,p),md(j*r-D*L,p),md(j-D,p),md(r-L,p)];
    if(set[2]!==roots.some(c=>!c))throw Error("H10 certificate");
    const mark=set.map(Number).join("");
    if(!examples.has(mark))examples.set(mark,{E,F,C,lag:G-x,ds});
  }
  ts.push([F,G]);table.set(K,ts);
 }
 return {k,p,records,checks,examples:Object.fromEntries(examples)};
}
let out=[find(0,20,19),find(5,20,19),find(-7,20,23)];
for(const S of out)for(const X of ["100","010","001","000","110","111"])
 if(!S.examples[X])throw Error("Missing a physical pattern "+[S.k,S.p,X]);
console.log(JSON.stringify(out.map(S=>({k:S.k,p:S.p,records:S.records,earlyH01Matched:S.checks,patterns:Object.keys(S.examples).sort(),selected:Object.fromEntries(["100","010","001","110"].map(k=>[k,S.examples[k]]))}))));
