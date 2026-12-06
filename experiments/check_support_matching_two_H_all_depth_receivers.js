"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(a,p)=>((a%p)+p)%p;
function inv(a,p){let x=p,y=mod(a,p),u=0n,v=1n;while(y){const t=x/y;[x,y]=[y,x-t*y];[u,v]=[v,u-t*v];}assert(x===1n,"live horizontal denominator");return mod(u,p);}
const f=(x,c)=>x*x*x+c*x,df=(x,c)=>3n*x*x+c;
const S=([x,y],c)=>f(x,c)+f(y,c),pair=([x,y,u,v])=>[[x,v],[u,y]];
const t=(E,c)=>{const [A,B]=pair(E);return S(A,c)-S(B,c);};
const p=11n,D=253n,N=p**5n;
const val=(n,p)=>{if(n===0n)return Infinity;let k=0;while(n%p===0n){n/=p;k++;}return k;};
const digit=(x,n)=>{const m=p**BigInt(n);assert(x%m===0n,"expected physical digit");return mod(x/m,p);};
function H(E,F,c){
 const [x,y,u,v]=E,[a,b,z,d]=F,j=x-y,k=u-v,r=d-b,l=z-a,g=f(x,c)-f(y,c),G=f(d,c)-f(b,c),t0=t(E,c);
 return {Hp:mod((g-G)*(j*k-r*l)*inv((j-r)*(k-l),N),N),Hm:mod((g+G-t0)*(j*k-r*l)*inv((j+l)*(k+r),N),N),j,k,r,l,g,G,t0};
}
function points(s,c){const P=[];for(let a=0n;a<p;a++)for(let d=0n;d<p;d++)if(mod(S([a,d],c),p)===s)P.push([a,d]);return P;}
function data(E,F,c,s){
 assert(new Set([...E,...F]).size===8&&new Set([...E,...F].map(x=>mod(x,D))).size===8,"eight private actual globally isolated roots");
 assert([...pair(E),...pair(F)].every(P=>mod(S(P,c),D)===s)&&t(E,c)===t(F,c)&&t(E,c)===-253n,"actual full class and exact t");
 return H(E,F,c);
}
function coincident(E,F,c,s,wantDeep){
 const {Hp,Hm,j,k,r,l,g,G,t0}=data(E,F,c,s),e=Math.min(val(r,p),val(l,p)),ell=val(j-k,p);
 assert(e>=1&&wantDeep===(ell>=e),"actual branch depth proved by real gaps");
 const alpha=digit(r,e),beta=digit(l,e),theta=digit(t0,e),x=F[0],y=F[3],X=df(x,c),Y=df(y,c),
  sum=Hp+Hm-(2n*g-t0),m=digit(Hp-g,e);
 assert(mod(Y*alpha-X*beta,p)===theta,"same true t linearization at the actual depth");
 let candidates=0;
 if(ell<e){
  const w=mod(-digit(sum,e+ell)*j*k*inv(g*digit(j-k,ell),p),p),L=mod(g*(inv(j,p)+inv(k,p)),p),Z=mod(m+g*w*inv(k,p),p);
  assert(w===mod(alpha-beta,p),"compensated sum reads geometric gap difference");
  assert(mod(-Z*(X-Y)-(Y-L)*(X*w-theta),p)===0n,"same actual first-order determinant");
  for(const [a,d] of points(mod(s,p),c)){
   const A=df(a,c),B=df(d,c);
   if(mod(-Z*(A-B)-(B-L)*(A*w-theta),p)===0n)candidates++;
  }
 }else{
  const L=mod(g*inv(j,p),p),z=digit(j-k,e),M=mod(j*inv(2n,p)*digit(sum,2*e),p),k1=mod(m+theta*inv(2n,p)-z*L*inv(2n,p),p),k2=mod(m+theta*inv(2n,p)+z*L*inv(2n,p),p);
  assert(mod(M-k1*alpha-k2*beta+2n*L*alpha*beta,p)===0n,"actual compensated q^(2e) digit, including exact t");
  for(const [a,d] of points(mod(s,p),c)){
   const A=df(a,c),B=df(d,c),delta=mod(A*B-L*(A+B),p);
   if(!delta){candidates++;continue;}
   const r=mod((-A*m-L*theta)*inv(delta,p),p),s0=mod(((L-B)*theta-B*m)*inv(delta,p),p);
   if((r||s0)&&mod(M-k1*r-k2*s0+2n*L*r*s0,p)===0n)candidates++;
  }
 }
 assert(candidates>=1,"actual native head pair survives its depth equations");
 return {e,ell,alpha:String(alpha),beta:String(beta),theta:String(theta),m:String(m),candidates};
}
function zero(E,F,c,s){
 const {Hp,Hm,j,k,r,l,g,G}=data(E,F,c,s),e=val(j*k-r*l,p),a=digit(Hp,e),b=digit(Hm,e);
 assert(e>=1&&(a||b),"true simultaneous field zero with matching exact first product digit");
 const dm=mod((j-r)*(k-l),p),dp=mod((j+l)*(k+r),p);
 const w=mod((a*dm+b*dp)*inv(2n*g,p),p);
 assert(w===digit(j*k-r*l,e)&&mod(g*(b*dp-a*dm)*inv(a*dm+b*dp,p)-G,p)===0n,"actual first nonzero pair recovers its native G despite both original modes reducing zero");
 return {e,a:String(a),b:String(b),G:String(mod(G,p))};
}
const ordinary=coincident([23n,15n,21n,6n],[147n,120n,114n,32n],0n,239n,false);
const quadratic=coincident([75n,63n,240n,239n],[195n,108n,184n,42n],0n,163n,true);
const z=zero([447n,335n,373n,56n],[467n,254n,766n,714n],0n,91n);
let checks=0;
// Universal exact Taylor identity, separately from the sparse actual fixed-t fixtures.
for(const q of [7n,11n,13n])for(const e of [1,2])for(const c of [0n,1n,2n])for(let a=1n;a<q;a++)for(let b=1n;b<q;b++){
 const m=q**BigInt(2*e+1), step=q**BigInt(e);
 const j=2n+step,k=2n, g=3n, r=step*a,l=step*b,G=step*(a+b),t0=step*(2n*a+b), P=j*k;
 const H1=mod((g-G)*(P-r*l)*inv((j-r)*(k-l),m),m);
 const H2=mod((g+G-t0)*(P-r*l)*inv((j+l)*(k+r),m),m);
 const L=mod(g*inv(j,q),q),theta=mod(t0/step,q),z=mod((j-k)/step,q),m1=mod((H1-g)/step,q),M=mod(j*inv(2n,q)*(H1+H2-2n*g+t0)/(step*step),q);
 assert((H1-g)%step===0n&&(H1+H2-2n*g+t0)%(step*step)===0n,"correct true centered Taylor order");
 assert(M===mod((m1+theta*inv(2n,q)-z*L*inv(2n,q))*a+(m1+theta*inv(2n,q)+z*L*inv(2n,q))*b-2n*L*a*b,q),"exact universal second digit and t correction");
 checks++;
}
console.log("Exact two-H all-depth exceptional receivers:",JSON.stringify({ordinary,quadratic,z,checks}));
