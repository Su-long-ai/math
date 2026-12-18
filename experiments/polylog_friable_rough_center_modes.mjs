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

