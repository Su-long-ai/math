import assert from 'node:assert/strict';
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
const sum=x=>x.reduce((s,v)=>s+v,0n);
const sq=x=>x*x;
const cube=x=>x*x*x;
const f=(x,k)=>cube(x)+k*x;
const mod=(x,m)=>((x%m)+m)%m;
const mset=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const box=(x,[[i,j],[k,l]])=>{
  const r=x[i]+x[j],s=x[k]+x[l],X=x[i]-x[j],Y=x[k]-x[l];
  return {r,s,X,Y,K:r*sq(X)+s*sq(Y)};
};
function factor(a) {
  a=abs(a);
  const out=[];
  for(let p=2n;p*p<=a;p++) {
    if(a%p!==0n) continue;
    let power=1n;
    while(a%p===0n) {a/=p;power*=p;}
    out.push([p,power]);
  }
  if(a>1n) out.push([a,a]);
  return out;
}
function live(x,p) {
  for(let i=0;i<4;i++) for(let j=i+1;j<4;j++) {
    if((x[i]+x[j])%p===0n || (x[i]-x[j])%p===0n) return false;
  }
  return true;
}
function diagCase(k,U,V,h,t) {
  const xp=[U*t+sq(V)*h,V*t-sq(U)*h,U*t-sq(V)*h,V*t+sq(U)*h];
  const signed=[xp[0],xp[1],-xp[2],-xp[3]],u=[U,V,-U,-V];
  assert.equal(sum(signed.map((x,i)=>f(x+u[i],k))),sum(signed.map(x=>f(x,k))));
  const zz=box(signed,mset[1]); assert.equal(zz.K,0n);
  assert.equal(4n*sum(signed.map(x=>f(x,k))),cube(zz.r)+cube(zz.s)+4n*k*(zz.r+zz.s));
}
for(const k of [0n,-666n,17n]) for(let i=7n;i<20n;i++) diagCase(k,1n,2n,i,60n+i);
const rep=[];
function verify(x,u,k,label) {
  const b=sum(x),sig=sum(u),c=sum(x.map(t=>f(t,k)));
  assert.notEqual(sig,0n);
  assert.equal(u.reduce(gcd),1n);
  assert.equal(sum(u.map(cube)),0n);
  assert.equal(sum(u.map((v,i)=>sq(v)*x[i])),0n);
  assert.equal(3n*sum(u.map((v,i)=>v*sq(x[i])))+k*sig,0n);
  assert.notEqual(c,0n);
  const R=abs(sig)/gcd(sig,b);
  const z=x.map((xi,i)=>(R*sig*xi-R*b*u[i])/sig);
  assert(z.every((zi,i)=>zi*sig===R*sig*x[i]-R*b*u[i]));
  assert.equal(gcd(z.reduce(gcd),R),1n);
  assert.equal(sum(z),0n);
  assert.equal(sum(z.map(cube)),cube(R)*c);
  assert.equal(-3n*(z[0]+z[1])*(z[0]+z[2])*(z[1]+z[2]),cube(R)*c);
  for(const [num,den] of [[1n,17n],[4n,33n],[-3n,11n]]) {
    const w=x.map((xi,i)=>den*xi+num*u[i]);
    assert.equal(sum(w.map(xi=>cube(xi)+k*sq(den)*xi)),cube(den)*c);
  }
  const rows=mset.map(m=>box(x,m));
  const G=rows.reduce((m,q)=>m*q.r*q.s*q.K,1n);
  assert.notEqual(G,0n);
  assert.equal(3n*cube(G)%sig,0n);
  const hits=[];
  for(const [p,power] of factor(R)) {
    if(p<=3n || !live(x,p)) continue;
    const kp=rows.filter(q=>q.K%p===0n);
    if (b%p===0n) assert.equal(c%p,0n);
    else {
      assert.equal(kp.length,1);
      assert.equal(kp[0].K%power,0n);
      hits.push([String(p),String(power)]);
      for(const q of rows) assert.equal(3n*q.K,4n*c-cube(b)-4n*k*b+3n*b*q.r*q.s);
    }
  }
  rep.push({label,x:x.map(String),u:u.map(String),k:String(k),c:String(c),R:String(R),hits});
  return {R,hits};
}
const base=verify([1n,21n,-25n,-10n],[1n,12n,-9n,-10n],-666n,'old nonpure fixture');
assert.equal(base.R,6n);
const N=300, seen=new Map(), best={power:0n,result:null}, powers=[];
for(let a=1;a<=N;a++) for(let b=a+1;b<=N;b++) {
  const tot=a*a*a+b*b*b;
  if (seen.has(tot)) {
    const [c,d]=seen.get(tot);
    const v=[BigInt(a),BigInt(b),-BigInt(c),-BigInt(d)];
    const g=v.reduce(gcd),u=v.map(q=>q/g),sig=sum(u);
    if (sig===0n) continue;
    const fs=factor(sig).filter(([p])=>p>=11n&&u.every(x=>x%p!==0n));
    for(const [p,power] of fs) if(power>best.power) powers.push({u,sig,p,power});
  } else seen.set(tot,[a,b]);
}
powers.sort((a,b)=>a.power>b.power ? -1 : a.power<b.power ? 1 : 0);
let tries=0;
for(const {u,sig,p,power} of powers) {
  if(best.power!==0n) break;
  for(let a=1n;a<=120n && best.power===0n;a++) for(let b=1n;b<=120n && best.power===0n;b++) {
    tries++;
    const x0=[0n,sq(u[3])*a,sq(u[3])*b,-sq(u[1])*a-sq(u[2])*b];
    const q=sum(u.map((v,i)=>v*sq(x0[i])));
    if(3n*q%sig!==0n || q===0n || sum(x0)%p===0n) continue;
    const k=-3n*q/sig;
    for(let t=p;t<2n*p;t++) {
      const x=x0.map((v,i)=>v+(10n**12n+t)*u[i]);
      const raw=[x[0],x[1],-x[2],-x[3]];
      const c=sum(x.map(z=>f(z,k)));
      if(raw.some(z=>z<=0n) || new Set(raw).size!==4 || c===0n || !live(x,p) || mset.some(m=>box(x,m).K===0n)) continue;
      const out=verify(x,u,k,'genuine signed-injective prime-depth fixture'); 
      assert(out.hits.some(([q,P])=>q===String(p) && P===String(power)));
      best.power=power;
      break;
    }
  }
}
assert(best.power>1n,'Find a genuine signed-injective ordinary-prime example');
console.log(JSON.stringify({fixtureCount:rep.length,diagCases:39,tries,depthBest:String(best.power),rep},null,2));

