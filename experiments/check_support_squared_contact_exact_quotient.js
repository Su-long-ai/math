// node experiments/check_support_squared_contact_exact_quotient.js
"use strict";
const ck=(v,m)=>{if(!v)throw Error(m);};
const f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y,mod=(a,p)=>(a%p+p)%p,G=([a,b])=>f(a)-f(b),gap=([a,b])=>a-b;
function ptest(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
function iso(part,all,p,F){const u=x=>mod(F(x),p);return part.every(x=>u(x)&&all.every(y=>x===y||(u(x)!==u(y)&&(u(x)+u(y))%p!==0n)));}
function phi([x,y],[u,v]){return [(f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x)];}
function add([a,b],[c,d]){return[a*d+c*b,b*d];}
function neg([a,b]){return [-a,b];}
function zeta(a,b){return [gap(b)*(G(a)-G(b)),gap(a)-gap(b)];}
function val(n,p){ck(n!==0n,"valuation of nonzero literal integer");let i=0;while(n%p===0n){n/=p;i++;}return i;}
function vr([a,b],p){return val(a,p)-val(b,p);}
function run(){
 const a=[22n,162n],b=[42n,163n],c=[10n,63n],d=[33n,67n],all=[...a,...b,...c,...d],p=1831n,pp=4289n,q=29n,ell=31n;
 ck([p,pp,q,ell].every(ptest)&&new Set(all).size===8,"genuine primes and private physical roots");
 for(const [P,S] of [[p,[...a,...b]],[pp,[...c,...d]],[q,all]])for(const fn of [f,x=>x])
  ck(iso(S,all,P,fn),"owned or transverse signed ambient isolation");
 const [j,k,r,s]=[a,b,c,d].map(gap);
 const t=G(a)-G(b),Delta=G(a)-G(c),prod=j*k-r*s,aa=(r-j)/q,bb=(s-k)/q,cc=(k*aa+j*bb)/q;
 ck(t===15779n&&G(c)-G(d)===t&&t%ell===0n&&Delta===-3991833n&&Delta%q,"actual nonzero carry and score unit");
 ck(aa===3n&&bb===3n&&cc===-27n&&prod===15138n&&prod===18n*q*q,"genuine nonparallel squared contact, nonzero integer product");
 const rho=-3n,d1=rho*q*aa-j,d2=rho*q*bb-k;
 ck(cc===rho*aa*bb&&d1*d2===j*k&&j+(d1+j)/rho===r&&k+(d2+k)/rho===s,"exact normalized horizontal quotient recovers both true gap integers");
 const phase=add(add(zeta(a,c),zeta(d,b)),neg(add(zeta(a,b),zeta(d,c))));
 ck(vr(phase,q)>=0,"actual complete additive phase is integral at q");
 const ops=[phi(a,c),phi(b,d),phi(a,b),phi(c,d)];
 const w=[p,pp].map(p=>vr(ops[0],p)+vr(ops[1],p)-vr(ops[2],p)-vr(ops[3],p));
 ck(w[0]===-1&&w[1]===-1,"actual multiplicative poles at the two honest own curvature primes");
 return {t:String(t),Delta:String(Delta),q:String(q),rho:String(rho),prod:String(prod),additiveVal:vr(phase,q),multiplicativeVals:w};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
