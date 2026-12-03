"use strict";
function findBook(){
 const p=101,f=x=>x*x*x-x,v=s=>[s+100,10*s-1,10*s+1,s-100];
 const mod=x=>(x%p+p)%p,sc=x=>Math.min(mod(x),mod(-x)),V=[];
 let roots=new Set,vals=new Set,cols=new Set;
 for(let s=130;s<600;s++){
  const P=v(s),rr=P.map(sc),vv=P.map(x=>sc(f(x))),J=mod(f(P[0])+f(P[1]));
  if(cols.has(J)||rr.some(r=>!r||roots.has(r))||vv.some(r=>!r||vals.has(r))||new Set(rr).size!==4||new Set(vv).size!==4)continue;
  rr.forEach(r=>roots.add(r));vv.forEach(r=>vals.add(r));cols.add(J);V.push({s,P});
  if(V.length===4)break;
 }
 if(V.length!==4)throw Error("no clean true old book");
 const sm=U=>U[0]+U[1],sq=U=>U[0]**2+U[1]**2,T=U=>f(U[0])+f(U[1]);
 const R=(U,W)=>(U[0]-W[0])*(U[0]-W[1])*(U[1]-W[0])*(U[1]-W[1]);
 const rows=V.map(P=>[P.P.slice(0,2),P.P.slice(2)]);
 const t=T(rows[0][0])-T(rows[0][1]);
 const g=rows.map(([U,V])=>mod(f(U[0])-f(V[0])));
 if(g.includes(0)||new Set(g).size!==g.length)throw Error("active old rows nonzero and distinct");
 if(!t||mod(t)||!rows.every(([U,W])=>T(U)-T(W)===t))throw Error("old exact carry");
 const seen=new Map;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
   const [U0,V0]=rows[i],[U1,V1]=rows[j];
   const dt=T(U1)-T(U0),a=sm(U1)-sm(U0),b=sm(V0)-sm(V1),u=a-b,h=sm(U0)-sm(V0);
   const c=sq(U1)-sq(U0),d=sq(V0)-sq(V1);
   if([dt,a,b,u,c,d].some(q=>!mod(q)))continue;
   const rr=R(U0,V0)-R(U0,V1)-R(U1,V0)+R(U1,V1);
   const cov=a*b*(6*h*h+6*h*(a+b)+2*a*a+3*a*b+2*b*b-4)+3*c*d;
   if(6*rr!==cov+2*u*dt)throw Error("literal A02 identity for kappa=-1");
   for(let lam=1;lam<p;lam++){
     const w=mod(u);let inv=1;for(let c=0;c<p-2;c++)inv=mod(inv*w);
     const z=mod(3*lam*inv),r=mod(z*rr-lam*cov*inv*51); // 51 is inverse of 2 at p=101
     if(r!==mod(lam*dt))throw Error("variable bare-resultant Fourier phase, correct compensator");
     if(lam===1)seen.set(w,{i,j,u,dt,rr,frequency:z});
   }
 }
 if(seen.size<2)throw Error("retained true masks should not force a fixed u");
 return {p,t,g,V,variableFrequencies:[...seen.values()]};
}
function frequencyTable(p,lam){
 const mod=x=>(x%p+p)%p;
 const inv=x=>{let a=1;for(let j=0;j<p-2;j++)a=mod(a*x);return a;};
 const e=x=>2*Math.PI*mod(x)/p;
 let n=0,l1=0;
 for(let eta=0;eta<p;eta++)for(let z=0;z<p;z++){
  let c=0,s=0;
  for(let u=1;u<p;u++)for(let r=0;r<p;r++){
   const x=e(lam*inv(u)*r-eta*u-z*r);
   c+=Math.cos(x);s+=Math.sin(x);
  }
  c/=p*p;s/=p*p;
  const angle=e(-eta*lam*(z?inv(z):1));
  const test=z?1/p:0;
  if(Math.hypot(c-test*Math.cos(angle),s-test*Math.sin(angle))>1e-9)throw Error("exact Mellin-affine Fourier coefficient");
  if(z)n++;l1+=Math.hypot(c,s);
 }
 if(n!==p*(p-1)||Math.abs(l1-(p-1))>1e-8)throw Error("exact full p triangle loss");
 return {p,lam,n,l1};
}
console.log(JSON.stringify({physical:findBook(),frequencies:[frequencyTable(13,1),frequencyTable(17,3)]}));