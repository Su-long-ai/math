"use strict";
function go(p,k,sources,targets){
 const m=x=>(x%p+p)%p,I=[0,1];
 for(let x=2;x<p;x++)I[x]=m(-Math.floor(p/x)*I[p%x]);
 const f=x=>m(x*x*x+k*x), R=(x,y)=>m(x*x+x*y+y*y+k), g=([x,y])=>m(f(x)-f(y));
 function leg([x,y],[a,b]){
   const G=g([x,y]),D=g([a,b]),j=m(x-y),r=m(a-b),U=m(f(a)-f(x)),V=m(f(b)-f(y));
   const A=m(j*j*R(a,b)-G*r),B=m((a-x)*R(b,y)-(b-y)*R(a,x));
   if([G,D,G-D,j,r,j-r,a-x,b-y,U,V,A,B].some(x=>!m(x)))return null;
   const Z=m((a-x)*I[m(j-r)]);
   return [Z,m(m(U*A)*I[m(j*G*B)]),m((G-D)*Z)];
 }
 let max=0,count=0;
 for(const [c,c2] of sources){
   const G=g(c), bins=Array.from({length:4},()=>new Map());
   if(!G||G!==g(c2))throw Error("source scores");
   for(const t of targets){
     const d=[t[0],t[1]],d2=[t[2],t[3]],D=g(d); if(!D||D!==g(d2))continue;
     const x=leg(c,d),y=leg(c2,d2),z=leg(d2,c2); if(!x||!y||!z)continue;
     const H=m((G-D)*(x[0]-y[0])),Q=m(m(-G*I[D])*m(x[1]*y[1]));
     if(H!==m(x[2]+z[2])||Q!==m(x[1]*z[1])||z[1]!==m(-G*I[D]*y[1]))throw Error("CP11 orientation");
     if(p===503&&(H!==198||Q!==27))throw Error("physical fixture");
     for(let i=0;i<4;i++){
       const key=m(t[i])+":"+H+":"+Q,num=(bins[i].get(key)||0)+1;
       if(num>150)throw Error("slot bound");
       bins[i].set(key,num);max=Math.max(max,num);
     }
     count++;
   }
 }
 return {p,k,count,max};
}
const out=[];
for(const p of [13,17,19])for(const k of [0,1,-1]){
 const rows=Array.from({length:p},()=>[]);
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   const D=((a*a*a-b*b*b+k*(a-b))%p+p)%p;
   if(D)rows[D].push([a,b]);
 }
 const target=[],source=[];
 for(const row of rows)for(const a of row)for(const b of row){
   target.push(a.concat(b));
   if(new Set(a.concat(b)).size===4)source.push([a,b]);
 }
 out.push(go(p,k,source.slice(0,9),target));
}
out.push(go(503,-3985023,[[[1020,262],[246,1012]]],[[1004,265,233,988]]));
if(out.at(-1).count!==1||out.some(x=>!x.count))throw Error("empty");
console.log(JSON.stringify(out));
