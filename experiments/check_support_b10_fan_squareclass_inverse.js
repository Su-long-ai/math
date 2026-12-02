// Run with node experiments/check_support_b10_fan_squareclass_inverse.js
// Exact literal moving rows in a fixed cubic, plus an independent CRT determinant.
const check=(v,m)=>{if(!v)throw Error(m)};
const abs=n=>n<0n?-n:n;
const f=x=>x*x*x+6n*x;
const score=([x,y])=>f(x)-f(y);
const gap=([x,y])=>x-y;
const mod=(a,q)=>(a%q+q)%q;
function sf(n){
  check(n!==0n,'squareclass of zero');
  const sign=n<0n?-1n:1n;
  let c=sign;n=abs(n);
  for(let p=2n;p*p<=n;p++){
    let j=0;while(n%p===0n){n/=p;j++;}
    if(j&1)c*=p;
  }
  return c*n;
}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const upper=[[8n,57n],[33n,59n],[280n,286n]],h=25n;
const prior=[
  {z:7n,l:[[1n,2n],[39n,110n]]},
  {z:80n,l:[[81n,27n],[50n,96n]]},
  {z:86n,l:[[91n,49n],[107n,123n]]},
];
const aux=[6n,16n,55n,10n,40n,41n,183n,176n,13n,156n,157n,190n];
const X=[...upper.flat(),h,...prior.flatMap(r=>[r.z,...r.l.flat()]),...aux];
check(new Set(X).size===34,'source must be honest and distinct');
const scores=new Map;
for(const x of X)for(const y of X)if(x!==y){
  const d=score([x,y]);
  if(!scores.has(d))scores.set(d,[]);
  scores.get(d).push([x,y]);
}
const shape=upper.slice(1).map(x=>score(x)-score(upper[0]));
const forb=new Set([h,...upper.flat()]);
const fan=[];
for(const z of X)if(!forb.has(z)){
  const c=f(z)-f(h);
  for(const a of scores.get(c+shape[0])??[])for(const b of scores.get(c+shape[1])??[]){
    const roots=[z,...a,...b];
    if(new Set(roots).size!==5||roots.some(x=>forb.has(x)))continue;
    fan.push({z,l:[a,b],roots});
  }
}
check(fan.length>=3,'fixture lost the literal fan');
for(const r of prior)check(fan.some(t=>[r.z,...r.l.flat()].join('/')===t.roots.join('/')),'known row missing');
for(const r of fan){
  const p=r.roots;
  check(fan.filter(t=>t.z===r.z).length>=1,'no actual partner');
  for(let i=0;i<2;i++){
    // Pin either endpoint and recover the base partner from an exact sum/difference.
    check(f(p[2*i+1])-f(p[2*i+2])-f(r.z)===shape[i]-f(h),'literal slot divisor equation');
  }
}
let privatePairs=0,maxBad=0;
const classes=new Set();
for(const r of fan)for(const s of fan){
  if(new Set([...r.roots,...s.roots]).size!==10)continue;
  const d=f(r.z)-f(s.z);
  check(d!==0n,'zero return');
  const q=r.l.reduce((a,p)=>a*gap(p),gap(upper[1])*gap(upper[2]));
  const qp=s.l.reduce((a,p)=>a*gap(p),gap(upper[1])*gap(upper[2]));
  let product=1n;
  for(let i=0;i<2;i++){
    const [x,y]=r.l[i],[xx,yy]=s.l[i];
    check(score([x,y])-score([xx,yy])===d,'exact vertical level');
    check(score([x,xx])+score([yy,y])===d,'switched actual level');
    const g=gcd(x-xx,y-yy),c1=sf(x-xx),c2=sf(yy-y),D=sf(c1*c2),s0=gcd(c1,c2);
    check(d%g===0n&&g%s0===0n&&abs(D)*s0*s0===abs(c1*c2),'actual common-squarefree lattice');
    product*=gap(r.l[i])*gap(s.l[i]);
  }
  check(sf(q*qp)===sf(product),'top factors did not cancel honestly');
  classes.add(sf(r.z-s.z));
  privatePairs++;
}
check(privatePairs>=6&&classes.size>=3,'no true private pair class diversity');
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  let pairs=0,wedges=0;
  for(const r of fan){
    const hist=new Map;
    for(const s of fan)if(r.roots[i]!==s.roots[j]){
      const c=sf(r.roots[i]-s.roots[j]);hist.set(c,(hist.get(c)??0)+1);
    }
    const keys=[...hist.keys()];
    const forecast=keys[(i+2*j)%Math.max(1,keys.length)];
    pairs+=hist.get(forecast)??0;
    wedges+=[...hist.values()].reduce((a,b)=>a+b*b,0);
  }
  check(pairs*pairs<=fan.length*wedges,'adaptive actual class Cauchy');
  if(pairs>maxBad)maxBad=pairs;
}
console.log('genuine fixed top/hub fan',fan.length,privatePairs,classes.size,maxBad);

