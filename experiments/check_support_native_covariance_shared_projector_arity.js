'use strict';

function test(){
  const ensure=(ok,msg)=>{if(!ok)throw Error(msg)};
  const BI=BigInt,pow3=x=>x**3n,pow2=x=>x*x;
  const ctx=p=>{
    const m=x=>(x%p+p)%p, mB=x=>Number((x%BI(p)+BI(p))%BI(p));
    const inv=Array(p).fill(0);
    for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
    const P=x=>m(x*x*x), F=(x,y)=>m(x*x+x*y+y*y), signed=x=>Math.min(m(x),m(-x));
    function theta([x,y],[a,b]){
      const j=m(x-y),r=m(a-b),g=m(P(x)-P(y)),d=m(P(a)-P(b));
      if(!j||!r||!g||!d||g===d||j===r)return null;
      const den=m((a-x)*F(b,y)-(b-y)*F(a,x)),num=m(F(a,b)-m(g*r)*inv[m(j*j)]),vr=m(P(a)-P(x));
      if(!den||!num||!vr)return null;
      return {v:m(m(m(j*inv[g])*vr)*m(num*inv[den])),h:m(m((a-x)*(g-d))*inv[m(j-r)])};
    }
    function native(e){
      const [x,y,c,d]=e.map(mB);
      ensure(m(P(x)-P(y))===m(P(c)-P(d)),'equal retained first-prime row');
      ensure(m(P(x)+P(d))===m(P(y)+P(c)),'native gamma alternate pair');
      return {e,raw:[x,y,c,d],g:m(P(x)-P(y)),G:[m(P(x)+P(d)),m(3*(x*x+d*d)),m(3*(y*y+c*c))]};
    }
    function tags(a,b,s){return a.G.map((x,i)=>m(x+s*b.G[i]));}
    function constraints(a,b,k){return a[0]===b[0]&&a[1]===m(k*b[1])&&a[2]===m(inv[k]*b[2]);}
    function completeHaar(a,b,k){
      const v=[b[0]-a[0],m(k*b[1])-a[1],m(inv[k]*b[2])-a[2]];
      const sums=v.map(c=>Array.from({length:p},(_,i)=>2*Math.PI*m(i*c)/p).reduce(([x,y],a)=>[x+Math.cos(a)/p,y+Math.sin(a)/p],[0,0]));
      return sums.reduce(([x,y],[a,b])=>[x*a-y*b,x*b+y*a],[1,0]);
    }
    const log=[];
    function center(x){
      // Compute the character sum using a genuine discrete logarithm.
      if(log[1]===undefined) for(let g=2;g<p;g++){
        const l=[];let a=1,i=0;do{l[a]=i++;a=m(a*g);}while(a!==1);
        if(i===p-1){Object.assign(log,l);break;}
      }
      ensure(log[x]!==undefined,'literal live character');
      return Array.from({length:p-2},(_,j)=>2*Math.PI*((j+1)*log[x]%(p-1))/(p-1))
          .reduce(([a,b],c)=>[a+Math.cos(c)/(p-1),b+Math.sin(c)/(p-1)],[0,0]);
    }
    return {p,m,mB,P,inv,theta,signed,native,tags,constraints,completeHaar,center};
  };
  const carry=([x,y,c,d])=>pow3(x)-pow3(y)-pow3(c)+pow3(d);
  const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  function physicalSet(S,ctx){
    const a=Array.from(new Set(S.flat()));
    const raw=a.map(x=>ctx.signed(ctx.mB(x))), score=a.map(x=>ctx.signed(ctx.mB(pow3(x))));
    ensure(!raw.includes(0)&&!score.includes(0)&&new Set(raw).size===a.length&&new Set(score).size===a.length,'whole raw+score privacy on actual support');
    const M=new Map(),D=new Map();
    for(const x of a)for(const y of a){
      const d=pow3(x)-pow3(y),g=ctx.mB(d);
      if(!D.has(d))D.set(d,[]);D.get(d).push([x,y]);
      M.set(g,(M.get(g)||0)+1);
    }
    return {a,M,D,b:g=>1/(a.length**2*M.get(g))};
  }
  function ring(R,expectedT,expectedG,expectedHol,anchors){
    const F=ctx(173),{p,m,inv,P,theta,native,center}=F,Es=R.map(e=>e.map(BI)),t=BI(expectedT);
    const [xs,ys]=anchors.map(a=>a.map(BI)),L=xs.length;
    const S=physicalSet(Es,F),st=Es.map(native),q=[];
    ensure(S.a.length===3*Es.length&&Es.every(e=>carry(e)===t)&&t!==0n&&t%BI(p)===0n,'true native exact level');
    ensure(new Set(st.map(e=>e.g)).size===Es.length&&st.every(e=>e.g),'different original rows and unit scores');
    ensure(!S.D.get(t),'native scalar not itself a difference');
    for(const x of xs)ensure(!S.a.some(a=>pow3(a)===pow3(x)-t||pow3(a)===t-pow3(x)),'clean original left sweep');
    for(const y of ys)ensure(!S.a.some(a=>pow3(a)===pow3(y)+t||pow3(a)===-t-pow3(y)),'clean original right sweep');
    let holes=0;
    for(let i=0;i<L;i++)for(let j=0;j<L;j++){
      const code=t-pow3(xs[i])+pow3(ys[j]),on=j===i||j===(i-1+L)%L;
      ensure(code&&(!!S.D.get(code))===on,'true full integer ambient support');
      if(!on)holes++;else ensure(S.D.get(code).length===1,'full complementary pool singleton');
    }
    let gra=0n;
    for(let i=0;i<Es.length;i++){
      const j=(i+1)%Es.length, [x,y,c,d]=Es[i], [a,b,u,v]=Es[j];
      ensure(i%2===0?y===b&&c!==u:x===a&&d!==v,'native private adjacent switch');
      ensure(st[i].G[0]!==st[j].G[0],'absent old gamma equality on actual cycle');
      const H=theta(st[i].raw.slice(2),st[j].raw.slice(2));
      ensure(H&&H.v,'same physical companion port live');
      q.push(m(st[i].g*H.v));gra+=(i%2===0?1n:-1n)*(x-y);
    }
    ensure(eq(st.map(e=>e.G[0]),expectedG)&&gra===0n,'literal gamma run and closed graph gap');
    let hol=1;for(let j=0;j<q.length;j++)hol=m(hol*(j%2?inv[q[j]]:q[j]));
    ensure(hol===expectedHol&&Math.abs(center(hol)[0]+1/(p-1))<1e-10,'literal nonprincipal one-word coefficient');
    let oldGramChecks=0;
    for(let i=0;i<st.length;i++)for(let j=0;j<st.length;j++)if(i!==j){
      ensure(st[i].G[0]!==st[j].G[0],'even nonadjacent same-word old Gram fails in this example');oldGramChecks++;
    }
    return {length:Es.length,physicalRoots:S.a.length,holes,oldGramChecks,p,t:String(t),hol,rows:st.map(e=>e.g),N:st.map(e=>S.M.get(e.g)),positiveWeight:st.reduce((p,e)=>p*S.b(e.g),1)};
  }
  const six=ring([[5,4,2,11],[47,4,55,40],[47,46,18,9],[62,46,52,10],[62,54,43,3],[5,54,36,59]],1384,[72,13,60,69,134,153],114,[[5,47,62],[4,46,54]]);
  const eight=ring([[1,3,72,73],[27,3,17,10],[27,47,32,51],[37,47,2,41],[37,18,33,19],[31,18,38,36],[31,14,28,22],[1,14,29,35]],15743,[114,96,94,31,76,154,130,145],110,[[1,27,37,31],[3,47,18,14]]);
  const F=ctx(89),{p,m,inv,theta,native,tags,constraints,completeHaar,center}=F;
  const base=[5661696n,10893168n,54336n,2808n],dir=[289n,78n,2809n,2808n], signs=[1n,-1n,-1n,1n];
  const poly=(v)=>v.reduce((z,a,i)=>z+a*signs[i],0n);
  ensure(poly(dir.map(pow3))===0n&&poly(dir.map((a,i)=>a*pow2(base[i])))===0n&&poly(dir.map((a,i)=>pow2(a)*base[i]))===0n,'exact integral coefficient cancellation');
  const rec=i=>base.map((x,j)=>BI(p)*x+BI(i)*dir[j]), Es=[9,2,7,6].map(rec), S=physicalSet(Es,F),
    st=Es.map(native), tt=carry(Es[0]);
  ensure(S.a.length===16&&tt!==0n&&tt%BI(p)===0n&&Es.every(e=>carry(e)===tt),'four completely disjoint real same-carry record states');
  ensure(eq(st.map(e=>e.g),[11,68,23,56]),'original marked row identities');
  ensure(st.every((e,i)=>eq(e.G,[[15,2,19],[28,88,35],[88,10,6],[44,80,48]][i])),'actual Gram code table');
  let twoHaar=0,fourNull=0,ports=0,centerCases=0;
  const qa=(x,y)=>{
    const ret=[theta(x.raw.slice(0,2),y.raw.slice(0,2)),theta(y.raw.slice(2),x.raw.slice(2))];
    ensure(ret.every(z=>z&&z.v),'real independent forward and opposite B09 units');
    ports+=2;return ret.map(z=>z.v);
  };
  for(const [l,r,s0,u,sgn]of [[0,1,2,3,1],[0,2,3,1,-1]]){
    const a=tags(st[l],st[r],sgn),b=tags(st[s0],st[u],sgn),w=completeHaar(a,b,1);
    ensure(eq(a,b)&&Math.abs(w[0]-1)<1e-12&&Math.abs(w[1])<1e-12,'literal single shared projector nonzero');twoHaar++;
    for(const i of [l,r])for(const j of [s0,u]){
      const zero=completeHaar(st[i].G,st[j].G,1);
      ensure(Math.hypot(...zero)<1e-12&&Array.from({length:p-1},(_,k)=>k+1).every(k=>!constraints(st[i].G,st[j].G,k)),'actual componentwise projector absent at every scaling');
      fourNull++;
    }
    const Lv=qa(st[l],st[r]),Rv=qa(st[s0],st[u]);
    if(sgn===1)ensure(eq(Lv,[32,61])&&eq(Rv,[18,48]),'actual signed phases of full native pairing');
    for(const x of [-1,1])for(const y of [-1,1]){
      const q0=m(Lv[0]*inv[Rv[0]]);
      const q1=m(Lv[1]*inv[Rv[1]]);
      const h=m((x>0?q0:inv[q0])*(y>0?q1:inv[q1])),zz=center(h);
      ensure(Math.hypot(...zz)>1e-8,'removing only the principal shared character does not zero this local label');
      centerCases++;
    }
    ensure(Math.sqrt(S.b(st[l].g)*S.b(st[r].g)*S.b(st[s0].g)*S.b(st[u].g))>0,'actual native nonuniform weight on surviving term');
  }

  let axial=null,axisScalings=0,regularScalings=0,shiftedConditions=0,shiftedZero=0;
  for(let i=1;i<p&&!axial;i++)for(let j=i+1;j<p;j++){
    const EE=[rec(i),rec(j)],rr=EE.flat().map(z=>F.signed(F.mB(z)));
    if(rr.includes(0)||new Set(rr).size!==8)continue;
    const a=native(EE[0]),b=native(EE[1]),G=tags(a,b,1);
    if(G[1]===0&&G[2]===0){axial={i,j,G};break;}
  }
  ensure(axial&&carry(rec(axial.i))===tt&&carry(rec(axial.j))===tt,'true two-record aggregate zero axis');
  axisScalings=Array.from({length:p-1},(_,k)=>k+1).filter(k=>constraints(axial.G,axial.G,k)).length;
  ensure(axisScalings===p-1,'all-zero case retains the real p-1 scaling multiplicity');
  for(const sign of [-1,1])for(const e of st)for(const f of st)if(e!==f){
    const in0=tags(e,f,sign);
    for(const u of st)for(const v of st)if(u!==v){
      const out=tags(u,v,sign), n=Array.from({length:p-1},(_,k)=>k+1).filter(k=>constraints(in0,out,k)).length;
      if(!n)continue;
      ensure(m(in0[1]*in0[2])===m((u.G[1]+sign*v.G[1])*(u.G[2]+sign*v.G[2])),'actual shifted potential support');
      ensure(out[0]===in0[0]&&m(sign*(in0[0]-u.G[0]))===v.G[0],'true final physical score recovered');
      if(in0[1]||in0[2]||out[1]||out[2]){ensure(n===1,'only one actual scaling outside double-zero axis');regularScalings++;}
      if(!m(in0[1]*in0[2])){ensure(!out[1]||!out[2],'zero product is a shifted zero factor');shiftedZero++;}
      shiftedConditions++;
    }
  }
  function actualShiftedAxes(){
    const F=ctx(173),cubes=Array.from({length:76},(_,i)=>BI(i+1)),S=physicalSet(cubes.map(x=>[x]),F);
    let cleanPairs=0,oneZero=0,bothZero=0,scaledCells=0,largestFinal=0;
    for(const t0 of [1384n,15743n]){
      const E=[];
      for(const [score,chords]of S.D){
        if(!score||!F.mB(score))continue;
        const others=S.D.get(score-t0);
        if(!others||score===t0)continue;
        for(const U of chords)for(const V of others){
          const r=[...U,...V];if(new Set(r).size===4){ensure(carry(r)===t0,'same actual integer t, not a modular lift');E.push(F.native(r));}
        }
      }
      for(const sign of [-1,1]){
        const E8=[];
        for(const x of E)for(const y of E)if(x.g!==y.g&&new Set([...x.e,...y.e]).size===8){
          const g=F.tags(x,y,sign);E8.push({x,y,g});cleanPairs++;
          if(!g[1]&&!g[2])bothZero++;
          else if(!g[1]||!g[2])oneZero++;
        }
        const cases=E8.filter(a=>!a.g[1]!==!a.g[2]).slice(0,3);
        for(const i of cases){
          const byE=new Map();
          for(const j of E8){
            if(i.g[0]!==j.g[0]||((!i.g[1]!==!j.g[1])||(!i.g[2]!==!j.g[2])))continue;
            if(F.m(i.g[1]*i.g[2])!==F.m(j.g[1]*j.g[2]))continue;
            const list=Array.from({length:F.p-1},(_,k)=>k+1).filter(k=>F.constraints(i.g,j.g,k));
            ensure(list.length===1,'single-zero original input fixes exactly one scaling on live shifted product');
            const z=(byE.get(j.x)||0)+1;byE.set(j.x,z);
            ensure(z<=36*S.a.length,'shifted zero factor retains stated genuine final-root upper');
            largestFinal=Math.max(z,largestFinal);
            scaledCells++;
          }
        }
      }
    }
    ensure(oneZero&&scaledCells,'nonvacuous true shifted-zero input');
    return {cleanPairs,oneZero,bothZero,scaledCells,largestFinal};
  }
  const actualAxes=actualShiftedAxes();
  ensure(twoHaar===2&&fourNull===8&&ports===8&&centerCases===8&&axisScalings&&regularScalings,'nonvacuous regression');
  return {six,eight,p89FourIndependentTags:st.map(e=>e.G),tt:String(tt),twoHaar,fourNull,ports,centerCases,axial,axisScalings,regularScalings,shiftedConditions,shiftedZero,actualAxes};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test(),null,2));
