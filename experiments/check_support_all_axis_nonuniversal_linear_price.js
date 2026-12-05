
'use strict';
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function Q(a,b=1n){if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return[a/d,b/d];}
function mul([a,b],[c,d]){return Q(a*c,b*d);}
function div([a,b],[c,d]){return Q(a*d,b*c);}
const f=x=>x**3n,g=([x,y])=>f(x)-f(y),K=1000n*(44n**3n+1n)**3n;
const rho=x=>Q(K+x,K-x),V=(u,v,w)=>div(rho(u+v+w),mul(mul(rho(u),rho(v)),rho(w)));
const a0=[32n,7n],u0=[29n,40n],v0=[2n,9n],w0=[42n,11n];
const a=g(a0),u=g(u0),v=g(v0),w=g(w0),q=47n,k=23n,co=[3n,-1n,1n];
const mod=x=>(x%q+q)%q;
function pow(a,b){let r=1n;while(b){if(b&1n)r=mod(r*a);a=mod(a*a);b>>=1n;}return r;}
function fp([n,d]){if(!mod(d))throw Error('nonunit');return mod(n*pow(d,q-2n));}
if(a!==u+v+w||new Set([...a0,...u0,...v0,...w0]).size!==8)throw Error('not original roots');
const T=V(u,v,w); // same actual V as the native triaxial rainbow fixture
if(fp(T)!==6n||pow(fp(T),k)!==1n||mod(co[0]*u+co[1]*v+co[2]*w))throw Error('missing true prime test');
const pred=-(co[0]*u+co[1]*v)/co[2],F=V(u,v,pred);
if(pred===w||F[0]===F[1])throw Error('need genuine predicted substitution');
const certificate=F[0]**k-F[1]**k;
if(!certificate||mod(certificate)||fp(F)!==fp(T))throw Error('failed prefix-only prime price');
const B=Array.from({length:44},(_,i)=>BigInt(i+1));
if(new Set(B.map(x=>mod(f(x)))).size!==44)throw Error('not exact old dictionary');
const vals=[];
for(let t=0n;t<q;t++){
  if([K+t,K-t,K+u+v+t,K-u-v-t].some(x=>!mod(x)))continue;
  const z=fp(V(u,v,t));if(pow(z,k)===1n && z!==1n)vals.push(t);
}
if(vals.length>2*Number(k)||!vals.includes(mod(w)))throw Error('residue receiver');
const matches=[];
for(const y of B)if(vals.includes(mod(g([w0[0],y])))){
 const W=g([w0[0],y]),A0=u+v+W;
 for(const x of B) for(const z of B)if(g([x,z])===A0)matches.push([y,x,z]);
}
if(!matches.some(([y,x,z])=>y===w0[1]&&x===a0[0]&&z===a0[1]))throw Error('actual decoder');
console.log({certificateDigits:abs(certificate).toString().length,q:String(q),ord:String(k),u:String(u),v:String(v),w:String(w),pred:String(pred),candResidues:vals.length,actualTails:matches.length});
