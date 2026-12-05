"use strict";
function ok(x,m){if(!x)throw Error(m);}
const md=(x,p)=>(x%p+p)%p,E=(x,p)=>[Math.cos(2*Math.PI*md(x,p)/p),Math.sin(2*Math.PI*md(x,p)/p)];
const ap=([a,b],[c,d])=>[a+c,b+d],mp=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],cj=([a,b])=>[a,-b],ab=([a,b])=>Math.hypot(a,b),mn=(x,y)=>ap(x,mp([-1,0],y));
const sum=(N,f)=>{let s=[0,0];for(let j=0;j<N;j++)s=ap(s,f(j));return s;};
let Z={tested:0,geometric:0,maxRatio:0};
for(const q of [5,7,11,13,17,19,23,29]){
 const power=(x,n)=>{let v=1;while(n){if(n&1)v=v*x%q;x=x*x%q;n>>=1;}return v;};
 const g=Array.from({length:q-2},(_,i)=>i+2).find(x=>new Set(Array.from({length:q-1},(_,j)=>power(x,j))).size===q-1);
 const logs=new Map(Array.from({length:q-1},(_,i)=>[power(g,i),i]));
 const qep=Array.from({length:q},(_,i)=>E(i,q)), ep=(x)=>qep[md(x,q)];
 const ch=(x,j)=>md(x,q)?E(logs.get(md(x,q))*j,q-1):[0,0];
 const rho=(K,x)=>md((K+x)*power(md(K-x,q),q-2),q);
 const f0=(x,d)=>ch(rho(1,x),d),f1=(x,d)=>mp(ch(rho(1,x),d),ch(rho(2,x),1));
 const i3=power(3,q-2);
 for(const xi of [1,q-1])for(const d of [1,(q-1)/2]){
  for(const fj of [f0,f1]){
   if(fj===f1 && q===5 && ((q-1)/2<2))continue;
   const f=Array.from({length:q},(_,x)=>fj(x,d));
   const A=Array.from({length:q},(_,v)=>sum(q,x=>mp(f[x],ep(xi*i3*x**3+v*x))));
   const C=Array.from({length:q},(_,v)=>sum(q,z=>mp(ch(z,1),ep(-xi*i3*z**3-v*z))));
   const M=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>mp(mp(ch(x-y,1),ep(xi*(x-y)*x*y)),mp(f[x],cj(f[y])))));
   for(let b=0;b<q;b+=2)for(let c=0;c<q;c+=2){
    const direct=sum(q,x=>sum(q,y=>mp(M[x][y],ep(-b*x+c*y))));
    const via=sum(q,v=>mp(mp(A[md(v-b,q)],cj(A[md(v-c,q)])),C[v]));
    ok(ab(mn(via,mp([q,0],direct)))<1e-5,"exact three-sheaf Fourier identity");
    Z.maxRatio=Math.max(Z.maxRatio,ab(direct)/q);Z.tested++;
   }
  }
 }
 for(const e of [-1,1])for(const f of [-1,1])for(const g of [-1,1]){
  ok(md(e+f+g,q)!==0,"three Airy cubic poles cannot cancel");Z.geometric++;
 }
}
Z.pass=true;console.log(JSON.stringify(Z));