function crt(r,m,s,p){
  let n=0n;
  while(mod(r+m*n,p)!==mod(s,p))n++;
  return r+m*n;
}
function determinant(A){
  const S=A.map(a=>a.slice());
  const k=S.length;let e=1n,den=1n;
  for(let i=0;i+1<k;i++){
    let r=i;while(r<k&&S[r][i]===0n)r++;
    if(r===k)return 0n;
    if(r!==i){[S[r],S[i]]=[S[i],S[r]];e=-e;}
    const s=S[i][i];
    for(let j=i+1;j<k;j++){
      for(let l=i+1;l<k;l++){
        const a=S[j][l]*s-S[j][i]*S[i][l];
        check(a%den===0n,'nonintegral Bareiss minor');
        S[j][l]=a/den;
      }
      S[j][i]=0n;
    }
    den=s;
  }
  return e*S[k-1][k-1];
}
const six=Array.from({length:6},(_,i)=>BigInt(i+1));
const assigned=new Map([[29n,[[0,3],[1,4]]],[31n,[[0,4]]],[37n,[[0,5]]],[41n,[[1,3]]],
  [43n,[[1,5]]],[47n,[[2,3]]],[53n,[[2,4]]],[59n,[[2,5]]]]);
let Q=1n;
const x0=six.map(()=>0n),y0=six.map(()=>0n);
for(const [p,marks] of assigned){
  const C=six.slice();
  for(const [i,j] of marks)C[j]=C[i];
  for(let i=0;i<6;i++){
    x0[i]=crt(x0[i],Q,C[i],p);
    y0[i]=crt(y0[i],Q,C[i]*C[i]+1n,p);
  }
  Q*=p;
}
let val=0n,points;
for(let K=1n;K<=40n&&val===0n;K++){
  points=six.map((t,i)=>[x0[i]+K*Q*t,y0[i]+K*Q*t**3n]);
  val=determinant(points.map(([x,y])=>[1n,x,y,x*x,x*y,y*y]));
}
check(val!==0n,'could not build honest full-rank example');
let lower=1n,numberOfMarks=0;
for(const [p,marks] of assigned){
  const occ=new Map;
  for(const [x,y] of points){
    const k=[mod(x,p),mod(y,p)].join('/');
    occ.set(k,(occ.get(k)??0)+1);
  }
  check([...occ.values()].every(r=>r<=2),'unexpected triple residue');
  let actualPairs=0;
  for(let i=0;i<3;i++)for(let j=3;j<6;j++)
    if((points[i][0]-points[j][0])%p===0n&&(points[i][1]-points[j][1])%p===0n)actualPairs++;
  check(actualPairs===marks.length,'lost literal cross mark');
  lower*=p**BigInt(actualPairs);
  numberOfMarks+=actualPairs;
}
check(numberOfMarks===9&&val%lower===0n&&val%(29n**2n)===0n,'missing product divisor on determinant');
console.log('literal independent determinant',numberOfMarks,lower.toString(),abs(val).toString().length);

