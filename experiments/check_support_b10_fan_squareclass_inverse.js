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
