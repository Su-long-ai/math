"use strict";
function fft(p,k,s0){
 const m=x=>(x%p+p)%p,I=[0,1];for(let i=2;i<p;i++)I[i]=m(-Math.floor(p/i)*I[p%i]);
 const q=BigInt(p),K=BigInt(k),s=BigInt(s0<5?s0+p:s0);
 const A=s*s+4n*s-1n,B=s*s-4n*s-1n,C=(s-1n)**2n,D=(s+1n)**2n;
 const f0=x=>x**3n-3n*K*K*x,t=f0(A)+2n*f0(C)-2n*K**3n;
 if(t!==f0(B)+2n*f0(D)-2n*K**3n||t===0n||t%q!==0n)return null;
 const f=x=>m(x*x*x-3*k*k*x),R=(u,v)=>m(u*u+u*v+v*v-3*k*k),raw=x=>Math.min(m(x),p-m(x));
 const sig=x=>raw(f(x)),r=x=>Number((x%q+q)%q);
 function rec(a,c,u){
  const U=BigInt(u),b=6n*c*U*U+2n*K,M=6n*c*U**3n+3n*K*U;
  if(f0(a)-f0(b)-f0(M-c)+f0(M+c)!==t)throw Error("not exact shared carry");
  return [a,b,M-c,M+c].map(r);
 }
 function phase(x,y){
  function port([a,b],[c,d]){
   const j=m(a-b),z=m(c-d),G=m(f(a)-f(b)),D=m(f(c)-f(d)),u=m(c-a),v=m(d-b);
   const N=m(j*j*R(c,d)-G*z),B=m(u*R(d,b)-v*R(c,a));
   if([j,z,j-z,G,D,G-D,u,v,N,B,f(c)-f(a),f(d)-f(b)].some(x=>!m(x)))return null;
   return [G,D,m(u*I[m(j-z)]),m(m(m(f(c)-f(a))*N)*I[m(j*G*B)])];
  }
  const first=port(x.slice(0,2),y.slice(0,2)),second=port(x.slice(2),y.slice(2));
  if(!first||!second)return null;
  if(first[0]!==second[0]||first[1]!==second[1])throw Error("native original scores");
  return [m((first[0]-first[1])*(first[2]-second[2])),m(m(-first[0]*I[first[1]])*m(first[3]*second[3]))];
 }
 function clean(v){const z=v.map(raw),w=v.map(sig);return !z.includes(0)&&!w.includes(0)&&new Set(z).size===z.length&&new Set(w).size===w.length;}
 const a=r(A),b=r(B);
 if(!clean([a,b])||m(r(C)-r(D))===0||!r(C)||!r(D))return null;
 let src=null,u0=0;
 for(let u=1;u<p;u++){let x=rec(B,D,u);if(clean(x.concat(a))&&m(f(x[0])-f(x[1]))){src=x;u0=u;break;}}
 if(!src)return null;
 const rv=new Set(src.concat(a).map(raw)),sv=new Set(src.concat(a).map(sig)),out=[];
 for(let u=1;u<p;u++){
  const x=rec(A,C,u),phase0=phase(src,x);
  if(!phase0||!clean(x)||x.slice(1).some(a=>rv.has(raw(a))||sv.has(sig(a))))continue;
  if(x[0]!==a||m(x[2]-x[3])!==m(-2*r(C)))throw Error("lost raw boundary or exact companion gap");
  for(const z of x.slice(1)){rv.add(raw(z));sv.add(sig(z));}
  out.push(phase0.join(":"));
 }
 if(!out.length)return null;
 return {p,k,s:String(s),u0,leaves:out.length,phaseLabels:new Set(out).size};
}
const samples=[];
for(const k of [0,1]){
 let got=0;
 for(let p=299;p<900 && got<4;p++){
  if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(a=>p%a===0))continue;
  const m=x=>(x%p+p)%p;
  for(let s=0;s<p;s++){
   let v=m(s*s);
   if(m(m(m(3*v+75)*v-15-9*k*k)*v+1-3*k*k-2*k**3)!==0)continue;
   const x=fft(p,k,s);
   if(x&&x.leaves>=10){samples.push(x);got++;break;}
  }
 }
 if(got<4)throw Error("missing split/nonsplit sample");
}

function trim(z){z=z.slice();while(z.length&&z.at(-1)===0n)z.pop();return z;}
function gi(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function prim(z){
 z=trim(z);if(!z.length)return z;
 let d=z.reduce((v,x)=>gi(v,x),0n);if(z.at(-1)<0n)d=-d;return z.map(x=>x/d);
}
const sc=(a,c)=>a.map(x=>x*c);
function sub(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)-(b[i]??0n)));}
function mul(a,b){let c=new Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c);}
function rem(a,b){while(a.length>=b.length){const y=b.at(-1),x=a.at(-1),k=a.length-b.length;a=prim(sub(sc(a,y),Array(k).fill(0n).concat(sc(b,x))));}return a;}
function gp(a,b){while(b.length)[a,b]=[b,rem(a,b)];return prim(a);}
for(const k of [0n,1n]){
 const a=[-1n,4n,1n],b=[-1n,-4n,1n],c=[1n,-2n,1n],d=[1n,2n,1n],f=u=>sub(mul(mul(u,u),u),sc(u,3n*k*k));
 const T=sub(f(a).map((x,i)=>x+2n*f(c)[i]),[2n*k*k*k]);
 for(const bad of [a,b,c,d,sub(c,d),f(a),f(b),sub(f(a),f(b)),sub(f(a),sc(f(b),-1n))]){
  const z=gp(T,bad);if(z.length!==1||z[0]!==1n)throw Error("bad prime resultant identically zero");
 }
}

console.log(JSON.stringify(samples));
