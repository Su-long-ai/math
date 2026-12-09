/* Actual native prime regression for the high-wild ghost word. Run with Node. */
const ck=(b,m)=>{if(!b)throw Error(m);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function mod(a,m){a%=m;return a<0n?a+m:a;}
function inv(a,m){let x=1n,y=0n,b=m;a=mod(a,m);while(b){const q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}ck(a===1n,'non-unit');return mod(x,m);}
function pow(a,k,m){let r=1n;a=mod(a,m);while(k){if(k%2n)r=r*a%m;a=a*a%m;k/=2n;}return r;}
class Rat{
  constructor(a,b=1n){let d=gcd(a,b);if(b<0n)d=-d;this.a=a/d;this.b=b/d;}
  mul(y){return new Rat(this.a*y.a,this.b*y.b);}
  div(y){return new Rat(this.a*y.b,this.b*y.a);}
  key(){return this.a+'/'+this.b;}
  residue(m){return mod(this.a*inv(this.b,m),m);}
}
const I=()=>new Rat(1n), f=x=>x*x*x;
const score=R=>f(R[0])-f(R[1]);
const level=R=>score(R)-f(R[2])+f(R[3]);
function paired(E,F,p) {
  const t=score(E)-score(F);
  ck(level(E)===level(F)&&t!==0n&&t%p===0n,'physical native lift');
  const units=[...E,...F].map((x,i)=>{
    const q=f(x)*(i%2===0?1n:-1n)*(i<4?1n:-1n);
    ck(q%p!==0n,'signed score is a physical p-unit');
    const u=new Rat(q-t,q);ck(u.residue(p)===1n,'actual principal unit');return u;
  });
  return {t,units};
}
function mulrange(v){return v.reduce((a,b)=>a.mul(b),I());}
function vtable(n){
  const z=new Map();n=abs(n);
  for(let p=2n;p*p<=n;p++)if(n%p===0n){let w=0n;while(n%p===0n){n/=p;w++;}z.set(p,w);}
  if(n>1n)z.set(n,1n);return z;
}
function vals(r){const v=vtable(r.a);if(r.a<0n)v.set(-1n,1n);for(const [q,w] of vtable(r.b))v.set(q,(v.get(q)||0n)-w);return v;}
function unpack(vectors,B){
  const pp=new Set(vectors.flatMap(x=>[...x.keys()]));
  let ok=true;
  for(const p of pp){
    const ds=vectors.map(x=>x.get(p)||0n);
    if(p===-1n){if(ds.some(d=>d!==0n)) ok=false;continue;}
    ck(ds.every(d=>2n*abs(d)<B),'balanced base not large enough');
    let encoded=ds.reduceRight((a,d)=>B*a+d,0n);
    for(const d of ds){let digit=mod(encoded,B);if(2n*digit>B)digit-=B;ck(digit===d,'balanced valuation decode');encoded=(encoded-digit)/B;}
    ck(encoded===0n,'unused high digit');if(ds.some(d=>d!==0n))ok=false;
  }
  return ok;
}
/* Base-1+p discrete log, by Hensel lifting, used only to check the genuine character. */
function dlog(x,p,r){
  let a=0n,q=p;const g=1n+p;
  for(let j=1;j<r;j++){const m=q*p,v=x%m;let found=false;for(let d=0n;d<p;d++){
    const b=a+d*(q/p);if(pow(g,b,m)===v){a=b;found=true;break;}
  }ck(found,'wild digit missing');q=m;}
  return a;
}
const C4=[[43n,13n,44n,20n],[61n,52n,47n,26n],[58n,15n,99n,92n],[129n,42n,131n,56n]];
const [E,Ep,F,Fp]=C4;
const joints=[paired(E,F,53n),paired(Ep,Fp,53n),paired(E,Fp,53n),paired(Ep,F,53n)];
const four=joints[0].units.map((u,i)=>u.mul(joints[1].units[i]).div(joints[2].units[i]).div(joints[3].units[i]));
for(let i=0;i<4;i++){
   const a=(i%2===0?1n:-1n)*f(E[i]),b=(i%2===0?1n:-1n)*f(Ep[i]),
      g=score(E),j=score(Ep),h=score(F),k=score(Fp);
   const r=a-g,s=b-j;
   ck((r+h)*(s+k)-(r+k)*(s+h)===(r-s)*(k-h),'exact physical curl factorization');
   ck(four[i].key()===new Rat((r+h)*(s+k),(r+k)*(s+h)).key(),'exact physical ghost quotient');
}
ck(!unpack(four.map(vals),1001n),'nontrivial genuine prescribed C4');
const star=[[171n,38n,203n,146n],[70n,51n,101n,80n],[210n,207n,90n,31n]];
const o=[paired(star[0],star[1],71n),paired(star[0],star[2],71n)];
function product(j,k,i){return mulrange(Array.from({length:k},(_,u)=>o[u<j?0:1].units[i]));}
for(let k=1;k<=4;k++)for(let a=0;a<=k;a++)for(let b=0;b<=k;b++){
   const all=Array.from({length:4},(_,i)=>product(a,k,i).key()===product(b,k,i).key()).every(Boolean);
   ck(all===(a===b),'lag multisets from genuine source quartet');
}
const R=7, p53=53n,p71=71n, m53=p53**BigInt(R),m71=p71**BigInt(R);
const t53=four[0].residue(m53), t71=o[0].units[0].div(o[1].units[0]).residue(m71);
for(const [p,m,t] of [[p53,m53,t53],[p71,m71,t71]]){
  const u=dlog(t,p,R), v=dlog(t*t%m,p,R);ck(v===2n*u% (m/p),'true wild Mellin group identity');
}
const D=53n*52n*71n*70n*11n**3n, z0=19n;
function lift(w,p){
   const g=gcd(D,p),m=p**5n;
   return mod(w*inv(D/g,m),m);
}
const a=lift(23n,p53), b=lift(29n,p71),q53=p53**5n,q71=p71**5n;
const X=a+q53*mod((b-a)*inv(q53,q71),q71), z=z0+D*X;
ck((z-z0)%D===0n&&mod((z-z0)/p53,q53)===23n&&mod((z-z0)/p71,q71)===29n,'same ordinary exponent preserves old clocks and selects both digits');
console.log(JSON.stringify({nativeP:[53,71],C4Roots:16,C4TrueLag:joints.map(x=>String(x.t)),starTrueLag:o.map(x=>String(x.t)),allFourSourceMoments:true,oneClockBothPrimeDigits:true}));

/* One actual wild word at polynomial depth: valuations of constituent exact
   ghost curls occupy disjoint digit bands; no exponentiated-height estimate. */
function vv(x,p){x=abs(x);if(x===0n)return Infinity;let w=0;while(x%p===0n){x/=p;w++;}return w;}
function digitPack(factors,p,J){
  const r=factors.length*J+1,m=p**BigInt(r);
  let z=1n,expected=Infinity;
  for(let i=0;i<factors.length;i++){
    const a=factors[i],v=vv(a.a-a.b,p),P=p**BigInt(i*J);
    ck(v===Infinity||v>=1&&v<J,'out-of-band literal ratio');
    z=z*pow(a.residue(m),P,m)%m;
    if(v!==Infinity)expected=Math.min(expected,i*J+v);
  }
  ck(vv(z-1n,p)===expected,'polynomial-depth packed LTE places');
  return expected;
}
const cv0=Array.from({length:8},()=>I());
const tail=cv0.slice();tail[7]=new Rat(1n+53n**3n);
ck(digitPack(tail,53n,9)===66,'eighth factor last nonzero band');
const oldC4=digitPack(four,53n,16);
const realStar=o[0].units.map((u,i)=>u.div(o[1].units[i]));
const oldStar=digitPack(realStar,71n,16);
ck(Number.isFinite(oldC4)&&Number.isFinite(oldStar),'exact actual one-word nonzero');
console.log(JSON.stringify({polynomialDepthBands:true,oldC4,oldStar,tailBand:66}));

/* A real nonzero exact-score clone proves the residual off-diagonal is literal. */
const cloneP=1112143n;
const clone=[[24n,10n,9n,2n],[27n,19n,16n,15n],[303n,12n,319n,167n],[330n,201n,610n,584n]];
for(let d=2n;d*d<=cloneP;d++)ck(cloneP%d!==0n,'clone prime not prime');
const cloneFlat=clone.flat();
for(const map of [x=>x,f]){
 const v=cloneFlat.flatMap(x=>[mod(map(x),cloneP),mod(-map(x),cloneP)]);
 ck(new Set(v).size===32&&!v.includes(0n),'clone signed injection');
}
ck(clone.every(e=>level(e)===12103n)&&score(clone[0])===score(clone[1])&&score(clone[2])===score(clone[3]),'actual C and exact score pair');
const cloneQuad=[paired(clone[0],clone[2],cloneP),paired(clone[1],clone[3],cloneP),paired(clone[0],clone[3],cloneP),paired(clone[1],clone[2],cloneP)];
ck(cloneQuad.every(e=>e.t===-27803575n),'all four physical lags identical and nonzero');
for(let i=0;i<8;i++){
 ck(cloneQuad[0].units[i].mul(cloneQuad[1].units[i]).div(cloneQuad[2].units[i]).div(cloneQuad[3].units[i]).key()==='1/1','genuine score clone survives');
 ck(cloneQuad.some(a=>cloneQuad.some(b=>a.units[i].mul(b.units[i]).key()!=='1/1')),'test nontrivial same sign');
}
const actualEdges=cloneQuad.concat(joints,o);
for(const A of actualEdges)for(const B of actualEdges){
 const ai=[0,1,4,5]; // one true lag quartet
 ck(ai.some(j=>A.units[j].mul(B.units[j]).key()!=='1/1'),'two positive edges cannot multiply to unity');
}
console.log(JSON.stringify({clonePrime:String(cloneP),cloneC:"12103",cloneLag:"-27803575",physicalRoots:16,actualCoherentClone:true,actualPositivePairs:actualEdges.length**2}));
