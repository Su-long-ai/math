// Run: node experiments/check_support_cm_deterministic_reciprocal_norm.js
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

const pad=(p,i)=>p[i]||Q(0n);
const polA=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>plus(pad(p,i),pad(q,i)));
const polN=(p)=>p.map(neg), polS=(p,q)=>polA(p,polN(q));
function polM(p,q){const r=Array.from({length:p.length+q.length-1},()=>Q(0n));for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]=plus(r[i+j],times(p[i],q[j]));return r;}
const polT=(p,s)=>p.map(x=>times(x,s));
const polFlip=p=>p.map((c,i)=>i%2?neg(c):c);
const polShift=(p,c)=>p.reduceRight((v,b)=>polA(polM(v,[c,Q(1n)]),[b]),[Q(0n)]);
const polAt=(p,c)=>p.reduceRight((v,b)=>plus(times(v,c),b),Q(0n));
const polK=(p,c)=>p.reduceRight((v,b)=>kp(kt(v,c),[b,Q(0n)]),K());
const pol0=p=>p.every(x=>!x[0]);
const Q0=Q(0n), Q1=Q(1n), Q2=Q(2n), Q3=Q(3n), Q4=Q(4n);
function lev(raw,k){
 const [x,y,u,v]=raw,f=(a)=>a*a*a+k*a, c=(a,b)=>a*a+a*b+b*b+k;
 const s=f(x)-f(y)-f(u)+f(v), n1=(u-v)*c(x,y)-(x-y)*c(u,v),
 n2=(y-v)*c(x,u)-(x-u)*c(y,v);
 return [s,n1,n2];
}
function form(x,y,u,v){
 const a=times(x,y),b=times(u,v),S=[plus(x,u),plus(a,b)],D=[minus(x,u),minus(a,b)];
 if(!D[0][0]||!D[1][0]||!a[0]||!b[0])return null;
 const P=polT(polM(S,polS(polM([x,a],[u,b]),[Q1])),Q2),t0=div(neg(D[0]),D[1]);
 if(!polAt(P,t0)[0]||!polAt(P,neg(t0))[0])return null;
 const A0=polAt(S,t0),A1=S[1],D1=D[1],d2=sq(D1);
 const shifted=polT(polShift(P,t0),div(Q2,d2));
 const c2=shifted[0],c1=shifted[1],c0=shifted[2],a02=sq(A0),
 h=minus(times(Q3,a02),Q4);
 check(eq(c2,div(times(A0,minus(a02,Q4)),d2)),"true second-order pole coefficient");
 check(eq(c1,div(times(A1,h),d2)),"true first-order pole coefficient");
 check(eq(c0,times(A0,minus(div(times(Q3,sq(A1)),d2),Q1))),"true constant coefficient");
 check(h[0]&&eq(div(times(A0,minus(a02,Q4)),c2),d2)&&eq(div(times(c1,d2),h),A1),"exact point shape backread");
 check(eq(times(times(c2,plus(c0,A0)),sq(h)),times(times(Q3,sq(c1)),times(a02,minus(a02,Q4)))),"exact quintic law");
 const N=polM(P,polFlip(P)),d=polM(D,D),V=polM(d,polFlip(d));
 check(N.every((j,i)=>i%2===0||!j[0])&&V.every((j,i)=>i%2===0||!j[0]),"even exact functions");
 check(polAt(N,t0)[0]&&polAt(N,neg(t0))[0],"two uncancelled double poles");
 return {P,d,N,V,A0,t0};
}
const huge=10n**120n, M=new Map(); let pairs=0,coincidences=0,trueS=0,highWitness=null;
const cmp=(X,Y)=>pol0(polS(polM(X.N,Y.V),polM(Y.N,X.V)));
function go(R,T,k,lambda){
 const [s,n1,n2]=lev(R,k),[s2,m1,m2]=lev(T,k);if(!s||s!==s2||new Set([...R,...T]).size!==8)return;
 if(!n1||!n2||!m1||!m2||n1===-m1||n1===m1)return;
 const x=Q(n1,s),y=Q(n2,s),u=Q(m1,s),v=Q(m2,s),C=form(x,y,u,v);if(!C)return;
 const arg=K(0n,lambda), F=kd(polK(C.P,arg),polK(C.d,arg)), nu=nn(F);
 const calculatePoly=(p)=> p.reduce((a,c,i)=>plus(a,i%2===0?times(c,Q((2n*lambda*lambda)**BigInt(i/2))):Q0),Q0);
 check(eq(div(calculatePoly(C.N),calculatePoly(C.V)),nu),"same rational sampled norm");
 const key=nu.map(String).join("/");
 if(M.has(key)){check(cmp(M.get(key),C),"every collision of huge evaluations already has exact equal rational functions");coincidences++;}else M.set(key,C);
 pairs++;
 return nu;
}
for(const k of [0n,2n,-3n]){
 const b=new Map();let stop=0;
 for(let x=2n;x<=14n;x++)for(let y=2n;y<=14n;y++)for(let u=2n;u<=14n;u++)for(let v=2n;v<=14n;v++){
  const r=[x,y,u,v];if(new Set(r).size!==4)continue;
  const [s]=lev(r,k);if(!s)continue;if(!b.has(s))b.set(s,[]);b.get(s).push(r);
 }
 outer:for(const [s,B] of b)for(const R of B)for(const U of B)if(go(R,U,k,huge)){trueS++;if(++stop===180)break outer;}
}
const q=223n,L=83n+q*q*huge,nu=go([8n,6n,5n,17n],[15n,3n,16n,18n],0n,L);
check(nu&&valQ(nu,q)===-2,"same actual 4+1 marked finite witness at huge deterministic evaluation");
highWitness={s:"5084",old:[11,59,29,7],r:223,lambdaDigits:String(L).length,rationalNormValuation:valQ(nu,q)};
check(pairs>=500&&M.size>50&&coincidences>100,"substantial exact shape regression");
console.log({trueOctuples:pairs,allocatedFunctions:M.size,exactFunctionCoincidences:coincidences,highWitness});
