// Run: node experiments/check_support_cm_rational_norm_packet.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const K=(a=0n,b=0n)=>[Q(a),Q(b)];
const kp=(a,b)=>[plus(a[0],b[0]),plus(a[1],b[1])];
const km=(a,b)=>[minus(a[0],b[0]),minus(a[1],b[1])];
const kt=(a,b)=>[plus(times(a[0],b[0]),times(Q(2n),times(a[1],b[1]))),plus(times(a[1],b[0]),times(a[0],b[1]))];
const ks=a=>kt(a,a);
const nn=a=>minus(sq(a[0]),times(Q(2n),sq(a[1])));
const ki=a=>[div(a[0],nn(a)),div(neg(a[1]),nn(a))];
const kd=(a,b)=>kt(a,ki(b));
const ke=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]);
const val=(a,p)=>{if(!a)return Infinity;let j=0;while(a%p===0n){a/=p;j++;}return j;};
const valQ=(a,p)=>val(a[0],p)-val(a[1],p);
const mod=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{a=mod(a,p);if(!a)throw Error("zero native inv");let b=1n;while(a*b%p!==1n)b++;return b;};
const qr=(a,p)=>mod(a[0]*inv(a[1],p),p);
const kr=(a,p,u)=>mod(qr(a[0],p)+u*qr(a[1],p),p);

