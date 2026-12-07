// A true eight-root edge at each incidence of one sixteen-root clean square.
// The four residues are read from the actual old cubic graph; no synthetic labels.
const assert=require('node:assert/strict');
const E=[[44,20,64,57],[201,122,196,107]], F=[[29,24,22,7],[90,48,103,78]];
const primes=[233,257], Q=13, C=250, f=x=>x**3+x;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(x,p)=>(x%p+p)%p, mul=(xs,p)=>xs.reduce((r,x)=>r*mod(x,p)%p,1);
const inv=(a,p)=>{for(let b=1;b<p;b++)if(mod(a*b,p)===1)return b;throw Error('nonunit')};
const getlog=p=>{
 for(let a=2;a<p;a++){
  const t=new Map;for(let y=1,i=0;i<p-1;i++,y=y*a%p)t.set(y,i);
  if(t.size===p-1)return t;
 }
 throw Error('not prime');
};
function gs([x,y]){return f(x)-f(y)}
function ports([x,y,X,Y],[u,v,U,V],p){
 const j=x-y,r=X-Y,k=u-v,s=U-V;
 const A=x-u,b=y-v,c=X-U,d=Y-V;
 const B=mul([C,j*k-r*s],p),H=mul([B,inv((j-r)*(k-s),p)],p);
 const I=mul([B,j-r,k-s,k,s],p);
 const h=mul([f(x)-f(X)-f(u)+f(U),A*b-c*d,inv((A-c)*(b-d),p)],p);
 assert(h&&I&&H&&B);
 return {h,I,H,B};
}
const roots=[...E,...F].flat(), sortedGS=[...E,...F].map(gs);
assert.equal(new Set(roots).size,16);
assert.equal(new Set(sortedGS).size,4);
for(const W of [...E,...F])assert.equal(gs(W)-gs(W.slice(2)),C);
const P=(i,j,p)=>ports(E[i],F[j],p);
for(let j=0;j<2;j++){
 const p=primes[j],rg=roots.map(x=>Math.min(mod(x,p),mod(-x,p)));
 assert(!rg.includes(0));assert.equal(new Set(rg).size,16);
 for(let i=0;i<2;i++){
  const lag=gs(E[i])-gs(F[j]);assert(lag!==0);assert.equal(mod(lag,p*Q),0);
  P(i,j,p);
 }
 assert.notDeepEqual([P(0,j,p).H,P(0,j,p).B],[P(1,j,p).H,P(1,j,p).B]);
}
const path=[[0,0,1],[1,0,-1],[1,1,1],[0,1,-1]], logQ=getlog(Q);
const old=path.map(([i,j,sgn])=>[P(i,j,Q),sgn]);
let win;
for(let a=1;a<Q&&!win;a++)for(let b=1;b<Q-1&&!win;b++){
 if(gcd(b,Q-1)!==1)continue;
 const phi=old.reduce((v,[o,s])=>v+s*(a*o.h/Q+b*logQ.get(o.I)/(Q-1)),0);
 if(Math.cos(2*Math.PI*phi)>0.01)win={a,b,phi,real:Math.cos(2*Math.PI*phi)};
}
assert(win);
const L=(primes[0]-1)*(primes[1]-1)/gcd(primes[0]-1,primes[1]-1);
const modes={};
for(const key of ['I','H','B']){
 const logs=Object.fromEntries(primes.map(p=>[p,getlog(p)]));
 const residue=mod(path.reduce((v,[i,j,sgn])=>v+sgn*logs[primes[j]].get(P(i,j,primes[j])[key])*(L/(primes[j]-1)),0),L);
 let re=0,im=0;for(let b=0;b<L;b++){re+=Math.cos(2*Math.PI*b*residue/L);im+=Math.sin(2*Math.PI*b*residue/L);}
 assert(Math.abs(re/L-(residue===0?1:0))<1e-8);assert(Math.abs(im/L)<1e-8);
 modes[key]=residue;
}
assert(modes.H||modes.B);
const additivePeriod=primes[0]*primes[1];
const additiveResidue=mod(path.reduce((v,[i,j,sgn])=>v+sgn*P(i,j,primes[j]).h*(additivePeriod/primes[j]),0),additivePeriod);
assert(additiveResidue||modes.I); assert(primes.every((p,j)=>P(0,j,p).h!==P(1,j,p).h));
let am=0;for(let a=0;a<additivePeriod;a++)am+=Math.cos(2*Math.PI*a*additiveResidue/additivePeriod);
assert(Math.abs(am/additivePeriod-(additiveResidue===0?1:0))<1e-8);
// The off-diagonal 2x2 Gram has entries equal to the sum of the two
// physical wedge phases, with reverse conjugation. The two same-column
// backtracks contribute 4; the two physically different columns 4 cos(phi).
let kr=0,ki=0;
for(let j=0;j<2;j++){
 const s=P(0,j,Q),t=P(1,j,Q);
 const phi=2*Math.PI*(win.a*(s.h-t.h)/Q+win.b*(logQ.get(s.I)-logQ.get(t.I))/(Q-1));
 kr+=Math.cos(phi);ki+=Math.sin(phi);
}
assert(Math.abs(2*(kr*kr+ki*ki)-4-4*win.real)<1e-9);
console.log(JSON.stringify({C,Q,primes,sortedGS,distinctPhysicalRoots:roots.length,oldAdditive:win.a,oldMellin:win.b,oldRealCurl:win.real,commonMellinPeriod:L,curlResidues:modes,additivePeriod,additiveResidue,note:'Finite true square, not an asymptotic positive cycle estimate.'}));
