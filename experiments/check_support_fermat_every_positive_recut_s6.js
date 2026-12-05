// Exact modular Frobenius tests: all recuts of four actual pure-cube octets stay S6.
'use strict';

const mod=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let z=1,k=p-2;while(k){if(k%2)z=mod(z*x,p);x=mod(x*x,p);k=Math.floor(k/2);}return z;};
function det(A,p){A=A.map(a=>a.slice());let v=1;
 for(let i=0;i<A.length;i++){let k=i;while(k<A.length&&A[k][i]===0)k++;if(k===A.length)return 0;if(k!==i){[A[i],A[k]]=[A[k],A[i]];v=mod(-v,p);}const lead=A[i][i],a=inv(lead,p);v=mod(v*lead,p);
 for(let k=i+1;k<A.length;k++){const f=mod(A[k][i]*a,p);for(let j=i;j<A[k].length;j++)A[k][j]=mod(A[k][j]-f*A[i][j],p);}
 }return v;
}
function trim(a){while(a.length>0&&!a.at(-1))a.pop();return a;}
function add(a,b,p){const n=Math.max(a.length,b.length),c=[];for(let i=0;i<n;i++)c[i]=mod((a[i]||0)+(b[i]||0),p);return trim(c);}
function sc(a,s,p){return trim(a.map(x=>mod(x*s,p)));}
function mul(a,b,p){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],p);return trim(c);}
function rem(a,b,p){a=a.slice();let ib=inv(b.at(-1),p);while(a.length>=b.length){const f=mod(a.at(-1)*ib,p),i=a.length-b.length;for(let j=0;j<b.length;j++)a[i+j]=mod(a[i+j]-f*b[j],p);trim(a);}return a;}
function gcd(a,b,p){while(b.length)[a,b]=[b,rem(a,b,p)];return a.length?sc(a,inv(a.at(-1),p),p):[];}
function powm(a,k,r,p){let v=[1];while(k>0){if(k%2)v=rem(mul(v,a,p),r,p);a=rem(mul(a,a,p),r,p);k=Math.floor(k/2);}return v;}
function evalp(a,x,p){let c=0;for(let i=a.length-1;i>=0;i--)c=mod(c*x+a[i],p);return c;}
function resultantAt(c,x,p){const [_,b,d,e,f]=c,a=mod(b+d*x,p);
 const q=[mod(f*(b+d*x*x)+a*a,p),mod(2*a*e,p),mod(f*e+e*e,p)];
 const C=[mod(f*f*(b+d*x*x*x)-a*a*a,p),mod(-3*a*a*e,p),mod(-3*a*e*e,p),mod(f*f*e-e*e*e,p)];
 const [q0,q1,q2]=q,[c0,c1,c2,c3]=C;
 return det([[q2,q1,q0,0,0],[0,q2,q1,q0,0],[0,0,q2,q1,q0],[c3,c2,c1,c0,0],[0,c3,c2,c1,c0]],p);
}
function poly(c,p){
 if(c.some(x=>!x)||c.some((x,i)=>c.slice(i+1).some(y=>mod(x+y,p)===0)))return [];
 let a=[];
 for(let i=0;i<=6;i++){
  let b=[1],d=1;
  for(let j=0;j<=6;j++)if(i!==j){b=mul(b,[mod(-j,p),1],p);d=mod(d*(i-j),p);}
  a=add(a,sc(b,mod(inv(d,p)*resultantAt(c,i,p),p),p),p);
 }
 if(a.length!==7||gcd(a,a.slice(1).map((x,i)=>mod(x*(i+1),p)),p).length!==1)return [];
 for(let i=7;i<=8;i++)if(evalp(a,i,p)!==resultantAt(c,i,p))throw Error("degree");
 return sc(a,inv(a.at(-1),p),p);
}
function frob(a,p){const out=[],x=[0,1];let z=x;for(let i=1;i<=6;i++){z=powm(z,p,a,p);out.push(gcd(a,add(z,[0,p-1],p),p).length-1);}return out;}
const survey=(c,ps)=>{const results={};
for(const p of ps){const a=poly(c.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))),p); if(!a.length)continue;const f=frob(a,p).join('');if(!results[f])results[f]={p,a};}return results;};

const sgn=[1n,-1n,-1n,1n];
const getP=(E,F,t)=>{
 const X=E.map(BigInt), Y=F.map(BigInt),D=Y.map((z,i)=>z-X[i]);
 let a=0n,b=0n;
 for(let i=0;i<4;i++){a+=sgn[i]*D[i]**3n;b+=3n*sgn[i]*D[i]*X[i]**2n;}
 if(!a||!b||a===b)return [];
 const P=X.map((x,i)=>a*x+b*D[i]);const c=P.map((x,i)=>sgn[i]*x**3n).concat([-BigInt(t)*a**3n]);
 if(c.some(x=>!x)||c.some((x,i)=>c.slice(i+1).some(y=>x+y===0n)))return [];
 const gcd=(a,b)=>{if(a<0)a=-a;if(b<0)b=-b;for(;b;)[a,b]=[b,a%b];return a;};
 const g=c.reduce(gcd);return c.map(z=>z/g);
};
function rows(N){
 const R={};
 for(let a=1;a<=N;a++)for(let b=1;b<=N;b++)for(let c=b+1;c<=N;c++)for(let d=a+1;d<=N;d++){
  if((new Set([a,b,c,d])).size!==4)continue;
  const t=a**3-b**3-c**3+d**3;
  if(!t)continue; (R[t]??=[]).push([a,b,c,d]);
 }return R;
}
function primes(lo,hi){
 const ps=[];for(let p=lo;p<=hi;p++)if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))ps.push(p);return ps;
}

