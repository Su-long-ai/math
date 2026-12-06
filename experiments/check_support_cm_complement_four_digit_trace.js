"use strict";
const yes=(b,s)=>{if(!b)throw Error(s)};
const mod=(a,n)=>(a%n+n)%n;
function eg(a,b){if(!b)return [a,1n,0n];const [g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
const inv=(a,n)=>{const [g,x]=eg(mod(a,n),n);yes(g===1n,"unit inverse");return mod(x,n)};
const rat=(a,b,n)=>mod(a*inv(b,n),n);
const prime=p=>{if(p<2n)return false;for(let k=2n;k*k<=p;k++)if(p%k===0n)return false;return true};
function arm(r,k,t){
 const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
 return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
const K=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
function early(s,x,a,b){
 const B=(x*x+s*s)**2n,D=4n*s*x*(x*x-s*s);
 return (a-b)**2n*B*B-2n*(a+b)*(a*b-1n)*B*D+(a*b+1n)**2n*D*D;
}
const f=x=>x**3n-x;
const leg=(x,p)=>{if(!mod(x,p))return 0;for(let z=1n;z<=p/2n;z++)if(mod(z*z-x,p)===0n)return 1;return -1};
const zs=(x,y,s,p)=>Array.from({length:Number(p)},(_,i)=>BigInt(i)).filter(z=>K(x,y,s,z)%p===0n);

const E=[],F=[],ps=[];
for(let t=113n;t<120n;t++)E.push(arm(16n,1n,t));
for(let t=187n;t<194n;t++)F.push(arm(1n,2n,t));
for(let p=13n;p<=61n;p++)if(prime(p))ps.push(p);
function simple(p,x,y,s,z){
 for(let k=0n;k<p;k++){
  const w=z+k*p;
  if(K(x,y,s,w)%(p*p)===0n)return w;
 }
 throw Error("missing true branch lift");
}
function pow(a,e,p){let x=1n;for(a=mod(a,p);e>0n;a=a*a%p,e>>=1n)if(e&1n)x=x*a%p;return x}
const md=(x,p)=>rat((x*x+1n)**2n,4n*x*(x*x-1n),p);
let cells=0,svalues=0,split=0,twist=0,inert=0,plusJ=0,minusJ=0,Jac=0;
for(const e of E)for(const g of F){
 const s=e.s,x=e.N,y=g.N;
 yes(s===4097n&&s===g.s&&new Set([...e.raw,...g.raw]).size===8,"true same score private source");
 for(const p of ps)if(s*(x-y)*x*y*(x*x-s*s)*(y*y-s*s)%p){
  const ts=zs(x,y,s,p);
  if(ts.length!==2)continue;
  const [c1,c2]=ts,X=rat(x,s,p),Y=rat(y,s,p),M=md(X,p),N=md(Y,p);
  if([c1,c2,M,N].some(z=>f(z)%p===0n))continue;
  const rawA=simple(p,x,y,s,c1),rawB=simple(p,x,y,s,c2);
  const k=(a,b)=>[K(x,y,s,a),K(x,y,s,b),early(s,x,a,b),early(s,y,a,b)];
  yes(k(rawA,rawB).every(x=>x%(p*p)===0n),"both true Hensel roots center all four primitive digits");
  const L=k(rawA+p,rawB).map(x=>mod(x/p,p)),R=k(rawA,rawB+p).map(x=>mod(x/p,p));
  for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)
   {yes(mod(L[u]*R[v]-L[v]*R[u],p)!==0n,"four primitive signs have distinct nonzero tangent directions");Jac++}
  const tab=Array.from({length:Number(p)},(_,i)=>leg(BigInt(i),p));
  const chi=z=>tab[Number(mod(z,p))];
  let S=0;
  for(let u=0n;u<p;u++)for(let v=0n;v<p;v++){
   const raw=k(rawA+u*p,rawB+v*p);
   const digs=raw.map((z,j)=>{yes(z%p===0n&&mod(z/p-L[j]*u-R[j]*v,p)===0n,"actual first primitive digit is the corresponding linear form");return chi(z/p)});
   S+=digs[0]*digs[1]*digs[2]*digs[3];svalues++;
  }
  let J=0;for(let z=0n;z<p;z++)J+=chi(f(z));
  if(p%4n===3n){yes(J===0&&S===0,"inert conditional bias zero");inert++}
  else{
   const gp=pow(f(M)*f(N)*f(c1)*f(c2),(p-1n)/4n,p);
   yes(gp===1n||gp===p-1n,"quartic gauge is real on actual compatible twist");
   yes(S===(gp===1n?1:-1)*(Number(p)-1)*J,"literal four native digits equal the gauged CM trace");
   if(chi(f(X))===1)split++;else twist++;
   if(J>0)plusJ++;else if(J<0)minusJ++;
  }
  cells++;
 }
}
yes(inert>1&&split>1&&twist>1&&plusJ>1&&minusJ>1,"all inert/split and CM trace sign cases tested");
console.log("actual p² complementary cells",cells,"split ordinary",split,"split twisted",twist,"inert",inert,
 "positive/negative CM traces",plusJ,minusJ,"native first-digit evaluations",svalues,"four-direction minors",Jac);
