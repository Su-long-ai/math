import assert from "node:assert/strict";

const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const sc=(x,a)=>[x*a[0],x*a[1]];
const bar=a=>[a[0],-a[1]];
const e=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const abs2=a=>a[0]**2+a[1]**2;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(a,q)=>((a%q)+q)%q;
const close=(x,y,tol=1e-7)=>assert.ok(Math.abs(x-y)<=tol,
  "actual="+x+" expected="+y+" tolerance="+tol);
const closeC=(a,b,tol=1e-7)=>{close(a[0],b[0],tol);close(a[1],b[1],tol);};
const prod=a=>a.reduce((x,y)=>x*y,1);
const sumC=a=>a.reduce(add,[0,0]);
const primes=n=>{const a=[];for(let p=2;p<=n;p++)while(n%p===0){a.push(p);n/=p;}return a;};
const pf=n=>primes(n).at(-1)||1;
const sf=n=>primes(n)[0]||Infinity;
const phihat=x=>x===0?4:(Math.sin(2*Math.PI*x)/(Math.PI*x))**2;
const seq=n=>Array.from({length:n},(_,i)=>i);
const ram=(d,j)=>sumC(seq(d).filter(a=>gcd(a,d)===1).map(a=>e(a*mod(j,d)/d)))[0];
const logtable=p=>{
  for(let g=1;g<p;g++){
    const L=new Map();let z=1;
    for(let i=0;i<p-1;i++){L.set(z,i);z=z*g%p;}
    if(L.size===p-1)return L;
  }
  throw Error("no generator");
};
function valid(vectors,index,mods){
  if(index===mods.length)return vectors;
  const next=[];for(const v of vectors)for(const j of seq(mods[index]))next.push([...v,j]);
  return valid(next,index+1,mods);
}
function setup(ps){
  const mods=ps.map(x=>x-1), chars=valid([[]],0,mods), logs=ps.map(logtable);
  function char(k,x,which=ps.map(()=>true)){
    let a=[1,0];
    for(let j=0;j<k.length;j++)if(which[j]){
      const rr=mod(x,ps[j]);if(rr===0)return [0,0];
      a=mul(a,e(k[j]*logs[j].get(rr)/mods[j]));
    }
    return a;
  }
  const diff=(k,l)=>k.map((x,i)=>mod(x-l[i],mods[i]));
  const neg=k=>diff(k.map(()=>0),k);
  return {chars,char,diff,neg};
}
const y=3,T=128,U=10;
const boxes=new Map();
for(const p of [2,3]){
  const A=seq(Math.ceil(y*U)+1).filter(u=>u>=U&&pf(u)===p&&u/p<U);
  const D=seq(Math.ceil(2*T/U)+1).filter(v=>v>=T/(4*y*U)&&v>0&&
     pf(v)<=y&&sf(v)>=p);
  const roots=[];for(const u of A)for(const v of D)roots.push(u*v);
  boxes.set(p,{A,D,roots});
}
const full=[...boxes.values()].flatMap(x=>x.roots);
assert.equal(new Set(full).size,full.length);
let exactDyadic=0,ties=0;
for(let X=2*T;X<2*T+2;X++){
  const fromEven=seq(X+1).filter(n=>n>X/2&&n%2===0&&pf(n)<=y).map(n=>n/2);
  assert.deepEqual(full.filter(n=>n>T/2&&n<=T).sort((a,b)=>a-b),fromEven);
  exactDyadic+=fromEven.length;
}
for(const [p,{A,D}] of boxes)for(const u of A)for(const v of D)if(sf(v)===p) ties++;
assert.ok(ties>0);

