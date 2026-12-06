#!/usr/bin/env node
function run(log) {
 const assert=(x,s)=>{if(!x)throw Error(s);},f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y,mod=(a,q)=>(a%q+q)%q;
 const g=(x,y,q)=>{let a=mod(y-x,q);if(a===0n)throw Error("raw q alias");for(let j=1n;j<q;j++)if(j*a%q===1n)return mod(Q(x,y)*j,q);throw Error("not prime");};
 function power(a,p){let e=0;assert(a!==0n,"nonzero");while(a%p===0n){a/=p;e++;}return e;}
 const t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 const E=[61795321n,59273063n,30267096n,1114829n],F=[15348189103n,15345860621n,1180540374n,1308605n],p=11n,q=347n;
 assert(t(E)===t(F)&&new Set([...E,...F]).size===8,"actual original true private octet");
 assert(E.every((a,i)=>mod(a-F[i],p)===0n),"true all corresponding p raw matches");
 const [x,y]=E,[X,Y]=F,a=X-x,b=Y-y,D=a*Q(y,Y)-b*Q(x,X),N=(x-y)*Q(X,Y)-(X-Y)*Q(x,y);
 assert(g(x,X,q)===g(y,Y,q)&&power(D,q)>0&&power(N,q)===0&&power(a*b,q)===0,"physical superlinear q literal complementary pole");
 assert(power(a,p)===power(b,p)&&power(D,p)<power(a,p)+power(b,p),"fixture even has actual R p pole; no general claim");
 function chi(x,p){let r=1n;for(let i=0n;i<(p-1n)/2n;i++)r=r*mod(x,p)%p;return r===1n?1:r===p-1n?-1:0;}
 const add=(K,k,v)=>K.set(k,(K.get(k)||0n)+v);
 function conv(A,B){const C=new Map();for(const [s,x]of A)for(const [t,y]of B)add(C,s+t,x*y);return C;}
 function PSD(A,weights,p,q){
   const W={}; for(let i=0;i<A.length;i++)W[A[i]]=weights[i];
   const G=new Map(),M=new Map(),rows=new Map();
   for(const x of A)for(const X of A)if(mod(x-X,p)===0n){
     const d=f(x)-f(X);
     add(G,d,W[x]*W[X]);
     if(mod(X-x,q)===0n)continue;
     const k=g(x,X,q);
     if(!M.has(k))M.set(k,new Map());
     add(M.get(k),d,W[x]*W[X]);
   }
   let spectral=0n;
   for(const B of M.values())for(const z of conv(B,G).values())spectral+=z*z;
   for(const x of A)for(const y of A)for(const u of A)for(const v of A){
     const E=[x,y,u,v],s=t(E);if(!rows.has(s))rows.set(s,[]);rows.get(s).push(E);
   }
   let direct=0n;
   for(const group of rows.values())for(const E of group)for(const F of group){
     if(!E.every((a,i)=>mod(a-F[i],p)===0n))continue;
     const [x,y]=E,[X,Y]=F;
     if(mod(x-X,q)===0n||mod(y-Y,q)===0n||g(x,X,q)!==g(y,Y,q))continue;
     direct+=[...E,...F].reduce((z,u)=>z*W[u],1n);
   }
   assert(direct===spectral&&direct>0n,"exact weighted physical PSD orthogonality");
   log("Exact symmetric weighted PSD p="+p+", q="+q+": "+direct);
 }
 PSD([1n,2n,3n,4n,5n,6n],[1n,3n,2n,4n,2n,1n],1n,11n);
 PSD([1n,3n,5n,7n,9n,11n],[3n,3n,2n,1n,2n,1n],2n,13n);
 PSD([...E,...F],[1n,2n,1n,2n,2n,1n,2n,1n],p,q);
 const e=power(a,p),z=mod(a/p**BigInt(e),p),A=mod(3n*x*x,p);
 const inv=(c,p)=>{for(let j=1n;j<p;j++)if(c*j%p===1n)return j;throw Error("not unit");};
 let real=0;
 for(let c=1n;c<p;c++)for(let u=1n;u<p;u++)for(let v=1n;v<p;v++){
   const ph=mod(u*A*(inv(z,p)-inv(c,p))+v*(z-c),p);
   real+=chi(c*inv(z,p),p)*Math.cos(2*Math.PI*Number(ph)/Number(p))/Number(p**3n);
 }
 assert(Math.abs(real-Number(p-2n)/Number(p*p))<1e-9,"exact nonprincipal average on actual individual curvature pole");
 log("PASS actual p="+p+", target q="+q+", D="+D+", genuine crossing ratio angular mean="+real);
}
run(console.log);
