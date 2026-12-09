'use strict';
const ck=(b,s)=>{if(!b)throw Error(s)}, f=x=>x*x*x, mod=(x,p)=>(x%p+p)%p;
const C=1449,N=40,Q=[31,37,41,43,47,53,59,61];
const P=new Map(),R=new Map();
for(let a=1;a<=N;a++)for(let A=1;A<=N;A++)if(a!==A){let d=f(a)-f(A);if(!P.has(d))P.set(d,[]);P.get(d).push([a,A]);}
for(let [d,W] of P)for(let [a,A] of W)for(let [y,Z] of (P.get(d-C)||[]))if(new Set([a,y,A,Z]).size===4){if(!R.has(a))R.set(a,[]);R.get(a).push([a,y,A,Z]);}
function leg(z,p){let r=mod(z,p);if(!r)return 0;for(let j=1;j<p;j++)if(j*j%p===r)return 1;return -1;}
function D(x){return x[0]-x[2];}
function forecast(x,b,tag){return 1+mod(x[0]+2*x[1]+3*x[2]+5*x[3]+b+tag,17);}
const l2=m=>[...m.values()].reduce((s,n)=>s+n*n,0);
const add=(m,k,w)=>m.set(k,(m.get(k)||0)+w);
let rawAll=0,diag=0,cross=0,squares=0,groups=0;
for(let [a,E] of R)for(let [b,F] of R) {
 const good=(x,y)=>true; // full compatible head rosters even if square target is additionally masked
 const u=Math.sqrt(F.length/E.length),v=1/u;groups++;
 let tmp=0;
 for(let x of E)for(let y of F){
  let d=D(x)-D(y),z=d*forecast(x,b,0)*forecast(y,a,1);
  let arr=Q.map(q=>leg(z,q)),s=arr.reduce((x,y)=>x+y,0);
  rawAll+=s*s;tmp+=s*s;diag+=arr.reduce((x,y)=>x+y*y,0);
  if(z>0&&Math.floor(Math.sqrt(z))**2===z){squares++;ck(arr.every(z=>z>=0),'true rational square detector');}
 }
 let rr=0;
 for(let q of Q)for(let q2 of Q)if(q!==q2){
  const d=q*q2,A=new Map(),B=new Map();
  for(let x of E){const y=forecast(x,b,0);add(A,mod(D(x),d),u*leg(y,q)*leg(y,q2));}
  for(let x of F){const y=forecast(x,a,1);add(B,mod(D(x),d),v*leg(y,q)*leg(y,q2));}
  let s=0;for(let [x,a] of A)for(let [y,b] of B)s+=a*b*leg(x-y,q)*leg(x-y,q2);
  ck(Math.abs(s)<=Math.sqrt(d*l2(A)*l2(B))+1e-8,'normalized true CRT Paley');
  rr+=s;
 }
 cross+=rr;
}
ck(Math.abs(rawAll-diag-cross)<1e-7,'all fixed-head physical terms retained');
const E=[1,6,4,12],Ep=[1,4,6,12],F=[2,9,3,13],p=53;
function score(x){return f(x[0])-f(x[1])-f(x[2])+f(x[3]);}
ck([E,Ep,F].every(x=>score(x)===C)&&[E,Ep].every(x=>new Set([...x,...F]).size===8),'two actual compatible octets');
const t=x=>f(x[0])-f(F[0])-f(x[1])+f(F[1]);
const B0=F[0]-D(E),B2=F[0]-D(Ep);
function literal(e,y){let[a,c,A,Z]=e,[b,v,B,V]=y,j=a-c,r=A-Z,k=b-v,s=B-V,ell=a-b,e0=c-v,r1=A-B,s1=Z-V;
 return {d1:ell-r1,d2:e0-s1,g:f(a)-f(b)-f(A)+f(B),N:ell*e0-r1*s1,D:j*k-r*s,k,s,ks:k-s,jr:j-r};}
function open(x){return Object.values(x).every(v=>mod(v,p)!==0)}
ck(open(literal(E,F))&&open(literal(Ep,F)),'actual J words proper at auxiliary 53');
let sample=0,intersections=0;
for(let v=0;v<p;v++)for(let V=0;V<p;V++){
 const y=[F[0],v,B0,V];if(mod(score(y)-C,p))continue;
 let h=literal(E,y),hp=literal(Ep,y);ck(!h.d1&&mod(h.N-(E[0]-F[0])*h.d2,p)===0,'true private divisor exact factor');
 if(mod(h.g,p)&&mod(h.d2,p)&&mod(h.D,p)&&[h.k,h.s,h.ks,h.jr].every(x=>mod(x,p))&&open(hp))sample++;
 if(!mod(h.d2,p)||!mod(h.D,p))intersections++;
}
ck(B0!==B2&&sample>0&&intersections<=5,'private fibre lives and two contact cuts have total degree five');
console.log(JSON.stringify({C,physicalRows:[...R.values()].reduce((s,v)=>s+v.length,0),groups,rawAll,diag,cross,squares,aux:p,lag:[t(E),t(Ep)],B0,B2,sample,intersections}));

const jetRows=[
 {E:[11,13,2,10],F:[37,25,47,41],native:131,wantR:26676},
 {E:[10,2,13,11],F:[41,47,25,37],native:131,wantR:0}];
let jet=[];
for(let {E,F,native,wantR} of jetRows){
 const [a,y,A,Z]=E,[b,v,B,V]=F,q=19;
 const lev=score(E);ck(lev===126&&lev===score(F)&&new Set(E.concat(F)).size===8,'true nonzero same C and distinct roots');
 const o=literal(E,F),lag=f(a)-f(b)-f(y)+f(v),l=a-A,m=y-Z,B0=b-l;
 ck(mod(lag,native)===0&&mod(lag,native*native)!==0&&Object.values(o).every(x=>mod(x,native)!==0),'true native depth-one proper word');
 ck(q*q>4*Math.max(...E,...F)&&o.d1%q===0&&o.d2%q===0&&o.d1%(q*q)!==0&&o.d2%(q*q)!==0&&o.N%(q*q)===0,'extreme q depth (1,1) and squared determinant');
 ck([o.g,o.D,o.k,o.s,o.ks,o.jr].every(x=>mod(x,q)!==0),'parity loss genuinely comes from determinant cancellation');
 const u=o.d1/q,h=o.d2/q,ell=a-b,e=y-v,E0=-ell*h;
 const res=(f(b)-f(B0)-lev-(f(y)-f(y-m)))*u*u+3*m*(2*y-m)*E0*u-3*m*E0*E0;
 ck(res===wantR&&res%q===0,'actual ordinary or exceptional homogenized resultant');
 let z=(ell*h+u*e)/q;
 ck(Number.isInteger(z)&&u*(y-v)===q*z+E0,'actual affine root formula');
 jet.push({E,F,lev,lag,native,q,u,h,det:o.N,res,z});
}
console.log(JSON.stringify(jet));
