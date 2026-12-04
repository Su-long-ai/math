'use strict';
const ok=(a,m)=>{if(!a)throw Error(m);};
const E0=[4n,7n,43n,45n],F0=[6n,61n,112n,118n],t=11339n;
const mod=(x,p)=>(x%p+p)%p,f=x=>x**3n,df=x=>3n*x*x;
const defect=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const or=([x,y,u,v])=>[y,x,v,u];
function iv(a,m){let r=m,s=mod(a,m),x=0n,y=1n;while(s){let k=r/s;[r,s]=[s,r-k*s];[x,y]=[y,x-k*y];}
 ok(r===1n,'unit inverse');return mod(x,m);
}
function ratio(a,b,p){return mod(a*iv(b,p),p);}
const pairQ=(a,b)=>a*a+a*b+b*b;
function PHI(a,b,c,d,p){
 const ub=f(c)-f(a),n=(a-b)*pairQ(c,d)-(c-d)*pairQ(a,b),
  d0=(c-a)*pairQ(d,b)-(d-b)*pairQ(c,a);
 ok([ub,n,d0].every(x=>mod(x,p)!==0n),'all literal complete factors units at base chart');
 return ratio(ub*n,d0,p);
}
function HV(A,B,p){
 const [x,y,u,v]=A,[a,b,c,d]=B,[j,k,r,s]=[x-y,u-v,a-b,c-d],
  dg=f(x)-f(y)-f(a)+f(b);
 const h=ratio(dg*(j*k-r*s),(j-r)*(k-s),p);
 const V=ratio(PHI(x,y,a,b,p)*PHI(u,v,c,d,p),PHI(x,y,u,v,p)*PHI(a,b,c,d,p),p);
 return [h,V];
}
const out=[];
for(const q of [17n,23n,29n]){
 ok(defect(E0)===t&&defect(F0)===t&&t%q===0n&&t%(q*q)!==0n,'actual true fixed nonzero exact t with one native valuation');
 const M=q*q,T=mod(t,M),proj=E0.map(z=>ratio(z,E0[0],M)), v=mod(defect(proj),M);
 ok(v%q===0n&&v!==0n,'one extra projective level digit genuinely nonzero');
 const x3=ratio(mod(t/q,q),v/q,q), xs=[];
 for(let x=1n;x<q;x++)if(mod(f(x)-x3,q)===0n)xs.push(x);
 ok(xs.length===1&&mod(E0[0],q)===xs[0],'actual true base raw scale read from projective extra digit');
 const base=or(E0),F=or(F0), baseResid=base.map(x=>mod(x,q)),baseT=-t;
 const [oldH,oldV]=HV(baseResid,F,M),lead=iv(-df(baseResid[2]),q);
 const histH=Array(Number(q)).fill(0),histMixed=Array(Number(q)).fill(0);
 let ct=0;
 for(let d0=0n;d0<q;d0++)for(let d1=0n;d1<q;d1++)for(let d3=0n;d3<q;d3++){
   const A=[baseResid[0]+q*d0,baseResid[1]+q*d1,baseResid[2],baseResid[3]+q*d3];
   const d2=mod((baseT-defect(A))/q*lead,q); A[2]+=q*d2;
   ok(mod(defect(A)-baseT,M)===0n,'tangent lift is on prescribed nonzero reversed actual level modulo q²');
   const [H,V]=HV(A,F,M),deltaH=mod(H-oldH,M),deltaV=mod(V*iv(oldV,M)-1n,M);
   ok(deltaH%q===0n&&deltaV%q===0n,'additive and logarithmic second digits are well-defined');
   histH[Number(deltaH/q)]++;histMixed[Number(mod((deltaH+deltaV)/q,q))]++;ct++;
 }
 ok(ct===Number(q)**3&&histH.every(a=>a===Number(q)**2)&&histMixed.every(a=>a===Number(q)**2),'complete short-lift primitive exact cancellation for both indicated modes');
 out.push({q:Number(q),rawScale:Number(xs[0]),completeLifts:ct,perAdditiveDigit:histH[0],perMixedDigit:histMixed[0],projectiveDigit:Number(v/q)});
}
if(require.main===module)process.stdout.write(JSON.stringify(out)+'\n');
