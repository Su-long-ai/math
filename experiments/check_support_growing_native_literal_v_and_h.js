"use strict";
const SHARP=[{"p":23,"t":485576,"E":[144,150,79,111],"F":[2,64,80,108]},{"p":23,"t":485576,"E":[144,150,79,111],"F":[6,10,58,88]},{"p":23,"t":485576,"E":[144,150,79,111],"F":[6,58,10,88]},{"p":23,"t":485576,"E":[144,150,79,111],"F":[12,110,10,122]},{"p":29,"t":485576,"E":[2,15,16,79],"F":[11,30,99,114]}];
const CRT={"e":[8,120,10,136],"f":[132,90,100,60],"opts":[0,1,1,0],"p":[23,47],"t":786968,"S":[21,11]};
const CRT_ALL={"e":[8,120,10,136],"f":[60,90,100,132],"opts":[0,1,0,0],"p":[23,47],"t":786968,"S":[21,11]};

const ck=(b,m)=>{if(!b)throw Error(m)};
const tr=([x,y,u,v])=>[x,u,y,v], rev=([x,y,u,v])=>[y,x,v,u], sw=([x,y,u,v])=>[u,v,x,y];
const rec=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
const evalF=(x,k)=>x*x*x+k*x, exact=([x,y,u,v],k)=>evalF(x,k)-evalF(y,k)-evalF(u,k)+evalF(v,k);
function field(p,k){
 const m=x=>((x%p)+p)%p,f=x=>m(evalF(x,k)),Q=(a,b)=>m(a*a+a*b+b*b+k);
 const phi=([a,b],[c,d])=>[m(f(c)-f(a)),m((a-b)*Q(c,d)-(c-d)*Q(a,b)),m((c-a)*Q(d,b)-(d-b)*Q(c,a))];
 const rawF=(a,b)=>[phi(a.slice(0,2),b.slice(0,2)),phi(a.slice(2),b.slice(2)),phi(a.slice(0,2),a.slice(2)),phi(b.slice(0,2),b.slice(2))];
 const VL=a=>{const [x,y,u,v]=a, b=a.map(f),c=a.map(m);return a.every(x=>m(3*x*x+k))&&b.every(Boolean)&&c.every(Boolean)&&new Set(b.flatMap(z=>[z,m(-z)])).size===8&&new Set(c.flatMap(z=>[z,m(-z)])).size===8&&[x+y-u-v,x+u-y-v,x+v-y-u].every(z=>m(z))};
 const H=([x,y,u,v],[X,Y,U,V])=>{const j=x-y,k0=u-v,r=X-Y,s=U-V;return !!(m(r-j)&&m(s-k0)&&m(r*s-j*k0)&&m(f(X)-f(Y)-f(x)+f(y)));};
 const S=([x,y,u,v])=>m(f(x)+f(v));
 return {m,f,Q,phi,rawF,VL,H,S};
}
function choose(e,f,w,b,d){
 let E=w?sw(e):e,F=w?sw(f):f;
 if(b)F=tr(F);
 if(d){E=rev(E);F=rev(F);}
 return [E,F];
}
function shapes(T,e,f){
 let z=[];for(let w=0;w<2;w++)for(let b=0;b<2;b++)for(let d=0;d<2;d++){
   const [E,F]=choose(e,f,w,b,d),r=T.rawF(E,F);z.push([r.every(row=>row.every(Boolean)),rec(E).map(x=>T.H(x,F)),[w,b,d]]);
 }return z;
}
let strict=0,folded=0,phiSigns=0,cofactorChecks=0,successFour=0,successEight=0,failedFour=0,failedFold=0,maxFold=0,maxUnfoldRatio=0,dCells=0,allUnfoldBad=0,allFoldBad=0,maxAllFold=0,maxAllUnfold=0,foldedRevExact=0;
for(let j=0;j<SHARP.length;j++){
 let {p,t,E,F}=SHARP[j],T=field(p,0),a=shapes(T,E,F);
 ck(t%p===0&&exact(E,0)===t&&exact(F,0)===t&&new Set(E.concat(F)).size===8&&T.VL(E)&&T.VL(F),"actual private level and two vertical gates");
 ck(!a.some(([v,h])=>v&&h.every(Boolean))||j===3,"no orientation makes all H live");
 if(j===0){ck(a.every(([v,h])=>v&&h.some(Boolean)&&!h.every(Boolean)),"all V unit yet never all H");strict++;}
 if(j===1){ck(T.S(E)===T.S(F)&&a.filter(([v])=>v).length===2&&a.filter(([v])=>v).every(([,h])=>h.filter(Boolean).length===2),"the stronger S-fold all-H obstruction");folded++;}
 if(j===2){ck(T.S(E)===T.S(F)&&a.every(([v])=>!v),"finite exceptional V locus is nonempty");}
 if(j===3){ck(!a[0][0]&&a[1][0],"literal reverse is not dispensable in the fixed flat matching");}
}
const anchors=[[23,0,SHARP[0].E],[29,0,SHARP[4].E],[47,0,CRT.e]];
for(const [p,k,E] of anchors) {
 const T=field(p,k);ck(T.VL(E),"anchor live");
 const chords=[E.slice(0,2),E.slice(2),sw(E).slice(0,2)];
 for(const [a,b]of chords){
  for(let z=0;z<p;z++)for(let j=0;j<2;j++){
    let bad=[0,0];for(let t=0;t<p;t++){
      let [c,d]=j?[t,z]:[z,t],A=T.phi([a,b],[c,d]),B=T.phi([b,a],[d,c]);
      ck(A[1]===T.m(-B[1])&&A[2]===T.m(-B[2]),"literal common reversal signs");phiSigns++;
      for(let v=0;v<2;v++)if(!A[v+1])bad[v]++;
    } 
    ck(bad.every(v=>v<=2),"no horizontal cofactor can vanish identically at a fixed common raw root");
    if((j&&z===T.m(b))||(!j&&z===T.m(a)))ck(bad[1]===1,"critical endpoint only linear derivative");
    cofactorChecks++;
  }
 }
 let cells=Array.from({length:p},()=>[]),unfold=0,fold=0,unfoldAll=0,foldAll=0;
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)cells[T.m(T.f(x)+T.f(y))].push([x,y]);
 for(let S=0;S<p;S++)for(let [x,v] of cells[S])for(let [y,u] of cells[S]){
    let F=[x,y,u,v];if(!T.VL(F))continue;dCells++;
    let z=shapes(T,E,F),a=z.slice(0,4).some(([v,h])=>v&&h.some(Boolean)),b=z.some(([v,h])=>v&&h.some(Boolean));
    if(a)successFour++;else {failedFour++;unfold++;}
    if(b)successEight++;else if(T.S(E)===S){failedFold++;fold++;}
    const allA=z.slice(0,4).some(([v,h])=>v&&h.every(Boolean)),allB=z.some(([v,h])=>v&&h.every(Boolean));
    if(!allA){unfoldAll++;allUnfoldBad++;}
    if(T.S(E)===S){
      if(!allB){foldAll++;allFoldBad++;}
      for(let w=0;w<2;w++)for(let b0=0;b0<2;b0++){
        const [e0,f0]=choose(E,F,w,b0,0),[e1,f1]=choose(E,F,w,b0,1),a0=T.rawF(e0,f0),a1=T.rawF(e1,f1);
        const [live0,live1]=[a0,a1].map(a=>a.every(row=>row.every(Boolean)));ck(live0===live1,"native V reversal liveness on exact score fold");
        if(live0){
          const nd=([[U0,N0,D0],[U1,N1,D1],[U2,N2,D2],[U3,N3,D3]])=>[T.m(U0*N0*U1*N1*D2*D3),T.m(D0*D1*U2*N2*U3*N3)];
          const [a,b]=nd(a0),[c,d]=nd(a1);ck(T.m(a*d-b*c)===0,"same unregularized native V under simultaneous reversal");
          foldedRevExact++;
        }
      }
    }
 }
 ck(unfold<=64*p,"geometric O(p) no-fold receiver");
 if(p%4===3)ck(fold<=80,"bounded folded exceptional set");
 maxFold=Math.max(maxFold,fold);maxUnfoldRatio=Math.max(maxUnfoldRatio,unfold/p);
 ck(unfoldAll<=240*p,"all-H plus literal V jointly still O(q) exceptional in both target matchings");
 if(p%4===3)ck(foldAll<=320,"folded all-H exception remains a finite raw set");
 maxAllFold=Math.max(maxAllFold,foldAll);maxAllUnfold=Math.max(maxAllUnfold,unfoldAll/p);
}
let [ce,cf]=choose(CRT.e,CRT.f,...CRT.opts.slice(0,3));
ck(new Set(CRT.e.concat(CRT.f)).size===8&&exact(CRT.e,0)===CRT.t&&exact(CRT.f,0)===CRT.t&&exact(ce,0)===exact(cf,0),"same physical precise level after chart selection");
for(let j=0;j<CRT.p.length;j++){
 const p=CRT.p[j],T=field(p,0);
 ck(p%4===3&&CRT.t%p===0&&T.S(CRT.e)===CRT.S[j]&&T.S(CRT.f)===CRT.S[j],"literal original diagonal co-bin at same two native prime factors");
 ck(T.VL(CRT.e)&&T.VL(CRT.f)&&T.rawF(ce,cf).every(z=>z.every(Boolean))&&T.H(rec(ce)[CRT.opts[3]],cf),"one shared true eight-root field chart, unregularized full V and specified H units");
}
const [ae,af]=choose(CRT_ALL.e,CRT_ALL.f,...CRT_ALL.opts.slice(0,3));
ck(new Set(CRT_ALL.e.concat(CRT_ALL.f)).size===8&&exact(CRT_ALL.e,0)===CRT_ALL.t&&exact(CRT_ALL.f,0)===CRT_ALL.t&&exact(ae,0)===exact(af,0),"all-H packet has actual distinct integer roots and same level");
for(let j=0;j<CRT_ALL.p.length;j++){
 const p=CRT_ALL.p[j],T=field(p,0);
 ck(p%4===3&&CRT_ALL.t%p===0&&T.S(CRT_ALL.e)===CRT_ALL.S[j]&&T.S(CRT_ALL.f)===CRT_ALL.S[j],"actual same diagonal fold at both primes in all-H packet");
 ck(T.VL(CRT_ALL.e)&&T.VL(CRT_ALL.f)&&T.rawF(ae,af).every(z=>z.every(Boolean))&&rec(ae).every(e=>T.H(e,af)),"one same full V and all four H in both native fields");
}
ck(strict&&folded&&failedFold>0&&successFour>1000&&successEight>1000,"coverage");
console.log(JSON.stringify({strict,folded,phiSigns,cofactorChecks,successFour,successEight,failedFour,failedFold,maxFold,maxUnfoldRatio:+maxUnfoldRatio.toFixed(4),dCells,allUnfoldBad,allFoldBad,maxAllFold,maxAllUnfold:+maxAllUnfold.toFixed(4),foldedRevExact,actualAllH:CRT_ALL,actualCRT:{native:CRT.p,t:CRT.t,S:CRT.S,orientation:CRT.opts,roots:[CRT.e,CRT.f]},status:"PASS"}));
