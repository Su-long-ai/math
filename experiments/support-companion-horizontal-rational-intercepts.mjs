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
