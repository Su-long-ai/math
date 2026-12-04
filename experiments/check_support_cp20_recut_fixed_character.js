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

let seed=314159,rows=0,curves=0,sameGap=0,otherGap=0,peak=0;
const R=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n);
for(let p of [11,13,17,19,23,29,31,37,41])for(let kappa of [0,-3,7]){
 const {m,P,parts}=field(p,kappa),D=([x,y])=>m(P(x)-P(y)),prime=x=>m(3*x*x+kappa),
  inv=Array(p).fill(0),Sq=new Set();
 for(let x=1;x<p;x++){
  Sq.add(m(x*x));
  for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
 }
 const B=(a,d)=>{const [Z,A,H]=parts(a,d);return m(A*H*inv[Z]);};
 const Z=(j,G,r,d)=>m(r*(G-d)*inv[m(j-r)]);
 const dZ=(j,G,r,d,dx)=>m(m(j*(G-d)-r*(j-r)*dx)*inv[m((j-r)*(j-r))]);
 for(let i=0;i<70;i++){
  const x=R(p),y=R(p),X=R(p),Y= i%2?R(p):m(X-(x-y)),a=[x,y],b=[X,Y];
  const j=m(x-y),k=m(X-Y),g=D(a),h=D(b);
  if(!g||!h||!prime(x)||P(x)===P(X)||(j===k&&g===h))continue;
  let test=new Set(),H=Array(p).fill(0);
  for(let r=1;r<p;r++)if(r!==j&&r!==k){
   const w=m(x-r),d0=[x,w], d=D(d0),dx=prime(w);
   if(parts(a,d0).slice(0,2).every(Boolean)&&parts(b,d0).every(Boolean)&&
      m(dZ(j,g,r,d,dx)-dZ(k,h,r,d,dx)))test.add(m(Z(j,g,r,d)-Z(k,h,r,d)));
  }
  for(let a0=0;a0<p;a0++)for(let b0=0;b0<p;b0++){
   const d0=[a0,b0],r=m(a0-b0),d=D(d0);if(!d||r===j||r===k)continue;
   const A=B(a,d0),B0=B(b,d0);if(!A||!B0)continue;
   const v=m(Z(j,g,r,d)-Z(k,h,r,d));H[v]+=Sq.has(m(A*h*inv[m(B0*g)]))?1:-1;
  }
  for(let v of test){peak=Math.max(peak,Math.abs(H[v])/Math.sqrt(p));curves++;}
  rows++;if(j===k)sameGap++;else otherGap++;
 }
}
console.log(JSON.stringify({rows,curves,sameGap,otherGap,peak}));