let modes=0,fullJacobi=0,smallModeChecks=0,expansions=0;
for(const ps of [[5],[11],[5,7],[5,11],[5,7,11]]){
  const q=prod(ps),P=prod(ps.map(p=>p-1));
  const {chars,char,diff,neg}=setup(ps),units=seq(q).filter(a=>gcd(a,q)===1);
  assert.equal(P,units.length);
  for(const {A,D,roots} of boxes.values()){
    const R=new Map();
    for(const n of roots)for(const m of roots)R.set(n+m,(R.get(n+m)||0)+1);
    const Z=k=>mul(sumC(A.map(u=>char(k,u))),sumC(D.map(v=>char(k,v))));
    for(const k of chars)closeC(Z(k),sumC(roots.map(n=>char(k,n))));
    const K2=new Map(units.map(a=>{const f=sumC(roots.map(n=>e(a*n/q)));return [a,mul(f,f)];}));
    let spectral=0;
    for(const k of chars){
      const mask=k.map(x=>x!==0),r=prod(ps.filter((p,i)=>mask[i]));
      const d=q/r,Pr=prod(ps.filter((p,i)=>mask[i]).map(p=>p-1)),Pd=P/Pr;
      const V=sumC([...R].map(([s,w])=>sc(w*ram(d,s)/Pd,char(k,s,mask))));
      const expected=r/(Pr*Pr)*abs2(V);
      const empirical=sc(1/P,sumC(units.map(a=>mul(K2.get(a),bar(char(k,a))))));
      close(abs2(empirical),expected,1e-6);spectral+=expected;modes++;
      if(r<=q/5)smallModeChecks++;
      if(r===q&&q<=55){
        const zz=chars.map(lambda=>{
          const mu=diff(k,lambda);
          const J=sumC(seq(q).map(t=>mul(char(neg(lambda),t),char(neg(mu),1-t))));
          assert.ok(abs2(J)<=q+1e-8);
          return mul(J,mul(Z(lambda),Z(mu)));
        });
        closeC(sc(1/P,sumC(zz)),V,1e-6);fullJacobi++;
        let dd=0;
        for(let j=0;j<chars.length;j++){
          const m=diff(k,chars[j]),i=chars.findIndex(v=>v.join()==m.join());
          dd+=abs2(zz[j]);if(i!==j)dd+=mul(zz[j],bar(zz[i]))[0];
        }
        const Cp=roots.reduce((s,n)=>s+roots.filter(m=>mod(n-m,q)===0).length,0);
        assert.ok(dd<=2*q*(P*Cp)**2+1e-6);
        expansions++;
      }
    }
    close(spectral,units.reduce((s,a)=>s+abs2(K2.get(a)),0)/P,1e-6);
  }
}
// Direct angular centering for a genuine product block at small Mellin twists.
const roots=boxes.get(2).roots,Q=11,B=3;
let angular=0;
for(const s of [0,0.11,1.12]){
  const coeff=new Map;
  for(const n of roots)for(const m of roots){
    const k=n+m,z=e(s*Math.log(n*m)/(2*Math.PI));
    coeff.set(k,add(coeff.get(k)||[0,0],z));
  }
  const Hs=new Map;
  for(const [k,c] of coeff)for(const [l,d] of coeff)
    Hs.set(k-l,add(Hs.get(k-l)||[0,0],mul(c,bar(d))));
  let centers=0,centerFourier=0,arc=0,error=0;
  for(let q=Q;q<2*Q;q++){
    const units=seq(q).filter(a=>gcd(a,q)===1);
    centers+=4*B/(q*T)*units.reduce((r,a)=>{
      const f=sumC(roots.map(n=>e(a*n/q+s*Math.log(n)/(2*Math.PI))));
      return r+abs2(f)**2;
    },0);
    for(const [j,c] of Hs){
      const a=B/(q*T)*ram(q,j)*c[0],v=j*B/(q*T);
      centerFourier+=4*a;arc+=a*phihat(v);error+=60*Math.abs(a)*v*v;
    }
  }
  close(centers,centerFourier,1e-7);
  assert.ok(Math.abs(arc-centers)<=error+1e-8);angular++;
}
assert.ok(fullJacobi>0&&smallModeChecks>0&&angular>0);
console.log({exactDyadic,ties,modes,fullJacobi,smallModeChecks,expansions,angular});


