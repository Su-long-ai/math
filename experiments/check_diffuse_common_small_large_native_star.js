// Genuine two-native star at fixed C. Both primes divide each physical lag, only once required.
const q=17,p=43,C=220n,mod=(a,b)=>(a%b+b)%b,vmod=(a,b)=>Number(mod(a,BigInt(b))),f=x=>x*x*x-111n*x;
function row(t){let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}}
function inv(x,p){for(let i=1;i<p;i++)if(i*x%p===1)return i;throw Error("inverse")}
function crt(a,b){for(let s=a;s<q*p;s+=q)if(s%p===b)return s;throw Error("crt")}
function val(E,F,prime){let {x,y,X,Y,j,r,G}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(E.C!==C||F.C!==C||vmod(G-F.G,prime))return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,D=vmod((g-c)*(h-d),prime),H0=(f(x)-f(u)-f(X)+f(U))*(g*h-c*d),I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
 if(!D||!vmod(I,prime)||!vmod(H0,prime))return;
 return {h:vmod(H0,prime)*inv(D,prime)%prime,I}}
function valid(prime){for(let a=1;a<prime;a++)for(let b=1;b<prime;b++)if(a!==b&&val(row(a),row(b),prime))return [a,b];throw Error("no chart")}
const [a,b]=valid(q),[c,d]=valid(p),s=crt(a,c),t=crt(b,d),E=row(s),es=[],seen=new Set(),digits=new Set(),raw=new Set([E.x,E.y,E.X,E.Y].map(String));
for(let k=0;k<8*p&&es.length<6;k++){let F=row(t+k*p*q),A=val(E,F,q),B=val(E,F,p);if(!A||!B||F.G===E.G)continue;
 let I=vmod(A.I,p*p),roots=[F.x,F.y,F.X,F.Y].map(String);
 if(new Set(roots).size!==4||roots.some(v=>raw.has(v))||seen.has(String(F.G))||digits.has(I))continue;
 roots.forEach(v=>raw.add(v));seen.add(String(F.G));digits.add(I);es.push({F,A,B,I,w:es.length+1});}
if(es.length!==6||raw.size>=p)throw Error("need six physical arms, p larger than used alphabet");
function dlog(m,ord){for(let g=2;g<m;g++){let x=1,v=new Map;for(let k=0;k<ord&&!v.has(x);k++,x=x*g%m)v.set(x,k);if(v.size===ord)return v;}throw Error("generator")}
const lq=dlog(q,q-1), lp=dlog(p*p,p*(p-1)), tau=2*Math.PI;
let old=0,self=0,stars=0,full2=0,positive=0,sig=0,angles=[];
for(let a of es){angles.push(tau*(a.A.h/q+lq.get(vmod(a.A.I,q))/(q-1)));self+=a.w*a.w;}
for(let i=0;i<es.length;i++)for(let j=0;j<es.length;j++)if(i!==j){let x=es[i],y=es[j];if(x.F.G===y.F.G||(x.F.G-y.F.G)%BigInt(q*p)!==0n)throw Error("wrong pair");stars++;old+=x.w*y.w*Math.cos(angles[i]-angles[j]);}
for(let b=0;b<p*(p-1);b++){let x=0,y=0;for(let i=0;i<es.length;i++){let a=es[i],v=angles[i]+tau*(a.B.h/p+b*lp.get(a.I)/(p*(p-1)));x+=a.w*Math.cos(v);y+=a.w*Math.sin(v);}
full2+=x*x+y*y;if(b%p&&b%(p-1)&&Math.hypot(x,y)>=Math.sqrt(self)/2)positive++;}
full2/=p*(p-1);
if(Math.abs(self-full2)>1e-7||old<=self||positive===0)throw Error("Gram identity or witness");
console.log(JSON.stringify({q,p,alphabet:raw.size,arms:es.length,orderedPhysicalOffdiagonals:stars,self,oldCoherentOffdiagonal:old,deepHaarSquare:full2,activeDeepExamples:positive,note:"small explicit square test, not proof of asymptotic stock or independence"}));
