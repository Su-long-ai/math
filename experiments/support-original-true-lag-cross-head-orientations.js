'use strict';const ck=(b,s)=>{if(!b)throw Error(s);}, f=x=>x*x*x, mod=(x,p)=>((x%p)+p)%p;
const cases=[
 {C:126,E:[1,40,30,45],F:[19,21,6,14],p:31,t:-61597,chart:'first'},
 {C:126,E:[2,41,46,55],F:[15,4,17,12],p:61,t:-72224,chart:'dual'},
 {C:1449,E:[12,15,10,16],F:[7,18,33,35],p:17,t:3842,chart:'hole'}];
const swap=([a,y,A,Z])=>[A,Z,a,y], rev=([a,y,A,Z])=>[y,a,Z,A];
const cs=([a,y,A,Z])=>f(a)-f(y)-f(A)+f(Z);
function wd(E,F){const [a,y,A,Z]=E,[b,v,B,V]=F,l=a-b,e=y-v,R=A-B,S=Z-V,t=f(a)-f(y)-f(b)+f(v),
 G=f(a)-f(b)-f(A)+f(B),D1=l-R,D2=e-S,N=l*e-R*S,j=a-y,k=b-v,r=A-Z,s=B-V,D=j*k-r*s,C=cs(E),I=C*(j-r)*k*s*(k-s)*D;
 return {C,t,l,e,j,k,r,s,D1,D2,G,N,D,I,Hnum:G*N,Hden:D1*D2};}
let rows=[];
for(let {C,E,F,p,t,chart} of cases){
 const v=wd(E,F),s=wd(swap(E),swap(F)),r=wd(rev(E),rev(F));
 ck(new Set(E.concat(F)).size===8&&cs(E)===C&&cs(F)===C&&v.t===t&&t%p===0,'actual same C real old q|t');
 ck([v.Hnum,v.Hden,v.I].every(x=>mod(x,p)),'actual words valid at native prime');
 ck(v.Hnum*s.Hden===s.Hnum*v.Hden&&s.I===v.I&&s.t===v.t&&s.C===-C,'physical lag-quartet exchange exact');
 ck(v.Hnum*r.Hden===r.Hnum*v.Hden&&r.I===-v.I&&r.t===-v.t&&r.C===-C,'physical double reversal exact');
 if(chart==='hole'){ck(mod(E[2]+F[0],p)===0&&mod(E[3]+F[1],p)===0&&mod(2*(f(E[0])-f(E[1]))-C,p)===0,'simultaneous reflected heads force one u block');rows.push({p,t,chart});continue;}
 if(chart==='dual'){ck(mod(E[2]+F[0],p)===0&&mod(E[3]+F[1],p)!==0,'only the dual private axis can be taken');E=rev(E);F=rev(F);C=-C;}
 const [a,y,A,Z]=E,[b,x]=F,B0=mod(A-a+b,p),W=mod(f(A)-f(Z),p),good=[],all=[];
 for(let V0=0;V0<p;V0++){
  if(mod(f(B0)-f(V0)-W,p)!==0)continue;all.push(V0);
  const H=wd(E,[b,x,B0,V0]);
  ck(mod(H.D1,p)===0&&mod(H.G-3*(a-b)*(a-A)*(A+b),p)===0&&mod(H.N-(a-b)*H.D2,p)===0,'literal private pole identities');
  if([H.G,H.N,H.D2,H.I,3*V0*V0].every(z=>mod(z,p)!==0))good.push(V0);
 }
 ck(all.length===3&&good.length>0,'true native mixed-head cubic has an actual simple private place');
 rows.push({p,t,chart,B0,all,good,U:mod(f(a)-f(y),p),W});
}
console.log(JSON.stringify(rows));