let diffModes=0,properModes=0,oddShifts=0,evenIdentities=0,ratioChecks=0;
for(const ps of [[5],[11],[5,7],[5,11]]){
  const q=prod(ps),P=prod(ps.map(p=>p-1)),units=seq(q).filter(a=>gcd(a,q)===1);
  const {chars,char,diff,neg}=setup(ps);
  const sign=k=>Math.round(char(k,-1)[0]);
  const one=chars[0];
  const inv=new Map(units.map(r=>[r,units.find(s=>r*s%q===1)]));
  for(const {A,D,roots} of boxes.values()){
    const Rminus=new Map();
    for(const n of roots)for(const m of roots)
      Rminus.set(n-m,(Rminus.get(n-m)||0)+1);
    const Z=k=>mul(sumC(A.map(u=>char(k,u))),sumC(D.map(v=>char(k,v))));
    const Td=k=>sumC([...Rminus].map(([s,w])=>sc(w,char(k,s))));
    const Ts=k=>sumC(roots.flatMap(n=>roots.map(m=>char(k,n+m))));
    const Kabs2=new Map(units.map(a=>[a,abs2(sumC(roots.map(n=>e(a*n/q))))]));
    for(const k of chars){
      const mask=k.map(x=>x!==0),r=prod(ps.filter((p,i)=>mask[i]));
      const d=q/r,Pr=prod(ps.filter((p,i)=>mask[i]).map(p=>p-1)),Pd=P/Pr;
      const V=sumC([...Rminus].map(([s,w])=>sc(w*ram(d,s)/Pd,char(k,s,mask))));
      const expected=r/(Pr*Pr)*abs2(V);
      const empirical=sc(1/P,sumC(units.map(a=>sc(Kabs2.get(a),bar(char(k,a))))));
      close(abs2(empirical),expected,1e-7);
      if(sign(k)===-1)close(expected,0,1e-7);
      if(r<q)properModes++;
      diffModes++;

      const zz=chars.map(l=>{
        const m=diff(k,l);
        const J=sumC(seq(q).map(t=>mul(char(neg(l),t),char(neg(m),1-t))));
        return mul(J,mul(Z(l),Z(m)));
      });
      const plus=sumC(zz),minus=sumC(zz.map((z,i)=>sc(sign(chars[i]),z)));
      closeC(sc(1/P,plus),Ts(k),1e-7);closeC(sc(1/P,minus),Td(k),1e-7);
      let odd=0;
      for(let i=0;i<chars.length;i++)for(let j=0;j<chars.length;j++)
        if(sign(chars[i])!==sign(chars[j]))odd+=mul(zz[i],bar(zz[j]))[0];
      close(odd,(abs2(plus)-abs2(minus))/2,1e-4);oddShifts++;

      if(r===q&&sign(k)===1){
        const ratio=set=>{
          const m=new Map();
          for(const x of set)for(const z of set){
            const t=mod(z*inv.get(mod(x,q)),q);
            m.set(t,add(m.get(t)||[0,0],char(k,x)));
          }
          return m;
        };
        const aa=ratio(A),dd=ratio(D);
        const value=sumC([...aa].flatMap(([u,a])=>[...dd].map(([v,b])=>
          mul(mul(a,b),char(k,1-u*v)))));
        closeC(value,Td(k),1e-7);
        const norm=(C)=>C.reduce((z,u)=>z+C.reduce((r,v)=>r+
            C.reduce((s,w)=>s+C.filter(x=>mod(u*v-w*x,q)===0).length,0),0),0);
        assert.ok(abs2(value)<=q*norm(A)*norm(D)+1e-7);
        ratioChecks++;
      }
    }
    const d=new Map();for(const [k,v] of Rminus)d.set(mod(k,q),(d.get(mod(k,q))||0)+v);
    const centered=chars.filter(k=>sign(k)===1).reduce((w,k)=>w+abs2(Td(k)),0);
    close(centered,P*units.reduce((s,u)=>s+(d.get(u)||0)**2,0),1e-7);
    if(ps.length===1){
      const cp=d.get(0)||0,N=roots.length;
      const direct=units.reduce((s,a)=>s+Kabs2.get(a)**2,0)/P;
      close(direct,((q*cp-N*N)/P)**2+q/(P*P)*(centered-abs2(Td(one))),1e-7);
    }
    evenIdentities++;
  }
}
assert.ok(properModes&&oddShifts&&ratioChecks);
console.log({diffModes,properModes,oddShifts,evenIdentities,ratioChecks});


