'use strict';
const assert=require('node:assert/strict');
// Finite exact receipts only. The proof of the full all-recut H^5 lower
// is by geometric monodromy, finite-field Chebotarev and the circle method.

const mod=(z,p)=>(z%p+p)%p;
function pow(z,n,p){let r=1;for(z=mod(z,p);n>0;n=Math.floor(n/2),z=mod(z*z,p))if(n%2)r=mod(r*z,p);return r;}
function inv(z,p){assert(mod(z,p)!==0);return pow(z,p-2,p);}
function invMod(a,m){
  let x=1,y=0,b=m;a=mod(a,m);
  while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}
  assert.equal(a,1);return mod(x,m);
}
const F=(x,p)=>p<100000?mod(x.reduce((w,t)=>w+mod(t*t,p)*t,0),p):Number((x.reduce((w,t)=>w+BigInt(t)**3n,0n)%BigInt(p)+BigInt(p))%BigInt(p));
const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
const deg=a=>a.length-1;
function add(a,b,p){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0),p)));}
function scale(a,s,p){return trim(a.map(t=>mod(t*s,p)));}
function mul(a,b,p){
  if(!a.length||!b.length)return [];
  const z=Array(a.length+b.length-1).fill(0);
  for(let i=0;i<a.length;++i)for(let j=0;j<b.length;++j)z[i+j]=mod(z[i+j]+a[i]*b[j],p);
  return trim(z);
}
function rem(a,b,p){
  assert(b.length);a=a.slice();const i0=inv(b[b.length-1],p);
  while(a.length>=b.length){
    const k=a.length-b.length,v=mod(a[a.length-1]*i0,p);
    for(let j=0;j<b.length;++j)a[k+j]=mod(a[k+j]-v*b[j],p);
    trim(a);
  }
  return a;
}
function gcd(a,b,p){while(b.length)[a,b]=[b,rem(a,b,p)];return a;}
function powmod(a,n,b,p){
  let r=[1];for(;n;n=Math.floor(n/2),a=rem(mul(a,a,p),b,p))if(n%2)r=rem(mul(r,a,p),b,p);return r;
}
const timesC=(a,b,p)=>mul(mul(a,b,p),b,p);
function directions(r,p){
  const iv=inv(r[3]*r[3],p);
  const norm=v=>[...v,mod(-iv*v.reduce((w,t,i)=>w+r[i]*r[i]*t,0),p)];
  const normP=v=>[...v,scale(v.reduce((w,t,i)=>add(w,scale(t,r[i]*r[i],p),p),[]),-iv,p)];
  let o=null;
  for(let x=0;x<p&&!o;++x)for(let y=0;y<p;++y){
    const v=norm([x,y,1]);
    if(mod(v.reduce((w,t,i)=>w+r[i]*t*t,0),p)===0){o=v;break;}
  }
  assert(o,'no finite conic point');
  // D=(x,1,0) in the polar plane. The second root of Q on line OD is
  // q(D)*O-2*B_q(O,D)*D. This is the geometric P^1 parametrization.
  const D=normP([[0,1],[1],[]]);
  const q=D.reduce((u,v,i)=>add(u,scale(mul(v,v,p),r[i],p),p),[]);
  const pol=D.reduce((u,v,i)=>add(u,scale(v,r[i]*o[i],p),p),[]);
  const V=D.map((t,i)=>add(scale(q,o[i],p),scale(mul(pol,t,p),-2,p),p));
  const C=V.reduce((u,v)=>add(u,timesC(v,v,p),p),[]);
  const inf=6-deg(C);
  if(inf>1||!C.length)return null;
  const df=trim(C.slice(1).map((v,i)=>mod(v*(i+1),p)));
  if(gcd(C,df,p).length!==1)return null;
  const X=[0,1], fixed=[], degrees=[];
  let h=X;
  for(let k=1;k<=6;++k){
    h=powmod(h,p,C,p);
    fixed[k]=deg(gcd(C,add(h,scale(X,-1,p),p),p))+inf;
    let m=fixed[k];
    for(let j=1;j<k;++j)if(k%j===0)m-=j*(degrees[j]||0);
    assert(m>=0&&m%k===0);degrees[k]=m/k;
  }
  assert.equal(degrees.reduce((w,t,k)=>w+k*t,0),6);
  return degrees.flatMap((n,i)=>Array(n).fill(i)).sort((a,b)=>b-a);
}
function reflect(P,Q,m){
  // Recover the actual third point with unit affine Vieta denominator.
  assert.equal(F(P,m),F(Q,m));
  const d=Q.map((q,i)=>mod(q-P[i],m)), A=F(d,m);
  if(!A)return null;
  const B=mod(3*P.reduce((w,t,i)=>w+t*d[i]*d[i],0),m);
  // m is p or p^2 and the caller uses only unit denominators.
  let ia;try{ia=invMod(A,m);}catch{return null;}
  const t=mod(-1-B*ia,m);
  if(t===0||t===1)return null;
  const R=P.map((v,i)=>mod(v+t*d[i],m));
  assert.equal(F(R,m),F(P,m));
  return {R,t,A};
}
function pairFor(r,p){
  const scores=Array.from({length:p},(_,i)=>F([i],p)), roots=Array(p);
  for(let i=0;i<p;++i)roots[scores[i]]=i;
  const c=F(r,p);
  for(let a=1;a<p;++a)for(let b=1;b<p;++b)for(let d=1;d<p;++d){
    const e=roots[mod(c-scores[a]-scores[b]-scores[d],p)];
    if(!e)continue;
    const P=[a,b,d,e], hit=reflect(r,P,p);
    if(!hit||!hit.R.every(Boolean))continue;
    const Q=hit.R, back=reflect(P,Q,p);
    if(!back)continue;
    assert.deepEqual(back.R,r);
    return {P,Q};
  }
  return null;
}
function prime(p){for(let i=2;i*i<=p;++i)if(p%i===0)return false;return true;}
function frobeniusBox(want,forbid){
  for(let p=17;p<=101;++p)if(p%3===2&&prime(p)&&!forbid.has(p)) {
    const roots=Array(p);
    for(let i=0;i<p;++i)roots[F([i],p)]=i;
    for(let a=1;a<p;++a)for(let b=1;b<p;++b)for(let d=1;d<p;++d){
      const e=roots[mod(1-F([a,b,d],p),p)], r=[a,b,d,e];
      if(!e||new Set(r.map(x=>Math.min(x,p-x))).size!==4)continue;
      const type=directions(r,p);
      if(type?.join(',')!==want)continue;
      const pair=pairFor(r,p);if(!pair)continue;
      assert.equal(F(r,p),1);
      return {p,m:p,r,type,...pair};
    }
  }
  throw new Error('did not locate Frobenius box '+want);
}
function hardBox(forbid){
  for(let p=17;p<=101;++p)if(p%3===2&&prime(p)&&!forbid.has(p)){
    const roots=Array(p);for(let i=0;i<p;++i)roots[F([i],p)]=i;
    for(let t=1;t<p;++t){
      const val=[1,1,t,mod(-2-t,p)];
      if(!val.every(Boolean))continue;
      if(val.some((x,i)=>val.some((y,j)=>j>i&&mod(x+y,p)===0)))continue;
      const r=val.map(x=>roots[x]);
      if(pow(r.reduce((a,b)=>mod(a*b,p),1),(p-1)/2,p)!==p-1)continue;
      const pq=pairFor(r,p);if(!pq)continue;
      const m=p*p;
      function lift(A){
        const v=A.slice(), k=mod((p-F(A,m))/p,p);
        assert(Number.isInteger(k));
        v[3]+=p*mod(k*inv(3*v[3]*v[3],p),p);
        assert.equal(F(v,m),p);
        return v;
      }
      const R=lift(r), P=lift(pq.P), Q=reflect(R,P,m).R;
      assert.deepEqual(reflect(P,Q,m).R,R);
      assert.deepEqual(Q.map(x=>mod(x,p)),pq.Q);
      return {p,m,r,R,P,Q,level:p};
    }
  }
  throw new Error('did not locate hard ramification box');
}
function crt(rs,ms){
  let x=0,m=1;
  for(let i=0;i<rs.length;++i){
    x+=m*mod((rs[i]-x)*invMod(m,ms[i]),ms[i]);m*=ms[i];
  }
  return [x,m];
}
const five=frobeniusBox('5,1',new Set()), two=frobeniusBox('2,1,1,1,1',new Set([five.p]));
const hard=hardBox(new Set([five.p,two.p])), boxes=[five,two,hard], ms=boxes.map(a=>a.m);
const pp=Array.from({length:4},(_,j)=>crt(boxes.map(a=>a.P[j]),ms)[0]);
const qq=Array.from({length:4},(_,j)=>crt(boxes.map(a=>a.Q[j]),ms)[0]);
const mm=ms.reduce((a,b)=>a*b,1);
assert.equal(F(pp,mm),F(qq,mm));
assert([...pp,...qq].every(x=>boxes.every(a=>mod(x,a.p)!==0)));
for(const a of boxes){
  const back=reflect(pp.map(x=>mod(x,a.m)),qq.map(x=>mod(x,a.m)),a.m);
  assert.deepEqual(back.R,a.R||a.r);
  if(a.type)assert.deepEqual(directions(back.R,a.p),a.type);
}
console.log(JSON.stringify({five,two,hard,CRT:{P:pp,Q:qq,m:mm,level:F(pp,mm)}}));

