// Genuine old Q/new p Cartesian product, source conditional expectations, and one raw hash.
"use strict";
const Q=17,p=43,f=x=>x*x*x-111n*x;
const mod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const inv=(x,p)=>{for(let i=1;i<p;i++)if((x*i)%p===1)return i;return 0;};
const pow=(x,n,p)=>{let s=1;while(n){if(n&1)s=s*x%p;x=x*x%p;n>>=1;}return s;};
function row(t){
 const T=BigInt(t),R=[140n*T*T+118n*T+17n,140n*T*T+108n*T+17n,
                      70n*T*T+59n*T+10n,70n*T*T+19n*T-10n];
 const [x,y,X,Y]=R,G=f(x)-f(y),C=G-f(X)+f(Y),j=x-y,r=X-Y;
 return {t,R,G,C,j,r,old:R.map(z=>mod(z,Q)).join("."), w:1+t%5/8};
}
const RR=Array.from({length:950},(_,i)=>row(i+1)),bins=new Map();
for(const a of RR){
 let k=[a.C,mod(a.G,p*Q)].join(":");
 if(!bins.has(k))bins.set(k,[]);bins.get(k).push(a);
}
function laws(E,F){
 const [x,y,X,Y]=E.R,[u,v,U,V]=F.R;
 const g=x-u,h=y-v,c=X-U,d=Y-V,D=(g-c)*(h-d);
 const I=E.C*(E.j-E.r)*F.j*F.r*(F.j-F.r)*(E.j*F.j-E.r*F.r);
 const N=(f(x)-f(X)-f(u)+f(U))*(g*h-c*d);
 return {D,I,N};
}
const slope=(a,b)=>{let x=mod(a,p),y=mod(b,p);return y?x*inv(y,p)%p:(x?"infty":"invalid");};
function labels(E,source){
 const [x,y,X,Y]=E.R;
 return [E.G.toString(),source?slope(E.j,E.r):slope(E.r,E.j),
         mod(x-X,p),mod(y-Y,p)];
}
function unary(E){
 const K=E.j*E.r*(E.j-E.r);
 return E.C===220n&&mod(K,p)!==0&&mod(E.C,p)!==0;
}
const close=[...bins.values()].filter(t=>t.length>=4);
let books=0,dense=0,edges=0,worst=0,cutFails=0,hashSingletons=0,hashChecks=0;
let fineTargetRows=0,checkedGauges=0,traceChecks=0,maxTraceRatio=0;
function val(E,F){
 const {I,D,N}=laws(E,F);if(!mod(I,p)||!mod(D,p))throw Error("not true Cartesian masked graph");
 // Z is allowed to be zero on a chart; the actual graph weight is still w_E w_F.
 if(!mod(I,Q)||!mod(D,Q))return 0;
 const H=mod(N,p)*inv(mod(D,p),p)%p;
 const Iq=mod(I,Q),Hq=mod(N,Q)*inv(mod(D,Q),Q)%Q;
 const Iw=(pow(mod(I,p*p),p-1,p*p)-1)/p;
 return Math.cos(2*Math.PI*(Iw/p+Hq/Q+Iq/Q))*
        (Math.cos(2*Math.PI*H/p)-Math.cos(4*Math.PI*H/p));
}
function add(m,k,v){m.set(k,(m.get(k)||0)+v);}
const mean=(a,b)=>a/b;
function traceCheck(E,F,removed){
 const J=3, boxes=new Map(), targetMass=new Map(), rowMass=new Map();
 let i=0,T=F.reduce((a,f)=>a+f.w,0);
 for(const f of F)add(targetMass,f.old,f.w);
 for(const e of E)for(const f of F){
   if(removed&&i++===0)continue;
   const k=e.old+":"+f.old+":"+((e.t+f.t)%J),w=e.w*f.w;
   if(!boxes.has(k))boxes.set(k,{M:0,p:new Map()});
   const c=boxes.get(k);c.M+=w;add(c.p,e.t,w);add(rowMass,e.t,w);
 }
 let tr=0;
 for(const [k,c] of boxes){
   let v=0;for(const [e,w] of c.p)v+=w*w/(rowMass.get(e)*c.M);
   const type=k.split(":")[1], minT=Math.min(...E.map(e=>rowMass.get(e.t)/e.w));
   if(v>targetMass.get(type)/minT+1e-12)throw Error("cell/source Hilbert--Schmidt");
   tr+=v;
 }
 const bound=J*new Set(E.map(e=>e.old)).size*T/Math.min(...E.map(e=>rowMass.get(e.t)/e.w));
 traceChecks++;maxTraceRatio=Math.max(maxTraceRatio,tr/bound);
 if(tr>bound+1e-10)throw Error("effective source trace");
}

