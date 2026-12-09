// Literal native and crossed ghost data, plus complete small-field Gram checks.
const fixtures=[
 {k:-1,E:[39,68,27,65],Fq:[6,4,7,2],q:103,Fp:[61,55,44,29],p:79,C:-180,own:[1,102,1,102],cross:[1,102,102,1]},
 {k:0,E:[71,44,76,55],Fq:[97,45,99,53],q:163,Fp:[13,52,36,57],p:251,C:126,own:[1,1,1,1],cross:[104,1,104,58]}];
const mod=(x,p)=>((x%p+p)%p);
function pow(x,e,p){let v=1;x=mod(x,p);while(e){if(e&1)v=v*x%p;x=x*x%p;e>>=1;}return v;}
function ck(v,n){if(!v)throw Error(n);}
const a=(x,y)=>[x[0]+y[0],x[1]+y[1]],co=z=>[z[0],-z[1]];
const m=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]], abs=z=>Math.hypot(...z), exp=t=>[Math.cos(2*Math.PI*t),Math.sin(2*Math.PI*t)];
function physical(k,E,F,p){
 const f=x=>x*x*x+k*x,[a,y,A,Y]=E,[b,v,B,V]=F;
 const G=f(a)-f(y),L=f(A)-f(Y),C=G-L,g=f(b)-f(v),l=f(B)-f(V),t=G-g;
 ck(g-l===C&&t!==0,'exact original level and nonzero lag');
 const N=[f(a)-t,f(y)+t,f(A)-t,f(Y)+t],R=[f(y)+g,f(a)-g,f(Y)+g-C,f(A)-g+C];
 ck(N.join()===R.join(),'exact ghost crossing formula');
 const D=(a-b-A+B)*(y-v-Y+V),n=(b-a)*(v-y)-(B-A)*(V-Y),T=f(a)-f(A)-f(b)+f(B),j=a-y,r=A-Y,j0=b-v,r0=B-V;
 const h=mod(mod(n,p)*mod(T,p)*pow(D,p-2,p),p),i=[C,j-r,j0,r0,j0-r0,j*j0-r*r0].reduce((s,x)=>s*mod(x,p)%p,1);
 const chars=N.map(s=>k?pow(-4*k**3-27*s*s,(p-1)/2,p):pow(s,(p-1)/3,p));
 return {t,C,N,D,h,i,chars};
}
for(const x of fixtures){
 const {k,E,Fq,Fp,p,q,C,own,cross}=x;
 const rr=[...E,...Fq,...Fp];ck(rr.length===12&&new Set(rr).size===12,'private real input stars');
 for(const Q of [p,q]){
  const f=y=>y*y*y+k*y;
  for(const read of [y=>y,f])ck(new Set(rr.flatMap(y=>[mod(read(y),Q),mod(-read(y),Q)])).size===24,'whole star not signed-injective');
 }
 const donor=physical(k,E,Fq,q), freeNative=physical(k,E,Fp,p), crossed=physical(k,E,Fp,q);
 ck(donor.C===C&&freeNative.C===C&&donor.t%q===0&&freeNative.t%p===0&&crossed.t%q!==0,'true p/q transpose labels');
 ck([donor,freeNative].every(z=>z.D&&z.h&&z.i),'native phases not live');
 ck(donor.chars.join()===own.join()&&crossed.chars.join()===cross.join(),'incorrect native / transverse bits');
 console.log(JSON.stringify({k,C,p,q,nativeDonor:donor.chars,crossed:crossed.chars}));
}
let n=0,mx=0;
for(const [q,k] of [[31,0],[61,0],[103,-1],[137,-1]]){
 let tab=[];
 for(let x=0;x<q;x++){
  if(k){const a0=pow(-4*k**3-27*x*x,(q-1)/2,q);tab.push([a0===q-1?-1:a0,0]);}
  else {const root=Array.from({length:q-2},(_,i)=>i+2).find(z=>pow(z,3,q)===1);
        const a0=pow(x,(q-1)/3,q);tab.push(!a0?[0,0]:a0===1?[1,0]:a0===root?exp(1/3):exp(2/3));}
 }
 let mx1=0;
 for(let b=1;b<(k?2:3);b++){
  const t=b===1?tab:tab.map(z=>m(z,z));
  for(let a0=0;a0<q;a0++){
   const four=t.reduce((s,z,x)=>a(s,m(z,exp(a0*x/q))),[0,0]);
   ck(abs(four)<5*Math.sqrt(q)+1e-6,'complete 1D convolution');
  }
  for(let d=1;d<q;d++){
   const r=t.reduce((s,z,x)=>a(s,m(z,co(t[(x+d)%q]))),[0,0]);mx1=Math.max(mx1,abs(r)/Math.sqrt(q));
   ck(abs(r)<4*Math.sqrt(q)+1e-6,'same-var offdiag');
   if(d===1||d===2){
    const rp=t.reduce((s,z,x)=>a(s,m(z,co(t[(x-d+q)%q]))),[0,0]);let v=[0,0];
    for(let x=0;x<q;x++)for(let y=0;y<q;y++)v=a(v,m(m(t[x],co(t[(x+d)%q])),m(t[y],co(t[(y-d+q)%q]))));
    ck(abs(a(v,[-m(r,rp)[0],-m(r,rp)[1]]))<1e-6,'two-column Gram did not factor');
   }
   n++;
  }
 }
 mx=Math.max(mx,mx1);
}
console.log(JSON.stringify({offdiag1DCorrelations:n,maxNormalizedOffdiag:mx}));
