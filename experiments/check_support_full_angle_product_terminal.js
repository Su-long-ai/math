// node experiments/check_support_full_angle_product_terminal.js
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const F=x=>x**3, md=(x,p)=>((x%p)+p)%p;
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const z=a%b;a=b;b=z;}return a;}
function signedIso(rs,p){return rs.every((x,i)=>md(x,p)&&rs.every((y,j)=>i===j||md(x-y,p)&&md(x+y,p)));}
function angle(x,y,u,v,q){
 const j=x-y,k=u-v,A=u-x,B=v-y,r=A+B;
 ok([j,k,A,B,r,j+k,k-j,F(u)-F(x),F(x)-F(y)].every(z=>md(z,q)),"genuine vertical literal phase is live");
 const a=-A*B*(j+k),b=j*k*r,g=gcd(a,b);
 return b>0?[a/g,b/g]:[-a/g,-b/g];
}
function run(){
 const r=[43,89,16,88,46,39,12,25],p=257,q=463;
 const [a,b,x,y,c,d,u,v]=r;
 const [G,I,H,J]=[F(a)-F(b),F(x)-F(y),F(c)-F(d),F(u)-F(v)];
 const t=G-I,h=G-H;
 ok(new Set(r).size===8&&t===51914&&h===-663479&&H-J===t&&I-J===h&&!(t%p)&&!(h%q),"actual private exact carry, transverse marks");
 ok([p,q].every(l=>signedIso(r,l)&&signedIso(r.map(F),l)),"true full raw and score signed isolation");
 const [A,B]=angle(a,b,c,d,q),[U,V]=angle(x,y,u,v,q);
 ok(A===-2925&&B===7567&&U===-595&&V===1742,"raw reduced angles correct");
 const g1=gcd(A,V),g2=gcd(U,B);
 const h1=g1/gcd(g1,x-y),h2=g2/gcd(g2,a-b);
 ok(g1===13&&g2===7&&h1*h2===91&&gcd(h1*h2,t*h)===1,"unmarked residual cross cancellation");
 const N=(A/g1)*(U/g2),D=(B/g2)*(V/g1);
 ok(N===19125&&D===144854&&gcd(N,D)===1,"cancelled factor menu exact");
 // Illustrate only the primitive parameter identity (not a curve on the true angle surface).
 // W=(s-t)(s+2t), other forms 60s²,60t²; their nonzero resultant is 60^4.
 const R=60**4, fibers=new Map;
 let parameterPairs=0;
 for(let a=-75;a<=75;a++)for(let b=-75;b<=75;b++)if(gcd(a,b)===1){
  const w=(a-b)*(a+2*b);if(!w||60*a*a%w||60*b*b%w)continue;
  ok(R%w===0&&R%(a-b)===0&&R%(a+2*b)===0,"fixed evaluated divisor for primitive point");
  const z=[a-b,a+2*b].join(",");fibers.set(z,(fibers.get(z)||0)+1);
  ok(fibers.get(z)===1,"two distinct factor values have a finite parameter fibre");parameterPairs++;
 }
 return {t,Delta:h,p,q,angles:[[A,B],[U,V]],residual:[h1,h2],product:[N,D],parameterPairs};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
