#!/usr/bin/env node
"use strict";
const mod = (x,p) => ((x%p)+p)%p, ok = (x,msg) => {if(!x)throw Error(msg);};
const ar = p => [...Array(p).keys()];
const cub=x=>x*x*x-x;
const F=(x,y,t,p)=>mod((x-y)**2*t*t-2*(x+y)*(x*y-1)*t+(x*y+1)**2,p);
function pow(x,e,p) {let y=1; while(e) { if(e&1)y=mod(y*x,p);x=mod(x*x,p);e>>=1; }return y;}
const chi=(x,p)=>{x=mod(x,p);return x?pow(x,(p-1)/2,p)===1?1:-1:0;};
function add(A,B,p,d) {
  if(!A)return B;if(!B)return A;
  const [x,y]=A,[z,w]=B;if(x===z&&mod(y+w,p)===0)return null;
  const l=x===z?mod((3*x*x-1)*pow(mod(2*d*y,p),p-2,p),p):mod((w-y)*pow(mod(z-x,p),p-2,p),p);
  const a=mod(d*l*l-x-z,p), b=mod(-y+l*(x-a),p);
  ok(mod(d*b*b-cub(a),p)===0,"off curve");
  return [a,b];
}
function ort(t,p,d) {
  const y=ar(p).find(y=>mod(d*y*y-cub(t),p)===0), T=[t,y];
  ok(y>0,"bad t");
  let P=T,k=1;while(P){P=add(P,T,p,d);++k;ok(k<=2*p+3,"order");}return k;
}
const pair=(x,y)=>[Math.min(x,y),Math.max(x,y)].join(",");
function graph(p,t,u) {
  const d=ar(p).find(x=>x&&chi(x,p)===chi(cub(t),p)), order=ort(t,p,d);
  const xset=ar(p).filter(x=>chi(cub(x),p)===chi(d,p)), adj=new Map(xset.map(x=>[x,[]]));
  for(const x of xset)for(const y of xset)if(x!==y&&F(x,y,t,p)===0)adj.get(x).push(y);
  const seen=new Set(), gam=new Map(); let ncycle=0,nodd=0,npath=0;
  for(const seed of xset) if(!seen.has(seed)) {
    const V=[], stack=[seed];
    while(stack.length) {const x=stack.pop();if(seen.has(x))continue;seen.add(x);V.push(x);
      ok(adj.get(x).length<=2,"not path/cycle");
      for(const y of adj.get(x))if(!seen.has(y))stack.push(y);}
    const isC=V.every(x=>adj.get(x).length===2);
    if(isC) {ok(V.length===order,"cycle order");ncycle++;} else npath++;
    const edges=V.flatMap(x=>adj.get(x).filter(y=>x<y).map(y=>[x,y]));
    const sgn=(x,y)=>chi(F(x,y,u,p),p)||1;
    let frustrated=edges.reduce((s,[x,y])=>s*sgn(x,y),1)===-1&&isC;
    if(frustrated)nodd++;
    const cuts=frustrated?edges:[null];
    for(const cut of cuts) {
      const g=new Map([[seed,1]]), st=[seed];
      while(st.length){const x=st.pop();for(const y of adj.get(x)){
        if(cut&&pair(x,y)===pair(...cut))continue;
        if(!g.has(y)){g.set(y,g.get(x)*sgn(x,y));st.push(y);}
      }}
      for(const [x,y] of edges)
        ok(g.get(x)*g.get(y)*sgn(x,y)===(cut&&pair(x,y)===pair(...cut)?-1:1),"gauge");
      for(const [x,v] of g)gam.set(x,v);
    }
  }
  return {gam,order,ncycle,nodd,npath};
}
const rows=(x,t,p)=>[(x*t+1)**2,-2*(x+t)*(x*t-1),(x-t)**2].map(x=>mod(x,p));
function degree(a){let d=a.length-1;while(d>0&&!a[d])--d;return d;}
function gcdDegree(A,B,p){
  let a=A.slice(0,degree(A)+1), b=B.slice(0,degree(B)+1);
  while(b.length>1||b[0]){
    const w=pow(b[b.length-1],p-2,p);
    while(a.length>=b.length&&(a.length>1||a[0])){
      const d=a.length-b.length, c=mod(a[a.length-1]*w,p);
      for(let j=0;j<b.length;j++)a[d+j]=mod(a[d+j]-c*b[j],p);
      a=a.slice(0,degree(a)+1);
    }
    [a,b]=[b,a];
  }
  return a.length-1;
}
let cv=0,fr=0,pv=0,gc=0,raw=0,phase=0;
const small=Array.from({length:13},(_,i)=>i+1), f=x=>x*x*x+2*x, R=new Map();
for(const x of small)for(const y of small)for(const a of small)for(const b of small){
  if(new Set([x,y,a,b]).size<4)continue;
  const h=x-y,k=a-b,H=x*x+x*y+y*y+2,K=a*a+a*b+b*b+2;
  const s=h*H-k*K,N=k*H-h*K;
  if(s===0||N===0||N===s||N===-s)continue;
  if(!R.has(s))R.set(s,[]);
  R.get(s).push({N,roots:[x,y,a,b]});
}
for(const p of [7,11,13,17,19,23,29,31,37,43]){
  const cs=ar(p).filter(x=>chi(cub(x),p)!==0);
  for(const t of cs.slice(0,7))for(const u of cs.slice(-6)){
    const {gam,order,ncycle,nodd,npath}=graph(p,t,u);
    cv+=ncycle;fr+=nodd;pv+=npath;
    if(order<4)continue;
    for(const [s,r] of R) if(s%p&&r.length>6){
      const w=pow(mod(s,p),p-2,p), s4=pow(mod(s,p),4,p);
      const rec=x=>mod(x.N*w,p);let whole=0,branch=0,four=0;
      for(const E of r)for(const G of r) {
        const x=rec(E),y=rec(G);
        if(x%2||y%2===0||!gam.has(x)||!gam.has(y))continue;
        const z=mod(s4*F(x,y,t,p),p), m=gam.get(x)*gam.get(y)*chi(s4*F(x,y,u,p),p);
        whole+=m;branch+=(z===0)*m;four+=(z===0?p-1:-1)*m;
        if(z===0&&new Set([...E.roots,...G.roots]).size===8)raw++;
      }
      ok(four===p*branch-whole,"literal exact primitive identity");
      phase++;
    }
  }
  for(const t of cs.slice(0,7))for(const x of cs){
    let deg=0;
    for(const z of cs){
      const a=rows(x,t,p),b=rows(z,t,p);
      if(gcdDegree(a,b,p)>0){deg++;continue;}
      const c=ar(p).reduce((v,y)=>v+chi(F(x,y,t,p),p)*chi(F(z,y,t,p),p),0);
      ok(Math.abs(c)<=3*Math.sqrt(p)+2,"Weil Gram check");
      gc++;
    }
    ok(deg<=4,"too many shared zero rows");
  }
}
ok(raw>200,"too few real eight distinct roots");ok(fr>1,"no nontrivial gauges");
console.log(JSON.stringify({cycles:cv,frustratedCycles:fr,paths:pv,gramPairs:gc,privateBranchIncidences:raw,nativeHaarBlocks:phase}));