function rawCubeRow(s){
  const z=18n*s**4n;
  const l=[[2n+18n*s**3n,z+6n*s],[18n*s**6n-3n,18n*s**6n+3n]];
  return {s,z,l,roots:[z,...l.flat()]};
}
const cub=x=>x**3n,bin=([x,y])=>cub(x)-cub(y);
const base=rawCubeRow(5n),H0=13500n,topA=[10125n,1125n];
const fixed=[H0,...topA,...base.l.flat()];
check(new Set(fixed).size===7&&bin(topA)===cub(H0)-cub(base.z),'invalid static true top');
const ks=base.l.map(x=>bin(x)-bin(topA));
for(const H of [101n,401n,1601n]){
  const all=new Set(fixed),fan=[];
  for(let s=H;20n*s<=21n*H;s++){
    const r=rawCubeRow(s);
    check(r.roots.every(x=>x>0n),'nonpositive family root');
    for(const x of r.roots){check(!all.has(x),'globally private family collision');all.add(x);}
    check(bin(r.l[0])+cub(r.z)===8n&&bin(r.l[1])+cub(r.z)===-54n,'exact Mahler/second identity');
    check(r.l.every((xy,i)=>bin(xy)-(cub(H0)-cub(r.z))===ks[i]),'wrong literal top fan shifts');
    const u=bin(topA)-cub(H0)+cub(r.z);
    check(u===18n**3n*(s**12n-5n**12n)&&u!==0n,'bad marked score lift');
    for(const p of [5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,67n,71n,73n])if(u%p===0n){
      const [x,y]=r.l[1],[X,Y]=base.l[1];
      check(((x-X)%p===0n&&(y-Y)%p===0n)||((x+Y)%p===0n&&(y+X)%p===0n),'missing actual signed residue collision');
    }
    fan.push(r);
  }
  let N=0;
  for(let i=0;i<fan.length;i++)for(let j=0;j<fan.length;j++)if(i!==j){
    const r=fan[i],s=fan[j],d=cub(s.z)-cub(r.z);
    for(let l=0;l<2;l++)check(bin(r.l[l])-bin(s.l[l])===d,'literal ten-root nonzero return');
    const [x,y]=r.l[1],[xx,yy]=s.l[1],g=x-xx,gp=yy-y;
    check(g!==0n&&gp===-g&&g*gp===-g*g,'signed class is not -1');
    check(d!==0n&&4n*d-g**3n-gp**3n===4n*d,'center norm lost');
    N++;
  }
  check(N===fan.length*(fan.length-1)&&all.size===5*fan.length+7,'small class family is not dense');
  console.log('raw squareclass -1 saturation (unmarked)',String(H),fan.length,all.size,N);
}

// The first nonlinear column really has an odd zero after literal anchoring.
// A nontrivial cube root of unity mod 7 supplies a simple zero in x, not y.
{
  const r7=7n, source=rawCubeRow(5n), other=rawCubeRow(2n*5n);
  const [a,b]=source.l[0],[x,y]=other.l[0];
  const derivative=54n*(2n*5n)**2n;
  check((x-a)%r7===0n&&(b-y)%r7!==0n&&(derivative*(b-y))%r7!==0n,
    'nonlinear actual projection product must have the explicit simple zero mod 7');
  const [c,d]=source.l[1],[u,v]=other.l[1];
  check((u-c)*(d-v)===-((u-c)**2n),'line product is exactly negative square');
  const g=c-d,s0=c+d,s1=u+v,T=bin(source.l[1])-bin(other.l[1]);
  check(g===u-v&&4n*T===3n*g*(s0*s0-s1*s1),'same-gap score factor');
  console.log('actual nonlinear simple root and genuine line square exception');
}

// Three true nonlinear base rows, each with its own odd geometric zero.
// Mod-13 checks use the nonreal characteristic-zero parametrization analog t -> ζ t.
{
  const p=13n,zeta=3n,anchors=[5n,7n,9n].map(rawCubeRow);
  check(mod(zeta**3n,p)===1n&&zeta!==1n,'invalid cube root');
  const vals=[];
  for(let i=0;i<anchors.length;i++){
    const tau=zeta*anchors[i].s,point=rawCubeRow(tau),[x,y]=point.l[0];
    const row=[];
    for(let j=0;j<anchors.length;j++){
      const [a,b]=anchors[j].l[0],G=(x-a)*(b-y),Gprime=54n*tau*tau*(b-y)-(x-a)*(72n*tau**3n+6n);
      if(i===j)check(mod(G,p)===0n&&mod(Gprime,p)!==0n,'missing unique simple zero on anchor class');
      else check(mod(G,p)!==0n,'another true anchor uses the same geometric zero');
      row.push(i===j?1:0);
    }
    vals.push(row);
  }
  console.log('three independent actual odd valuations',JSON.stringify(vals));
}

