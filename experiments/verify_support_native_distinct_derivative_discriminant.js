"use strict";
const m=(x,p)=>((x%p)+p)%p,ck=(x,s)=>{if(!x)throw Error(s);};
const inv=(x,p)=>{for(let i=1;i<p;i++)if(m(x*i,p)===1)return i;throw Error("unit");};
function det(A,p){
 A=A.map(r=>r.slice());let out=1;
 for(let i=0;i<A.length;i++){
  let j=i;while(j<A.length&&!A[j][i])j++;
  if(j===A.length)return 0;
  if(j!==i){[A[i],A[j]]=[A[j],A[i]];out=m(-out,p);}
  const w=A[i][i];out=m(out*w,p);
  for(let k=i+1;k<A.length;k++){
   const q=m(A[k][i]*inv(w,p),p);
   for(let l=i;l<A.length;l++)A[k][l]=m(A[k][l]-q*A[i][l],p);
  }
 }
 return out;
}
let sourceCount=0,poleTransverse=0,sourceWithWitness=0,liveJac=0,jacNonzero=0,voltageNonzero=0;
for(const p of [29,37,43,59])for(const k of [0,1,2]){
 const root=Array.from({length:p},(_,i)=>i), f=x=>m(x*x*x+k*x,p), fp=x=>m(3*x*x+k,p), R=(x,y)=>m(x*x+x*y+y*y+k,p);
 const fibers=new Map(root.map(s=>[s,root.filter(y=>f(y)===s)]));
 const pow=(x,n)=>{let q=1;while(n){if(n&1)q=m(q*x,p);x=m(x*x,p);n>>=1;}return q;};
 const I=x=>pow(x,p-2);
 const cross=(x,y,a,v)=>{
  return [m((a-x)*R(v,y)-(v-y)*R(a,x),p),
          m(R(v,y)-(v-y)*(2*a+x),p),
          m((a-x)*(2*v+y)-R(a,x),p)];
 };
 function jet(x,y,a,v){
  const r=m(a-v,p), D=m(f(a)-f(v),p), j=m(x-y,p), G=m(f(x)-f(y),p), L=m(j-r,p), V=m(f(a)-f(x),p);
  const [B,Ba,Bv]=cross(x,y,a,v), c=m(G*I(m(j*j,p)),p), N=m(R(a,v)-c*r,p);
  if(!L||!V||!B||!N||!r||!D)return null;
  const Ca=m(-r*fp(a)*I(L)+(G-D)*j*I(m(L*L,p)),p);
  const Cv=m(r*fp(v)*I(L)-(G-D)*j*I(m(L*L,p)),p);
  const Ta=m(fp(a)*I(V)+(2*a+v-c)*I(N)-Ba*I(B),p);
  const Tv=m((a+2*v+c)*I(N)-Bv*I(B),p);
  return [Ca,Cv,Ta,Tv];
 }
 function live(x,y1,y2,C){
  const o=[];
  for(const a of root)for(const v1 of root)for(const v2 of fibers.get(m(C-f(v1),p))){
   if(v1===v2||!fp(v2))continue;
   const u=jet(x,y1,a,v1),v=jet(x,y2,a,v2);if(!u||!v)continue;
   const h=m(-fp(v1)*I(fp(v2)),p);
   o.push([[u[0],u[1]],[v[0],m(v[1]*h,p)],[u[2],u[3]],[v[2],m(v[3]*h,p)]]);
   if(o.length>=24)return o;
  }
  return o;
 }
 for(const x of [0,1,2,3,4,5])for(const y1 of [0,1,2,3,4])for(const y2 of [0,1,2,3,4]){
  if(!fp(x)||!fp(y1)||!fp(y2)||f(x)===f(y1)||f(x)===f(y2)||y1===y2)continue;
  sourceCount++;const Cs=new Set;
  for(const a of root){
   if(a===x||f(a)===f(x))continue;
   const P=root.filter(v=>cross(x,y1,a,v)[0]===0);
   const Q=root.filter(v=>cross(x,y2,a,v)[0]===0);
   for(const v1 of P)for(const v2 of Q){
    if(v1===v2||!fp(v1)||!fp(v2))continue;
    const A=cross(x,y1,a,v1),B=cross(x,y2,a,v2);
    const e1=m(x-y1,p),e2=m(x-y2,p),r1=m(a-v1,p),r2=m(a-v2,p),D1=m(f(a)-f(v1),p),D2=m(f(a)-f(v2),p),G1=m(f(x)-f(y1),p),G2=m(f(x)-f(y2),p);
    if(!r1||!r2||r1===e1||r2===e2||!A[2]||!B[2]||m(D1*e1*e1-G1*r1*r1,p)===0||m(D2*e2*e2-G2*r2*r2,p)===0)continue;
    const C=m(f(v1)+f(v2),p);
    if(C&&det([[A[1],A[2],0],[B[1],0,B[2]],[0,fp(v1),fp(v2)]],p)){
     poleTransverse++;Cs.add(C);
    }
   }
  }
  if(!Cs.size)continue;
  sourceWithWitness++;
  const C=[...Cs][0],Cp=C===1?2:1;
  const goodLeft=live(x,y1,y2,C),goodRight=live(x,y1,y2,Cp);
  if(!goodLeft.length||!goodRight.length)continue;
  let volt=false, full=false;
  for(const rr of goodRight)if(det(rr.slice(0,2),p))volt=true;
  for(const l of goodLeft){
   for(const r of goodRight){
    const A=l.map(([a,b],i)=>[m(-a,p),m(-b,p),r[i][0],r[i][1]]);
    if(det(A,p)){full=true;break;}
   }
   if(full)break;
  }
  liveJac++;if(full)jacNonzero++;if(volt)voltageNonzero++;
 }
}
ck(poleTransverse>0&&jacNonzero>0&&voltageNonzero>0,"checked genuine derivative dominance samples");
console.log(JSON.stringify({sourceCount,poleTransverse,sourceWithWitness,liveJac,jacNonzero,voltageNonzero}));
