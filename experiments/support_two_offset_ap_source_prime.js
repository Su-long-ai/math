function check(v,msg){if(!v)throw Error(msg);}
const mod=(a,q)=>((a%q)+q)%q;
function inv(a,q){
  a=mod(a,q);
  for(let b=1;b<q;b++)if(a*b%q===1)return b;
  throw Error("not a unit");
}
function X(z,a,lambda,D,q){return mod(1+lambda*D*(z+a)**2,q);}
const E=[2,3,5,10], F=[1,4,17,18];
const s=(x,y)=>x**3-y**3;
const r=s(...E.slice(0,2)),b=s(...E.slice(2));
const S=s(...F.slice(0,2)),T=s(...F.slice(2)), t=r-b,D=r-S,h=t-S;
check(r===-19&&b===-875&&S===-63&&T===-919&&t===856&&D===44&&S-T===t,"true original");
const [q,lambda,a,a2]=[29,3,4,24], w=-t-a-a2;
check(new Set([...E,...F].flatMap(x=>[mod(x**3,q),mod(-(x**3),q)])).size===16, "signed ambient score fixture");
check(new Set([...E,...F].flatMap(x=>[mod(x,q),mod(-x,q)])).size===16, "signed ambient root fixture");
check(mod(D*(r-h)*lambda*(a-a2),q)!==0,"live prime");
for(const off of [a,a2]){
  const u=X(r,off,lambda,D,q),v=X(h,off,lambda,D,q);
  check(u!==0&&v!==0&&mod(u+v,q)===0, "both actual order-two ratios");
}
const P1=2+lambda*w*((r+a)**2+(r+a2)**2);
const P2=2+lambda*w*((S+w+a)**2+(S+w+a2)**2);
const P3=2+lambda*D*((r+a)**2+(r+a2)**2);
check(P1===-662998&&P3===33002&&mod(w-D,q)===0,"exact named source and diagonal");
check([P1,P2,P3].every(P=>P!==0&&mod(P,q)===0&&mod(P,lambda)===2),"three independently exposed prime divisors");
let discChecks=0,conicChecks=0,maxConic=0;
for(const q of [5,7,11,13,17,19,23,29,31,37,41,43]){
 const field=Array.from({length:q},(_,i)=>i);
 for(const D of [1,2,q-1])for(const g of field)for(const h of field)if(g!==h){
   let good=0;
   for(const L of field.slice(1)){
     let roots=0; const disc=mod(-((g-h)**2)-4*inv(L*D,q),q);
     for(const a of field){
       const u=X(g,a,L,D,q),v=X(h,a,L,D,q);
       const f=mod(2*a+g+h,q);
       check((mod(u+v,q)===0)===(f*f%q===disc),"discriminant identity");
       if(disc!==0&&mod(u+v,q)===0){
         check(u&&v,"both units at nonzero discr"); roots++;
       }
       discChecks++;
     }
     if(roots){check(roots===2,"exactly two distinct roots");good++;}
   }
   check(good>=(q-3)/2,"uniform nonzero-square supply");
 }
 for(const D of [1,2,q-1])for(const L of [1,2,q-1])
 for(const [a,a2] of [[0,1],[0,q-1],[1,q-1]]){
   const counts=new Map();
   for(const g of field)for(const h of field)if(g!==h){
     const rr=X(g,a,L,D,q),rt=X(h,a,L,D,q);
     const ss=X(g,a2,L,D,q),st=X(h,a2,L,D,q);
     if(!rr||!rt||!ss||!st)continue;
     const z=mod(rr*inv(rt,q),q),eta=mod(ss*inv(st,q),q);
     const key=z*q+eta,v=(counts.get(key)||0)+1;counts.set(key,v);
     check(v<=4,"distinct nonalias conic intersections");maxConic=Math.max(v,maxConic);conicChecks++;
     if(z===q-1&&eta===q-1)check(mod(g+h+a+a2,q)===0,"subtracted offset sum in independent true scores");
   }
 }
}
console.log({q,r,b,S,t,D,h,a,a2,lambda,P1,P2,P3,discChecks,conicChecks,maxConic});
