// node auxiliary/B04/experiments/b04_common_t_T_two_cycle_commutator.js
'use strict';
const p=20231;
const P=x=>x*x*x+x;
const mod=x=>((x%p)+p)%p;
const inv=x=>{
  x=mod(x);
  if(!x) throw new Error('nonunit');
  let oldR=p,r=x,oldS=0,s=1;
  while(r){const q=Math.floor(oldR/r);[oldR,r]=[r,oldR-q*r];[oldS,s]=[s,oldS-q*s];}
  if(oldR!==1) throw new Error('nonunit');
  return mod(oldS);
};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const eq=(x,m)=>{if(!x)throw new Error(m);};
const isPrime=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
eq(isPrime(p),'p is prime');
const cycleF=[[29,6,44,41],[6,35,45,20],[35,29,28,2]];
const cycleG=[[29,41,44,6],[41,48,50,35],[48,29,17,37]];
const q=(u,v)=>u*u+u*v+v*v+1;

function auditEdge(edge){
  const [D,C,A,B]=edge;
  const t=P(A)-P(B)-P(C)+P(D);
  const s=A+D,r=B+C,aa=A*A-A*D+D*D+1,bb=B*B-B*C+C*C+1;
  const g0=gcd(s,r),h0=gcd(aa,bb);
  eq(t===40462,'common exact t');
  eq(g0===1&&h0===2,'common gcd factors');
  eq(t/(g0*h0)===p,'common primitive determinant T=p');
  eq([s,r,aa,bb].every(x=>mod(x)!==0),'primitive entries are p-units');
  const etaNumerator=P(A)%p+P(D)%p-P(B)%p-P(C)%p;
  eq(etaNumerator===0,'common residue borrow eta=0');
  const etaLift=Math.floor(P(A)/p)+Math.floor(P(D)/p)-Math.floor(P(B)/p)-Math.floor(P(C)/p);
  eq(etaLift===2,'common lifted shift second coordinate K-eta=2');
  const alpha=mod((A-B)*inv(C-D)),L=mod((B-D)*inv(C-D));
  eq(alpha!==0&&alpha!==1&&L!==0,'generic switch chart');
  const A1=mod(2*alpha*L+alpha*alpha-1);
  const A2=mod(3*alpha*L*L+3*alpha*alpha*L+alpha**3-1);
  const W=mod(3*D),Wp=mod(3*C),Delta=mod(Wp-W);
  const conic=mod(A2*Delta*Delta+3*A1*W*Delta+3*(alpha-1)*(W*W+3));
  eq(conic===0,'actual physical point lies on its switch conic');
  const mu=mod(Wp*inv(W));
  const Q=mod(A2*(mu-1)*(mu-1)+3*A1*(mu-1)+3*(alpha-1));
  const Qp=mod(2*A2*(mu-1)+3*A1);
  eq(Qp!==0,'finite unramified tangent chart');
  const ell=mod(mu-2*Q*inv(Qp));
  const g=mod(P(A)-P(B)),cross=mod(P(C)-P(A));
  const Omega=(A-B)*q(C,D)-(C-D)*q(A,B);
  const phase=mod(Omega*inv(g));
  const beta=mod((L+alpha-1)*inv(L));
  eq(g!==0&&cross!==0&&Omega%p!==0,'nonzero arithmetic colors');
  const c10=mod(-2*A2*Delta+3*A1*(-W+Delta)+6*(alpha-1)*W);
  const c01=mod(2*A2*Delta+3*A1*W);
  const c20=mod(A2-3*A1+3*(alpha-1));
  const c11=mod(-2*A2+3*A1),c02=A2;
  eq(c01!==0,'local graph projection is unramified');
  return {D,C,A,B,t,g0,h0,T:t/(g0*h0),eta:0,etaLift,alpha,L,A1,A2,W,Wp,Delta,mu,Q,Qp,ell,g,cross,Omega,phase,beta,s,r,aa,bb,c10,c01,c20,c11,c02};
}
function localMap(edge,N=5){
  const e=auditEdge(edge),a=Array(N+1).fill(0);
  a[1]=mod(-e.c10*inv(e.c01));
  for(let n=2;n<=N;n++){
    let square=0;
    for(let i=1;i<n;i++)square=mod(square+a[i]*a[n-i]);
    const rhs=mod((n===2?e.c20:0)+e.c11*a[n-1]+e.c02*square);
    a[n]=mod(-rhs*inv(e.c01));
  }
  eq(a[1]===e.ell,'tangent color equals local derivative');
  return a;
}
function mul(a,b,N){
  const out=Array(N+1).fill(0);
  for(let i=0;i<=N;i++)for(let j=0;i+j<=N;j++)out[i+j]=mod(out[i+j]+a[i]*b[j]);
  return out;
}
function compose(g,f,N){
  const out=Array(N+1).fill(0);let power=[1,...Array(N).fill(0)];
  for(let k=0;k<=N;k++){for(let i=0;i<=N;i++)out[i]=mod(out[i]+g[k]*power[i]);power=mul(power,f,N);}
  return out;
}
function inverseSeries(f,N){
  eq(f[1]!==0,'invertible return germ');
  const g=Array(N+1).fill(0);g[1]=inv(f[1]);
  for(let n=2;n<=N;n++){const tmp=compose(f,g,N);g[n]=mod(-tmp[n]*inv(f[1]));}
  return g;
}
function cycleInfo(cycle){
  eq(cycle.every((e,i)=>e[1]===cycle[(i+1)%cycle.length][0]),'closed directed cycle');
  const edges=cycle.map(auditEdge),graph=cycle.map(e=>e[0]);
  eq(new Set(graph).size===cycle.length,'simple graph cycle');
  const roots=[...new Set(cycle.flat())].sort((a,b)=>a-b);
  eq(roots.length===3*cycle.length,'all 3L physical roots distinct within cycle');
  for(const label of ['g','cross','phase','beta','ell']){
    const vals=edges.map(e=>e[label]);
    eq(new Set(vals).size===cycle.length,label+' rainbow within cycle');
  }
  return {edges,graph,roots};
}
function cycleGerm(cycle,N=5){
  let out=[0,1,...Array(N-1).fill(0)];
  const edgeGerms=[];
  for(const edge of cycle){const local=localMap(edge,N);edgeGerms.push(local);out=compose(local,out,N);}
  return {germ:out,edgeGerms};
}
const Finfo=cycleInfo(cycleF),Ginfo=cycleInfo(cycleG);
const rootIntersection=Finfo.roots.filter(x=>Ginfo.roots.includes(x));
const graphIntersection=Finfo.graph.filter(x=>Ginfo.graph.includes(x));
eq(graphIntersection.join(',')==='29','one common graph anchor');
eq(rootIntersection.join(',')==='6,29,35,41,44','exact physical root intersection');
for(const label of ['g','cross','phase','beta','ell']){
  const vals=new Set(Finfo.edges.map(e=>e[label]));
  eq(Ginfo.edges.every(e=>!vals.has(e[label])),label+' labels disjoint across cycles');
}
const N=5,F=cycleGerm(cycleF,N).germ,G=cycleGerm(cycleG,N).germ;
const comm=compose(inverseSeries(F,N),compose(inverseSeries(G,N),compose(F,G,N),N),N);
const kappa2=mod(G[2]*(1-F[1])*inv(G[1])+F[2]*(G[1]-1)*inv(F[1]));
eq(comm[1]===1,'commutator tangent to identity');
eq(comm[2]===kappa2,'quadratic commutator formula');
eq(kappa2===728&&kappa2!==0,'nonzero second commutator jet');
eq(F.join(',')==='0,4810,5110,16277,4243,11705','cycle F return germ');
eq(G.join(',')==='0,1314,19291,6896,9485,15904','cycle G return germ');
eq(comm.join(',')==='0,1,728,4855,4554,1035','commutator series');
console.log(JSON.stringify({p,polynomial:'X^3+X',t:40462,T:p,K:2,eta:0,commonLiftShift:[0,2],cycleF:Finfo,cycleG:Ginfo,rootIntersection,graphIntersection,returnGerms:{F,G},commutator:comm,kappa2,scope:'Finite exact common-(p,t,T,eta) witness. Both cycles have length three and are rainbow in five labels; four non-anchor physical roots are reused across cycles. Not an asymptotic saving or scalar-eighth closure.'},null,2));