function gcdinv(a,p){a=mod(a,p);if(!a)throw Error("zero inverse");let d=p,x=1n,y=0n;while(d){const q=a/d;[a,d]=[d,a-q*d];[x,y]=[y,x-q*y];}return mod(x,p);}
function prime(p){if(p<2n)return false;for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return true;}
const subs=(x,y,u,v,L)=>[ [x,times(Q(L),times(x,y))], [u,times(Q(L),times(u,v))] ];
const tr=(Z,W)=>kd(kt(K(2n),kt(kp(Z,W),km(kt(Z,W),K(1n)))),ks(km(Z,W)));
function nv(a,p,r){
 const den=lcm(a[0][1],a[1][1]),x=a[0][0]*(den/a[0][1]),y=a[1][0]*(den/a[1][1]);
 const bound=val(x*x-2n*y*y,p);
 let m=p,h=r;
 for(let i=1;i<=bound;i++){h+=m*mod(((2n-h*h)/m)*gcdinv(2n*h,p),p);m*=p;}
 return [val(mod(x+h*y,m),p)-val(den,p),val(mod(x-h*y,m),p)-val(den,p)];
}
function sqrt2(p){for(let t=1n;t<p;t++)if(t*t%p===2n)return t;return 0n;}
const all=Array.from({length:190},(_,i)=>BigInt(i)).filter(p=>prime(p));
const inert=all.filter(p=>p%8n===3n), split=all.filter(p=>p>2n&&sqrt2(p));
const late=[211n,223n,239n,263n,271n,311n,359n,367n].filter(p=>p%8n===7n&&prime(p));
let nativeRows=0,calibrated=0,overheight=0,crossOld=0,valuation=0,cancel=0,exact=0,randomTrials=0,witness=null,cancelWitness=null;
for(const k of [0n,2n,-3n]){
 const cq=(x,y)=>x*x+x*y+y*y+k,ro=(x,y)=>[x,y,x-y,cq(x,y)],z=(R)=>R[2]*R[3];
 const D=(P,Q)=>Q[2]*P[3]-P[2]*Q[3], alt=(P,Q)=>(P[0]-Q[0])*cq(P[1],Q[1])-(P[1]-Q[1])*cq(P[0],Q[0]);
 const chords=[];for(let x=2n;x<=19n;x++)for(let y=2n;y<=19n;y++)if(x!==y)chords.push(ro(x,y));
 const buckets=new Map();
 for(const P of chords)for(const R of chords){
  if(new Set([P[0],P[1],R[0],R[1]]).size!==4)continue;
  const s=z(P)-z(R),N=D(P,R),N2=D(ro(P[0],R[0]),ro(P[1],R[1]));
  if(!s||!N||!N2||N===s||N===-s)continue;
  const p=inert.find(p=>!mod(N,p)&&mod(s*P[2]*R[2]*P[3]*R[3]*alt(P,R),p));
  if(!p)continue;
  if(!buckets.has(s))buckets.set(s,[]);
  buckets.get(s).push({P,R,p,N,N2});nativeRows++;
 }
 let done=0;
 outer:for(const [s,B] of buckets)for(const E of B)for(const F of B){
  const roots=[E.P[0],E.P[1],E.R[0],E.R[1],F.P[0],F.P[1],F.R[0],F.R[1]];
  if(new Set(roots).size!==8||E.N===F.N||E.N===-F.N)continue;
  const S=s*s,A=s*E.N,B0=E.N*E.N2,C=s*F.N,D0=F.N*F.N2,H=B0-D0,J=A-C;
  if(!H)continue;
  const x=Q(E.N,s),y=Q(E.N2,s),u=Q(F.N,s),v=Q(F.N2,s);
  const opp=Q(A*H+J*B0,H*S),opp2=Q(C*H+J*D0,H*S),
    w=Q(A*H-J*B0,H*S);
  check(eq(w,Q(C*H-J*D0,H*S)),"rational common contact point");
  check(eq(minus(opp,opp2),times(Q(2n),minus(x,u))),"literal nonchosen-place difference");
  check(eq(plus(opp,opp2),div(times(Q(2n),minus(times(sq(x),y),times(sq(u),v))),minus(times(x,y),times(u,v)))),"opposite sum exact");
  if(!plus(opp,opp2)[0]||eq(times(opp,opp2),Q(1n))||[0n,1n,-1n].some(a=>eq(w,Q(a))))continue;
  const cond=2n*S*H*J*(plus(opp,opp2)[0])*minus(times(opp,opp2),Q(1n))[0]*(A+C)*B0*D0;
  // For primes outside this concrete product, both primitive denominator and crossed numerator are units at a crossed zero.
  const p=all.find(i=>i>19n&&i!==E.p&&i!==F.p&&mod(E.P[2]*F.P[2]*alt(E.P,F.P),i)&&!mod(D(E.P,F.P),i));
  const q=all.find(i=>i>3n&&i!==p&&i!==E.p&&i!==F.p&&mod(E.R[2]*F.R[2],i)&&!mod(D(E.R,F.R),i));
  for(const r of late){
   if(r===E.p||r===F.p||r===p||r===q||!mod(cond*w[1]*w[0]*(w[0]-w[1])*(w[0]+w[1]),r))continue;
   const th=sqrt2(r),lambda=mod(-J*gcdinv(th*H,r),r);
   let good=0;
   for(let j=0n;j<3n;j++){
    const L=lambda+j*r,[Z,W]=subs(x,y,u,v,L),T=tr(Z,W);
    check(kr(Z,r,th)===qr(w,r)&&kr(W,r,th)===qr(w,r),"exact chosen one-place contact");
    const [a,b]=nv(T,r,th);if(a===-2)good++;else check(a<=-4,"one bad next digit or deeper true contact");
    check(b===0&&valQ(nn(T),r)===a,"literal uncancelled rational norm pole, other place unit");
    check(valQ(nn(Z),E.p)===2*valQ(x,E.p)&&valQ(nn(W),F.p)===2*valQ(u,F.p),"old two inert T2 depths unchanged");
    calibrated++;if(r>19n)overheight++;
    if(p&&q&&E.p!==F.p){crossOld++;if(!witness)witness={k:String(k),s:String(s),roots:roots.map(String),marks:[E.p,F.p,p,q,r].map(String),lambda:String(L),normV:valQ(nn(T),r)};}
   }
   check(good>=2,"only a single next digit ever fails");
   break;
  }
  for(const L of [1n,2n,3n,7n,19n]){
   const [Z,W]=subs(x,y,u,v,L),T=tr(Z,W);
   if(ke(T,K()))continue;
   randomTrials++;
   const nT=nn(T);let cand=1n;
   for(const p of split){
    const [a,b]=nv(T,p,sqrt2(p));valuation++;
    check(valQ(nT,p)===a+b,"rational norm split valuation");
    if(a*b<0){
     check(!mod(cond,p),"opposed valuations attached before calibration");
     cand*=p**BigInt(Math.min(Math.abs(a),Math.abs(b)));cancel++;
     if(!cancelWitness)cancelWitness={k:String(k),s:String(s),roots:roots.map(String),prime:String(p),lambda:String(L),orders:[a,b]};
    }
    const bound=val(nT[1],p)+val(cand,p);
    check(bound>=0&&Math.max(0,-a,-b)<=bound,"reduced norm denominator restored by cancellation integer");
   }
   exact++;
  }
  if(++done===150)break outer;
 }
}
check(nativeRows>400&&calibrated>100&&valuation>10000&&cancel>0&&crossOld>0,"meaningful exact positive-root test");
console.log({nativeRows,calibrated,overheight,crossOld,valuation,cancel,exact,randomTrials,witness,cancelWitness});
