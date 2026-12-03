"use strict";
const ck=(x,s)=>{if(!x)throw Error(s);},m=(a,p)=>((a%p)+p)%p;
const sign=(a,p)=>Math.min(m(a,p),m(-a,p));
const clean=(L,p)=>{const v=L.map(x=>sign(x,p));return !v.includes(0)&&new Set(v).size===v.length;};
const raw=(L,p)=>new Set(L.map(x=>m(x,p))).size===L.length;
const out=[];
for(const [p,q,M] of [[401,23,450],[1019,29,1050],[1601,41,1700]]){
 const F=Array.from({length:M+1},(_,x)=>x*x*x);
 const lower=Array.from({length:q},()=>[]);
 for(let y=1;y<=M;y++)for(let z=y+1;z<=M;z++){
  if(!clean([y,z],q))continue;
  const C=F[y]+F[z];lower[m(C,q)].push([y,z,C]);
 }
 const old=new Map;let got=null;
 outer:for(let x=1;x<p/2;x++){
  const w=p-x,S=F[x]+F[w];
  if(w>M||!clean([x,w],q)||m(S,p))continue;
  for(const [y,z,C] of lower[m(S,q)]){
   const h=S-C;
   if(!h||m(h,p)===0||!clean([x,w,y,z],q))continue;
   const A=[x,w,y,z],row=old.get(h);
   if(row&&m(row.S-S,q)!==0&&clean(row.A.concat(A),q)&&raw(row.A.concat(A),p)){
    got={A:row.A,B:A,S:row.S,Sp:S,h};break outer;
   }
   if(!row)old.set(h,{A,S});
  }
 }
 ck(got,"real two-row p-active h/q strip");
 const {A,B,S,Sp,h}=got,a=B[0],known=27*S;
 ck(m(known,p)===0&&known!==0&&m(Sp-S,p)===0&&m(h,q)===0&&m(h,p)!==0,"actual known p divisor and prime grid");
 const ups=[];for(let w=1;w<=M;w++)if(m(F[a]+F[w]-S,p)===0)ups.push(w);
 const completions=[];
 for(const w of ups){const C=F[a]+F[w]-h;for(let y=1;y<=M;y++)for(let z=y+1;z<=M;z++)if(F[y]+F[z]===C&&clean(A.concat([a,w,y,z]),q))completions.push([a,w,y,z]);}
 ck(completions.some(x=>x.join(",")===B.join(",")),"exact lower SUM lifts true second row");
 const [a0,b0,c0,d0]=A,[a1,b1,c1,d1]=B;
 const moment=[m(a1+b1-c1-d1,q),m(a1*a1+b1*b1-c1*c1-d1*d1,q)];
 out.push({p,q,M,...got,known,ups,completions:completions.length,moment,signedPImpossible:!clean(A,p)});
}
console.log(JSON.stringify(out));
