function field(p,kappa){
 const m=x=>((x%p)+p)%p;
 function pow(a,e){let x=1;for(a=m(a);e;e>>=1,a=m(a*a))if(e&1)x=m(x*a);return x;}
 const inv=x=>m(x)?pow(x,p-2):0;
 const P=x=>m(x*x*x+kappa*x);
 const Q=(x,y)=>m(x*x+x*y+y*y+kappa);
 function parts([x,y],[z,w]){
  const d0=m((z-x)*Q(w,y)-(w-y)*Q(z,x)),
   d1=m((x-y)*Q(z,w)-(z-w)*Q(x,y)),d2=m(P(z)-P(x));
  return [d0,d1,d2];
 }
 function phi(c,e){const [d0,d1,d2]=parts(c,e);return d0?m(d1*d2*inv(d0)):0;}
 function hol(c,e,c1,e1){const a=phi(c,e),b=phi(c1,e1),c0=phi(c,c1),d0=phi(e,e1);return a*b*c0*d0?m(a*b*inv(m(c0*d0))):0;}
 return {m,P,Q,phi,hol,parts};
}


const assert=(x,msg)=>{if(!x)throw Error(msg||"test");};
const references=[
 {p:67,k:-1,t:16080,E1:[25,41,43,53],E2:[29,8,37,35]},
 {p:47,k:0,t:null,E1:null,E2:null}
];
for(const T0 of references){
 const {p,k,t}=T0, F=field(p,k),{m,P,Q,phi}=F,F0=x=>x**3+k*x,bins=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)bins[P(x)].push(x);
 function pow(x,k){let q=1;for(;k;k>>=1,x=m(x*x))if(k&1)q=m(q*x);return q;}
 const inv=x=>m(x)?pow(m(x),p-2):0,
   U=x=>m(3*x*x+4*k),V=(a,b)=>m(4*a*a+4*b*b-2*a*b+8*k),
   I=(a,b)=>m(V(a,b)*V(a,b)*inv(m(U(a)*U(b))));
 const good1=E=>{
  const [r,x,z,w]=E;
  return E.every(e=>m(3*e*e+k))&&[r,x,z].every(U)&&m(r+2*z)&&m(r+2*x)
     &&new Set(E.map(P)).size===4&&m(P(x)-P(r))===m(P(w)-P(z));
 };
 const good2=(E,F)=>new Set([...E,...F].map(P)).size===8
  &&I(E[0],F[0])!==I(E[1],F[1])&&I(E[0],F[0])!==I(E[2],F[2]);
 let {E1,E2}=T0;
 if(!E1||!E2){
  for(let r=1;r<p&&!E2;r++)for(let x=1;x<p&&!E2;x++)for(let z=1;z<p&&!E2;z++)
   for(const w of bins[m(P(z)+P(x)-P(r))]){
    const e=[r,x,z,w];if(!good1(e))continue;
    if(!E1)E1=e;
    else if(good2(E1,e)){E2=e;break;}
   }
 }
 assert(good1(E1)&&good1(E2)&&good2(E1,E2),"good two actual reference flags");
 if(t!==null)for(const [r,x,z,w] of [E1,E2])assert(F0(w)-F0(z)-F0(x)+F0(r)===t&&t%p===0);
 const refs=[E1,E2],deltas=[I(E1[0],E2[0]),I(E1[1],E2[1]),I(E1[2],E2[2])];
 function ts(E,Ft){
  const [r,x,z,w]=E,[s,y,u,v]=Ft;
  const A=phi([r,x],[s,y]),B=phi([z,w],[u,v]),C=phi([r,z],[s,u]),D=phi([x,w],[y,v]);
  const se=(a,b)=>m(P(a)-P(b)),theta=(a,b)=>m(phi(a,b)*inv(se(a[0],a[1])));
  const a=m(theta([r,x],[s,y])*theta([u,v],[z,w]));
  const b=m(theta([r,z],[s,u])*theta([y,v],[x,w]));
  assert(a===m(-m(A*B)*inv(m(se(r,x)*se(s,y))))&&b===m(-m(C*D)*inv(m(se(r,z)*se(s,u)))),"unchanged literal phases");
  return [a,b];
 }
 const M=new Map;let mass=0;
 for(let s=0;s<p;s++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)
 for(const v of bins[m(P(u)+P(y)-P(s))]){
  const R=[s,y,u,v];if(new Set([...E1,...E2,...R].map(P)).size!==12)continue;
  const [a,b]=ts(E1,R),[c,d]=ts(E2,R);
  if(!a||!b||!c||!d)continue;
  const label=m(a*inv(c))*p+m(b*inv(d));
  M.set(label,(M.get(label)||0)+1);mass++;
 }
 assert(M.size>p&&mass>p*p);
 // Independently check the quadratic discriminant formula at every field t.
 for(const a of E1)for(const b of E2)for(let t=0;t<p;t++)
  assert(m((a-t*b)**2-4*(1-t)*(a*a+k-t*(b*b+k)))===m(-U(a)+V(a,b)*t-U(b)*t*t));
 console.log(JSON.stringify({p,k,t,E1,E2,deltas,mass,labels:M.size,max:Math.max(...M.values())}));
}
