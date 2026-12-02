// node auxiliary/B04/experiments/b04_alternating_even_shared_anchor_higher_jet.js
'use strict';
const p=59,M=400,n=20,t0=159182,T0=79591,K=t0/p;
const P=x=>x*x*x+x,q=(u,v)=>u*u+u*v+v*v+1;
const mod=x=>((x%p)+p)%p;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const inv=x=>{x=mod(x);if(!x)throw Error('zero denominator');let a=p,b=x,u=0,v=1;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}if(a!==1)throw Error('nonunit');return mod(u);};
const eq=(v,m)=>{if(!v)throw Error(m);};
const isPrime=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
eq(isPrime(p)&&t0%p===0&&T0%p===0,'prime and divisibility');
eq(t0/2===T0&&K===2698,'exact determinant and quotient');
const cycles=[
 {name:'F',vertices:[84,43,47,65],companions:[[71,101],[80,69],[24,13],[99,79]],startParity:1},
 {name:'G',vertices:[84,101,67,121],companions:[[71,43],[105,120],[137,108],[59,107]],startParity:1}
];
function edgeData(edge){
 const [D,C,A,B]=edge,t=P(A)-P(B)-P(C)+P(D);
 const s=A+D,r=B+C,aa=A*A-A*D+D*D+1,bb=B*B-B*C+C*C+1;
 const g0=gcd(s,r),h0=gcd(aa,bb);
 const residueBorrow=P(A)%p+P(D)%p-P(B)%p-P(C)%p;
 const liftBorrow=Math.floor(P(A)/p)+Math.floor(P(D)/p)-Math.floor(P(B)/p)-Math.floor(P(C)/p);
 eq(t===t0&&g0===1&&h0===2&&t/(g0*h0)===T0,'common exact native cell');
 eq(residueBorrow===0&&liftBorrow===K,'common full lift');
 eq([s,r,aa,bb].every(x=>mod(x)!==0),'primitive entries p-units');
 const alpha=mod((A-B)*inv(C-D)),L=mod((B-D)*inv(C-D));
 eq(alpha!==0&&alpha!==1&&L!==0,'generic shape chart');
 const A1=mod(2*alpha*L+alpha*alpha-1),A2=mod(3*alpha*L*L+3*alpha*alpha*L+alpha**3-1);
 const W=mod(3*D),Wp=mod(3*C),Delta=mod(Wp-W);
 const conic=mod(A2*Delta*Delta+3*A1*W*Delta+3*(alpha-1)*(W*W+3));
 eq(conic===0,'actual physical switch conic');
 const c10=mod(-2*A2*Delta+3*A1*(-W+Delta)+6*(alpha-1)*W);
 const c01=mod(2*A2*Delta+3*A1*W),c20=mod(A2-3*A1+3*(alpha-1));
 const c11=mod(-2*A2+3*A1),c02=A2;
 eq(c01!==0,'unramified local graph');
 const mu=mod(Wp*inv(W)),Q=mod(A2*(mu-1)*(mu-1)+3*A1*(mu-1)+3*(alpha-1));
 const Qp=mod(2*A2*(mu-1)+3*A1);eq(Qp!==0,'finite tangent chart');
 const ell=mod(mu-2*Q*inv(Qp));
 const g=mod(P(A)-P(B)),cross=mod(P(C)-P(A));
 const Omega=(A-B)*q(C,D)-(C-D)*q(A,B);
 eq(g!==0&&cross!==0&&Omega%p!==0,'nonzero B04 colors');
 const phase=mod(Omega*inv(g)),beta=mod((L+alpha-1)*inv(L));
 const h=D-C-B+A,AA=(D-C)*(A-B),BB=(D-B)*(A-C),CC=(D+A)*(C+B);
 const R=AA*BB,j=D-C,k=A-B,S=D+C,U=A+B,N=j*S*S+k*U*U;
 return {edge,t,g0,h0,T: t/(g0*h0),s,r,aa,bb,units:[s,r,aa,bb].map(mod),
  residueBorrow,liftBorrow,alpha,L,A1,A2,W,Wp,Delta,conic,c10,c01,c20,c11,c02,
  g,cross,Omega,phase,beta,ell,h,A:AA,B:BB,C:CC,R,N};
}
function mul(a,b,N){const o=Array(N+1).fill(0);for(let i=0;i<=N;i++)for(let j=0;i+j<=N;j++)o[i+j]=mod(o[i+j]+a[i]*b[j]);return o;}
function compose(g,f,N){const o=Array(N+1).fill(0);let pow=[1,...Array(N).fill(0)];for(let k=0;k<=N;k++){for(let i=0;i<=N;i++)o[i]=mod(o[i]+g[k]*pow[i]);pow=mul(pow,f,N);}return o;}
function inverseSeries(f,N){eq(f[1]!==0,'invertible series');const g=Array(N+1).fill(0);g[1]=inv(f[1]);for(let d=2;d<=N;d++){const tmp=compose(f,g,N);g[d]=mod(-tmp[d]*inv(f[1]));}return g;}
function localGerm(edge,N=5){
 const d=edgeData(edge),a=Array(N+1).fill(0);a[1]=mod(-d.c10*inv(d.c01));
 for(let deg=2;deg<=N;deg++){let sq=0;for(let i=1;i<deg;i++)sq=mod(sq+a[i]*a[deg-i]);const rhs=mod((deg===2?d.c20:0)+d.c11*a[deg-1]+d.c02*sq);a[deg]=mod(-rhs*inv(d.c01));}
 eq(a[1]===d.ell,'tangent equals local derivative');return a;
}
function nativeEdge(x,y,c,d,parity){return parity===0?[x,y,c,d]:[y,x,d,c];}
function cycleReturn(cyc,N=5){
 let out=[0,1,...Array(N-1).fill(0)],edges=[],steps=[];
 for(let i=0;i<4;i++){const x=cyc.vertices[i],y=cyc.vertices[(i+1)%4],[c,d]=cyc.companions[i];const parity=(cyc.startParity+i)%2;
  const e=nativeEdge(x,y,c,d,parity),f=localGerm(e,N),step=parity===0?f:inverseSeries(f,N);
  edges.push(e);steps.push(step);out=compose(step,out,N);}
 return {germ:out,edges,steps};
}
function roots(cyc){return new Set([...cyc.vertices,...cyc.companions.flat()]);}
function turns(cyc){
 const tr=[];for(let i=0;i<4;i++){const x=cyc.vertices[i],y=cyc.vertices[(i+1)%4],[c,d]=cyc.companions[i];tr.push([x,y,d,c]);}
 const Sigma=tr.map(([x,y,c,d])=>P(x)+P(y)-P(c)-P(d));
 const rho=tr.map(([x,y,c,d])=>mod(P(y)-P(d)));
 const levels=tr.map(([x,y,c,d])=>P(x)-P(y)-P(c)+P(d));
 const D=tr.map((r,i)=>P(r[3])-P(tr[(i+1)%4][2]));
 const delta=Sigma.map((v,i)=>(Sigma[(i+1)%4]-v)/2);
 eq(delta.every((v,i)=>Number.isInteger(v)&&v===D[i]),'exact midpoint turn identity');
 eq(levels.every((v,i)=>v===(i%2===0?-t0:t0)),'alternating traversal signs');
 eq(new Set(rho).size===4&&rho.every(v=>v!==0),'rainbow nonzero cross row');
 return {tr,Sigma,rho,levels,D,delta};
}
const reports=cycles.map(cyc=>{
 const ret=cycleReturn(cyc),turn=turns(cyc),data=ret.edges.map(edgeData);
 for(const lab of ['g','cross','phase','beta','alpha'])eq(new Set(data.map(d=>d[lab])).size===4,lab+' rainbow');
 eq(new Set(data.map(d=>d.phase+','+d.ell)).size===4,'tangent-refined rainbow');
 eq(new Set(data.map(d=>d.Omega)).size===4,'integer Omega rainbow');
 const rt=[...roots(cyc)].sort((a,b)=>a-b);eq(rt.length===12&&rt.every(x=>x<=137),'12 distinct physical roots');
 for(const lab of ['A','B','C','R','Omega','N'])eq(new Set(data.map(d=>d[lab])).size===4,'A05 '+lab+' rainbow');
 eq(new Set(data.map(d=>d.h)).size<4,'recorded A05 h collision');
 return {name:cyc.name,vertices:cyc.vertices,roots:rt,nativeEdges:ret.edges,edgeData:data,turn,returnGerm:ret.germ,steps:ret.steps};
});
const F=reports[0].returnGerm,G=reports[1].returnGerm,N=5;
const comm=compose(inverseSeries(F,N),compose(inverseSeries(G,N),compose(F,G,N),N),N);
const k2=mod(G[2]*(1-F[1])*inv(G[1])+F[2]*(G[1]-1)*inv(F[1]));
eq(F[1]===3&&G[1]===3&&F[2]===36&&G[2]===36&&k2===0,'same first two jets and zero kappa2');
const k3=mod((F[3]-G[3])*(F[1]*F[1]-1)*inv(F[1]));
eq(k3===31&&comm[3]===31,'first active cubic commutator coefficient');
eq(F.join(',')==='0,3,36,39,23,15','F return map');
eq(G.join(',')==='0,3,36,20,8,16','G return map');
eq(comm.join(',')==='0,1,0,31,48,9','commutator through degree five');
const graphI=cycles[0].vertices.filter(x=>cycles[1].vertices.includes(x));
const rootI=[...roots(cycles[0])].filter(x=>roots(cycles[1]).has(x)).sort((a,b)=>a-b);
eq(graphI.join(',')==='84'&&rootI.join(',')==='43,71,84,101','shared-anchor/root intersection');
const eF=new Set(reports[0].nativeEdges.map(e=>e.join(','))),eG=new Set(reports[1].nativeEdges.map(e=>e.join(',')));
eq([...eF].every(e=>!eG.has(e)),'native edge-disjointness');
const allD=reports.flatMap(r=>r.turn.D);
eq(gcd(...allD)===2&&allD.every(x=>x%2===0&&mod(x)!==0),'common m=2 p-unit turns');
const union=new Set([...roots(cycles[0]),...roots(cycles[1])]);
eq(union.size===20&&M===n*n,'M=n^2 support normalization');
console.log(JSON.stringify({p,M,n,t:t0,K,T:T0,g0:1,h0:2,eta:0,liftShift:[0,K],cycles:reports,graphIntersection:graphI,physicalIntersection:rootI,turnModulus:2,returnGerms:{F,G},commutator:comm,kappa2:k2,kappa3:k3,scope:'Finite exact-selector edge-disjoint C4 pair. B04 colors and A05 A,B,C,R,Omega,N are rainbow; A05 h is not. No growing family or aggregate closure.'},null,2));