function arm(r,k,t) {
  const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
  const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
  return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
const L=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
const bmod=(a,p)=>(a%p+p)%p;
function crt(A) {
  let r=0n,m=1n;
  for(const [u,b] of A) {
    let j=0n;while(bmod(r+j*m-u,b))j++;
    r+=j*m;m*=b;
  }
  return r+2n*m;
}
const E0=Array.from({length:8},(_,i)=>arm(16n,1n,BigInt(113+i)));
const F0=Array.from({length:8},(_,i)=>arm(1n,2n,BigInt(187+i)));
let comp=0, compTerms=0;
for(const E of E0)for(const Z of F0) {
  ok(E.s===4097n&&Z.s===E.s&&new Set([...E.raw,...Z.raw]).size===8,"real Mahler private stock");
  const labs=[];
  for(const p of [11,13,17,19,23,29,31,37,41,43,47,53,59,61,73,79,83,89,97]){
    const P=BigInt(p), s=E.s;
    if(!bmod(s,P))continue;
    const w=pow(Number(bmod(s,P)),p-2,p), X=mod(Number(bmod(E.N,P))*w,p),Y=mod(Number(bmod(Z.N,P))*w,p);
    if(X===Y||!chi(cub(X),p)||chi(cub(X),p)!==chi(cub(Y),p))continue;
    const t=ar(p).find(t=>chi(cub(t),p)&&F(X,Y,t,p)===0);
    const u=ar(p).find(u=>chi(cub(u),p)&&F(X,Y,u,p)!==0);
    if(t===undefined||u===undefined||graph(p,t,u).order<=4)continue;
    let t1=BigInt(t);while(!bmod(L(E.N,Z.N,s,t1),P*P))t1+=P;
    labs.push({p,P,X,Y,t,u,t1,M:graph(p,t,u).gam});
    if(labs.length===2)break;
  }
  if(labs.length!==2)continue;
  const [p,q]=labs.map(a=>a.p), R=p*q, RB=BigInt(R);
  const t=crt(labs.map(a=>[a.t1,a.P*a.P])),u=crt(labs.map(a=>[BigInt(a.u),a.P]));
  const J1=L(E.N,Z.N,E.s,t),J2=L(E.N,Z.N,E.s,u);
  for(const {P} of labs)
    ok(!bmod(J1,P)&&bmod(J1,P*P)>0n&&bmod(J2,P)>0n,"actual full marked product");
  const weights=[0,0,0,0];let prim=0;
  for(const A of E0)for(const B of F0) {
    const k1=L(A.N,B.N,A.s,t), k2=L(A.N,B.N,A.s,u);
    let c=1,ind=[];
    for(const a of labs) {
      const w=pow(Number(bmod(A.s,a.P)),a.p-2,a.p);
      const x=mod(Number(bmod(A.N,a.P))*w,a.p),y=mod(Number(bmod(B.N,a.P))*w,a.p);
      // A fixed pair of disjoint unary palettes, with the fixture in scope.
      if(!a.M.has(x)||!a.M.has(y)||x===a.Y||y!==a.Y){c=0;break;}
      c*=a.M.get(x)*a.M.get(y)*chi(Number(bmod(k2,a.P)),a.p);
      ind.push(bmod(k1,a.P)===0n?1:0);
    }
    if(!c)continue;
    prim+=c*(p*ind[0]-1)*(q*ind[1]-1);
    for(let m=0;m<4;m++)if((!(m&1)||ind[0])&&(!(m&2)||ind[1]))weights[m]+=c;
    compTerms++;
  }
  ok(prim===p*q*weights[3]-p*weights[1]-q*weights[2]+weights[0],"true composite proper-factor expansion");
  let rr=0,ii=0;
  for(let a=1;a<R;a++)if(a%p&&a%q){const turn=2*Math.PI*Number(bmod(BigInt(a)*J1,RB))/R;rr+=Math.cos(turn);ii+=Math.sin(turn);}
  ok(Math.abs(rr-(p-1)*(q-1))<1e-6&&Math.abs(ii)<1e-6,"genuinely all-primitive CRT Haar");
  comp++;
}
ok(comp>10&&compTerms>100,"too few CRT checks");
console.log(JSON.stringify({realCompositePackets:comp,scoredCartesianPairs:compTerms}));