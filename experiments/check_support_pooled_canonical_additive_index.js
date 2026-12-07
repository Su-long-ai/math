// Same genuine nonpure bank; independent one-index additive test on the canonical integer.
const P=[41,43,47], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:160},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
function edge(E,F,p){
 let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,A=g-c,B=h-d,N=g*h-c*d, newC=f(x)-f(u)-f(X)+f(U), D= vmod(A*B,p);
 let I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
 let bases=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));
 if(new Set(bases).size!==8||bases.includes(0)||!D||!vmod(I,p)||!vmod(newC*N,p))return;
 let port=mod(vmod(newC*N,p)*inv(D,p),p);
 return {p,F:F.t,t:G-F.G,I,port};
}
let E,es;for(const e of rows){let used=new Set(), A=[];for(const p of P){let subset=[];for(const F of rows){const a=edge(e,F,p);if(!a||used.has(a.F)||subset.some(b=>b.I===a.I))continue;used.add(a.F);subset.push(a);if(subset.length===3)break}A.push(...subset)}if(P.every(p=>A.filter(v=>v.p===p).length>=2)){E=e;es=A;break}}
if(!es)throw Error("no actual three-prime star");

const abs=x=>x<0n?-x:x, H=es.reduce((m,e)=>abs(e.I)>m?abs(e.I):m,0n);
const M=Object.fromEntries(P.map(p=>{let v=BigInt(p);while(v<=4n*H)v*=BigInt(p);return [p,v]}));
const B=P.reduce((q,p)=>q*M[p],1n);
const terms=es.map((e,i)=>({...e,idx:(B/M[e.p])*e.I,w:1+i%4}));
let singleton2=0,singleton4=0,live4=0,lastRead=0;
let ss=0;
for(const a of terms)for(const b of terms){
  const hit=mod(a.idx-b.idx,B)===0n;
  if(a.p!==b.p){singleton2++;if(hit)throw Error("false singleton");}
  if(hit){if(a!==b)throw Error("false local alias");ss+=a.w*b.w;}
}
const all=(idx=[])=>{
  if(idx.length<4){for(const a of terms)all([...idx,a]);return}
  const sg=[1n,1n,-1n,-1n],counts=P.map(p=>idx.filter(t=>t.p===p).length);
  const h=mod(idx.reduce((z,t,i)=>z+sg[i]*t.idx,0n),B)===0n;
  if(counts.includes(1)){singleton4++;if(h)throw Error("false singleton");}
  if(!h)return;
  live4++;
  for(const p of P){
    const I=idx.map((t,i)=>t.p===p?i:-1).filter(i=>i>=0);if(!I.length)continue;
    const t=I.at(-1),previous=I.slice(0,-1).reduce((z,i)=>z+sg[i]*idx[i].I,0n);
    const r=mod(-sg[t]*previous,M[p]), read=2n*r>M[p]?r-M[p]:r;
    if(read!==idx[t].I)throw Error("last additive fringe");
    lastRead++;
  }
};
all();
if(ss!==terms.reduce((s,t)=>s+t.w*t.w,0)||!live4||!lastRead)throw Error("dormant test");
console.log({source:E.t,targets:terms.length,nativeBanks:P,diagonal:ss,singleton2,singleton4,live4,lastRead});
