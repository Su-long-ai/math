#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 const c=(x,y)=>x*x+x*y+y*y+7n*x-7n*y;
 function hensel(F,start,p,depth){
  let z=m(start,p),P=p;ok(m(F(z),p)===0n,"starting residue");
  for(let i=1;i<depth;i++){let a=0n;while(a<p&&m(F(z+a*P),P*p)!==0n)a++;
   ok(a<p,"smooth Hensel lift");z+=a*P;P*=p;}
  ok(m(F(z),P)===0n,"finite Hensel precision");return z;
 }
 let nOrd=0,nInf=0;
 for(const p of [11n,13n,17n,19n,31n,41n]){
  ok(368n%p!==0n,"good elliptic model y^2=x^3-x+1");
  const ord=new Set(),inf=new Set();
  for(let a=0n;a<p;a++){
   const x=p*a, y=hensel(y=>y*y-x*x*x+x-1n,1n,p,5);
   const X=1n+a,Y=2n+(y-1n)/p;
   ok(m(2n*(Y-2n)+X-1n,p)===0n,"unit residue ext chart away from infinity");
   if(c(X,Y)%p===0n)ord.add(String(X)+","+String(m(Y,p)));
  }
  for(let w=1n;w<p;w++){
   // Actual x=u/p², y=v/p³; z=-x/y has valuation one.
   const u=w*w,v=hensel(v=>v*v-u*u*u+p**4n*u-p**6n,-(w**3n),p,5);
   const X=u-1n,Y=v+1n;
   ok(m(X-(w*w-1n),p)===0n&&m(Y-(1n-w**3n),p)===0n,"pole Laurent reduction");
   if(c(X,Y)%p===0n)inf.add(String(m(X,p))+","+String(m(Y,p)));
  }
  ok(ord.size<=2&&inf.size<=6,"single-point-model conic residue caps by reduced polynomials");
  nOrd+=ord.size;nInf+=inf.size;
 }
 const bank=[11n,17n,23n,29n,41n],D=bank.reduce((a,b)=>a*b,1n);
 const b=-3n,c0=-192n*D,d=64n*D*D;
 const discC=b*b*c0*c0-4n*c0**3n-4n*b**3n*d-27n*d*d+18n*b*c0*d;
 const delta=16n*discC,c4=16n*(b*b-3n*c0);
 const ord=(z,p)=>{ok(z!==0n,"valuation of nonzero");let i=0;while(z%p===0n){z/=p;i++;}return i;};
 function pow(a,e,p){let r=1n;for(;e;e>>=1n,a=m(a*a,p))if(e&1n)r=m(r*a,p);return r;}
 for(const p of bank){
  ok(p%3n===2n&&ord(c4,p)===0&&ord(delta,p)===2,"negative even j order at true inert factors");
  ok(pow(-3n,(p-1n)/2n,p)===p-1n,"nonsplit tangent discriminant");
 }
 log("PASS "+nOrd+" good finite-tube and "+nInf+" infinity-tube conic residues, plus "+bank.length+" actual negative-even nonsplit elliptic valuations");
}
run(console.log);
