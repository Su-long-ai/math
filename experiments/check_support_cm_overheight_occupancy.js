// Run: node experiments/check_support_cm_overheight_occupancy.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const q=(1n<<607n)-1n;
function mod(a){a%=q;return a<0n?a+q:a;}
function pow(a,e){a=mod(a);let b=1n;while(e){if(e&1n)b=b*a%q;a=a*a%q;e>>=1n;}return b;}
const inv=a=>{a=mod(a);check(a!==0n,"unit base prime");return pow(a,q-2n);};
const qR=a=>mod(a[0]*inv(a[1]));
const raw=(x,y,k)=>{const h=x-y,H=x*x+x*y+y*y+k;return {x,y,h,H,g:h*H};};
const out=[];
let P=0n;
for(const kap of [0n,2n,-3n]){
 const A=[],rows=new Map();
 for(let x=2n;x<=12n;x++)for(let y=2n;y<=12n;y++)if(x!==y)A.push(raw(x,y,kap));
 for(const C of A)for(const D of A){
  if(new Set([C.x,C.y,D.x,D.y]).size<4)continue;
  const s=C.g-D.g,N=D.h*C.H-C.h*D.H;
  if(!s||!N||N===s||N===-s)continue;
  if(!rows.has(s))rows.set(s,[]);rows.get(s).push({C,D,N});
 }
 let ct=0;
 outer:for(const [s,V] of rows)for(const e of V)for(const f of V){
  if(e.N===f.N||new Set([e.C.x,e.C.y,e.D.x,e.D.y,f.C.x,f.C.y,f.D.x,f.D.y]).size!==8)continue;
  const R=Q(s,e.N),S=Q(s,f.N);out.push({R,S,r:qR(R),t:qR(S)});
  for(const v of [s,e.N,f.N])if(ab(v)>P)P=ab(v);
  if(++ct===700)break outer;
 }
}
check(q>1000000000000000n*P**48n,"genuine raw coefficient overheight q");
const orig=(R,S,a,b)=>{const u=mod(a+b*R),v=mod(a+b*S);return [u,v,mod((u+v)*(1n-u*v)-(u-v)**2n)];};
const pred=[];
for(let A=3n;A<1000n;A++){
 let t=mod(A*(A*A-4n)*inv(A+4n)),B=pow(t,(q+1n)/4n);
 if(mod(B*B)!==t)continue;
 const X=mod((A+B)*inv(2n)),U=mod((A-B)*inv(2n));
 if([0n,1n,q-1n].includes(X)||[0n,1n,q-1n].includes(U)||X===U)continue;
 pred.push([inv(X),inv(U)]);if(pred.length===24)break;
}
let cnt=0,max=0,through=0;
const forbidden=(u,v)=>!u||!v||[1n,q-1n].includes(u)||[1n,q-1n].includes(v)||u===v;
for(let i=0;i<pred.length;i++){
 const seed=out[(i*37)%out.length],[X,U]=pred[i];
 const b=mod((X-U)*inv(seed.r-seed.t)),a=mod(X-b*seed.r);
 const [aa,bb,F]=orig(seed.r,seed.t,a,b);
 check(b&&aa===X&&bb===U&&!F&&!forbidden(aa,bb),"known native live true-pair hit");
 const seen=new Set();
 for(const w of out){
   const [u,v,f]=orig(w.r,w.t,a,b);
   if(f||forbidden(u,v))continue;
   seen.add(w.R.join('/')+':'+w.S.join('/'));through++;
 }
 check(seen.size&&seen.size<=9,"uniform overheight true-rational occupancy");
 if(seen.size>max)max=seen.size;cnt++;
}
let identities=0;
for(let a=-8n;a<=8n;a++)for(let b=1n;b<=8n;b++){
 const p=Q(a+1n,b),v=Q(2n*a-4n,b),m=Q(3n*a*a-1n,b*b),c=Q(2n*a*(a*a-1n),b*b*b);
 const k=div(minus(times(Q(2n),p),v),Q(6n)),u=minus(p,k);
 check(eq(k,Q(1n,b))&&eq(u,Q(a,b)),"recover exact rational orbit parameters");
 check(eq(m,minus(times(Q(3n),sq(u)),sq(k)))&&eq(c,times(times(Q(2n),u),minus(sq(u),sq(k)))),"lifted normal orbit equations");
 for(let j=0;j<10;j++){
   const R=out[j].R,S=out[j].S,A=plus(R,S),V=times(R,S);
   const poly=plus(plus(times(A,V),times(p,sq(A))),plus(plus(times(v,V),times(m,A)),c));
   const r=plus(Q(a),times(Q(b),R)),s=plus(Q(a),times(Q(b),S));
   const dir=minus(times(plus(r,s),minus(Q(1n),times(r,s))),sq(minus(r,s)));
   check(eq(dir,times(Q(-b*b*b),poly)),"literal five-monomial reciprocal critical equation");
   identities++;
 }
}
check(out.length>1000&&cnt>=20&&through>=cnt&&identities>100,"significant exact tests");
console.log({actualRawOctuples:out.length,overheightPrimeBits:q.toString(2).length,truthRowCoefficientBound:String(P),calibrationCount:cnt,maxExactRationalOccupancy:max,totalTruthHits:through,sparseAndInverseIdentities:identities});
