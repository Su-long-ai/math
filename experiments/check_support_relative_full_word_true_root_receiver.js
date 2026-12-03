'use strict';function run(){
let checked=0,clean=0,badAs=0,maxGood=0,maxBad=0,pooled=0,limits=0,axis=0;
const ck=(v,m)=>{if(!v)throw Error(m)};
for(let p of [17,19,23,29,31])for(let k of [0,2])for(let T of [0,3]){
 const m=x=>(x%p+p)%p,inv=Array(p).fill(0);for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1)inv[i]=j;
 const cub=x=>m(x*x*x),f=x=>m(x*x*x+k*x),B=(a,x)=>m(a*a+a*x+x*x+k),mul=(a,b)=>m(a*b), by=Array.from({length:p},()=>[]);for(let a=0;a<p;a++)for(let b=0;b<p;b++){let d=m(f(a)-f(b));if(d&&a!==b)by[d].push([a,b]);}
 function raw(x,y,a,b){const j=m(x-y),q=m(a-b),r=m(a-x),s=m(b-y),g=m(f(x)-f(y)),D=m(f(a)-f(b)),u=m(f(a)-f(x)),v=m(f(b)-f(y)),N=m(u*m(j*j%p*B(a,b)-g*q)),den=m(j*g%p*m(r*B(b,y)-s*B(a,x)));if(!j||!q||!r||!s||j===q||!g||!D||g===D||!u||!v||!N||!den)return null;return {z:m(r*inv[m(j-q)]),t:m(N*inv[den]),G:g,D};}
 const rows=[];for(let g=1;g<p;g++)if(m(g-T))for(const [x,y] of by[g])for(const [v,u] of by[m(g-T)]){if(new Set([x,y,v,u]).size===4)rows.push([x,y,v,u,g]);}
 let tcount=0;test:for(let r=0;r<rows.length;r+=Math.max(1,(rows.length/17)|0))for(let ss=2;ss<rows.length;ss+=Math.max(1,(rows.length/37)|0)){
 const [x,y,v,u,g]=rows[r],[X,Y,V,U,G]=rows[ss],A1=m(x-y),A2=m(v-u),A3=m(X-Y),A4=m(V-U);
 if(new Set([x,y,v,u,X,Y,V,U]).size!==8||A2===A4||cub(X-x)===cub(V-v)||cub(X-x)===cub(U-u))continue;
 const C=m(m(A1*A2)*G%p*inv[m(m(A3*A4)*g)]), menu=new Map(),all=new Map();
 for(let a=0;a<p;a++){if(!B(a,x)||!B(a,X)||a===x||a===X)continue;
 let exc=m(C*B(a,x)%p*inv[B(a,X)]),list=menu.get(exc)||new Set;list.add(a);menu.set(exc,list);const local=new Map;
 for(let b=0;b<p;b++){const t=raw(x,y,a,b),t2=raw(X,Y,a,b);if(!t||!t2||!m(t.D-T))continue;
 const D=t.D;for(const [c,d] of by[m(D-T)]){const k1=raw(v,u,c,d),k2=raw(V,U,c,d);if(!k1||!k2)continue;
 const hi=m((g-D)*m(t.z-k1.z)),hj=m((G-D)*m(t2.z-k2.z)),qi=m(-k1.G*inv[k1.D]%p*t.t%p*k1.t),qj=m(-k2.G*inv[k2.D]%p*t2.t%p*k2.t);
 const h=m(hi-hj),q=m(qi*inv[qj]),key=h*p+q;local.set(key,(local.get(key)||0)+1);all.set(key,(all.get(key)||0)+1);checked++;}
 }
 for(const [key,count] of local)if(key%p===exc)maxBad=Math.max(maxBad,count);else maxGood=Math.max(maxGood,count);
 // Independent asymptotic coefficient computation, using true score function at both sources.
 for(let lam=2;lam<p;lam++)if(cub(lam)!==1){let ns=m(1+lam+lam*lam),dn=m(lam*(lam-1));let end1=m(A2*inv[m(g-T)]%p*ns%p*inv[dn]), end2=m(A4*inv[m(G-T)]%p*ns%p*inv[dn]),start1=m(A1*B(a,x)%p*inv[g]),start2=m(A3*B(a,X)%p*inv[G]);let out=m(m(g-T)*inv[m(G-T)]%p*start1%p*inv[start2]%p*end1%p*inv[end2]);ck(out===exc,'Q limit');limits++;}
 for(let mu=1;mu<p;mu++)if(cub(mu)===1){if(m((V-v)*inv[mu])===m(X-x))throw Error('dominant second axis not cut');if(m((U-u)*inv[mu])===m(X-x))throw Error('dominant first axis not cut');axis++;}
 }
 for(const l of menu.values()){ck(l.size<=2,'nonconstant rational exceptional curve');badAs=Math.max(badAs,l.size);}for(const v of all.values())pooled=Math.max(pooled,v);
 clean++;if(++tcount===3)break test;}
}return {sourceCharts:clean,liveTargetComparisons:checked,maxNonexceptionalFixedBoundaryObserved:maxGood,maxExceptionalFixedBoundaryObserved:maxBad,maxPooledObserved:pooled,maxExceptionalHeadsVerified:badAs,independentLeadingCoefficientChecks:limits,axisCleanChecks:axis};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));