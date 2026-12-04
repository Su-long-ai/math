// node experiments/check_support_two_axis_five_coordinate_fibres.js
"use strict";
const A=(b,m)=>{if(!b)throw Error(m);};
const f=x=>x**3, m=(x,p)=>((x%p)+p)%p;
const rawScore=(a,b)=>f(a)-f(b),sg=[1,-1,-1,1];
const P=[1,0,3,2],Q=[2,3,0,1];
const R=[25,27,28,40,62,35,54,1],p=131,qs=[103,149],t=37990,Delta=-199511;
function live(rs,p){const u=new Set,s=new Set;for(const x of rs){let z=m(x,p),c=m(f(x),p);if(!z||!c||u.has(z)||u.has(p-z)||s.has(c)||s.has(p-c))return false;u.add(z);s.add(c);}return true;}
function score(r,i){return rawScore(r[2*i],r[2*i+1]);}
function complete(r,p,axis,dom){
 r=r.slice();
 function size(i){return (r[2*i]!=null?1:0)+(r[2*i+1]!=null?1:0);}
 for(let i=0;i<4;i++)if(size(i)===2&&size(axis[i])===1){
   const j=axis[i],z=r[2*j]==null?2*j:2*j+1;
   const x=dom.filter(a=>m(z%2?f(r[2*j])-f(a):f(a)-f(r[2*j+1]),p)===m(score(r,i),p));
   A(x.length===1,"native score isolation uniquely reads the actual adjacent mate");r[z]=x[0];break;
 }
 const missing=r.map((v,i)=>v==null?i:-1).filter(i=>i>=0);
 A(missing.length===2,"remaining two roots make one exact binary equation");
 const l=[];
 for(const a of dom)for(const b of dom){
  const z=r.slice();z[missing[0]]=a;z[missing[1]]=b;if(new Set(z).size!==8)continue;
  if(sg.reduce((s,e,i)=>s+e*score(z,i),0)===0)l.push(z);
 }
 A(l.length<=4&&l.some(row=>row.every((v,i)=>v===R[i])),"actual remaining binary fixture includes its true integer lift among bounded ordered solutions");
 return l[0];
}
function div(a,b,p){a=m(a,p);b=m(b,p);A(b,"live literal denominator");for(let i=1;i<p;i++)if(m(b*i,p)===1)return m(a*i,p);throw Error("field inverse");}
function phase(a,b,x,y,p){
 const Q=(s,t)=>m(s*s+s*t+t*t,p),D=m(f(a)-f(b),p);
 const ord=m((a-b)*Q(x,y)-(x-y)*Q(a,b),p);
 const sw=m((x-a)*Q(y,b)-(y-b)*Q(x,a),p),h=m(f(x)-f(a),p);
 return div(ord*h,sw*D,p);
}
function exactAngle(x,y,u,v,p){
 const j=x-y,k=u-v,A0=u-x,B=v-y;
 return div(-A0*B*(j+k),j*k*(A0+B),p);
}
function run(){
 let selections=0,pReads=0,qReads=0,both=0,angles=0;
 A(live(R,p)&&qs.every(q=>live(R,q)),"full actual dictionary signed-isolated at both individual axes");
 const z=[0,1,2,3].map(i=>score(R,i));A(z[0]-z[1]===t&&z[2]-z[3]===t&&z[0]-z[2]===Delta&&z[1]-z[3]===Delta&&t%p===0&&qs.every(q=>Delta%q===0),"actual simultaneous genuine marks");
 for(let mask=0;mask<256;mask++){
  const idx=Array.from({length:8},(_,i)=>i).filter(i=>mask>>i&1);if(idx.length!==5)continue;
  const a=R.map((v,i)=>idx.includes(i)?v:null);
  const c=[0,1,2,3].map(i=>(a[2*i]!=null?1:0)+(a[2*i+1]!=null?1:0)),pass=X=>c.some((n,i)=>n===2&&c[X[i]]===1);
  const first=pass(P),second=pass(Q);A(first||second,"at least one true axis covers every five-coordinate pattern");
  if(first){complete(a,p,P,R);pReads++;}
  if(second){qs.forEach(q=>complete(a,q,Q,R));qReads++;}
  if(first&&second)both++;
  selections++;
 }
 const [a,b,x,y,c,d,u,v]=R;
 for(const q of qs){
   const inner=phase(x,y,u,v,q),outer=phase(a,b,c,d,q);
   A(inner===exactAngle(x,y,u,v,q)&&outer===exactAngle(a,b,c,d,q),"same actual vertical literal angle at each transverse mark");
   A(m(outer*phase(v,u,y,x,q),q)===m(outer*inner,q),"literal target-first doubly reversed order");
   const h=x-y-u+v,q1=(x-y)*(u-v),q2=(x-u)*(y-v);
   A(m(m(inner*inner,q)*m(q1*q1,q)*m(h*h+4*q2,q)-m(q2*q2,q)*m(h*h+4*q1,q),q)===0,"exact true moments obey the supplied-angle/defect native cubic");
   angles++;
 }
 const badP=131, first=[8,23,51,28],c0=42,tail=[[42,58,11,1],[42,30,59,33]],badQs=[179,107],all=[...first,c0,...tail[0].slice(1),...tail[1].slice(1)];
 A(new Set(all).size===11&&[badP,...badQs].every(p=>live(all,p)),"genuine wrong-axis ambiguity with the same entire isolated palette");
 for(let i=0;i<2;i++){
  const rs=[...first,...tail[i]],z=[0,1,2,3].map(j=>score(rs,j)),T=z[0]-z[1],D=z[0]-z[2];
  A(T===-122354&&T===z[2]-z[3]&&T%badP===0&&D!==0&&D===z[1]-z[3]&&D%badQs[i]===0,"both true marked completions at the same wrong-axis 5-prefix");
 }
 A(selections===56&&both>10,"all 56 actual exposure patterns");
 return {selections,pReads,qReads,both,angles,wrongAxisDistinctTransverse:badQs};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
