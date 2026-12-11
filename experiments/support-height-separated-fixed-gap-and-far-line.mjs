import assert from 'node:assert/strict';
const abs=a=>a<0n?-a:a, mod=(a,p)=>(a%p+p)%p;
function isPrime(p){if(p<2)return false;for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;}
function NP(n){while(!isPrime(n))n++;return n;}
const m=26,d=BigInt(NP(100*m)),B=6n*d;
let best;
function candidate(h,t0){
 const all=[],T=new Map();
 for(let j=0;j<m;j++){
  const t=t0+B*BigInt(j); T.set(j,t);
  if(t%h===0n)continue;
  [t+4n*h,2n*t-h,t-4n*h,2n*t+h].forEach((u,b)=>all.push({u,b,j}));
 }
 assert.equal(new Set(all.map(x=>x.u)).size,all.length);
 const P=new Map();const c=126n*h**3n;
 for(let i=0;i<all.length;i++)for(let j=0;j<i;j++){
  const p=[all[i],all[j]],s=p[0].u**3n+p[1].u**3n;
  if(!P.has(s))P.set(s,[]);
  P.get(s).push(p);
 }
 let cnt=0,found=[];
 for(const [s,Ls] of P)for(const L of Ls)for(const U of P.get(s+c)||[]){
    assert.deepEqual(U.map(x=>x.b).sort(),[0,1]);
    assert.deepEqual(L.map(x=>x.b).sort(),[2,3]);
    if(new Set([...U,...L].map(x=>x.u)).size===4){cnt++;found.push([...U,...L].map(x=>x.j));}
 }
 return {h,t0,T,all,c,cnt,found};
}
let hp=Number(d*d);
for(let i=0;i<3;i++){
 hp=NP(hp+1);const h=BigInt(hp);
 let starts=0;
 for(let t0=1000n*d*d;t0<1001n*d*d&&starts<4;t0++){
   if(t0%2n===0n||t0%3n!==0n||mod(t0*t0+2n*h*h,d)===0n)continue;
   const x=candidate(h,t0); starts++;
   if(!best||x.cnt<best.cnt)best=x;
 }
}
const {h,t0,T,all,c,cnt,found}=best;
const val=(n,p)=>{let a=0;assert.notEqual(n,0n);while(n%p===0n){n/=p;a++;}return a;};
const scores=[];
for(const [j,t] of T)if(t%h){
 const U=(t+4n*h)**3n+(2n*t-h)**3n,L=(t-4n*h)**3n+(2n*t+h)**3n;
 assert.equal(U-L,c);assert.equal(L,9n*(t**3n+6n*h*h*t-7n*h**3n));
 scores.push({j,t,L,U});
}
assert.ok(cnt>=scores.length);
let branches=0,deltaChecks=0;
for(const p of [2n,3n,d,h,5n,7n,11n,17n]){
 for(let k=1;k<=6;k++){
  const q=p**BigInt(k); const Q=new Map();
  const e=p===2n?Math.max(0,k-1):p===3n?Math.max(0,k-4):p===d?Math.max(0,k-1):p===h?k:Math.ceil(k/2);
  const q0=p**BigInt(e);
  for(const s of scores){const b=mod(s.L,q);if(!Q.has(b))Q.set(b,new Set());Q.get(b).add(BigInt(s.j)%q0);}
  for(const a of Q.values()){assert.ok(a.size<=(p===2n||p===3n||p===d?1:3));branches++;}
 }
 if(p===2n||p===3n||p===d)for(let i=0;i<scores.length;i++)for(let j=0;j<i;j++){
  const E=scores[i],F=scores[j],loss=p===2n||p===d?1:4;
  assert.equal(val(E.L-F.L,p),val(BigInt(E.j-F.j),p)+loss);deltaChecks++;
 }
}
let conics=0,degenerate=0;
const a0=Array.from(T.values()),cube=(t)=>t**3n;
const A0=a0.map(t=>cube(t+4n*h)),A1=a0.map(t=>cube(2n*t-h));
const A2=a0.map(t=>cube(t-4n*h)),A3=a0.map(t=>cube(2n*t+h));
for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<m;k++)for(let l=0;l<m;l++){
 const u=BigInt(i-k),v=BigInt(j-l),w=BigInt(i+k-j-l),z=t0+B*BigInt(j+l)/2n;
 const a=12n*(u+8n*v),b=96n*w,cc=24n*(8n*u+v);
 const dd=12n*B*u*w,e=24n*B*(w*w+u*u-v*v);
 const f=B*B*(3n*u*w*w+u**3n+8n*v**3n);
 const err=A0[i]+A1[j]-A2[k]-A3[l]-c;
 assert.equal(4n*err,B*(a*z*z+b*z*h+cc*h*h+dd*z+e*h+f));
 if(a||b||cc){
  const det=4n*a*cc-b*b,res=f*det-(cc*dd*dd-b*dd*e+a*e*e);
  if(!det||!res)degenerate++;
 }
 conics++;
}
const jpick=[0,Math.floor(m/3),Math.floor(2*m/3),m-1].map(j=>scores.find(s=>s.j===j)||scores.find(s=>s.j===j+1)||scores.find(s=>s.j===j-1));
const count2=new Map();for(const x of all)for(const y of all){const t=x.u**3n+y.u**3n;count2.set(t,(count2.get(t)||0)+1);}
const truth=[];
for(let i=0;i<4;i++)for(let j=0;j<i;j++){
 const E=jpick[i],F=jpick[j];
 const s=c+E.L+F.L;
 let r=0;for(const [v,w] of count2)r+=w*(count2.get(s-v)||0);
 assert.ok(r>=48);
 const allTerms=[A0[E.j],A1[E.j],A2[F.j],A3[F.j],-A2[E.j],-A3[E.j],-A0[F.j],-A1[F.j]];
 for(let mask=1;mask<255;mask++){
  let t=0n;for(let k=0;k<8;k++)if(mask>>k&1)t+=allTerms[k];
  assert.notEqual(t,0n);
 }
 truth.push({s,r});
}
assert.equal(new Set(truth.map(x=>x.s)).size,6);
console.log(JSON.stringify({m,d,h,t0,c,roots:all.length,wholeQUnordered:cnt,constructed: scores.length,extra:cnt-scores.length,selected:jpick.map(s=>s.j),conics,degenerate,branches,deltaChecks,truth,opposite:found.filter(s=>new Set(s).size>1).slice(0,3)},(_k,x)=>typeof x==='bigint'?x.toString():x));
