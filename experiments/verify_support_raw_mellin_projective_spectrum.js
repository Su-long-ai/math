"use strict";
const ok=(a,m)=>{if(!a)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p;
function pw(x,n,p){let z=1;for(x=mod(x,p);n;n>>=1,x=x*x%p)if(n&1)z=z*x%p;return z;}
function checkPrime(p){
 const sq=Array(p).fill(-1);for(let i=0;i<p;i++)sq[i*i%p]=i;
 const chi=x=>{x=mod(x,p);return x?(sq[x]>=0?1:-1):0;}, inv=x=>pw(x,p-2,p),
       sb=Math.floor((p+1)/2);
 let g=2;for(;g<p;g++){const seen=new Set();for(let a=1,k=0;k<p-1;k++,a=a*g%p)seen.add(a);if(seen.size===p-1)break;}
 const log=Array(p).fill(-1);for(let a=1,k=0;k<p-1;k++,a=a*g%p)log[a]=k;
 const ns=sq.findIndex(x=>x<0),mul=(x,y)=>[mod(x[0]*y[0]+ns*x[1]*y[1],p),mod(x[0]*y[1]+x[1]*y[0],p)];
 const conj=x=>[x[0],mod(-x[1],p)],invE=x=>{const t=inv(mod(x[0]*x[0]-ns*x[1]*x[1],p));return [x[0]*t%p,mod(-x[1]*t,p)];};
 const rel=x=>mul(x,invE(conj(x))),code=x=>x[0]+p*x[1];
 let id=null;
 for(let b=1;!id&&b<p;b++)for(let a=0;!id&&a<p;a++){
  const z=rel([a,b]);let v=[1,0];const seen=new Map();
  for(let i=0;i<p+1;i++,v=mul(v,z))seen.set(code(v),i);
  if(seen.size===p+1)id=seen;
 }
 ok(id,"nonsplit eigen ratio torus");
 const cos=(i,j,d)=>Math.cos(2*Math.PI*i*j/d);
 const specs=[{name:"1",dim:1},{name:"det",dim:1},{name:"St",dim:p},{name:"Stdet",dim:p}];
 for(let j=1;j<(p-1)/2;j++)specs.push({name:"P",dim:p+1,j});
 for(let j=1;j<(p+1)/2;j++)specs.push({name:"C",dim:p-1,j});
 const ps=(x,nu)=>cos(log[x],nu,p-1),cs=(x,nu)=>cos(id.get(code(rel(x))),nu,p+1);
 function evalChar(o,tr,de,scalar=false){
  if(scalar)return o.dim;
  if(o.name==="1")return 1;if(o.name==="det")return chi(de);
  const delta=mod(tr*tr-4*de,p);
  if(o.name==="St")return chi(delta);if(o.name==="Stdet")return chi(de)*chi(delta);
  if(!delta)return o.name==="P"?1:-1;
  if(sq[delta]>=0){
   const a=mod((tr+sq[delta])*sb,p),b=mod((tr-sq[delta])*sb,p);
   return o.name==="P"?2*ps(mod(a*inv(b),p),o.j):0;
  }
  const a=mod(tr*sb,p),b=mod(sq[mod(delta*inv(ns),p)]*sb,p);
  return o.name==="C"?-2*cs([a,b],o.j):0;
 }
 function direct(o){
  let S=0;for(let a=1;a<p;a++)for(let d=1;d<p;d++)if(a!==d)
   S+=chi(a*(a-d))*evalChar(o,mod(a+1,p),d);
  return S;
 }
 function split(j){
  let S=0;for(let x=1;x<p;x++)for(let y=1;y<p;y++)
   S+=chi(-(x+y-1)*(x-1)*(y-1))*ps(mod(x*inv(y),p),j);
  return S;
 }
 function nonsplit(j){
  let S=0;for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a||b)
   S-=chi(-(2*a-1)*((a-1)*(a-1)-ns*b*b))*cs([a,b],j);
  return S;
 }
 let data=[],M=0;
 for(const o of specs){
  const v=direct(o);let mult=0;for(let h=1;h<p;h++)mult+=evalChar(o,mod(h+1,p),h,h===1)+evalChar(o,0,mod(-h,p));
  mult/=2*(p-1);ok(Math.abs(mult-Math.round(mult))<1e-7&&mult<1.0000001,"projective unordered multiplicity-free");
  mult=Math.round(mult);
  let target;
  if(o.name==="P")target=split(o.j);
  if(o.name==="C")target=nonsplit(o.j);
  if(o.name==="Stdet")target=split((p-1)/2);
  if(o.name==="St")target=2;
  if(o.name==="1")target=-(p-1);
  if(o.name==="det")target=0;
  ok(Math.abs(v-target)<1e-7,"exact consolidation of both split and nonsplit Jordan terms");
  ok(Math.abs(v)<=2*p+1e-7,"spectral square-root bound");
  if(mult){data.push({name:o.name,j:o.j,dim:o.dim,v});M=Math.max(M,Math.abs(v));}
 }
 const P=[];for(let a=0;a<=p;a++)for(let b=a+1;b<=p;b++)P.push([a,b]);
 const bracket=(a,b)=>a===b?0:a===p?1:b===p?-1:a-b;
 const F=P.map(([x,u])=>P.map(([a,b])=>chi(bracket(x,a)*bracket(x,b)*bracket(u,a)*bracket(u,b))));
 const n=P.length;
 let traces=[n,0,0,0,0];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let z=0;for(let k=0;k<n;k++)z+=F[i][k]*F[k][j];
  if(i===j){traces[1]+=F[i][i];traces[2]+=z;}
  traces[3]+=z*F[j][i];traces[4]+=z*z;
 }
 for(let i=0;i<traces.length;i++){
  const test=data.reduce((s,x)=>s+x.dim*(x.v/2)**i,0);
  ok(Math.abs(test-traces[i])<(1+Math.abs(test))*1e-8,"character and exact projective matrix spectral traces through fourth");
 }
 const zAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],zMul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],abs=a=>Math.hypot(...a),
       zScale=(a,n)=>[a[0]*n,a[1]*n],equals=(a,b)=>abs(zAdd(a,zScale(b,-1)))<1e-6*(1+abs(a));
 const general=[];
 for(let kk=1;kk<(p-1)/2;kk++){
  if(p>13&&kk>1)continue;
  const w=a=>{a=mod(a,p);if(!a)return[0,0];const t=2*Math.PI*kk*log[a]/(p-1);return[Math.cos(t),Math.sin(t)];};
  const input=(a,d)=>mod(a*(a-d)*inv(mod(d*d,p)),p);
  let jac=[0,0];for(let t=2;t<p;t++)jac=zAdd(jac,w(t*inv(mod((t-1)*(t-1),p))));
  ok(Math.abs(abs(jac)-Math.sqrt(p))<1e-7,"nonquadratic constant Jacobi rank-one really has sqrt(p) factor");
  let spec=[];
  for(const o of specs){
   let u=[0,0],mult=0;
   for(let h=1;h<p;h++)mult+=evalChar(o,mod(h+1,p),h,h===1)+evalChar(o,0,mod(-h,p));
   mult=Math.round(mult/(2*(p-1)));
   for(let a=1;a<p;a++)for(let d=1;d<p;d++)if(a!==d)
    u=zAdd(u,zScale(w(input(a,d)),evalChar(o,mod(a+1,p),d)));
   let match=[0,0];
   if(o.name==="P"||o.name==="Stdet"){
    const j=o.name==="P"?o.j:(p-1)/2;
    for(let x=1;x<p;x++)for(let y=1;y<p;y++){
     const s=mod(x*y,p),a=mod(x+y-1,p);
     match=zAdd(match,zScale(w(input(a,s)),ps(mod(x*inv(y),p),j)));
    }
   }else if(o.name==="C"){
    for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a||b){
     const s=mod(a*a-ns*b*b,p);match=zAdd(match,zScale(w(input(mod(2*a-1,p),s)),-cs([a,b],o.j)));
    }
   }else if(o.name==="1")match=zScale(jac,p-1);
   else if(o.name==="St")match=zScale(jac,-2);
   ok(equals(u,match),"general normalized Mellin spectral identity");
   if(o.name!=="1")ok(abs(u)<=5*p,"O(p) nonconstant spectral bound in nonquadratic model");
   if(mult)spec.push({name:o.name,dim:o.dim,v:u});
  }
  const C=P.map(([x,u])=>P.map(([a,b])=>w(mod(bracket(x,a)*bracket(x,b)*bracket(u,a)*bracket(u,b)*inv(mod((bracket(x,u)*bracket(a,b))**2,p)),p))));
  let last=[0,0];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)last=zAdd(last,zMul(C[i][j],C[j][i]));
  const g2=spec.reduce((v,t)=>zAdd(v,zScale(zMul(t.v,t.v),t.dim/4)),[0,0]);
  ok(equals(last,g2),"complex normalized projective trace2 from same character eigenvalues");
  general.push({kk,rankAmplitude:abs(spec.find(x=>x.name==="1").v)/(p*(p+1))});
 }
 return {p,n,maxOrdered:M,traces,types:data.length,general};
}
const results=[3,5,7,11,13,17,19].map(checkPrime);
// Use the very same two true old levels on nonconflicting physical pairs; work on raw R, not corrected Λ.
const A=[[168n,174n,10n,182n],[166n,160n,32n,167n],[162n,172n,8n,175n],[3n,159n,7n,34n]],P=39019n,T=3979938n;
const cubic=x=>x*x*x-x,score=R=>cubic(R[0])+cubic(R[1])-cubic(R[2])-cubic(R[3]);
ok(new Set(A.flat()).size===16&&A.every(x=>score(x)===T)&&T%P===0n,"exact fixed-t old states and raw endpoint separation");
function leg(x){
 x=(x%P+P)%P;if(!x)return 0;
 let v=1n;for(let n=(P-1n)/2n;n;n>>=1n,x=x*x%P)if(n&1n)v=v*x%P;return v===1n?1:-1;
}
const get=(R,S,k)=>{const [x,u]=R.slice(k,k+2),[a,b]=S.slice(k,k+2);return (x-a)*(x-b)*(u-a)*(u-b);};
const empirical=[0,2].map(k=>A.map(R=>A.map(S=>[String(get(R,S,k)),leg(get(R,S,k))])));
ok(empirical.every(M=>M.every((r,i)=>r.every(([raw,z],j)=>i===j?z===0:z===1||z===-1))),"true old p raw resultant phase fixture");
console.log(JSON.stringify({results,fixture:{p:String(P),t:String(T),empirical}}));