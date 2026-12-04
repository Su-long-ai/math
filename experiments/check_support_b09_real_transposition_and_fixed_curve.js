
const fixtures=[
 {x:[2,3,4,30],y:[29,13,1,8],base:[39,32,27,26],t:15255,p:113},
 {x:[9,17,6,20],y:[5,12,14,21],base:[19,22,7,10],t:7120,p:89},
 {x:[15,34,21,32],y:[36,27,14,25],base:[29,9,65,67],t:-293517,p:1553}];
function field(p,kappa){
 const m=x=>((x%p)+p)%p;
 function pow(a,e){let x=1;for(a=m(a);e;e>>=1,a=m(a*a))if(e&1)x=m(x*a);return x;}
 const inv=x=>m(x)?pow(x,p-2):0;
 const P=x=>m(x*x*x+kappa*x);
 const Q=(x,y)=>m(x*x+x*y+y*y+kappa);
 function parts([x,y],[z,w]){
  const d0=m((z-x)*Q(w,y)-(w-y)*Q(z,x)),
   d1=m((x-y)*Q(z,w)-(z-w)*Q(x,y)),d2=m(P(z)-P(x));
  return [d0,d1,d2];
 }
 function phi(c,e){const [d0,d1,d2]=parts(c,e);return d0?m(d1*d2*inv(d0)):0;}
 function hol(c,e,c1,e1){const a=phi(c,e),b=phi(c1,e1),c0=phi(c,c1),d0=phi(e,e1);return a*b*c0*d0?m(a*b*inv(m(c0*d0))):0;}
 return {m,P,Q,phi,hol,parts};
}

const assert=(b,msg)=>{if(!b)throw Error(msg||"assertion");};
const big=x=>BigInt(x), f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y, d=([x,y])=>f(x)-f(y);
function phiRat([x,y],[z,w]){
 return [((x-y)*Q(z,w)-(z-w)*Q(x,y))*(f(z)-f(x)),(z-x)*Q(w,y)-(w-y)*Q(z,x)];
}
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],div=(a,b)=>[a[0]*b[1],a[1]*b[0]],
 eq=(a,b)=>a[0]*b[1]===a[1]*b[0],live=a=>a[0]!==0n&&a[1]!==0n;
const out=[];
for(const q of [fixtures[0],fixtures[2]]){
 const S=[...q.x,...q.y,...q.base].map(big), A=q.base.map(big);
 const v=[0n,f(A[1])-f(A[0]),big(q.t)+f(A[2])-f(A[0]),big(q.t)+f(A[3])-f(A[0])];
 function actual(i,j){
  for(let x of S)for(let y of S)if(f(y)-f(x)===v[j]-v[i])return [x,y];
  throw Error("missing physical chord");
 }
 for(let [i,j,k,l] of [[0,2,1,3],[0,3,1,2]]){
  const a=[A[i],A[j]],a1=[A[k],A[l]],b=actual(i,j),b1=actual(k,l),
    ap=[a[0],a1[0]],a1p=[a[1],a1[1]],bp=[b[0],b1[0]],b1p=[b[1],b1[1]];
  const ph=[phiRat(a,b),phiRat(a1,b1),phiRat(ap,bp),phiRat(a1p,b1p)];
  const hor=[phiRat(a,a1),phiRat(b,b1),phiRat(ap,a1p),phiRat(bp,b1p)];
  if(![...ph,...hor].every(live))continue;
  assert(eq(mul(hor[0],hor[2]),[d(ap)*d(a),1n]),"A horizontal transpose");
  assert(eq(mul(hor[1],hor[3]),[d(bp)*d(b),1n]),"B horizontal transpose");
  assert(eq(phiRat(b,a),[-ph[0][0],ph[0][1]]),"antisymmetry");
  assert(eq(phiRat([a[1],a[0]],[b[1],b[0]]),mul(ph[0],[f(b[1])-f(a[1]),f(b[0])-f(a[0])])),"simultaneous reversal");
  const H=div(mul(ph[0],ph[1]),mul(hor[0],hor[1])),Hp=div(mul(ph[2],ph[3]),mul(hor[2],hor[3]));
  const g=[f(bp[0])-f(ap[0]),f(bp[1])-f(ap[1]),f(b1p[0])-f(a1p[0]),f(b1p[1])-f(a1p[1])], T=g[0]-g[1];
  assert(g[2]-g[0]===big(q.t)&&g[3]-g[1]===big(q.t),"old native site score");
  assert(eq(mul(H,Hp),div(ph.reduce(mul,[1n,1n]),[d(a)*d(b)*d(ap)*d(bp),1n])),"exact four-gauge realignment");
  const {m,hol}=field(q.p,0);
  out.push({p:q.p,t:q.t,T:Number(T),Tmod:m(Number(T)),site:g.map(x=>m(Number(x))),H:hol(...[a,b,a1,b1].map(q=>q.map(Number))),Ht:hol(...[ap,bp,a1p,b1p].map(q=>q.map(Number)))});
 }
}
let native=0,goodRefs=0,goodPairs=0,peak=0;
for(let p of [7,11,13,17,19,23])for(let kappa of [0,-3,7]){
 const {m,P,Q,parts}=field(p,kappa), r=x=>m(3*x*x+kappa),
     d=([x,y])=>m(P(x)-P(y)), all=Array.from({length:p},()=>[]);
 const res=new Map(), inv=Array(p).fill(0);
 for(let x=0;x<p;x++){
  if(!res.has(P(x)))res.set(P(x),[]);
  res.get(P(x)).push(x);
  if(x)for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
 }
 const phi=(a,c)=>{const [D,A,H]=parts(a,c);return m(A*H*inv[D]);};
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(d([x,y]))all[d([x,y])].push([x,y]);
 for(let [i,rows] of all.entries())if(i)for(let j of [i,m(i+2)])if(j){
  const cols=all[j];
  for(let a of rows){
   const [x,y]=a, v0=(res.get(m(P(x)-j))||[]).find(v=>v!==y&&r(x)&&r(v)&&parts(a,[x,v]).slice(0,2).every(Boolean));
   if(v0!==undefined){
    goodRefs++; const z=[x,v0];assert(!parts(a,z)[2]);let forbidden=0;
    for(let b of rows){
     if(parts(b,z).some(x=>!x)){forbidden++;continue;}
     const cnt=new Map();goodPairs++;
     for(let c of cols){
      const U=phi(a,c),V=phi(b,c);if(!U||!V)continue;
      const val=m(U*inv[V]), k=(cnt.get(val)||0)+1;cnt.set(val,k);peak=Math.max(peak,k);
      assert(k<=24,"bounded-degree univariate ratio fibre");
     }
    }
    assert(forbidden<=24,"bounded private point bad references");
   }
   if(i===j)for(let z of cols){
    const val=phi(a,z);if(!val)continue;
    const [u,v]=z,J=x-y,K=u-v,g=u-x,h=v-y;
    assert(m(g+h)&&m(J)&&m(K));
    assert(val===m(-i*m((J+K)*g*h)*inv[m((g+h)*J*K)]),"native live vertical simplification");
    native++;
   }
  }
 }
}
console.log(JSON.stringify({out,native,goodRefs,goodPairs,peak}));
