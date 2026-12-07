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
function check(E,F,kind,removed=false){
 const cells=new Map(),cellMass=new Map(),source=new Map(),row=new Map(),rowWeight=new Map;
 let id=0;
 const target=a=>kind==="raw"?a.old:String(a.t);
 for(const u of E)for(const v of F){
  if(removed&&id++===0)continue;
  const k=u.old+":"+target(v),w=u.w*v.w,Z=val(u,v);
  add(cells,k,w*Z);add(cellMass,k,w);add(source,u.old,w*Z);
  add(row,u.t,v.w*Z);add(rowWeight,u.t,v.w);
 }
 const sw=new Map(),tw=new Map(),asg=new Map(),btg=new Map();
 const g=t=>Math.sin(t/9),h=t=>Math.cos(t/7);
 for(const e of E){add(sw,e.old,e.w);add(asg,e.old,e.w*g(e.t));}
 for(const f of F){add(tw,target(f),f.w);add(btg,target(f),f.w*h(f.t));}
 let xp=0,yp=0,err=0;id=0;
 for(const u of E){
   let d=0;
   for(const v of F){
     if(removed&&id++===0)continue;
     const k=u.old+":"+target(v),w=u.w*v.w,m=mean(cells.get(k),cellMass.get(k));
     d+=v.w*m;xp+=w*g(u.t)*h(v.t)*m;
     yp+=w*asg.get(u.old)/sw.get(u.old)*btg.get(target(v))/tw.get(target(v))*val(u,v);
   }
   err=Math.max(err,Math.abs(d-(source.get(u.old)||0)/sw.get(u.old)));
 }
 if(removed){if(err>1e-7)cutFails++;return;}
 worst=Math.max(worst,err,Math.abs(xp-yp));checkedGauges++;
 for(const ell of [5,7,11,13,19,23,29,31]){
   const tag=new Map(),rawRank=new Map();
   for(const e of E){
     const k=e.old+":"+e.R[0],r=rawRank.get(k)||0;rawRank.set(k,r+1);
     const K=[e.old,mod(e.R[0],ell),r].join(":");if(!tag.has(K))tag.set(K,[]);
     tag.get(K).push(e);
   }
   for(const group of tag.values()){
     hashChecks++;
     if(group.length===1){hashSingletons++;
       const e=group[0],w=rowWeight.get(e.t),s=row.get(e.t),m=s/w;
       if(Math.abs(s-w*m)>1e-9)throw Error("singleton source residual");
     }
   }
 }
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
  books++;dense++;edges+=E.length*F.length;fineTargetRows+=F.length;
  for(const u of E)for(const v of F){
     if(mod(u.G-v.G,p*Q)||u.C!==v.C||new Set([...u.R,...v.R].map(String)).size!==8)
         throw Error("different true co-bin or original roots");
     if(labels(u,true).some((k,i)=>k===labels(v,false)[i]))throw Error("unpaid equality gate");
  }
  check(E,F,"raw");check(E,F,"physical");check(E,F,"physical",true);traceCheck(E,F,false);traceCheck(E,F,true);
 }
}
if(!books||!cutFails||worst>1e-8||!hashSingletons)throw Error("degenerate physical fixture");
console.log(JSON.stringify({originalRawRows:RR.length,CartesianBoxes:books,trueEdges:edges,
 projectedSeparatedChecks:checkedGauges,fineTargetRows,maxProjectionError:worst,
 sameGraphOneEdgeDeletionBreaksIdentity:cutFails,traceChecks,maxTraceRatio,hashChecks,hashSingletons,
 note:"Finite exact structure; the p=43 example does not assert asymptotic raw p injectivity."}));
