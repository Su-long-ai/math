// node experiments/original-square-clock-native-sign-diagnostic.js
'use strict';
const mod=(a,p)=>(a%p+p)%p;
function inv(a,p){for(let j=1;j<p;j++) if(mod(a*j,p)===1)return j;throw Error('inv');}
function ck(x,m){if(!x)throw Error(m);}
function make(p,n){
 const A=Array.from({length:n},(_,i)=>i+1),f=x=>x*x*x,D=new Map();
 ck(new Set(A.flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size===2*n,'signed score fail');
 for(const a of A)for(const b of A)for(const y of A)for(const v of A){
  let t=f(a)-f(b)-f(y)+f(v);if(!t||t%p||new Set([a,b,y,v]).size<4)continue;
  if(!D.has(t))D.set(t,[]);D.get(t).push([a,y,b,v]);
 }
 const leg=x=>{x=mod(x,p);if(!x)return 0;for(let a=1;a<p;a++)if(a*a%p===x)return 1;return -1;};
 const count=new Map();let best=null;
 for(const [t,all] of D){const rows=all.slice(0,16),edges=[];
 for(const x of rows)for(const Y of rows){if(new Set([...x,...Y]).size!==8)continue;
 const [a,y,b,v]=x,[A,Z,B,V]=Y,l=a-b,e=y-v,L=A-B,E=Z-V,G=f(a)-f(y),C=G-f(A)+f(Z),j=a-y,k=b-v,r=A-Z,s=B-V,dh=mod((l-L)*(e-E),p),dc=mod((j-r)*(k-s),p);
 if(!dh||!dc)continue;
 const h=mod(mod(f(a)-f(b)-f(A)+f(B),p)*mod(l*e-L*E,p)*inv(dh,p),p),hc=mod(mod(C,p)*mod(j*k-r*s,p)*inv(dc,p),p),i=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,b)=>mod(a*b,p),1);
 if(!h||!i)continue;ck(leg(hc*i)===leg(k*s),'complement sign identity');
 edges.push({h,hc,i,ks:leg(k*s),b:((a+3*y+b+v+A+Z+B+V)%5-2)/2});}
 if(!best||edges.length>best.edges.length)best={t,rows,edges};}
 const {t,edges}=best,D0=Array.from({length:Math.floor(P/2)},(_,i)=>i+1).filter(i=>i%2===1),dist=new Array(p).fill(0);
 for(const i of D0)for(const j of D0)for(const k of D0){const a=i*j*k,u=a*a;ck(u%2===1&&mod(u,p)!==0,'ordinary word not a unit');dist[u%p]+=1/(D0.length**3);}
 const ex=x=>[Math.cos(2*Math.PI*mod(x,p)/p),Math.sin(2*Math.PI*mod(x,p)/p)];
 const tau=[0,0];for(let x=0;x<p;x++)for(const k of [0,1])tau[k]+=leg(x)*ex(x)[k];
 let worst=0,measured=[0,0],full=[0,0],diag=[0,0],W=0,pos=0,neg=0;
 for(let h=1;h<p;h++){let z=[0,0],uniform=[0,0];for(let u=0;u<p;u++)for(let k of [0,1]){z[k]+=dist[u]*ex(u*h)[k];if(u)uniform[k]+=ex(u*u*h)[k]/(p-1);}
 let M=[(leg(h)*tau[0]-1)/(p-1),leg(h)*tau[1]/(p-1)];ck(Math.hypot(uniform[0]-M[0],uniform[1]-M[1])<1e-10,'exact complete Gauss');
 worst=Math.max(worst,Math.hypot(z[0]-M[0],z[1]-M[1]));}
 for(const {h,hc,i,ks,b} of edges){if(leg(h*hc)>0)pos++;else neg++;W+=Math.abs(b);for(let q=0;q<p;q++)for(const k of [0,1]){measured[k]+=b*leg(i)*dist[q]*ex(q*h)[k];if(q)full[k]+=b*leg(i)*ex(q*q*h)[k]/(p-1);}
 for(const k of [0,1])diag[k]+=b*(leg(h*i)*tau[k]-(k===0?leg(i):0))/(p-1);}
 ck(Math.hypot(full[0]-diag[0],full[1]-diag[1])<1e-8,'actual signed diagnostic');
 ck(Math.hypot(measured[0]-diag[0],measured[1]-diag[1])<=worst*W+1e-8,'same signed sparse bank');
 return {p,t,live:edges.length,relativeSigns:[pos,neg],worstMultiplierError:+worst.toFixed(6)};}
const P=44;
console.log(JSON.stringify([make(47,17),make(53,19),make(59,19)]));
