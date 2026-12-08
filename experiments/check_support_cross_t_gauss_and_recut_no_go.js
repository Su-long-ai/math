
'use strict';
function test(){
 const A=(x,m)=>{if(!x)throw Error(m||'assert');};
 const p=137,R=p*p,a=1560,b=1942,c=1525,d=3058,X=3537,Y=904,U=3721,V=3091;
 const mod=(x,q=p)=>(x%q+q)%q,cb=x=>x*x*x,fp=x=>mod(cb(mod(x)));
 const mul=(x,y)=>mod(x*y),prod=v=>v.reduce(mul,1),inv=Array(p).fill(0);inv[1]=1;
 for(let j=2;j<p;j++)inv[j]=mod(-Math.floor(p/j)*inv[p%j]);
 const chi=Array(p).fill(-1);chi[0]=0;for(let j=1;j<p;j++)chi[mod(j*j)]=1;
 const f=(x,y,u,v)=>cb(x)-cb(y)-cb(u)+cb(v);
 const t=f(a,b,c,d);A(t===f(X,Y,U,V)&&t%p===0&&t!==0);
 const e=[a,b,c,d],f0=[X,Y,U,V],g=(x,y)=>cb(x)-cb(y);
 const native=(e,f)=>{
  const [x,y,u,v]=e,[X,Y,U,V]=f,j=mod(x-y),k=mod(u-v),r=mod(X-Y),s=mod(U-V),
   DD=mul(mod(j-r),mod(k-s)),c=mod(g(x,y)-g(X,Y)),det=mod(j*k-r*s);
  A(DD!==0);
  const H=prod([c,det,inv[DD]]),I=prod([c,det,DD,k,s]);
  return {j,k,r,s,DD,H,I};
 };
 const one=native(e,f0);A(one.H&&one.I&&chi[one.I]*chi[one.H]===chi[one.k]*chi[one.s]);
 let re=0,im=0,tr=0,ti=0;
 for(let z=1;z<p;z++){
   const th=2*Math.PI*z*one.H/p,w=chi[z]*chi[one.I]*chi[one.k]*chi[one.s];
   re+=w*Math.cos(th);im+=w*Math.sin(th);
   tr+=chi[z]*Math.cos(2*Math.PI*z/p);ti+=chi[z]*Math.sin(2*Math.PI*z/p);
 }
 A(Math.hypot(re-tr,im-ti)<1e-10&&Math.abs(Math.hypot(tr,ti)-Math.sqrt(p))<1e-10,'own true octet Gauss');
 const perm1=e=>[e[0],e[2],e[1],e[3]],perm2=e=>[e[0],-e[3],e[2],-e[1]],swap=e=>[e[2],e[3],e[0],e[1]];
 const m0=e.map((v,i)=>v-f0[i]);
 const cof=(E,F,q=R)=>{
  const [a,b,c,d]=E.map((x,i)=>mod(x-F[i],q));
  return [mod((a-b)*(c-d),q),mod((a-c)*(b-d),q),mod((a+d)*(b+c),q)];
 };
 const n1=native(perm1(e),perm1(f0)),n2=native(perm2(e),perm2(f0)),ns=native(swap(e),swap(f0));
 A([one.DD,n1.DD,n2.DD].every((v,i)=>v===cof(e,f0,p)[i]));
 A(ns.DD===one.DD&&ns.H===one.H&&prod([ns.I,one.k,one.s])===prod([one.I,one.j,one.r]));
 const [a0,b0,c0,d0]=m0;
 A((a0-b0)*(c0-d0)-(a0-c0)*(b0-d0)===(a0-d0)*(c0-b0),'Plucker true old score gaps');
 const cubicInverse=Array(p);
 for(let v=0;v<p;v++)cubicInverse[fp(v)]=v;
 function lift(x,y,u,target=p){
   const vs=mod(target-(cb(x)-cb(y)-cb(u))),v0=cubicInverse[vs];
   if(!v0)return null;
   const E=[x,y,u,v0],corr=mod((target-f(...E))/p);
   E[3]+=p*mul(corr,inv[mod(3*v0*v0)]);
   A(mod(f(...E)-target,R)===0,'exact p-adic level lift');
   return E;
 }
 const exp=[[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,-1,0],[2,1,-4]];
 const witnessed=[];
 let state=1234567;const rr=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%p;};
 for(let trial=0;trial<400&&witnessed.length<exp.length;trial++){
   const [x,y,u]=[rr(),rr(),rr()],A0=lift(x,y,u),A1=lift(x+p,y,u),B0=lift(rr(),rr(),rr()),B1=lift(rr(),rr(),rr());
   if(!A0||!A1||!B0||!B1)continue;
   function digits(B){
    const C0=cof(A0,B),C1=cof(A1,B);
    if(C0.some(x=>x%p===0))return null;
    return C0.map((c,j)=>mul(mod((C1[j]-c)/p),inv[mod(c)]));
   }
   const c0=digits(B0),c1=digits(B1);
   if(!c0||!c1)continue;
   for(let j=0;j<exp.length;j++)if(!witnessed.some(x=>x.index===j)){
    const delta=mod(exp[j].reduce((s,a,i)=>s+a*(c0[i]-c1[i]),0));
    if(delta!==0)witnessed.push({index:j,exponents:exp[j],delta});
   }
 }
 A(witnessed.length===exp.length,'primitive wild recut curl');
 return {p,t,physicalKernel:one,actualOldCofactors:[one.DD,n1.DD,n2.DD],gaussMagnitude:Math.hypot(tr,ti),witnessed};
}
console.log(JSON.stringify(test(),null,2));