// Independently find one genuinely integral proper secant, not just its
// compatible CRT residues, which carries the same three local certificates.
function simpleRealFixture(){
  const primes=[];
  for(let p=11;p<=151;++p)if(p%3===2&&prime(p))primes.push(p);
  const N=38, pairs=[];
  for(let a=1;a<=N;++a)for(let b=a+1;b<=N;++b)pairs.push([a,b]);
  const seen=new Map();
  const score=v=>v.reduce((s,x)=>s+x**3,0);
  function test(P,Q,c){
    if(new Set([...P,...Q].map(Math.abs)).size!==8)return null;
    const d=Q.map((x,j)=>x-P[j]), A=score(d);
    if(!A)return null;
    const B=3*P.reduce((s,x,j)=>s+x*d[j]**2,0), b0=-A-B;
    if(!b0||b0===A)return null;
    const U=P.map((x,i)=>BigInt(A)*BigInt(x)+BigInt(b0)*BigInt(d[i]));
    assert.equal(U.reduce((s,x)=>s+x**3n,0n),BigInt(c)*BigInt(A)**3n);
    const reduced=p=>{
      const ia=inv(A,p);
      return U.map(x=>mod(Number(x%BigInt(p))*ia,p));
    };
    let hard=null;
    for(const p of primes){
      if(c%p!==0||c%(p*p)===0||A%p===0)continue;
      const r=reduced(p);
      if(!r.every(Boolean))continue;
      const u=r.map(x=>F([x],p));
      if(u.some((x,i)=>u.some((y,j)=>i<j&&mod(x+y,p)===0)))continue;
      if(pow(r.reduce((w,x)=>mod(w*x,p),1),(p-1)/2,p)!==p-1)continue;
      hard={p,r};break;
    }
    if(!hard)return null;
    let five=null,two=null;
    for(const p of primes)if(c%p!==0&&A%p!==0){
      const r=reduced(p);
      if(!r.every(Boolean))continue;
      const ty=directions(r,p)?.join(',');
      if(!five&&ty==='5,1')five={p,r,type:ty};
      if(!two&&ty==='2,1,1,1,1')two={p,r,type:ty};
      if(five&&two)return {P,Q,c,t:[b0,A],R:[U.map(String),A],hard,five,two};
    }
    return null;
  }
  for(const pos of pairs)for(const neg of pairs){
    if(neg.some(x=>pos.includes(x)))continue;
    const P=[...pos,...neg.map(x=>-x)], c=score(P);
    if(!c||!primes.some(p=>c%p===0&&c%(p*p)!==0))continue;
    const rest=seen.get(c)??[];
    for(const Q of rest){const win=test(P,Q,c);if(win)return win;}
    rest.push(P);seen.set(c,rest);
  }
  throw new Error('no proper integral octet with all three local certificates');
}
console.log(JSON.stringify({integralOctet:simpleRealFixture()}));