function score(A){return A[0]**3-A[1]**3-A[2]**3+A[3]**3;}
function allcuts(E,F){
 const P=[E[0],E[3],F[1],F[2]],M=[E[1],E[2],F[0],F[3]];
 const pp=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pp.push([i,j]);
 const rows=[];
 for(const a of pp){
  if(a[0]!==0)continue; // global complement and opposite signs are isomorphic
  const ar=[0,1,2,3].filter(i=>!a.includes(i));
  for(const b of pp){
   const br=[0,1,2,3].filter(i=>!b.includes(i));
   const E=[P[a[0]],M[b[0]],M[b[1]],P[a[1]]];
   for(let sd=0;sd<2;sd++)for(let sm=0;sm<2;sm++){
    const F=[M[br[sd]],P[ar[sm]],P[ar[1-sm]],M[br[1-sd]]];
    rows.push([E,F]);
   }
  }
 }
 return rows;
}
const primeset=primes(11,631);
function cert(E,F){
 const t=score(E);
 if(score(F)!==t)throw Error("not a record");
 if(t===0)return {bad:"t=0"};
 const c=getP(E,F,t);
 if(!c.length)return {bad:"third point closed"};
 const W={};
 for(const p of primeset){
   const a=poly(c.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))),p);
   if(!a.length)continue; const f=frob(a,p).join("");
   if(f==="000006"&&!W.irred) W.irred=p;
   if(f==="111161"&&!W.five) W.five=p;
   if((f==="464646"||f==="134316")&&!W.trans) W.trans=p;
   if(W.irred&&W.five&&W.trans)return W;
 }
 return {missing:W};
}
function run(E,F){
 let A=allcuts(E,F).map(([a,b])=>({a,b,...cert(a,b)}));
 return {E,F,full:A.filter(a=>a.irred).length,exceptions:A.filter(a=>!a.irred),A};
}

// Four physically private original octets in the same old (p,t) table.
const top=[[1,9,25,26],[82,76,193,192]],bot=[[83,85,42,49],[187,223,142,195]];
const p0=1223;
const EQ=(a,b,m)=>{if(a!==b)throw Error(m+': '+a+' != '+b);};
const OK=(x,m)=>{if(!x)throw Error(m);};
const all=[...top.flat(),...bot.flat()],signed=all.flatMap(x=>[x,-x]);
EQ(new Set(all).size,16,'all palette roots originally private');
EQ(new Set(signed.map(x=>mod(x,p0))).size,32,'old raw isolation');
EQ(new Set(signed.map(x=>mod(x**3,p0))).size,32,'old signed cubic-score isolation');
const Q=(x,y)=>x*x+x*y+y*y;
const splitPhi=([x,y],[z,w],p)=>[
 mod(mod((x-y)*Q(z,w)-(z-w)*Q(x,y),p)*mod(z**3-x**3,p),p),
 mod((z-x)*Q(w,y)-(w-y)*Q(z,x),p)];
const maxima={irred:0,five:0,trans:0},table=[];
let total=0,q=11;
for(const E of top)for(const F of bot){
 EQ(score(E),p0,'actual old E');EQ(score(F),p0,'actual old F');
 const j=E[0]-E[1],k=E[2]-E[3],r=F[0]-F[1],s=F[2]-F[3];
 const g=E[0]**3-E[1]**3,G=F[0]**3-F[1]**3;
 const hD=mod((j-r)*(k-s),q),hN=mod(mod(g-G,q)*mod(j*k-r*s,q),q);
 OK(hD,'actual q charts live');EQ(hN,mod(5*hD,q),'same true q=11 horizontal value');
 for(const X of [E,F]){
  const J=X[0]-X[1],K=X[2]-X[3],S=X[0]**3-X[1]**3;
  EQ(mod(S-6*J,q),2,'first original isotropic coordinate');
  EQ(mod(J*K-5*inv(6,q)*K,q),7,'second original isotropic coordinate');
 }
 const a=E.slice(0,2),b=E.slice(2),c=F.slice(0,2),d=F.slice(2);
 for(const q0 of [p0,q])for(const w of [splitPhi(a,b,q0),splitPhi(c,d,q0),splitPhi(a,c,q0),splitPhi(b,d,q0)])OK(w[0]*w[1],'four original angular words live');
 const out=run(E,F);EQ(out.full,72,'all representative genuine recuts');
 for(const w of out.A){total++;for(const k of Object.keys(maxima))maxima[k]=Math.max(maxima[k],w[k]);}
 table.push({E,F,recuts:out.full,witnesses:out.A.map(a=>[a.irred,a.five,a.trans])});
}
EQ(total,288,'no skipped degenerate cut');
console.log(JSON.stringify({original:{p:p0,t:p0,q,h:5},total,maxima,summary:table.map(({E,F,recuts})=>({E,F,recuts}))}));

