'use strict';

function test() {
  const check=(x,m)=>{if(!x)throw Error(m)}, eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
  function setup(p,k,A) {
    const mod=x=>(x%p+p)%p, red=x=>Math.min(mod(x),mod(-x)), P=x=>x*x*x+k*x, phi=x=>3*x*x;
    const inv=[];
    for(let j=1;j<p;j++)for(let v=1;v<p;v++)if(mod(j*v)===1){inv[j]=v;break;}
    const f=([a,b])=>P(a)-P(b), Q=(a,b)=>mod(a*a+a*b+b*b+k), safe=x=>red(x);
    const T=(c,d)=>[P(c[0])+P(d[1]),phi(c[0])+phi(d[1]),phi(c[1])+phi(d[0])];
    const map=new Map(), pop=new Map();
    for(const a of A)for(const b of A){
      const d=P(a)-P(b),r=mod(d);
      if(!map.has(d))map.set(d,[]);map.get(d).push([a,b]);
      pop.set(r,(pop.get(r)||0)+1);
    }
    const phase=([x,y],[a,b])=>{
      const j=mod(x-y),r=mod(a-b),g=mod(P(x)-P(y)),d=mod(P(a)-P(b)),t=mod(g-d),h=mod(j-r);
      const B=mod((a-x)*Q(b,y)-(b-y)*Q(a,x)),
        C=mod(Q(a,b)-mod(g*r)*inv[mod(j*j)]), v=mod(P(a)-P(x));
      check(j&&r&&g&&d&&t&&h&&B&&C&&v,'literal live shifted denominator and numerator');
      return [mod(mod(mod(j*inv[g])*v)*mod(C*inv[B])),mod(mod(r*t)*inv[h]),mod(mod((a-x)*t)*inv[h])];
    };
    let gauge=0;
    function rowPhases(c,d){
      const t=f(c)-f(d),g=mod(f(c)),h=mod(f(d)),tau=mod(t),tag=T(c,d);
      check(mod(g-tau)===h&&P(c[1])+P(d[0])===tag[0]-t,'literal distinct row and exact alternate pair score');
      for(let gamma=0;gamma<p;gamma++)for(const [r,s] of [[0,0],[2,1],[p-1,7],[p-2,p-3]]){
        const a=mod(gamma*(g-tau)-gamma*P(c[0])-r*phi(c[0])-s*phi(c[1])
                    -gamma*P(d[0])-s*phi(d[0])-r*phi(d[1]));
        check(a===mod(-gamma*tag[0]-r*tag[1]-s*tag[2]),'true mixed-row Fourier gauge');gauge++;
      }
      return {t,g,h,tau,tag};
    }
    function testCell(a,b,ap,bp){
      const D=f(b)-f(a),Delta=f(ap)-f(a);
      check(D&&Delta&&D===f(bp)-f(ap)&&Delta===f(bp)-f(b),'two actual parallel literal increments');
      const H=[[a,b],[bp,ap]], V=[[a,ap],[bp,b]], I=[[ap,a],[b,bp]], J=[[b,a],[ap,bp]];
      const expected1=[Delta,-Delta],expected2=[D,-D];
      const wrap=X=>X.map(([x,y])=>rowPhases(x,y));
      const tI=wrap(I),tJ=wrap(J),tags=S=>S[0].tag.map((x,i)=>x+S[1].tag[i]);
      check(eq(tI.map(x=>x.t),expected1)&&eq(tJ.map(x=>x.t),expected2),'actual four recut orientation levels');
      check(eq(tags(tI),tags(tJ)),'integer exact aggregate same slots');
      const tc=tags(tI).map(mod);
      const scalings=Array.from({length:p-1},(_,i)=>i+1).filter(l=>tc[1]===mod(l*tc[1])&&tc[2]===mod(inv[l]*tc[2]));
      check(scalings.includes(1),'single actual shared projection retains the same-cell switch');
      function Phi(H,V){
        const h=H.map(([x,y])=>phase(x,y)),v=V.map(([x,y])=>phase(x,y));
        return [mod(mod(h[0][0]*h[1][0])*inv[mod(v[0][0]*v[1][0])]),mod(h[0][1]+h[1][1]-v[0][1]-v[1][1]),mod(h[0][2]+h[1][2]-v[0][2]-v[1][2])];
      }
      const old=Phi(H,V),nw=Phi(J,I);
      check(eq(old,[nw[0],nw[1],mod(-nw[2])]),'same actual additive/Mellin holonomy under mixed-row switch');
      for(const [x,y] of [...H,...V]){
        const A=phase(x,y),B=phase(y,x);
        check(B[0]===mod(-mod(A[0]*mod(f(x)))*inv[mod(f(y))])&&B[1]===mod(A[1]+f(x)-f(y))&&B[2]===mod(-A[2]),'literal three reversible phase identities');
      }
      return {D,Delta,old,nw,aggregate:tags(tI),nScalings:scalings.length};
    }
    return {p,P,mod,f,red:safe,map,pop,testCell,gauge:()=>gauge};
  }
  const oldX=[12,133,10],oldY=[9,170,1], a=[2,29],b=[30,37],ap=[6,62],bp=[45,69];
  const A=[...oldX,...oldY,...a,...b,...ap,...bp],R=setup(173,0,A),t=-2375290,tp=-5150383;
  const {P,mod,f,red,map,pop}=R;
  check(A.length===14&&new Set(A).size===14&&A.every(x=>x>0),'14 true positive distinct roots');
  check(new Set(A.map(red)).size===14&&new Set(A.map(x=>red(P(x)))).size===14,'actual signed raw and score dictionary');
  const rows=[], pz=[];
  for(const [[X0,Y,X1],[ca,cb],t0] of [[oldX,[a,b],t],[oldY,[ap,bp],tp]]){
    check(t0&&t0%R.p===0&&!map.has(t0),'true nonzero native scalar, itself not a chord');
    check(t0===P(X0)-P(Y)+f(ca)&&t0===P(X1)-P(Y)+f(cb),'four actual native graph records');
    check([X0,X1].every(x=>!A.some(u=>P(u)===P(x)-t0||P(u)===t0-P(x)))&&!A.some(u=>P(u)===P(Y)+t0||P(u)===-t0-P(Y)),'actual native boundary trims');
    for(const [x,c] of [[X0,ca],[X1,cb]]){
      const g=mod(P(x)-P(Y));check(g===mod(-f(c)),'old real row read from chosen witness, not new level row');
      rows.push(g);pz.push(pop.get(g));
    }
  }
  check(eq(rows,[161,125,64,28])&&eq(pz,[2,3,3,4]),'actual original normalized rows');
  const c=R.testCell(a,b,ap,bp),w=c.Delta-tp+t+P(oldY[0])-P(oldX[0]);
  check(c.D===728&&c.Delta===-213731&&mod(c.D)&&mod(c.Delta),'cross levels do not inherit old p');
  check(eq(c.aggregate,[380114,19614,21726])&&eq(c.old,[171,136,18])&&eq(c.nw,[171,136,155])&&c.nScalings===1,'actual rooted cell data');
  const fib=map.get(w);
  check(w!==0&&w===P(oldY[1])-P(oldX[1])&&fib.length===1&&eq(fib[0],[170,133]),'outside roots recover the actual middle pair');
  const wden=BigInt(A.length)**8n*pz.reduce((a,b)=>a*BigInt(b),1n);
  // Secondary checks use literal open score-chain fixtures; no rooted carrier is inferred from them.
  const chain=[[29,20],[23,13],[19,10],[7,14]],cp=[[9,15],[6,21],[24,30],[8,28]],B=[...chain.flat(),...cp.flat()];
  let cells=0,gauge=R.gauge();
  for(const p of [1019,1031,1063,1091]){
    const F=setup(p,2,B);
    for(let j=0;j<3;j++){F.testCell(chain[j],chain[j+1],cp[j],cp[j+1]);cells++;}
    gauge+=F.gauge();
  }
  const inter=(()=>{
    const cells=[
       [[[116,179],[131,185]],[[112,147],[193,207]]],
       [[[114,85],[158,144]],[[198,165],[150,24]]]
    ];
    const path=[[102,89,99],[48,22,27],[102,39,99],[48,67,27]],
      ts=[-3818204,-1671651,1869308,3080096];
    const witness=cells.flat(3),S=[...new Set([...witness,...path.flat()])],F=setup(101,0,S);
    const {P,red,mod,map,pop}=F;
    check(new Set(witness).size===16&&S.length===24&&new Set(S.map(red)).size===24&&new Set(S.map(x=>red(P(x)))).size===24,'all cross-cell actual witness roots independent and signed-root clean');
    const oldRows=[],oldPops=[];
    for(let i=0;i<4;i++){
      const [a,b]=cells.flat()[i],[X0,Y,X1]=path[i],t=ts[i];
      check(t&&t%101===0&&!map.has(t),'four genuinely rooted old exact levels');
      const s=F.f(a),z=F.f(b);
      check(P(X0)-P(Y)+s===t&&P(X1)-P(Y)+z===t,'same true two-edge path, exact level');
      check(map.get(s).length===1&&map.get(z).length===1,'unique full-support original score witnesses');
      const rr=[mod(-s),mod(-z)],nn=rr.map(g=>pop.get(g));
      oldRows.push(rr);oldPops.push(nn);
    }
    check(eq(oldRows.flat(),[12,3,55,46,70,61,12,3])&&eq(oldPops.flat(),[9,7,7,7,7,9,9,7]),'real common dictionary old reciprocal rows');
    const out=cells.map(c=>F.testCell(...c.flat()));
    check(out.every(h=>h.D===90909&&h.Delta===2402848),'fixed exact cross-physical levels');
    const [A1,A2]=out.map(h=>h.aggregate.map(mod));
    check(eq(A1,[28,79,53])&&eq(A2,[28,70,93])&&mod(17*A2[1])===A1[1]&&mod(6*A2[2])===A1[2]&&mod(17*6)===1,'actual distinct-cell shared aggregate support with common scaling 17');
    const [h1,h2]=out.map(a=>a.old[0]),sq=new Set(Array.from({length:100},(_,i)=>mod((i+1)**2)));
    check(h1===64&&h2===42&&sq.has(h1)&&!sq.has(h2),'genuine common aggregate with opposite old quadratic signs');
    const shift=F.f(cells[1][0][0])-F.f(cells[0][0][0]), lifts=[];
    for(let h=1;h**3<=shift;h++)if(shift%h===0){
      const sa=(4*shift/h-h*h)/3, s=Math.sqrt(sa);
      if(Number.isInteger(s)&&(s-h)%2===0&&s>h)lifts.push([(s+h)/2,(s-h)/2]);
    }
    check(shift===5041862&&lifts.length===0,'do not claim same exact old level at the common boundary of this fixture');
    const ordered=[];
    for(const c of cells){
      const [a,b,ap,bp]=c.flat();
      for(const z of [[a,b,ap,bp],[b,a,bp,ap],[ap,bp,a,b],[bp,ap,b,a]]){
        const [a,b,ap,bp]=z, I=[[ap,a],[b,bp]], J=[[b,a],[ap,bp]];
        const code=(H)=>{
          const one=([c,d])=>[P(c[0])+P(d[1]),3*(c[0]**2+d[1]**2),3*(c[1]**2+d[0]**2)];
          const A=one(H[0]),B=one(H[1]);return A.map((x,i)=>mod(x+B[i]));
        };
        const vertical=[F.f(I[1][0])-F.f(I[0][1]),F.f(I[0][0])-F.f(I[0][1])],
              horizontal=[F.f(J[0][0])-F.f(J[0][1]),F.f(J[1][0])-F.f(J[0][1])];
        check(eq(vertical,horizontal)&&vertical.every(Boolean),'actual exact shift recovered on each native side');
        ordered.push({I,J,vertical,horizontal,cI:code(I),cJ:code(J)});
      }
    }
    let kept=0,crossShiftRemoved=0;
    for(const I of ordered)for(const J of ordered){
       const [C1,A1,B1]=I.cI,[C2,A2,B2]=J.cJ;
       if(C1!==C2||mod(A1*B1)!==mod(A2*B2))continue;
       if(!eq(I.vertical,J.horizontal)){crossShiftRemoved++;continue;}
       const [D,Delta]=I.vertical;
       check(F.f(J.J[0][0])-F.f(J.J[0][1])===D&&F.f(J.J[1][0])===F.f(J.J[0][1])+Delta&&
          F.f(J.J[1][1])===F.f(J.J[0][0])+Delta,'actual two directions read exact final witness scores, not residues');
       kept++;
    }
    check(kept===16&&crossShiftRemoved===48,'true marked (D,Delta)-block diagonal, not bare code coincidence');
    return {p:101,kept,crossShiftRemoved,witnessRoots:16,roots:S.length,oldLevels:ts,oldRows,oldPops,codes:[A1,A2],lambda:17,signedHolonomies:[h1,h2],gauge:F.gauge()};
  })();
  return {rooted:{t,tp,rows,populations:pz,onceWeightDenominator:String(wden),middleDifference:w,cell:c},openScoreCells:cells,mixedRowGaugeChecks:gauge,distinctCells:inter};
}
if(typeof module!=='undefined'&&require.main===module) console.log(JSON.stringify(test(),null,2));
