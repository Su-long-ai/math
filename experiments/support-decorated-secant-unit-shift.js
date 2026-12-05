"use strict";
const ok=(b,m)=>{if(!b) throw Error(m);};
const m=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{let u=1;for(let j=p-2;j;j>>=1,a=m(a*a,p))if(j&1)u=m(a*u,p);return u;};
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const f=x=>x**3+3276*x;
const points=[100,113,127,148,173,191,214,239].map((m,i)=>{
 const roots=[m+81,9*m+1,10*m,12*m],[x,y,u,v]=roots;ok(f(x)-f(y)-f(u)+f(v)===793520,'true shared t');
 const d=x-y-u+v,Q=x*x-y*y-u*u+v*v,h=Math.sign(d)*g(d,Q);
 return {roots,d,Q,n:Q/h,b:d/h,w:1+(i%3)};
});
for(const E of points)for(const F of points){
 const S=E.d-F.d;if(!S)continue;
 const a=E.n*F.b-F.n*E.b,b=E.b*F.b,B=b/g(a,b);
 ok((2*793520*S*B)%E.d===0&&(2*793520*S*B)%F.d===0,'literal exact denominator divisor');
}
const M=(z,p)=>{const a=Array(p).fill(0);for(const [s,w] of z)a[s]+=w;return a;};
const sum2=X=>X.reduce((a,b)=>a+b*b,0);
let checks=0;
for(const p of [311,419,503,569]){
 const ambient=points.flatMap(e=>e.roots);
 const keep=points.filter(E=>E.roots.every(x=>x%p&&f(x)%p&&ambient.every(y=>x===y||([x-y,x+y,f(x)-f(y),f(x)+f(y)].every(u=>m(u,p)!==0)))));
 const Z=keep.filter(E=>E.d%p!==0).map(E=>[m(E.d,p),m(E.Q*inv(m(E.d,p),p),p),E.w]);
 ok(Z.length>1,'enough actual residue-isolated rows');
 const diff=[],difLoad=new Map();
 const add=(R,k,w)=>R.set(k,(R.get(k)||0)+w);
 
 const W=Z.reduce((a,e)=>a+e[2],0),C2=Array(p).fill(0),chi=Array(p).fill(-1);chi[0]=0;
 for(let x=1;x<p;x++)chi[m(x*x,p)]=1;
 let total=0,post=0,vertical=0;
 for(const [d,r,w] of Z)for(const [e,s,v] of Z){
   const D=m(d-e,p),R=m(r-s,p);
   const coeff=w*v*chi[m(d*s+3*e*r+1,p)]*chi[m(2*r+s+7,p)]*(m(d+e+3,p)!==0?1:0);
   diff.push([D,R,coeff]);add(difLoad,D*p+R,coeff);C2[D]+=coeff;total+=coeff;
   if(D===0){vertical+=coeff;if(R===0)post+=coeff;}
 }
 let pos=0,bank=0;
 for(let l=0;l<p;l++){
  const c=M(diff.map(([D,R,w])=>[m(R+l*D,p),w]),p);
  pos+=c[0];
  let corr=0,energy=0; const sparse=c.flatMap((w,i)=>w?[[i,w]]:[]);
  for(let a=0;a<p;a++){
    const S=sparse.reduce((h,[j,w])=>h+w*chi[m(j+a,p)],0);
    corr+=chi[a]*S;energy+=S*S;
    checks++;
  }
  ok(corr===p*c[0]-total,'unit shifted centered synthesis');
  ok(energy===p*sum2(c)-total**2,'shift Parseval with true edge weights');
  bank+=energy;
 }
 ok(pos-total===p*post-vertical,'decorated centered conditional lambda mean');
 ok(bank===p*p*sum2([...difLoad.values()])-p*sum2(C2),'complex algebra specializes to signed all-slopes weighted variance');
 console.log(JSON.stringify({p,rows:Z.length,W,sectors:p*p,difEnergy:sum2([...difLoad.values()])}));
}
console.log(JSON.stringify({checks}));

