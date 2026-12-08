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
 const table=new Map(), examples=new Map();let records=0,checks=0,compare=0,alias=0;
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
    
 const C00=f(a0,k)-f(u0,k)-f(y0,k)+f(v0,k),C01=f(a0,k)-f(u0,k)-f(y0,k)+f(Y,k),
       C10=f(a0,k)-f(b,k)-f(y0,k)+f(v0,k),C11=f(a0,k)-f(b,k)-f(y0,k)+f(Y,k);
 const ch=[[j,r,h,s,C00],[j,r,D,L,C01],[A,B,h,s,C10],[A,B,D,L,C11]];
 const sub=([a,u,b,w])=>f(a,k)-f(u,k)-f(b,k)+f(w,k);
 for(let i=0;i<4;i++){
    const U=i&2?[a0,b,u0,w]:[a0,u0,b,w],V0=i&1?[y0,Y,v0,V]:[y0,v0,Y,V];
    if(sub(U)!==- (G-x)||sub(V0)!==sub(U))throw Error("both retain exact original t");
    if(f(U[0],k)-f(U[1],k)-f(V0[0],k)+f(V0[1],k)!==ch[i][4]||
       f(U[2],k)-f(U[3],k)-f(V0[2],k)+f(V0[3],k)!==ch[i][4])throw Error("both literal recut levels");
 }

 const Hcan=ch.map(([x,x1,y,y1,c])=>[c,x*x1-y*y1,x-y,x1-y1].map(v=>md(v,p)));
 const I=ch.map(([x,x1,y,y1,c])=>[c,x*x1-y*y1,x-y,x1,y1,x1-y1].map(v=>md(v,p)));
 for(let i=0;i<3;i++) if(Hcan[3-i].join(",")!==ds[i].join(",")) throw Error("actual H-prime complement");
 const live=Hcan.map((_,i)=>Hcan[3-i].every(Boolean)&&I[i].every(Boolean));
 const gate=[r,s,B].every(v=>md(v,p));
 if(gate){
 if(live[0]!==[...Hcan[0],...Hcan[3]].every(Boolean)||live[2]!==[...Hcan[1],...Hcan[2]].every(Boolean)) throw Error("I equivalence when early");
 if(md(L,p)&&(live[0]!==live[3]||live[1]!==live[2])) throw Error("complementary pair on L unit");
 }
 
 const cmul=xs=>xs.reduce((a,b)=>md(a*b,p),1);
 const chq=x=>{x=md(x,p);if(!x)return 0;for(let j=1;j<p;j++)if(md(j*j,p)===x)return 1;return -1;};
 const inv=x=>{for(let j=1;j<p;j++)if(md(j*x,p)===1)return j;throw Error("nonunit inverse");};
 const H=i=>{const h=Hcan[3-i];return cmul([h[0],h[1],inv(h[2]),inv(h[3])]);};
 for(const i of [0,1])if(live[i]&&live[3-i]){
   compare++;
   if(chq(cmul([cmul(I[i]),cmul(I[3-i]),H(i),H(3-i)]))!==chq(cmul([r,s,B,L])))
     throw Error("complementary quadratic factor");
 }
 if(!md(L,p)&&live[0]&&live[2]&&Hcan.every(h=>h.every(Boolean))){
   alias++;
   if(chq(cmul([cmul(I[0]),cmul(I[2]),H(3),H(1)]))!==chq(cmul([r,B])))
     throw Error("lower alias quadratic factor");
 }
 const mark=live.map(Number).join("")+(!md(L,p)?"A":"");

    if(!examples.has(mark))examples.set(mark,{E,F,C,lag:G-x,ds,gate,lowerAlias:md(L,p)===0});
  }
  ts.push([F,G]);table.set(K,ts);
 }
 return {k,p,records,checks,compare,alias,examples:Object.fromEntries(examples)};
}
for(const k of [0,5,-7]){const x=find(k,20,k===-7?23:19);console.log(JSON.stringify([x.k,x.p,x.records,x.compare,x.alias]));}