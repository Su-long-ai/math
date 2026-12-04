// node experiments/check_support_ordinary_center_ratio_fold.js
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const F=(x,k=0n)=>x**3n+k*x;
const P2=([a,b,c,d])=>a*a-b*b-c*c+d*d;
const gaps=([a,b,c,d])=>[a-b,c-d];
const sc=([a,b,c,d],k=0n)=>[F(a,k)-F(b,k),F(c,k)-F(d,k)];
const md=(a,p)=>(a%p+p)%p;
function prime(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
function iso(part,all,p,fn){return part.every(x=>md(fn(x),p)&&all.every(y=>x===y||(md(fn(x)-fn(y),p)&&md(fn(x)+fn(y),p))));}
function moment(A,B,k=0n){
 const [j,h]=gaps(A),m=j-h,f=P2(A),[r,s]=gaps(B),w=r-s,ff=P2(B);
 if(!j||!h||!m||!r||!s||!w)return null;
 const [H,J]=sc(B,k), t=H-J;
 if(!t)return null;
 const D=m*r-w*j,E=m*ff-w*f;
 const mdiff=B[0]+B[1]-B[2]-B[3];
 const nr=D+j*w,ns=D+h*w;
 ck(nr===m*r&&ns===m*s&&E+f*w===m*ff,"exact linear determinant recovery");
 const P=3n*(E+f*w)**2n-4n*t*m*m*w+w*w*(nr*nr+nr*ns+ns*ns+4n*k*m*m);
 const K=3n*ff*ff-4n*w*t+w*w*(w*w+4n*k);
 ck(P===3n*nr*ns*mdiff*mdiff&&K===3n*r*s*(mdiff*mdiff-w*w),"exact integer quartic and private diagonal moment identities");
 const valuation=(j0)=>3n*j0*j0*(j0*E-f*D)**2n+4n*t*m*m*D*j0**3n+m*m*D*D*(D*D+4n*k*j0*j0);
 ck(valuation(j)%r===0n&&valuation(h)%s===0n,"integer resultant divisibility without any coefficient inversion");
 if(valuation(j))ck(valuation(j)%r===0n,"nonzero r resultant reads the true raw gap");
 return {t,D,E,r,s,K};
}
function run(){
 const A=[82n,24n,131n,120n],B=[15n,6n,11n,25n],all=[...A,...B];
 const row=moment(A,B), [G,I]=sc(A),[H,J]=sc(B),p=47n,pp=23n,Q=911n,R=1511n,e=31n;
 ck(new Set(all).size===8&&[p,pp,Q,R,e].every(prime)&&G-I===row.t&&H-J===row.t&&row.t===17453n&&row.t%e===0n,"same old true carry and five different actual prime marks");
 const [j,k]=gaps(A),[r,s]=gaps(B);
 ck(j-k===p&&r-s===pp&&P2(A)%p&&P2(B)%pp,"true ordinary equal-gap prime, raw second moment own unit");
 ck(row.D===-Q&&row.E===-30n*R&&G-H===534385n&&(G-H)%R!==0n,"two independent genuine raw observations, not cubic score match");
 for(const [P,S] of [[p,A],[pp,B],[Q,all],[R,all]])for(const fn of [F,x=>x])
   ck(iso(S,all,P,fn),"owned or auxiliary signed isolation in entire actual eight-root palette");
 let momentCases=0;
 for(let i=0n;i<2000n;i++){
  const X=[i%21n+1n,(3n*i)%37n+2n,(i*i)%43n+3n,(i*i+i+15n)%53n+4n];
  const Y=[(i*i+4n)%31n+29n,(2n*i+3n)%41n+31n,(3n*i+7n)%97n+17n,(i*i+21n)%71n+11n];
  if(moment(X,Y,i%9n-4n))momentCases++;
 }
 let checks=0;
 for(let u=-60n;u<=60n;u++)for(let v=-60n;v<=60n;v++)if(u%3n===0n&&v%3n!==0n){
  const h=-(u**4n)-6n*u*u*v*v+27n*v**4n;
  ck(h%27n===0n&&h%81n!==0n,"dual isogeny squareclass −1 exact 3-adic obstruction");checks++;
 }
 const orders=[5n,7n].map(p=>{let v=1;for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(md(y*y-x**3n-3n*x*x-9n*x,p)===0n)v++;return v;});
 ck(orders[0]===4&&orders[1]===8,"torsion gcd of good reductions");
 return {fixture:{t:String(row.t),D:String(row.D),E:String(row.E),Z:String((row.D/Q)*(row.E/R))},momentCases,checks,orders};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