const sum=a=>a.reduce((x,y)=>x+y,0);
let localPairs=0,projectionReads=0,matchingMasks=0,gramChecks=0,conditionalModes=0;
for(const p of [5,7,11]){
  const us=seq(p).filter(a=>a!==0);
  for(const kind of [1,2,3]){
    const left=new Map(),right=new Map(),F=kind&1?us:[1],G=kind&2?us:[1];
    for(const a of us)for(const b of F)for(const c of G){
      const h=[mod(a*b*c,p),a].join();
      const k=[mod(a*b,p),mod(a*c,p)].join();
      left.set(h,(left.get(h)||0)+1);right.set(k,(right.get(k)||0)+1);
    }
    assert.equal(left.size,(p-1)**2);assert.equal(right.size,(p-1)**2);
    assert.equal(new Set(left.values()).size,1);assert.equal(new Set(right.values()).size,1);
    localPairs++;
  }
}
for(const ps of [[5],[5,7],[5,11]]){
  const m=prod(ps),P=prod(ps.map(p=>p-1)),us=seq(m).filter(a=>gcd(a,m)===1);
  const {chars,char,neg,diff}=setup(ps);
  const ds=seq(m+1).filter(d=>d>0&&m%d===0);
  for(const w of [1,3])for(const {roots} of boxes.values()){
    assert.ok(gcd(w,m)===1);
    const K=new Map(us.map(a=>[a,sumC(roots.map(n=>e(a*n/m+n/w)))]));
    const ft=k=>sc(1/P,sumC(us.map(a=>mul(K.get(a),bar(char(k,a))))));
    const coeff=new Map(chars.map(k=>[k.join(),ft(k)]));
    const prim=chars.filter(k=>k.every(h=>h!==0));
    const Kp=new Map(us.map(a=>[a,sumC(prim.map(k=>mul(coeff.get(k.join()),char(k,a))))]));
    for(const a of us){
      let xi=[0,0];
      for(const h of ds){
        const c=m/h, usH=us.filter(b=>mod(b-1,c)===0);
        const mo=ps.filter(p=>h%p===0).length%2===0?1:-1;
        const left=sc(1/usH.length,sumC(usH.map(b=>K.get(mod(a*b,m)))));
        const invH=c===1?0:seq(c).find(j=>mod(j*h,c)===1);
        const right=sc(mo/usH.length,sumC(roots.map(n=>e(a*invH*n/c+n/w))));
        closeC(left,right,1e-8);projectionReads++;
        xi=add(xi,sc(mo,left));
      }
      closeC(xi,Kp.get(a),1e-8);
    }
    const mixed=(Kcur,modul,d)=>{
      const c=modul/d,u=seq(modul).filter(a=>gcd(a,modul)===1);
      const outer=new Map;
      for(const a of u){
        const key=mod(a,c),hist=outer.get(key)||[];
        hist.push(abs2(Kcur.get(a)));outer.set(key,hist);
      }
      return sum([...outer.values()].map(v=>(sum(v)/v.length)**2))/outer.size;
    };
    const weights=new Map(),sumChars=(a,b)=>a.map((v,i)=>mod(v+b[i],ps[i]-1));
    for(const la of prim)for(const mu of prim){
      const chi=sumChars(la,mu);if(chi.some(j=>j===0))continue;
      const id=chi.join(), row=weights.get(id)||[];
      row.push({la,mu,f:mul(coeff.get(la.join()),bar(coeff.get(neg(mu).join())))});
      weights.set(id,row);
    }
    let union=[0,0],byMasks=[0,0];
    for(const row of weights.values())for(const i of row)for(const j of row){
      if(ps.some((p,k)=>i.la[k]===j.la[k]||i.la[k]===j.mu[k]))
        union=add(union,mul(i.f,bar(j.f)));
    }
    for(const pattern of valid([[]],0,ps.map(()=>4)).slice(1)){
      const d=prod(ps.filter((p,i)=>pattern[i]!==0));
      let term=[0,0];
      for(const row of weights.values())for(const i of row)for(const j of row){
        if(pattern.some((v,k)=>(v&1)&&i.la[k]!==j.la[k]||
                               (v&2)&&i.la[k]!==j.mu[k]))continue;
        term=add(term,mul(i.f,bar(j.f)));
      }
      const s=pattern.filter(v=>v!==0).length+pattern.filter(v=>v===3).length+1;
      byMasks=add(byMasks,sc(s%2===0?1:-1,term));
      assert.ok(Math.sqrt(abs2(term))<=mixed(Kp,m,d)+1e-7);matchingMasks++;
    }
    closeC(union,byMasks,1e-7);
    for(const d of ds){
      const c=m/d, divs=ds.filter(e0=>c%e0===0);
      const mixedUpper=(sum(divs.map(e0=>1/e0)))**3*
        sum(divs.map(e0=>{
          const r=m/e0, ur=seq(r).filter(a=>gcd(a,r)===1);
          const ephi=us.filter(b=>mod(b-1,r)===0).length;
          const Kr=new Map(ur.map(a=>[a,sumC(roots.map(n=>e(a*n/r+n/w)))]));
          return e0**3/ephi**4*mixed(Kr,r,d);
        }));
      assert.ok(mixed(Kp,m,d)<=mixedUpper+1e-7);
      let literal=0;
      for(const x of roots)for(const y of roots)for(const z of roots)for(const w0 of roots)
        if(mod(x+y-z-w0,m)===0&&mod(x-z,d)===0)literal++;
      const phiD=seq(d).filter(a=>gcd(a,d)===1).length,phiC=P/phiD;
      assert.ok(mixed(K,m,d)<=(c/phiC)*(d/phiD)**2*literal+1e-7);gramChecks++;
    }
    for(const k of chars){
      const mask=k.map(j=>j!==0),r=prod(ps.filter((p,i)=>mask[i]));
      const d=m/r,Pr=prod(ps.filter((p,i)=>mask[i]).map(p=>p-1)),Pd=P/Pr;
      const V=sumC(roots.flatMap(x=>roots.map(z=>sc(ram(d,x-z)/Pd,
                      mul(e((x-z)/w),char(k,x-z,mask))))));
      const empirical=sc(1/P,sumC(us.map(a=>sc(abs2(K.get(a)),bar(char(k,a))))));
      close(abs2(empirical),r/Pr**2*abs2(V),1e-7);conditionalModes++;
    }
  }
}
assert.ok(projectionReads>0&&matchingMasks>0&&gramChecks>0);
console.log({localPairs,projectionReads,matchingMasks,gramChecks,conditionalModes});