const targetPart=F=>F.t%2;
const val0=val;
const log=new Map();for(let g=2;g<p&&!log.size;g++){
 let z=1,b=new Map();while(!b.has(z)){b.set(z,b.size);z=z*g%p;}if(b.size===p-1)for(const [x,i] of b)log.set(x,i);
}
let branches=0,modes=0,worstErr=0,brand=0;
function checkShallow(E,F,alpha,chi){
 const phase=(Y,Z)=>{const {D,I,N}=laws(Y,Z);if(!mod(D,p)||!mod(I,p))throw Error("wrong sampled original chart");
    const H=mod(N,p)*inv(mod(D,p),p)%p;
    // Any fixed bounded old factor is legal here; both charts use the same test.
    const raw=val0(Y,Z),a=2*Math.PI*(alpha*H/p+chi*log.get(mod(I,p))/(p-1));return raw*Math.cos(a);};
 const full=new Map(), sw=new Map();
 for(const Y of E){add(sw,Y.old,Y.w);for(const Z of F)add(full,Y.old+":"+Z.t,Y.w*phase(Y,Z));}
 for(const seed of [2,3,5,7,23,27]){
  const sub=F.filter((f,k)=>((f.t+seed*k+k*k)%4)<2);
  if(!sub.length)continue;
  const A=new Map(),M=new Map();
  for(const Y of E)for(const Z of sub){
    const k=Y.old+":"+targetPart(Z),w=Y.w*Z.w;
    add(M,k,w);add(A,k,w*phase(Y,Z));
  }
  for(const Y of E){
    let a=0,b=0;
    for(const Z of sub){
      const k=Y.old+":"+targetPart(Z);
      a+=Z.w*(phase(Y,Z)-A.get(k)/M.get(k));
      b+=Z.w*(phase(Y,Z)-full.get(Y.old+":"+Z.t)/sw.get(Y.old));
    }
    worstErr=Math.max(worstErr,Math.abs(a-b));
    if(Math.abs(a)>1e-8)brand++;
  }
  branches++;
 }
 modes++;
}
for(const box of close){
 const list=box.filter(a=>unary(a));
 for(let a=0;a<list.length;a++)for(let b=a+1;b<list.length;b++){
  if(list[a].old!==list[b].old)continue;
  const E=[list[a],list[b]],raw=new Set(E.flatMap(z=>z.R.map(String)));
  if(raw.size!==8)continue;
  const red=Array.from({length:4},(_,i)=>new Set(E.map(z=>labels(z,true)[i])));
  const F=list.filter(z=>!z.R.some(x=>raw.has(String(x)))&&labels(z,false).every((g,i)=>!red[i].has(g)));
  if(F.length<2)continue;
  books++;
  for(const alpha of [1,7,23])for(const chi of [1,13])checkShallow(E,F,alpha,chi);
 }
}
if(!books||!branches||!brand||worstErr>1e-7)throw Error("actual sampled-product centering identity");
console.log(JSON.stringify({oldPrime:Q,newPrime:p,CartesianBoxes:books,literalCharts:modes,sampledSubrosters:branches,
 nonzeroActualRowResiduals:brand,maxCenteringIdentityError:worstErr,
 note:"Checks commuting row identity after actual target samples for bounded fixed coefficients; not a Fourier averaging lower fixture."}));