function projectedLine(A,B,k){
  const d=gcd(B[0]-A[0],B[1]-A[1]), a=(B[0]-A[0])/d,b=(B[1]-A[1])/d;
  const [u,v]=A;
  const coeff=[u**3n-v**3n+k*(u-v),3n*(a*u*u-b*v*v)+k*(a-b),3n*(a*a*u-b*b*v),a**3n-b**3n];
  check(a!==0n&&b!==0n&&gcd(a,b)===1n,'nonprimitive/nonvarying actual line');
  const ev=t=>coeff[0]+coeff[1]*t+coeff[2]*t*t+coeff[3]*t*t*t;
  check(ev(0n)===A[0]**3n-A[1]**3n+k*(A[0]-A[1])&&
    ev(d)===B[0]**3n-B[1]**3n+k*(B[0]-B[1]),'projection lost actual score');
  return {coeff,d,a,b,ev};
}
function crit(c,offset,p){
  const [u,v,w,A]=c,y=u+offset;
  // Polynomial in W: discriminant of G(T)+offset-W as a polynomial in T.
  if(A===0n)return [mod(v*v-4n*w*y,p),mod(4n*w,p)];
  return [
    mod(w*w*v*v-4n*A*v**3n-4n*w**3n*y-27n*A*A*y*y+18n*A*w*v*y,p),
    mod(4n*w**3n+54n*A*A*y-18n*A*w*v,p),mod(-27n*A*A,p)];
}
function polyRem(a,b,p){
  const x=a.slice(), degree=t=>{while(t.length&&t[t.length-1]===0n)t.pop();return t.length-1;};
  const j=degree(b), e=b[j];
  let inv=1n;while(mod(inv*e,p)!==1n)inv++;
  while(degree(x)>=j){
    const i=degree(x),c=mod(x[i]*inv,p);
    for(let k=0;k<=j;k++)x[i-j+k]=mod(x[i-j+k]-c*b[k],p);
  }
  return x;
}
function coprimePoly(a,b,p){
  while(b.length){const c=polyRem(a,b,p);a=b;b=c;}
  return a.length===1;
}
for(const [R,S,k] of [[prior[0],prior[1],6n],[rawCubeRow(5n),rawCubeRow(6n),0n]]){
  const p1=projectedLine(R.l[0],S.l[0],k),p2=projectedLine(R.l[1],S.l[1],k);
  const L=p1.ev(0n)-p2.ev(0n);
  check(L!==0n&&p1.ev(p1.d)-p2.ev(p2.d)===L,'wrong genuine horizontal plane');
  check(p1.coeff[3]!==0n&&p2.coeff[2]!==0n,'invalid leading scores');
  if(k===0n)check(p2.coeff[3]===0n&&p2.a===p2.b,'not the genuine mixed cubic/quadratic');
  let good=0n;
  for(const p of [5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n]){
    const lc=p2.coeff[3]===0n?p2.coeff[2]:p2.coeff[3];
    if((p1.coeff[3]*lc)%p===0n)continue;
    // G1(t1)=W, G2(t2)=W-L on the horizontal equation.
    const g=crit(p1.coeff,0n,p),b=crit(p2.coeff,L,p);
    if(coprimePoly(g,b,p)){good=p;break;}
  }
  check(good!==0n,'expected a genuine smooth horizontal finite certificate');
  console.log('actual lower lines horizontal smooth test',String(k),String(L),
    p1.coeff[3].toString(),p2.coeff[3].toString(),good.toString());
}

// Same literal switched class survives a genuine arithmetic-cell rescaling.
{
  const rows=[];
  for(let s=1501n;s<=1561n;s++){const r=rawCubeRow(s);rows.push(r);}
  const bins=new Map;
  const ps=[11n,13n,17n,19n,23n,29n];
  let commonPairs=0,flaggedPairs=0, best=null;
  const flags=(i,j)=>i!==j&&((i+j)%3===0);
  for(const p of ps){
    for(let i=0;i<rows.length;i++){
      const [x,y]=rows[i].l[1],key=[p,mod(x,p),mod(y,p)].join('/');
      if(!bins.has(key))bins.set(key,{p,res:[mod(x,p),mod(y,p)],idx:[]});
      bins.get(key).idx.push(i);
    }
  }
  for(const {p,res,idx} of bins.values()){
    let ordered=0;
    for(const i of idx)for(const j of idx)if(i!==j){
      const [x,y]=rows[i].l[1],[u,v]=rows[j].l[1];
      const a=(x-res[0])/p,b=(y-res[1])/p,c=(u-res[0])/p,d=(v-res[1])/p;
      check((x-u)*(v-y)===p*p*(a-c)*(d-b)&&(a-c)===(b-d)
           &&(a-c)*(d-b)<0n,'lost switched class in real residue normalization');
      check((cub(rows[i].z)-cub(rows[j].z))%p===0n,'original actual score not preserved');
      if(flags(i,j))ordered++;
    }
    const pair=idx.length*(idx.length-1);
    commonPairs+=pair;flaggedPairs+=ordered;
    if(pair&&(!best||ordered*best.pair>best.flagged*pair))best={p,pair,flagged:ordered,size:idx.length};
  }
  check(best&&best.flagged*commonPairs>=flaggedPairs*best.pair&&flaggedPairs>0,'weighted dense real cell averaging');
  console.log('actual residue class rescaling and marked cells',commonPairs,flaggedPairs,
    String(best.p),best.size);
}
