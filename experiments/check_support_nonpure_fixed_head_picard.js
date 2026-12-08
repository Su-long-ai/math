"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function run(){
 let planes=0,directions=0,lines=0,fixedNames=0,reconstructed=0;
 for(const p of [13,19,31,37,43,61,67,73,79,97,103,109,127,139]) {
  const m=x=>((x%p)+p)%p,F=Array.from({length:p},(_,i)=>i),inv=x=>{
   let n=F.find(i=>m(i*x)===1);ck(n!==undefined,"unit expected");return n;};
  const w=F.find(x=>x!==1&&m(x*x+x+1)===0);ck(w>1,"omega");
  const e3=x=>m(x*x*x),ctwo=inv(2),c3=inv(3),c27=inv(27);
  for(const k0 of [1,-3,8]) {
   const k=m(k0);if(!k)continue;
   const f=x=>m(e3(x)+k*x);
   for(let t=1;t<p;t++) {
    const t3=e3(t); if(t3===1||t3===p-1) continue;
    const mu=m(8*(t3+inv(t3))-20),l=F.find(x=>x&&m(x*x)===m(e3(k)*mu*c27));
    if(l===undefined)continue;
    const ws=F.filter(x=>m(e3(x)-3*t*ctwo*x+t3-1)===0);
    if(ws.length!==3) continue;
    const nus=[];
    for(let i=0,om=1;i<3;i++,om=m(om*w)){
     const T=m(om*t),nu=m(2*(T+inv(T))),a=ws.map(z=>m((1+m(om*om)*z*inv(T-1))*c3)), v=inv(nu-4);
     ck(m(e3(nu)-12*nu-20)===mu,"nu map");nus.push(nu);
     ck(new Set(a).size===3&&a.every(Boolean)&&m(a.reduce((s,x)=>s+x,0))===1&&m(a.reduce((s,x)=>s+e3(x),0))===0,"true generic infinity directions");
     ck(m(1-3*(a[0]*a[1]+a[0]*a[2]+a[1]*a[2]))===v,"recover symmetric parameter");
     directions++;
     for(const P of perms){
      const a0=P.map(j=>a[j]), q=a0.map((_,j)=>m(a0[(j+1)%3]**2-a0[(j+2)%3]**2)),
       th2=m(-k*inv(v)),th=m(l*inv(m(3*q[0]*q[1]*q[2]*th2))),b=q.map(x=>m(th*x));
      ck(m(th*th)===th2&&m(q.reduce((z,x,j)=>z+a0[j]*x*x,0))===m(v*c3),"theta and symmetric quadratic term");
      for(const x of [0,1,2,3,7]) ck(m(a0.reduce((s,e,j)=>s+f(m(e*x+b[j])),0))===l,"actual entire line");
      lines++;
     }
     for(let j=0;j<3;j++){
      const V=m((nu-4)*m(3*a[j]-1)**2);
      ck(V===m(2*ws[j]**2*inv(t))&&m((V-1)**2*(V-4))===mu,"B-boundary constant root");
      const z=m(3*l*inv(m(k*(V-1))));
      ck(f(z)===l,"literal old polynomial coefficient");
      reconstructed++;
     }
    }
    ck(new Set(nus).size===3,"generic top permutation");planes++;fixedNames+=3;
   }
  }
 }
 const AAA=[],AAB=[],ABC=[];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
  const x=[a,b,c],n=new Set(x).size;[AAA,AAB,ABC][n-1].push(x);
 }
 const p3=[1,2,0],p2=[1,0,2],id=[0,1,2];
 const fixed=(xs,g,h)=>xs.filter(x=>x.every((a,i)=>a===h[x[g[i]]])).length;
 const hurwitz=[AAA,AAB,ABC].map(xs=>{
  const n=xs.length, fi=fixed(xs,p3,p3),f1=fixed(xs,p2,p2),f2=fixed(xs,p2,id);
  return {degree:n,fi,f1,f2,genus:1-n+(2*(n-fi)/3+(n-f1)+(n-f2))/2};
 });
 ck(JSON.stringify(hurwitz.map(x=>x.genus))==="[0,4,1]"&&planes>0,"quotient inertia");
 return {planes,directions,lines,reconstructed,fixedNames,hurwitz};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
