"use strict";
// Run: node experiments/check_support_shared_translate_phase_fibres.js
function regression() {
  const A=(x,m)=>{if(!x)throw Error(m);};
  const g=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y)[x,y]=[y,x%y];return x;};
  const rat=(x,y=1n)=>{A(y!==0n,"rational live denominator");let z=g(x,y);if(y<0n)z=-z;return[x/z,y/z];};
  const add=(a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
  const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
  const neg=a=>[-a[0],a[1]];
  const inv=a=>rat(a[1],a[0]);
  const eq=(a,b)=>String(a)===String(b);
  const r=(a,b)=>a*a+a*b+b*b, f=x=>x**3n, bar=c=>[c[1],c[0]];
  const mod=(x,p)=>(x%p+p)%p;
  const pow=(x,k,p)=>{let y=1n;for(x=mod(x,p);k;k>>=1n,x=x*x%p)if(k&1n)y=y*x%p;return y;};
  const fp=(a,p)=>{A(mod(a[1],p)!==0n,"residue live denominator");return mod(a[0]*pow(a[1],p-2n,p),p);};
  function port(c,d,p=null){
    const [x,y]=c,[a,v]=d,j=x-y,q=a-v,h=j-q,rr=a-x,s=v-y;
    const G=f(x)-f(y),D=f(a)-f(v),t=G-D;
    const top=(f(a)-f(x))*(j*j*r(a,v)-G*q),
      bottom=j*G*(rr*r(v,y)-s*r(a,x));
    const live=o=>p===null?o!==0n:mod(o,p)!==0n;
    if(![j,q,h,rr,s,G,D,t,top,bottom].every(live))return null;
    return {graph:rat(rr*t,h),recut:rat(q*t,h),Q:rat(top,bottom),t};
  }
  function comparison(i,j,p=null){
    const [x,u,a,b]=i,[Y,W,V,Z]=j;
    const a0=[x,a],b0=[u,b],a1=[Y,V],b1=[W,Z];
    const U=port([x,Y],[a,V],p),R=port([Z,b],[W,u],p);
    const J=port(a0,a1,p),K=port(bar(b1),bar(b0),p),L=port(b0,b1,p);
    if(!U||!R||!J||!K||!L)return null;
    const h=add(U.graph,R.graph),v=add(U.recut,R.recut),q=mul(U.Q,R.Q);
    const hp=add(J.graph,K.graph),vp=add(J.recut,K.recut),qp=mul(J.Q,K.Q);
    const te=U.t, s0=x-a,t0=u-b,q1=Y-V,q2=W-Z;
    const G1=f(x)-f(a),G2=f(u)-f(b),D1=f(Y)-f(V),D2=f(W)-f(Z);
    const Gp=f(W)-f(u),Dp=f(Z)-f(b);
    const hm=rat(te*(q1*q2-s0*t0),(q1-s0)*(q2-t0));
    const qm=mul(rat(Gp*D2,Dp*G2),inv(mul(J.Q,L.Q)));
    const delta=f(x)+f(u)-f(Y)-f(W);
    return {h,v,q,hp,vp,qp,hm,qm,G1,G2,D1,D2,delta,te,U,R};
  }
  function checkcomp(F){
    A(F && F.te===-F.R.t,"opposite exact active edges");
    A(eq(F.h,neg(F.vp)) && eq(F.v,neg(F.hp)),"involutive dual voltage");
    A(eq(mul(F.q,F.qp),[1n,1n]),"same underlying rational phase is reciprocal");
    A(eq(F.h,F.hm)&&eq(F.q,F.qm),"formulae used in the fibre proof");
  }
  const p=47n,q=83n,H=-75530n,C=26n,D=27n;
  const V=[[6n,26n,13n,45n],[1n,17n,31n,37n],[5n,8n,23n,40n]];
  for(const r0 of [p,q]){
    const roots=V.flat();
    A(new Set(roots.map(x=>mod(x*x,r0))).size===12 && roots.every(x=>mod(x,r0)!==0n),"private in both prime fields");
    A(new Set(roots.map(x=>mod(f(x),r0))).size===12,"score-residue separation");
  }
  A(mod(H,q)===0n && mod(H,p)!==0n,"second real prime carries h only");
  for(const [x,u,a,b] of V){
    const F=f(x)+f(u),G=f(a)+f(b);
    A(F-G===H && mod(F,p)===C && mod(G,p)===D,"shared true translated scores");
  }
  const spectra=[];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const F=comparison(V[i],V[j]),B=comparison(V[j],V[i]);
    checkcomp(F);checkcomp(B);
    A(F.delta===-B.delta && F.delta%p===0n && F.delta%q!==0n,"original first-prime carry only");
    A(eq(F.h,B.h),"graph H symmetry across exchanged exact vertices");
    A(eq(B.q,mul(F.q,rat(F.D1*F.G2,F.G1*F.D2))),"incoming/outgoing quotient correction");
    for(const pp of [p,q]){A(!!comparison(V[i],V[j],pp),"live old and new labels mod both primes");}
    spectra.push([Number(F.delta),Number(fp(F.h,p)),Number(fp(F.q,p)),Number(fp(F.hp,q)),Number(fp(F.qp,q))]);
  }
  A(spectra[0][0]+spectra[2][0]===spectra[1][0] &&
    new Set(spectra.map(x=>Math.abs(x[0]))).size===3,"same real carrier and Sidon-distinct triangle");

  const A0=[129n,177n,75n,114n],B0=[138n,226n,64n,201n],A1=[95n,134n,80n,99n],B1=[149n,186n,145n,170n];
  const P0=comparison(A0,B0),P1=comparison(A1,B1);
  checkcomp(P0);checkcomp(P1);
  const xx=[A0,B0,A1,B1].flat();
  for(const pp of [p,q]){
    A(new Set(xx.map(x=>mod(x*x,pp))).size===16,"CRT cross-center common live root support");
    A((xx.every(x=>mod(x,pp)!==0n)),"no zero residue");
    A(comparison(A0,B0,pp) && comparison(A1,B1,pp),"both literal charts active");
  }
  const cr=[];
  for(const [X,Y,F,h] of [[A0,B0,P0,5788503n],[A1,B1,P1,1781180n]]){
    const level=([x,y,u,v])=>f(x)+f(y)-f(u)-f(v);
    A(level(X)===h&&level(Y)===h&&h%q===0n&&h%p!==0n&&F.delta%p===0n&&F.delta%q!==0n,"independent actual prime marks");
    const ord=([a,b,c,d])=>a+b-c-d,der=([a,b,c,d])=>3n*(a*a+b*b-c*c-d*d);
    const S=ord(X)-ord(Y),c=mod(-der(X)*der(Y),p);
    A(F.delta===-6479326n&&mod(S,p)!==0n&&mod(S,q)!==0n&&c!==0n,"same exact t and nonzero ordinary/A02 axes");
    cr.push([F.delta,h,fp(F.h,p),fp(F.q,p),fp(F.h,q),fp(F.q,q),fp(F.vp,q),fp(F.qp,q),S,mod(h,p),c].map(String));
  }
  A(cr[0][2]===cr[1][2]&&cr[0][3]===cr[1][3]&&cr[0][4]!==cr[1][4]&&cr[0][5]!==cr[1][5],"global p-label does not determine CRT lifts");

  const V4=[[72n,135n,39n,99n],[58n,158n,78n,123n],[93n,117n,21n,84n],[33n,129n,45n,66n]];
  const root4=V4.flat(), h4=1804005n, adj=Array.from({length:4},()=>Array(4).fill(null)),N4=new Map;
  for(const pp of [p,q]) A(new Set(root4.map(x=>mod(x*x,pp))).size===16 &&
    new Set(root4.map(x=>mod(f(x),pp))).size===16,"four actual vertices totally private in both fields");
  for(const a of root4)for(const b of root4)if(a!==b){
    const color=mod(f(a)-f(b),p);N4.set(color,1+(N4.get(color)||0));
  }
  const base=Math.ceil(root4.length**2/Number(p));
  const weights=new Set, displacements=new Set;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
    const F=comparison(V4[i],V4[j]);checkcomp(F);
    A(comparison(V4[i],V4[j],p)&&comparison(V4[i],V4[j],q),"live four-vertex chart");
    A(mod(F.delta,p)===0n&&mod(F.delta,q)!==0n&&F.G1+F.G2===h4&&F.D1+F.D2===h4&&h4%q===0n&&h4%p!==0n,"exact old/switch carry");
    if(i<j)displacements.add(F.delta<0n?-F.delta:F.delta);
    const g0=mod(f(V4[i][0])-f(V4[j][0]),p),d0=mod(f(V4[i][2])-f(V4[j][2]),p);
    const w=1/(Math.max(base,N4.get(g0))*Math.max(base,N4.get(d0)));
    weights.add(w);adj[i][j]={H:fp(F.h,p),Q:fp(F.q,p),T:Number(F.delta),w};
  }
  A(displacements.size===6&&weights.size>1,"Sidon levels and truly unequal original padded edge weights");
  const logs=new Map;
  for(let a=2n;a<p;a++){
    logs.clear();for(let k=0n,z=1n;k<p-1n;k++,z=z*a%p)logs.set(z,Number(k));
    if(logs.size===Number(p-1n))break;
  }
  A(logs.size===46,"actual character indexing");
  const spec=(a,b)=>[mod(a.H-b.H,p),mod(a.Q*pow(b.Q,p-2n,p),p)].join(":");
  let grouped=0;
  for(let i=0;i<4;i++)for(let k=0;k<4;k++){
    const Z=new Map;for(let j=0;j<4;j++){
      const a=adj[i][j],b=adj[k][j];if(!a||!b)continue;
      const key=spec(a,b);Z.set(key,(Z.get(key)||0)+a.w*b.w);
    }
    for(const v of Z.values())grouped+=v*v;
  }
  let avg=[];
  for(const alpha of [0,.38197]){
    let avg0=0;
    for(let X=0;X<Number(p);X++)for(let Y=0;Y<Number(p-1n);Y++){
      let t0=0;
      for(let i=0;i<4;i++)for(let k=0;k<4;k++){
        let a0=0,b0=0;
        for(let j=0;j<4;j++){
          const a=adj[i][j],b=adj[k][j];if(!a||!b)continue;
          const tt=2*Math.PI*(X*Number(a.H-b.H)/Number(p)+Y*(logs.get(a.Q)-logs.get(b.Q))/Number(p-1n)+alpha*(a.T-b.T));
          a0+=a.w*b.w*Math.cos(tt);b0+=a.w*b.w*Math.sin(tt);
        }
        t0+=a0*a0+b0*b0;
      }
      avg0+=t0/Number(p*(p-1n));
    }
    A(Math.abs(avg0-grouped)<1e-13,"true old weighted fourth trace and exact separate relative labels");
    avg.push(avg0);
  }
  let trials=0,maxOut=0,maxIn=0;
  for (const pp of [47n,59n,83n]) {
    const P=Number(pp),L=Array.from({length:P},()=>[]);
    for(let x=0;x<P;x++)for(let y=0;y<P;y++){
      const X=BigInt(x),Y=BigInt(y);L[Number(mod(f(X)+f(Y),pp))].push([X,Y]);
    }
    for(let i=1;i<=12;i++) {
      const source=Array.from({length:4},(_,s)=>BigInt((i*(7+s*6)+s*s+1)%P));
      const [x,u,a,b]=source;
      const l=L[Number(mod(f(x)+f(u),pp))],r=L[Number(mod(f(a)+f(b),pp))];
      const out=new Map,incoming=new Map;
      for(const X of l)for(const Y of r){
        const j=[...X,...Y],F=comparison(source,j,pp);
        if(!F)continue;
        const B=comparison(j,source,pp);A(B,"reversal remains live");
        A(mod(F.G1+F.G2-F.D1-F.D2,pp)===0n,"same-two-plane algebraic variety");
        A(fp(F.h,pp)===fp(F.hm,pp)&&fp(F.q,pp)===fp(F.qm,pp),"actual residue coordinates");
        A(fp(B.q,pp)===fp(mul(F.q,rat(F.D1*F.G2,F.G1*F.D2)),pp),"literal reverse fibre");
        const z=[fp(F.h,pp),fp(F.q,pp)].join(":"),w=[fp(B.h,pp),fp(B.q,pp)].join(":");
        const t=1+(out.get(z)||0),u0=1+(incoming.get(w)||0);
        out.set(z,t);incoming.set(w,u0);maxOut=Math.max(maxOut,t);maxIn=Math.max(maxIn,u0);trials++;
      }
    }
  }
  A(trials>30000&&maxOut<=585&&maxIn<=585,"nontrivial residue count");
  return {crt_cross_center:cr,trace:avg,weight_types:weights.size,spectra,residue_trials:trials,observed_max_out:maxOut,observed_max_in:maxIn};
}
const result=regression();
if(typeof console!=="undefined")console.log(JSON.stringify(result));
