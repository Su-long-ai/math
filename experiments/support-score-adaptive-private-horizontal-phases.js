'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const e=(a,p=1)=>[Math.cos(2*Math.PI*mod(a,p)/p),Math.sin(2*Math.PI*mod(a,p)/p)];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], conj=a=>[a[0],-a[1]];
const times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const mul=(a,n)=>[a[0]*n,a[1]*n], abs=a=>Math.hypot(...a);
const near=(a,b,tol=1e-7)=>assert(abs(plus(a,mul(b,-1)))<=tol*Math.max(1,abs(a),abs(b)),JSON.stringify({a,b}));
const sq=n=>n*n;
const add=(map,k,v=1)=>map.set(k,(map.get(k)||0)+v);
const sum=A=>A.reduce((s,t)=>s+t,0);
function fixture(f, shore, p){
  const A=[...new Set(shore.flat().concat([-11,-10,-8,8,10,11]))].sort((x,y)=>x-y);
  assert(A.length<=30&&new Set(shore.flat()).size===16);
  const actual=shore.map(q=>({u:sum(q),w:sum(q.map(sq)),s:sum(q.map(f))}));
  assert.equal(actual[0].s,actual[1].s);
  assert.equal(actual[2].s,actual[3].s);
  assert.notEqual(actual[0].s,actual[2].s);
  const actualH=actual[0].u-actual[1].u, actualD=actual[0].w-actual[1].w-actual[2].w+actual[3].w;
  assert.equal(actualH,actual[2].u-actual[3].u);
  assert(mod(actualD,p)!==0);
  const buckets=new Map();
  for(let a=0;a<A.length;++a)for(let b=a+1;b<A.length;++b)
  for(let c=b+1;c<A.length;++c)for(let d=c+1;d<A.length;++d){
    const q=[A[a],A[b],A[c],A[d]],v={q,u:sum(q),w:sum(q.map(sq)),s:sum(q.map(f)),
       ell:sum(q.slice(0,2).map(f)),mask:(1<<a)|(1<<b)|(1<<c)|(1<<d)};
    if(!buckets.has(v.s))buckets.set(v.s,[]);
    buckets.get(v.s).push(v);
  }
  const scores=[...new Set([actual[0].s,actual[2].s,...[...buckets].sort((a,b)=>b[1].length-a[1].length).slice(0,4).map(x=>x[0])])];
  const get=(s,c)=>buckets.get(s).filter(q=>c==null||q.q.every(x=>color.get(x)===c));
  // One independently fixed raw coloring. The exact probability of keeping a
  // distinct record over all random colorings is proved in the note.
  const color=new Map(shore.flatMap((q,i)=>q.map(x=>[x,i])));
  for(const x of A)if(!color.has(x))color.set(x,mod(3*x+1,4));
  const full=new Map(), colored=Array.from({length:4},()=>new Map());
  for(const s of scores){
    full.set(s,get(s,null));
    colored.forEach((m,i)=>m.set(s,get(s,i)));
  }
  const rowProfiles=(m,n)=>{
    const out=new Map();
    for(const s of scores){
      const a=new Map(), words=new Map();
      for(const x of m.get(s))for(const y of n.get(s)){
        const h=x.u-y.u,v=x.w-y.w;
        add(a,h+':'+v);
        if(x.mask&y.mask)continue;
        if(!words.has(h))words.set(h,[]);
        words.get(h).push({v,mask:x.mask|y.mask});
      }
      out.set(s,{a,words,
        pairs:[...a].map(([k,n])=>[...k.split(':').map(Number),n])});
    }
    return out;
  };
  const profiles=rowProfiles(full,full), F1=rowProfiles(colored[0],colored[1]),F2=rowProfiles(colored[2],colored[3]), C=new Map(),H=new Map();
  for(const {pairs} of profiles.values())for(const [h,v,n] of pairs){add(C,h+':'+v,n);add(H,h,n);}
  const B=sum([...C.values()].map(sq)),S=sum([...H.values()].map(sq));
  const conv=(A,B,h,d,mirror=false)=>sum(A.pairs.map(([hh,v,n])=>n*(B.a.get((hh-h)+':'+(mirror?-1:1)*(v-d))||0)));
  let totalOffsets=0,offScore=0,sign=[0,0],bins=new Map(),chosen=0,qSigned=[0,0];
  const conditioned=new Map();
  const Gauss=(s,t,x)=>e((1+mod(s+t,p-1))*sq(mod(x-mod(2*s-3*t,p),p)),p);
  for(const s of scores)for(const t of scores){
    const a=profiles.get(s),b=profiles.get(t),d=mod(3*s+5*t,11)-5,h=mod(2*s-t,7)-3,
        c0=conv(a,b,0,0),c1=conv(a,b,h,d);
    assert(c1<=c0);
    totalOffsets+=c1;
    if(s===t)continue;
    for(const [h0,xx] of a.words){
      for(const x of xx)for(const y of b.words.get(h0)||[]){
        if(x.mask&y.mask)continue;
        offScore++;
        const u=x.v-y.v,key=s+':'+t;
        if(!conditioned.has(key))conditioned.set(key,new Map());
        add(conditioned.get(key),mod(sq(mod(u-mod(2*s-3*t,p),p)),p));
        if(mod(u,p))add(bins,mod(u*u,p));
        sign=plus(sign,Gauss(s,t,u));
      }
    }
    for(const [h0,xx] of F1.get(s).words){
      for(const x of xx)for(const y of F2.get(t).words.get(h0)||[]){
        assert(!(x.mask&y.mask));
        chosen++;qSigned=plus(qSigned,Gauss(s,t,x.v-y.v));
      }
    }
  }
  assert(totalOffsets<=B&&offScore>0&&chosen>0);
  const folded=new Map();
  for(const [k,n] of C){const [h,v]=k.split(':').map(Number);add(folded,h+':'+mod(v,p),n);}
  const Z=sum([...folded.values()].map(sq));
  assert(B<=Z&&Z<=S&&abs(sign)<=4**16*Math.sqrt(p)*Z);
  let sumCollisionNorm=0,sumOptimizedPhases=0;
  for(const dist of conditioned.values()){
    const norm=Math.sqrt(sum([...dist.values()].map(sq)));
    const max=Math.max(...Array.from({length:p-1},(_,i)=>
        abs([...dist].reduce((a,[x,n])=>plus(a,mul(e((i+1)*x,p),n)),[0,0]))));
    assert(max>=norm/Math.sqrt(2)-1e-7);
    sumCollisionNorm+=norm;sumOptimizedPhases+=max;
  }
  assert(sumCollisionNorm<=Math.sqrt(2)*sumOptimizedPhases+1e-7&&
     sumOptimizedPhases<=4**16*Math.sqrt(p)*Z+1e-7);
  const Sp=sum([...bins.values()]);
  assert(Sp>0&&bins.size<=(p-1)/2);
  const powers=Array.from({length:p-1},(_,i)=>sq(abs([...bins].reduce((a,[x,n])=>plus(a,mul(e((i+1)*x,p),n)),[0,0]))));
  assert(Math.max(...powers)>=Sp*Sp/(p-1)-1e-5);
  near([sum(powers),0],[p*sum([...bins.values()].map(sq))-Sp*Sp,0]);
  // Finite alpha grid has no wrap alias for the literal common h condition.
  const N=16*Math.max(...A.map(Math.abs))+1;
  const scorePhase=(s,t,a)=>Array.from({length:p},(_,z)=>mul(times(Gauss(s,t,z),e(-a*z,p)),1/p)).reduce(plus,[0,0]);
  const coeff=Array.from({length:p},(_,a)=>scores.map(s=>scores.map(t=>scorePhase(s,t,a))));
  for(const a of coeff)for(const s of a)for(const z of s)near([abs(z),0],[1/Math.sqrt(p),0]);
  const hat=(q,j,a)=>q.reduce((c,v)=>plus(c,times(e(j*v.u,N),e(a*v.w,p))),[0,0]);
  let Fourier=[0,0];
  const terms=[0,0,0,0];
  for(let j=0;j<N;++j)for(let a=0;a<p;++a){
    const hats=colored.map(Q=>scores.map(s=>hat(Q.get(s),j,a)));
    for(let i=0;i<4;++i)terms[i]+=sq(sum(hats[i].map(x=>sq(abs(x)))))/N;
    for(let s=0;s<scores.length;++s)for(let t=0;t<scores.length;++t){
      if(s===t)continue;
      const z=times(times(times(hats[0][s],conj(hats[1][s])),times(conj(hats[2][t]),hats[3][t])),coeff[a][s][t]);
      Fourier=plus(Fourier,mul(z,1/N));
    }
  }
  near(Fourier,qSigned);
  const colorBound=(terms.reduce((a,b)=>a*b,1)**0.25)/Math.sqrt(p);
  assert(abs(qSigned)<=colorBound+1e-7&&colorBound<=Math.sqrt(p)*Z+1e-7);
  colored.forEach((m,i)=>{
    const F=new Map();
    for(const {pairs} of rowProfiles(m,m).values())for(const [h,v,n] of pairs)add(F,h+':'+mod(v,p),n);
    near([terms[i],0],[p*sum([...F.values()].map(sq)),0]);
  });
  // Same original score and true two-slot native congruence; never force
  // modular equality to imply exact equality. Track full score-bin and
  // exact lag-zero subtraction independently.
  const B0=16*Math.max(...A.map(Math.abs))+1,r=5;
  let hExact=0,pAlias=0,pAliasExact=0,original=[0,0],exact=[0,0],trim=[0,0];
  const groups=new Map(),sub=new Map();
  for(const [s,qs] of full)for(const x of qs){
    const g=s+':'+mod(x.ell,r),h=g+':'+x.ell;
    if(!groups.has(g))groups.set(g,[]);
    if(!sub.has(h))sub.set(h,[]);
    groups.get(g).push(x);
    sub.get(h).push(x);
  }
  const O=(s,b,d)=>Gauss(s,b,d);
  for(const qs of groups.values())for(const x of qs)for(const y of qs){
    const u=x.u-y.u+B0*(x.w-y.w);
    if(!u)assert(x.u===y.u&&x.w===y.w);
    const same=x.ell===y.ell,b=mod(x.ell,r);
    if(mod(u,p)===0){
      pAlias++;
      if(same)pAliasExact++;
    }
    original=plus(original,O(x.s,b,u));
    if(same){hExact++;exact=plus(exact,O(x.s,b,u));}
    else trim=plus(trim,O(x.s,b,u));
  }
  near(trim,plus(original,mul(exact,-1)));
  assert(pAliasExact<=pAlias&&hExact>0);
  assert(abs(original)<=Math.sqrt(p)*pAlias+1e-7&&abs(exact)<=Math.sqrt(p)*pAliasExact+1e-7);
  // A genuinely raw-overheight auxiliary p, with an independent ordinary
  // q dividing the two DISTINCT actual integer scores at the given witness.
  const qq=7,pp=31,M=Math.max(...A.map(Math.abs));
  assert(pp>2*M&&mod(actual[0].s-actual[2].s,qq)===0);
  const encode=(h,s,v)=>(16*M*M+1+2*mod(h,4))*s+v;
  const zW=encode(actualH,actual[0].s,actual[0].w-actual[1].w)-
           encode(actualH,actual[2].s,actual[2].w-actual[3].w);
  assert(zW&&mod(zW,pp));
  function encoded(P,priv=false){
    const out=new Map();
    for(const [s,o] of P){
      const n=priv?[...o.words].flatMap(([h,V])=>V.map(w=>[h,w.v,1,w.mask])):
                   o.pairs.map(([h,v,n])=>[h,v,n,0]);
      for(const [h,v,w,mask] of n){
        const k=h+':'+mod(s,qq);
        if(!out.has(k))out.set(k,[]);
        out.get(k).push({h,v,s,w,mask,z:encode(h,s,v)});
      }
    }
    return out;
  }
  function encodingAliased(Bank,p0){
    let out=0;
    for(const rs of Bank.values()){
      const cell=new Map(),names=new Map();
      for(const R of rs){
        const k=p0?mod(R.z,p0):R.z;
        if(!p0){
          if(names.has(k))assert.equal(names.get(k),R.s+':'+R.v);
          names.set(k,R.s+':'+R.v);
        }
        add(cell,k,R.w);
      }
      out+=sum([...cell.values()].map(sq));
    }
    return out;
  }
  const E0=encoded(profiles),E1=encoded(F1),E2=encoded(F2),Ep=encoded(profiles,true),
      Eexact=encodingAliased(E0,0),Ealias=encodingAliased(E0,pp);
  assert.equal(Eexact,sum([...profiles.values()].flatMap(v=>v.pairs.map(x=>sq(x[2])))));
  assert(Eexact<=Ealias&&sum([...E0.values()].map(rs=>sq(sum(rs.map(r=>r.w)))))>=S/qq);
  const symTest=(h,b,d)=>e((1+mod(h+2*b,pp-1))*sq(mod(d-h+3*b,pp)),pp);
  let zDirect=[0,0],zFFT=[0,0],qPrivate=0,minNorm=0,cutProbe=0;
  for(const [k,X] of E1){
    const Y=E2.get(k)||[],[h,b]=k.split(':').map(Number);
    for(const x of X)for(const y of Y)if(x.s!==y.s){
      zDirect=plus(zDirect,mul(symTest(h,b,x.z-y.z),x.w*y.w));
    }
    const eh=(L,a)=>L.reduce((z,l)=>plus(z,mul(e(a*l.z,pp),l.w)),[0,0]);
    for(let a=0;a<pp;++a){
      const coefficient=Array.from({length:pp},(_,d)=>mul(times(symTest(h,b,d),e(-a*d,pp)),1/pp)).reduce(plus,[0,0]);
      const full=times(eh(X,a),conj(eh(Y,a)));
      const self=scores.map(s=>times(eh(X.filter(x=>x.s===s),a),conj(eh(Y.filter(y=>y.s===s),a)))).reduce(plus,[0,0]);
      zFFT=plus(zFFT,times(coefficient,plus(full,mul(self,-1))));
    }
  }
  near(zDirect,zFFT);
  assert(abs(zDirect)<=2*Math.sqrt(pp*encodingAliased(E1,pp)*encodingAliased(E2,pp))+1e-7);
  for(const [k,X] of Ep){
    const tab=new Map(),menu=new Set([1,mod(zW,pp)]);
    for(const x of X)for(const y of X)if(x.s!==y.s&&!(x.mask&y.mask)){
      const d=x.z-y.z;
      assert(d!==0);
      qPrivate++;
      if(menu.has(mod(d,pp)))cutProbe++;
      add(tab,mod(sq(mod(d,pp)),pp));
    }
    assert(tab.size<=(pp+1)/2);
    const norm=Math.sqrt(sum([...tab.values()].map(sq)));
    minNorm+=norm;
    const mx=Math.max(...Array.from({length:pp-1},(_,j)=>
         abs([...tab].reduce((z,[w,m])=>plus(z,mul(e((j+1)*w,pp),m)),[0,0]))));
    assert(mx>=norm/Math.sqrt(2)-1e-7);
  }
  assert(qPrivate>0&&cutProbe>0&&cutProbe<=Math.sqrt(2)*minNorm+1e-7);
  return {n:A.length,p,scores,actualH,actualD,B,S,B0,scorePairOffsets:totalOffsets,
      encoded:{q:qq,p:pp,zW,Eexact,Ealias,qPrivate,cutProbe,minNorm,zDirect,zFFT},
      sameHLiteralPrivateDifferentScore:offScore,nonzeroSquareInput:Sp,squareResidues:bins.size,
      conditionalSquareNorm:sumCollisionNorm,independentlyOptimizedNonprincipal:sumOptimizedPhases,
      testedColorPrivateWords:chosen,polyPhaseDirect:qSigned,polyPhaseFourier:Fourier,Z,
      realNativeAlias:pAlias,realNativeExactAlias:pAliasExact,markedTwoSlotLagZero:hExact,
      asymptoticClaim:false};
}
function anchorAudit(A,f,a,b){
  const cube=y=>y*y*y, dep=x=>3*a*x+b;
  const T3=new Map(),T4=new Map(),Anchor=new Map(A.map(x=>[x,new Map()]));
  const put=(m,s,u)=>{if(!m.has(s))m.set(s,new Map());add(m.get(s),u);};
  for(const x of A)for(const y of A)for(const z of A){
    const u=x+y+z,s=f(x)+f(y)+f(z);
    put(T3,s,u);
    for(const w of A){put(T4,s+f(w),u+w);put(Anchor.get(w),s+f(w),u+w);}
  }
  const dcounts=new Map();
  for(const x of A)for(const y of A)if(f(x)!==f(y))add(dcounts,f(x)-f(y));
  const D=Math.max(9,...dcounts.values()), Hprof=new Map(),hFor=new Map();
  for(const rs of T4.values())for(const [u,l] of rs)for(const [v,r] of rs)add(Hprof,u-v,l*r);
  for(const x of A){
    const m=new Map();hFor.set(x,m);
    for(const [s,rs] of Anchor.get(x))for(const [u,l] of rs)for(const [v,r] of T4.get(s))add(m,u-v,l*r);
  }
  const exact=sum([...hFor.values()].flatMap(rs=>[...rs.values()].map(sq)));
  const N=16*Math.max(...A.map(Math.abs))+1;
  const fhat=(m,t)=>[...m].reduce((z,[u,l])=>plus(z,mul(e(t*u,N),l)),[0,0]);
  let reconstructed=0,dualRight=0,seenNontriv=0;
  for(let t=0;t<N;++t){
    const c=fhat(Hprof,t);
    assert(c[0]>=-1e-6&&Math.abs(c[1])<1e-6);
    const maps3=new Map([...T3].map(([s,m])=>[s,fhat(m,t)])),
          maps4=new Map([...T4].map(([s,m])=>[s,fhat(m,t)]));
    let part=0;
    for(const x of A){
      let rec=[0,0];
      for(const [s,z] of maps3){
        const same=maps4.get(s+f(x));
        if(same)rec=plus(rec,times(z,conj(same)));
      }
      rec=times(rec,e(t*x,N));
      near(rec,fhat(hFor.get(x),t));
      if(t&&abs(rec)>1e-5)seenNontriv++;
      part+=sq(abs(rec));
    }
    const rhs=(D**0.25)*Math.sqrt(A.length)*Math.max(0,c[0])**1.75;
    assert(part<=rhs+1e-4);
    reconstructed+=part/N;dualRight+=rhs/N;
  }
  near([reconstructed,0],[exact,0]);assert(seenNontriv>0);
  // Check the depressed triple product and the isolated centered score.
  let degenerateQuartets=0,centeredQuartets=0;const exceptional=new Set();
  for(const x of A)for(const y of A)for(const z of A)for(const w of A){
    const [X,Y,Z,W]=[x,y,z,w].map(dep), U=X+Y+Z+W,V=cube(X)+cube(Y)+cube(Z)+cube(W);
    assert.equal(cube(U-X)-(V-cube(X)),3*(Y+Z)*(Y+W)*(Z+W));
    if((Y+Z)*(Y+W)*(Z+W)===0)degenerateQuartets++;
    if(U===0&&V===0){
      centeredQuartets++;
      exceptional.add([x,y,z,w].map(f).reduce((k,l)=>k+l,0));
    }
  }
  assert(centeredQuartets>0&&exceptional.size===1);
  return {n:A.length,exactAnchoredSquare:exact,reconstructed,dualRight,seenNontriv,
      degenerateQuartets,centeredQuartets,uniqueCenteredScore:[...exceptional][0]};
}
console.log(JSON.stringify({fixtures:[
 fixture(x=>x**3,[[1,12,2,-2],[9,10,3,-3],[-9,-10,4,-4],[-1,-12,5,-5]],17),
 fixture(x=>x**3-91*x,[[1,5,6,-6],[2,3,7,-7],[-2,-3,8,-8],[-1,-5,9,-9]],19)
],anchorAudits:[
 anchorAudit([-5,-4,-2,-1,1,2,4,5],x=>x**3,1,0),
 anchorAudit([-3,-2,-1,0,1,2,3,4],x=>2*x**3-3*x*x+x+5,2,-3)
]},null,2));
