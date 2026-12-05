"use strict";
function check(test, msg) { if (!test) throw Error(msg); }
const mod=(x,p)=>(x%p+p)%p, add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const sc=(a,k)=>[k*a[0],k*a[1]], abs=a=>Math.hypot(...a);
const eq=(a,b)=>abs(add(a,sc(b,-1)))<1e-8;
const phase=(q,x)=>[Math.cos(2*Math.PI*mod(x,q)/q),Math.sin(2*Math.PI*mod(x,q)/q)];
function pow(a,k,q) { let r=1; while(k){ if(k&1)r=r*a%q; a=a*a%q; k>>=1; } return r; }
const div=(a,b,q)=>mod(a*pow(mod(b,q),q-2,q),q);
function character(q,k){
  let g=2;
  while(new Set(Array.from({length:q-1},(_,a)=>pow(g,a,q))).size<q-1) g++;
  const out=[[0,0]]; for(let i=0;i<q-1;i++) out[pow(g,i,q)]=phase(q-1,i*k);return out;
}
function fourier(w,q) {
  return Array.from({length:q},(_,a)=>sc(w.reduce((acc,x,y)=>add(acc,mul(x,phase(q,-a*y))),[0,0]),1/q));
}
function checkJoint(q,xi,C,P) {
  const chi=character(q,C),psi=P===null?null:character(q,P);
  const ch=fourier(chi,q),ps=psi===null?null:fourier(psi,q);
  for(let d=0;d<q;d++)for(let h=0;h<q;h++)if(d!==h){
    const inv=pow(mod(d-h,q),q-2,q);
    for(let a=0;a<q;a++)for(let b=0;b<q;b++){
      let coeff=[0,0];
      for(let r=0;r<q;r++)for(let s=0;s<q;s++){
        const sr=mod((r-s)*inv,q),sq=mod((d*r-h*s)*inv,q);
        let z=mul(phase(q,xi*sr-a*r+b*s),chi[sq]);if(psi!==null)z=mul(z,psi[sr]);
        coeff=add(coeff,z);
      }
      const t=mod(b*d-a*h-xi,q);
      const rhs=psi===null?sc(ch[mod(a-b,q)],t===0?q:0):sc(mul(ch[mod(a-b,q)],ps[t]),q);
      check(eq(sc(coeff,1/q),rhs),"literal partial Fourier (2)/(4)");
    }
  }
  for(let a=1;a<q;a++)for(let b=1;b<q;b++)for(let l=0;l<q;l++)for(let k=0;k<q;k++){
    let sum=[0,0],shift=div(xi,a*b,q);
    for(let x=0;x<q;x++)for(let y=0;y<q;y++){
      const t=mod(a*b*(x-y)-xi,q);
      const w=psi===null?[t===0?1:0,0]:ps[t];
      sum=add(sum,mul(w,phase(q,-l*x+k*y)));
    }
    const mult=psi===null?[1,0]:psi[div(-l,a*b,q)];
    const rhs=l===k?mul(mult,phase(q,-l*shift)):[0,0];
    check(eq(sc(sum,1/q),rhs),"conserved reciprocal block");
  }
  if(psi!==null) for(let d=1;d<q;d++)for(let rp=1;rp<q;rp++){
    let val=[0,0];for(let b=1;b<q;b++)val=add(val,mul(mul(ch[mod(-b,q)],ps[mod(b*d-xi,q)]),phase(q,-b*rp)));
    check(abs(val)<4/Math.sqrt(q)+1/q,"physical nonzero singular-axis");
  }
}
function checkSlope(q){
  const w=Array.from({length:q},(_,t)=>[t/q,phase(q,t*t)[0]]);
  const average=sc(w.reduce(add,[0,0]),1/q);
  for(let i=0;i<q;i++)w[i]=add(w[i],sc(average,-1));
  for(let a=0;a<q;a++)for(let b=0;b<q;b++){
    let F=[0,0];
    for(let d=1;d<q;d++)for(let r=0;r<q;r++) F=add(F,mul(w[div(r,d,q)],phase(q,-a*d-b*r)));
    check(eq(F,b===0?[0,0]:sc(w[div(-a,b,q)],q)),"literal cone symbol");
  }
}
function realFixture(){
  const p=41,q=23,E=[1,2,3,4],F=[8,12,5,13];
  const mom=(x,k)=>x[0]**k+x[1]**k-x[2]**k-x[3]**k;
  const d=mom(E,1),h=mom(F,1),Q=mom(E,2),Q2=mom(F,2),t=mom(E,3);
  const r=div(Q,d,q),s=div(Q2,h,q),sr=div(r-s,d-h,q),sq=div(Q-Q2,d-h,q);
  check(t===-82&&t===mom(F,3)&&t%p===0&&t%q!==0,"exact original carry");
  check((E[0]**3+E[1]**3-F[0]**3-F[1]**3)%q===0,"old transverse upper score");
  check(sr===8&&sq===21&&mod(r+15*d-s-15*h,q)===0&&r+15*d!==s+15*h,"real projection");
}
checkJoint(7,2,3,null);
checkJoint(7,3,2,1);
checkJoint(7,0,2,4); // psi*chi = 1, physical unit mask checked.
checkSlope(11);
realFixture();
if(typeof console!=="undefined")console.log("joint secant native/physical transform regression PASS");
