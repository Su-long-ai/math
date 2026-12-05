"use strict";
function ok(x,m){if(!x)throw Error(m);}
const mod=(x,p)=>(x%p+p)%p;
const e=(x,p)=>[Math.cos(2*Math.PI*mod(x,p)/p), Math.sin(2*Math.PI*mod(x,p)/p)];
const A=([s,t],[u,v])=>[s+u,t+v];
const M=([s,t],[u,v])=>[s*u-t*v,s*v+t*u];
const CJ=([s,t])=>[s,-t];
const norm=([s,t])=>s*s+t*t;
const near=(x,y)=>norm(A(x,M([-1,0],y)))<1e-12;
let sums=0,kernels=0,max=0;
for(const q of [5,7,11,13,19,31]){
 function powers(g){let r=1,res=[];for(let i=0;i<q-1;i++){res.push(r);r=r*g%q;}return res;}
 const g=Array.from({length:q-2},(_,i)=>i+2).find(i=>new Set(powers(i)).size===q-1);
 const lg=new Map(powers(g).map((v,i)=>[v,i]));
 const i3=Array.from({length:q},(_,x)=>x).find(x=>3*x%q===1);
 const es=Array.from({length:q},(_,x)=>e(x,q));
 const cf=i=>i?Array.from({length:q},(_,x)=>x?e(i*lg.get(x),q-1):[0,0]):Array.from({length:q},(_,x)=>x?[1,0]:[0,0]);
 for(let xi=0;xi<q;xi++)for(let i=0;i<q-1;i++){
  if(!xi&&!i)continue;
  const cfv=cf(i);
  const cv=cfv.map((x,t)=>M(x,es[mod(-xi*i3*t**3,q)]));
  for(let b=0;b<q;b++){let h=[0,0];for(let t=0;t<q;t++)h=A(h,M(cv[t],es[mod(-b*t,q)]));
   const r=Math.sqrt(norm(h)/q);ok(r<=3+1e-7,"hybrid Weil-size sample");if(!xi)ok(Math.abs(r-Number(b!==0))<1e-7,"Paley exact");max=Math.max(max,r);sums++;
  }
  for(let x=0;x<q;x+=2)for(let y=0;y<q;y+=2){
   const z=x-y,gx=18+x*x,gy=18+y*y;
   const L=M(cfv[mod(z*gx*gy,q)],es[mod(xi*z*x*y,q)]);
   const R=M(M(cfv[mod(gx,q)],es[mod(xi*i3*x**3,q)]),M(cv[mod(z,q)],M(cfv[mod(gy,q)],es[mod(-xi*i3*y**3,q)])));
   ok(near(L,R),"Airy-Paley exact multiplier factorization");kernels++;
  }
 }
}
const f=x=>x*x*x;
const sm=new Map();
for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)if(x!==y){const t=f(x)-f(y);sm.set(t,(sm.get(t)||0)+1);}
const p=3,q=7,xi=5,B=14,C=[...sm];
function k(x,y){const a=mod((x-y)*(B+x*x)*(B+y*y),q);return M([a===0?0:([1,2,4].includes(a)?1:-1),0],e(xi*(x-y)*x*y,q));}
const ss=new Map(), uu=new Map();
for(const [x,a] of C)for(const [y,b] of C){const d=x-y,key=d+":"+mod(x,p);ss.set(key,A(ss.get(key)||[0,0],M([a*b,0],k(x,y))));if(d%(p*q)===0)uu.set(d,(uu.get(d)||0)+a*b);}
const direct=[...ss.values()].reduce((v,c)=>v+norm(c),0);
const fold=[...uu.values()].reduce((a,b)=>a+b*b,0);
const kernelsP=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>k(i,j)));
let transformed=0,augmented=0;
const N=1024; // twice max |D| is less than N
for(let j=0;j<N;j++){
 const v=Array.from({length:p},()=>Array.from({length:q},()=>[0,0]));
 for(const [g,w] of C){const a=mod(g,p),b=mod(g,q);v[a][b]=A(v[a][b],M([w,0],e(j*g,N)));}
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  let val=[0,0];for(let r=0;r<q;r++)for(let s=0;s<q;s++)val=A(val,M(M(v[a][r],CJ(v[b][s])),kernelsP[r][s]));
  transformed+=norm(val)/N;
 }
 augmented+=v.reduce((a,b)=>a+b.reduce((c,d)=>c+norm(d),0),0)**2/N;
}
ok(Math.abs(direct-transformed)<1e-7&&Math.abs(fold-augmented)<1e-7,"genuine old-prime Parseval and CRT fold");
ok(direct<=9*q*fold,"true signed mixed estimate");
const B0=10n**40n, gd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const cf=(a,b)=>[a*a+b*b,a*a*b*b], ev=([a,b])=>B0*B0+B0*a+b;
const test=(a,b,c,d)=>{
 const v=cf(a,b),w=cf(c,d),X=ev(v),Y=ev(w),g=gd(X,Y);
 return {key:String(X/g)+"/"+String(Y/g),v:[...v,...w]};
};
const fixture=test(-19n,-63n,919n,875n);
ok(fixture.key!=="1/1","actual ratio nontrivial");
const seen=new Map();let ratioTrials=0;
for(let D=1n;D<=12n;D++)for(let a=-14n;a<=14n;a++)for(let c=-14n;c<=14n;c++){
 const b=a-D,d=c-D;if(!a||!b||!c||!d||[a,b].some(x=>[c,d].some(y=>x===y||x===-y)))continue;
 const z=test(a,b,c,d);if(seen.has(z.key))ok(z.v.every((v,i)=>v===seen.get(z.key)[i]),"unique base specialization");
 else seen.set(z.key,z.v);
 ratioTrials++;
}
console.log(JSON.stringify({pass:true,weilSums:sums,kernelIdentities:kernels,maxWeilRatio:max,direct,fold,ratioTrials,distinctPolynomialRatios:seen.size,fixtureOldPrime:107}));