const pNative=23n;
const apr=[...Array(11)].map((_,j)=>BigInt(j+1));
const native=[];
for(const k of [0n,2n,-3n,17n,-8n]) {
  const rec={k:String(k),vertices:0,badMatchings:0,unitConicChecks:0,maxDecoder:0};
  const decode = new Map();
  for(const a of apr) for(const b of apr) for(const c of apr) for(const d of apr) {
    const raw=[a,b,c,d];
    if(new Set(raw).size!==4) continue;
    const sx=[a,b,-c,-d],score=sum(sx.map(x=>f(x,k)));
    if(score===0n || score%pNative!==0n) continue;
    rec.vertices++;
    const rows=mset.map(m=>box(sx,m));
    for(let j=0;j<3;j++) {
      const Q=rows[j];
      if(Q.K%pNative!==0n) continue;
      assert.notEqual((Q.r+Q.s)%pNative,0n);
      assert.equal((sq(Q.r)-Q.r*Q.s+sq(Q.s)+4n*k)%pNative,0n);
      const [i1,i2]=mset[j][0],key=[j,sx[i1],sx[i2]].join('/');
      const count=(decode.get(key)||0)+1; decode.set(key,count); assert(count<=4);
      rec.maxDecoder=Math.max(rec.maxDecoder,count); rec.badMatchings++;
    }
    if(rows.some(q=>q.K%pNative===0n)) continue;
    const {r,s,X,Y,K}=rows[1]; // (a,-c),(b,-d) in signed chart
    for(let j=1n;j<=3n;j++) {
      const t=pNative**j,D=1n-2n*r*X*t+r*K*sq(t);
      const Ua=-s*sq(Y)*t,Va=Y*(r*X*t-r*K*sq(t));
      const quad=r*sq(Ua)+s*sq(Va);
      assert.equal((r*X*Ua+s*Y*Va)*D+quad,0n);
      assert.equal(quad%sq(t),0n);
      assert.notEqual((quad/sq(t))%pNative,0n);
      assert.equal(mod(quad/sq(t)-r*s*sq(Y)*K,pNative),0n);
      const ds=[Ua,Va,-Ua,-Va];
      const nx=sx.map((q,i)=>D*q+ds[i]);
      assert.equal(sum(nx.map(q=>cube(q)+k*sq(D)*q)),cube(D)*score);
      rec.unitConicChecks++;
    }
  }
  if(k===0n) assert.equal(rec.badMatchings,0);
  native.push(rec);
}
assert(native.some(r=>r.badMatchings>0));
assert(native.every(r=>r.unitConicChecks>0));
console.log(JSON.stringify({nativePrime:String(pNative),native},null,2));

