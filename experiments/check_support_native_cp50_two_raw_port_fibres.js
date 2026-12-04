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


/* Genuine fixed-E receiver regression; field completion is not the
 * actual full-C4 multiplicity. Uniform proof is at infinity, not these counts. */
const assert=(x,msg)=>{if(!x)throw Error(msg||"test")};
const fixtures=[
 {p:67,k:-1,t:16080,E:[25,41,43,53],F:[29,8,37,35],known:true},
 {p:61,k:0,t:0,E:null,F:null,known:false}
];
for(const row of fixtures){
 const {p,k,t,known}=row,F=field(p,k),{m,P,Q,phi,hol}=F,bin=Array.from({length:p},()=>[]),m0=x=>x**3+k*x;
 for(let x=0;x<p;x++)bin[P(x)].push(x);
 let E=row.E;
 if(!E){
  for(let r=1;r<p&&!E;r++)for(let x=r+1;x<p&&!E;x++)
   for(let z=1;z<p&&!E;z++)for(const w of bin[m(P(z)+P(x)-P(r))]){
    if(new Set([r,x,z,w].map(P)).size!==4)continue;
    if(phi([r,x],[z,w])){E=[r,x,z,w];break;}
   }
 }
 assert(E&&new Set(E.map(P)).size===4);
 const [r,x,z,w]=E,W=phi([r,x],[z,w]);
 assert(W&&m(P(x)-P(r))===m(P(w)-P(z)));
 const rFactor=m(m(Q(r,z)*Q(x,w))*pow(m(Q(r,x)*Q(z,w)),p-2));
 function pow(x,k){let y=1;for(;k;k>>=1,x=m(x*x))if(k&1)y=m(y*x);return y;}
 const B=[];
 for(let b=0;b<p;b++)if(!m(3*b*b+3*b+2)){
   const a=m(b+1), gamma=m(3*(b-1)*pow(a,p-2));
   assert(a&&b&&m(a-b)===1&&m(a*a-b*b)&&gamma&&gamma!==1);
   assert(m(b*b+b+1)===pow(3,p-2)&&m(a*a+a*b+b*b)===p-1);
   const kappaTerm=m(3*m(b*pow(m(a*a*pow(b*b,p-2)),2)-a));
   assert(kappaTerm===m(-3*a*pow(m(b*b*b),p-2)));
   B.push([b,gamma,m(rFactor*gamma)]);
 }
 const hist=new Map,qhist=new Map;let live=0;
 for(let s=1;s<p;s++)for(let y=1;y<p;y++)for(let u=1;u<p;u++)
  for(const v of bin[m(P(u)+P(y)-P(s))]){
   if(!v||new Set([...E,s,y,u,v].map(P)).size!==8)continue;
   const H=hol([r,x],[z,w],[s,y],[u,v]),J=hol([z,u],[r,s],[w,v],[x,y]);
   if(H&&J){live++; const code=H*p+J;hist.set(code,(hist.get(code)||0)+1);}
   const sc=([a,b])=>m(P(a)-P(b)),theta=(a,b)=>m(phi(a,b)*pow(sc(a),p-2));
   const qF=m(theta([r,x],[s,y])*theta([u,v],[z,w]));
   const qA=m(theta([r,z],[s,u])*theta([y,v],[x,w]));
   const fF=m(-phi([r,x],[s,y])*phi([z,w],[u,v])*pow(m(sc([r,x])*sc([s,y])),p-2));
   const fA=m(-phi([r,z],[s,u])*phi([x,w],[y,v])*pow(m(sc([r,z])*sc([s,u])),p-2));
   assert(qF===fF&&qA===fA,"literal CP50 port formula, same old records");
   if(qF&&qA){const qid=qF*p+qA;qhist.set(qid,(qhist.get(qid)||0)+1);}
  }
 let truePair,trueRaw;
 if(known){
  const [s,y,u,v]=row.F;
  assert(m0(w)-m0(z)-m0(x)+m0(r)===t);
  assert(m0(v)-m0(u)-m0(y)+m0(s)===t);
  assert(t%p===0&&new Set([...E,...row.F].map(P)).size===8);
  const h=hol([r,x],[z,w],[s,y],[u,v]),j=hol([z,u],[r,s],[w,v],[x,y]);
  assert(h===1&&j!==0&&hist.has(h*p+j),"true old paired holonomies");
  truePair=[h,j,hist.get(h*p+j)];
  const sc=([a,b])=>m(P(a)-P(b)),theta=(a,b)=>m(phi(a,b)*pow(sc(a),p-2));
  const a=m(theta([r,x],[s,y])*theta([u,v],[z,w])),
        b=m(theta([r,z],[s,u])*theta([y,v],[x,w]));
  assert(a&&b&&qhist.has(a*p+b));trueRaw=[a,b,qhist.get(a*p+b)];
 }
 console.log(JSON.stringify({p,k,E,rFactor,B,live,labels:hist.size,max:Math.max(...hist.values()),qLabels:qhist.size,qMax:Math.max(...qhist.values()),qLive:[...qhist.values()].reduce((a,b)=>a+b,0),truePair,trueRaw}));
}
