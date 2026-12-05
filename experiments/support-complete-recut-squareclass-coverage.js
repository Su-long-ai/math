'use strict';
const f=x=>x*x*x;
const Q=(x,y)=>x*x+x*y+y*y;
const level=a=>f(a[0])-f(a[1])-f(a[2])+f(a[3]);
function cof([x,y,u,v]) {return [(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)];}
function faces(A) {
  const ans=[];
  for (let a=0;a<3;++a) for(let b=a+1;b<3;++b) for(let h=0;h<2;h++) {
    let c=3-a-b, z=h<<c, roots=[z,z+(1<<a),z+(1<<b),z+(1<<a)+(1<<b)].map(i=>A[i]);
    ans.push({a,b,h,roots,nd:cof(roots)});
  }
  return ans;
}
function ports(A) {
  const ans=[];
  for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)
    for(const eps of [-1,1]) ans.push(A[i]+eps*A[j],f(A[i])+eps*f(A[j]));
  return ans;
}
function factors(x) {
  x=Math.abs(x); let ans=[];
  for(let q=2;q*q<=x;q+=(q===2?1:2)) if(x%q===0) {let v=0;while(x%q===0){v++;x/=q;}ans.push([q,v]);}
  if(x>1)ans.push([x,1]);return ans;
}
const live=(ports, p)=>ports.every(w=>w%p);
function witness(A) {
  if(new Set(A).size<8 || level(A.slice(0,4))!==level(A.slice(4)))return;
  const fs=faces(A), vals=ports(A);
  if(fs.some(F=>F.nd.includes(0)))return;
  const p=factors(level(A.slice(0,4))).find(([p])=>p>23 && live(vals,p) && fs.every(F=>live(F.nd,p)))?.[0];
  if(!p)return;
  const witnesses=[];
  for(let a=0;a<2;a++){
    let found;
    for(let i=0;i<fs.length;i++) {let F=fs[i];if(F.a!==a||F.b!==2)continue;
      for(let z=0;z<2;z++){
        const s=factors(F.nd[z]).find(([s,v])=>s>23&&v%2&&live(vals,s)&&F.nd[1-z]%s&&fs.every((X,j)=>j===i||live(X.nd,s)));
        if(s){found={i,z,...F,s:s[0],valuation:s[1]};break;}
      }
      if(found)break;
    }
    if(!found)return;witnesses.push(found);
  }
  return {p,witnesses, t:level(A.slice(0,4)),A};
}

// Actual cubic octet, actual first native prime, and two independent
// primitive valuation witnesses on intershore faces.
const A=[12,127,34,79,230,86,243,107];
const W=witness(A);
const assert=(ok,label)=>{if(!ok)throw new Error(label);};
assert(W&&W.t===-1592920&&W.p===5689,"same exact nonzero level and original unit prime");
assert(W.witnesses.map(w=>w.s).join(",")==="3259,29129","distinct exact nuisance valuations");
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
function rat(a,b){
  assert(b!==0n,"live ratio");
  const c=gcd(a,b); return b<0n?[-a/c,-b/c]:[a/c,b/c];
}
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const div=([a,b],[c,d])=>rat(a*d,b*c);
function face(a,b,c,h){
  const z=h<<c;
  const R=[z,z+(1<<a),z+(1<<b),z+(1<<a)+(1<<b)].map(i=>A[i]);
  const [N,D]=cof(R), U=f(R[2])-f(R[0]);return rat(BigInt(U)*BigInt(N),BigInt(D));
}
const V=[];
for(let a=0;a<3;a++){
  const b=(a+1)%3,c=(a+2)%3;
  V.push(div(mul(face(a,c,b,0),face(a,c,b,1)),mul(face(a,b,c,0),face(a,b,c,1))));
}
function vp(x,s){s=BigInt(s);x=abs(x);let v=0;while(x%s===0n){++v;x/=s;}return v;}
const signatures=W.witnesses.map(({s})=>V.map(([u,v])=>vp(u,s)-vp(v,s)));
assert(signatures.map(row=>row.map(v=>(v&1)).join("")).join(";")==="101;011","cross-face odd valuation incidence");
for(let m=0;m<8;m++) {
 const even=signatures.every(row=>row.reduce((e,v,i)=>e+v*((m>>i)&1),0)%2===0);
 assert(even===(m===0||m===7),"binary cycle-space coverage "+m);
}
let six=1n;
for(let bit=0;bit<3;bit++) for(let c=0;c<3;c++) if(c!==bit)
   six*=BigInt(f(A[(1<<bit)+(1<<c)])-f(A[1<<bit]));