const inv=(a,m)=>{
  let R=m,r=mod(a,m),X=0n,x=1n;
  while(r!==0n){const q=R/r;[R,r]=[r,R-q*r];[X,x]=[x,X-q*x];}
  assert.equal(R,1n); return mod(X,m);
};
const hensel=[];
for(const k of [0n,2n,-3n,17n,-8n]) {
  const rec={k:String(k),unit:0,zero:0,maxDerivativeDecoder:0,completeDigitBijections:0,exactDigitValues:0};
  const seen=new Map(); let chosen=0;
  for(const A of apr) for(const a of apr) for(const B of apr) for(const b of apr) {
    if(new Set([A,a,B,b]).size!==4) continue;
    const C=f(A,k)-f(a,k);
    if(C%pNative===0n) continue;
    const cg=C+f(B,k)-f(b,k);
    if(cg===0n||cg%pNative!==0n) continue;
    const r=A-a,s=B-b,X=A+a,Y=B+b,K=r*sq(X)+s*sq(Y);
    const J=r*X*(3n*sq(b)+k)-s*Y*(3n*sq(a)+k);
    if(J%pNative===0n) {
      rec.zero++;
      const head=[A,a].join('/');
      const count=(seen.get(head)||0)+1;seen.set(head,count);
      assert(count<=6);
      rec.maxDerivativeDecoder=Math.max(rec.maxDerivativeDecoder,count);
      continue;
    }
    rec.unit++;
    if(chosen++>=4 || K===0n) continue;
    const L0=f(a,k)+f(b,k);
    for(const e of [1n,2n]) for(const depth of [1n,2n]) {
      const pe=pNative**e,mm=pNative**depth;
      const seenDigit=new Set();
      for(let v=0n;v<mm;v++) {
        const t=pe*v,D=1n-2n*r*X*t+r*K*sq(t);
        const Ua=-s*sq(Y)*t,Va=Y*(r*X*t-r*K*sq(t));
        const a1=D*a+Ua,b1=D*b+Va;
        const num=cube(a1)+cube(b1)+k*sq(D)*(a1+b1)-cube(D)*L0;
        assert.equal(num%pe,0n);
        const w=mod((num/pe)*inv(cube(D),mm),mm);
        assert.equal(w%pNative,mod(Y*J*v,pNative));
        assert(!seenDigit.has(w));
        seenDigit.add(w);
      }
      assert.equal(seenDigit.size,Number(mm));
      rec.completeDigitBijections++;rec.exactDigitValues+=seenDigit.size;
    }
  }
  assert(rec.unit>0 && rec.completeDigitBijections>0);
  hensel.push(rec);
}
assert(hensel.some(x=>x.zero>0));
console.log(JSON.stringify({hensel},null,2));
