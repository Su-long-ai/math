#!/usr/bin/env node
function run(log){
 const ok=(v,s)=>{if(!v)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function pow(a,b,p){let z=1n;for(a=m(a,p);b;b>>=1n,a=m(a*a,p))if(b&1n)z=m(z*a,p);return z;}
 const inv=(x,p)=>{ok(m(x,p)!==0n,"division by native zero");return pow(x,p-2n,p);};
 function add(A,B,p){if(A===null)return B;if(B===null)return A;const [x,y]=A,[u,v]=B;
  if(x===u&&m(y+v,p)===0n)return null;
  const l=m((x===u?3n*x*x:v-y)*inv(x===u?2n*y:u-x,p),p);const X=m(l*l-x-u,p);
  return [X,m(l*(x-X)-y,p)];
 }
 function pt(x,y,p){
  const a=m(x**3n+y**3n,p);ok(a!==0n&&m(x+y,p)!==0n,"unit normalization");
  const z=pow(a,(2n*p-1n)/3n,p);ok(m(z**3n,p)===a,"inert canonical cube root");
  const u=m(12n*z*inv(x+y,p),p),v=m(36n*(x-y)*inv(x+y,p),p);
  ok(m(v*v-u**3n+432n,p)===0n,"genuine Fermat point on E1");return [u,v];
 }
 function trio(E,p){
  const [x,y,X,Y]=E,u=x-X,v=y-Y,W=u**3n+v**3n;
  const r=m(((W-3n*u**3n)*(x+X)-3n*u*v*v*(y+Y))*inv(2n*W,p),p),
        s=m((-3n*u*u*v*(x+X)+(W-3n*v**3n)*(y+Y))*inv(2n*W,p),p);
  return add(add(pt(x,y,p),pt(X,Y,p),p),pt(r,s,p),p);
 }
 function order(A,p){let B=null;for(let j=1n;j<=p+1n;j++){B=add(B,A,p);if(B===null)return j;}throw Error("Hasse order for inert p");}
 const slopes=[243n,1600n,1587n,484n],b=[13773760n,580569n,0n,9816540n],
       old=[23n,47n,59n,71n,83n],D=old.reduce((x,y)=>x*y,1n);
 const E=k=>slopes.map((a,i)=>a*k+D*b[i]);
 const sc=r=>r[0]**3n+r[1]**3n,t0=1667339185057827472009n;
 const scoreSlope=slopes[0]**3n+slopes[1]**3n;
 const T=r=>sc(r)-sc(r.slice(2));
 let fresh=0n,P=null,h=0n;
 function prime(p){for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
 for(let q=4871n;q<5100n;q+=2n) if(q%3n===2n&&prime(q)&&m(D*t0,q)!==0n){
  try{const Q=trio(E(1n),q),s=order(Q,q);if(s===q+1n){fresh=q;P=Q;h=s;break;}}catch(e){}
 }
 ok(fresh!==0n,"one fresh inert full-order group point in the tested actual family");
 const A=E(1n),B=E(1n+fresh);
 ok(T(A)===D**3n*t0&&T(B)===T(A)&&T(A)%D===0n&&T(A)%fresh!==0n,"same exact nonzero t, true old and fresh disjoint");
 ok(P+""===trio(B,fresh)+"","same actual normalized Vieta trio group point at fresh q");
 const roots=[...A,...B];ok(new Set(roots.map(String)).size===8&&roots.every(z=>z>0n),"eight private positive roots");
 const sig=x=>{let r=m(x,D);return String(r<D-r?r:D-r);};
 ok(new Set(roots.map(sig)).size===8&&new Set(roots.map(z=>sig(z**3n))).size===8,"true whole-old signed raw and score injection");
 for(const p of old)ok(p%3n===2n&&scoreSlope%p!==0n,"unit nonconstant old colour polynomial");
 ok(m(sc(A),D)!==m(sc(B),D),"the two transitions emphatically NOT both in the same old unit color matching");
 log("PASS true old t and isolation, common fresh q="+fresh+" group point "+P+" order "+h+", but distinct literal old colours "+m(sc(A),D)+","+m(sc(B),D));
}
run(console.log);