const [num,den]=div(V.reduce(mul,[1n,1n]),[six,1n]);
function sqrt(n){
  assert(n>=0n,"signed rational square");
  if(n<=1n)return n;let u=n,v=(u+1n)/2n;
  while(v<u){u=v;v=(u+n/u)/2n;}return u;
}
assert(sqrt(num)**2n===num&&sqrt(den)**2n===den,"three complete true words yield six score edges modulo exact squares");
console.log(JSON.stringify({A,t:W.t,oldPrime:W.p,probes:W.witnesses.map(w=>w.s),signatures,rawScorePorts:ports(A).length},null,2));

// A different genuine experiment: same complete source, t and old
// native data, but fresh actual odd valuations of two literal labels.
{
  const pf=x=>x**3n+x, pQ=(x,y)=>x*x+x*y+y*y+1n;
  const E=[17n,25n,33n,38n], F=m=>{m=BigInt(m);return [m+16n,m-16n,4n*m+1n,4n*m-1n];}, C=m=>[...E,...F(m)];
  const level=row=>[1n,-1n,-1n,1n].reduce((s,e,i)=>s+e*pf(row[i]),0n);
  const pp=137n,qq=139n,T=8220n;
  const mod=(a,q)=>(a%q+q)%q;
  const rootChart=(x,y,u,v)=>[pf(u)-pf(x),(x-y)*pQ(u,v)-(u-v)*pQ(x,y),(u-x)*pQ(v,y)-(v-y)*pQ(u,x)];
  const face=(A,a,b,c,h)=>{
    const z=h<<c;
    return rootChart(...[z,z+(1<<a),z+(1<<b),z+(1<<a)+(1<<b)].map(i=>A[i]));
  };
  const vals=(A)=>{
    const out=[];
    for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(const e of [1n,-1n])out.push(A[i]+e*A[j],pf(A[i])+e*pf(A[j]));
    for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(let h=0;h<2;h++)out.push(...face(A,a,b,3-a-b,h),...face(A,b,a,3-a-b,h));
    return out;
  };
  const word=(m)=>{
    const A=C(m), P=(a,b,c,h)=>{const [u,n,d]=face(A,a,b,c,h);return rat(u*n,d);};
    return div(mul(P(0,2,1,0),P(0,2,1,1)),mul(P(0,1,2,0),P(0,1,2,1)));
  };
  const hexEdges=m=>{
    const A=C(m), z=[];
    for(let b=0;b<3;b++)for(let c=0;c<3;c++)if(b!==c)z.push(pf(A[(1<<b)+(1<<c)])-pf(A[1<<b]));
    return z;
  };
  const hex=m=>hexEdges(m).reduce((z,e)=>z*e,1n);
  const old=vals(C(31));
  const otherCut=m=>{const [a,b,c,d]=F(m);return [[E[0],E[1],a,b],[E[2],E[3],c,d]];};
  const upper=E=>pf(E[0])-pf(E[1]);
  const g=E=>[E[0]-E[1],E[2]-E[3]];
  const cutLive=(E,F,p)=>g(E).concat(g(F),g(E)[0]-g(F)[0],g(E)[1]-g(F)[1],upper(E)-upper(F)).every(x=>x%p!==0n);
  assert(old.every(a=>a%qq!==0n)&&T%qq!==0n,"full old second-prime unit chart");
  assert(otherCut(31).every(E=>level(E)===-111200n)&&-111200n%qq===0n&&-111200n%pp!==0n,"genuine crossed native q, only that old level");
  assert(cutLive(E,F(31),pp)&&cutLive(...otherCut(31),qq),"two literal nonzero mixed-chart directions");
  assert(old.every(a=>a%pp!==0n)&&T%pp===0n&&level(E)===T,"same true old p and t");
  assert([-8n-32n,-5n-2n,(pf(17n)-pf(25n))-(pf(47n)-pf(15n))].every(a=>a%pp!==0n),"live old gap and score differences");
  const gm=C(1);
  const ghostOther=[...face(gm,0,2,1,0).slice(1),...face(gm,0,2,1,1),...face(gm,0,1,2,0),...face(gm,0,1,2,1),868n];
  assert(ghostOther.every(Boolean)&&word(1)[0]===0n&&hex(1)!==0n,"first ghost has simple V-only zero");
  assert(word(41)[0]!==0n&&hexEdges(41).filter(x=>!x).length===1&&3*25*25+1===1876,"second ghost has hexagon-only zero");
  const [n37,d37]=word(41);
  const okPrime0=r=>ghostOther.every(a=>a%r)&&hex(1)%r!==0n;
  const okPrime1=r=>1876n%r!==0n&&n37%r!==0n&&d37%r!==0n&&hexEdges(41).filter(Boolean).every(v=>v%r!==0n);
  function pick(r,mstar,L){
    assert(r>L,"unit quotient");
    let u=1;while(u<=L&&mod(mstar+r*u-31,L)!==0)u++;
    assert(u<=L,"CRT parameter");
    return mstar+r*u;
  }
  let both=0;const good=[];
  for(let r=20011;r<20700;r++)if(factors(r).length===1&&factors(r)[0][0]===r&&okPrime0(BigInt(r))&&okPrime1(BigInt(r))){
    let a=pick(r,1,19043),b=pick(r,41,19043);
    for(const m of [a,b]){
      assert(level(F(m))===T&&C(m).every((v,i)=>mod(v-C(31)[i],pp)===0n),"same exact t and all old input residues");
      assert(vals(C(m)).every((v,i)=>mod(v-old[i],pp*qq)===0n),"same actual old tokens in both native primes");
      const [U,V]=otherCut(m);
      assert(level(U)===level(V)&&level(U)%qq===0n&&level(U)%pp!==0n&&cutLive(U,V,qq),"same actual crossed membership and live gate");
    }
    let [n,d]=word(a), [m,v]=word(b);
    assert(vp(n,r)-vp(d,r)===1&&vp(hex(a),r)===0,"fresh odd single-word prime");
    assert(vp(m,r)-vp(v,r)===0&&vp(hex(b),r)===1,"fresh odd score-palette triple prime");
    both++;good.push(r);
  }
  assert(both>40,"nonvacuous range of genuine fresh-prime checks");
  const [r1,r2]=good;
  let candidate=31;
  while(mod(candidate-1,r1))candidate+=19043;
  while(mod(candidate-41,r2))candidate+=19043*r1;
  let rounds=0;
  while(mod(candidate-1,r1*r1)===0||mod(candidate-41,r2*r2)===0){
    candidate+=19043*r1*r2;rounds++;
    assert(rounds<=2,"two independent second-digit avoidances");
  }
  const [cn,cd]=word(candidate), ch=hex(candidate);
  assert(vp(cn,r1)-vp(cd,r1)===1&&vp(ch,r1)===0&&vp(cn,r2)-vp(cd,r2)===0&&vp(ch,r2)===1,"two independent same-octet exact classes");
  console.log("same known E,t and both genuinely native primes: "+both+" fresh primes tested in both physical charts");
}
