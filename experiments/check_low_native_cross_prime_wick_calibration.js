// Exact native physical labels, then independent local character-table checks.
const E = [149,152,2,59], C=1512, Q=11;
const targets=[
 {F:[72,9,87,66],p:41,q:71,t:-576378,h:32,i:19},
 {F:[60,11,61,24],p:41,q:29,t:-418528,h:9,i:13},
 {F:[198,204,6,90],p:311,q:17,t:523413}
];
const mod=(x,p)=>((x%p)+p)%p, f=x=>x*x*x;
function pow(x,a,p){let z=1;x=mod(x,p);while(a){if(a%2)z=z*x%p;x=x*x%p;a=Math.floor(a/2);}return z;}
const score=([a,y])=>f(a)-f(y), lev=R=>score(R)-score(R.slice(2));
const eps=3e-9;
const verify=(t,m)=>{if(!t)throw Error(m)};
function label(E,F,p,i,l) {
 const [a,y,A,Y]=E,[b,v,B,V]=F;
 const uv=[[a,y,b,v],[a,b,y,v]], lv=[[A,Y,B,V],[A,B,Y,V]];
 const evalPart=(e,ff)=>{
  const [x,y,u,v]=uv[e],[X,Y,U,V]=lv[ff],j=x-y,r=X-Y,k=u-v,s=U-V;
  const W=mod(f(x)-f(y)-f(X)+f(Y),p)*mod(j*k-r*s,p)%p;
  return [W,mod(j-r,p)*mod(k-s,p)%p,mod(k,p)*mod(s,p)%p];};
 const [u,d,w]=evalPart(i,l),[ret,b0]=evalPart(1-i,1-l);
 verify(u&&d&&w&&ret&&b0,'dead numeral/chart');
 return [ret*pow(b0,p-2,p)%p,u*d%p*w%p];
}
const exp=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const conj=z=>[z[0],-z[1]],add=(z,w)=>[z[0]+w[0],z[1]+w[1]];
const mul=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]],norm=z=>z[0]**2+z[1]**2;
const scale=(r,z)=>[r*z[0],r*z[1]];
const eq=(z,w,msg)=>verify(norm(add(z,scale(-1,w)))<eps**2,msg);
function phase([h,i],p){return scale(pow(i,(p-1)/2,p)===1?1:-1,exp(h/p));}
const rows=new Map(), all=[...E,...targets.flatMap(x=>x.F)];verify(lev(E)===C,'E level');
for(const x of targets){
 const {F,p,q}=x, tt=score(E)-score(F);
 verify(lev(F)===C&&tt===x.t&&tt&&tt%(p*Q*q)===0&&p!==q&&p!==Q&&q!==Q,'independent true marks');
 verify(new Set(all.flatMap(x=>[mod(x,p),mod(-x,p)])).size===2*all.length,'whole same palette signed injectivity');
 const native=label(E,F,p,0,0),old=label(E,F,Q,0,0),fresh=label(E,F,q,1,0);
 if(x.h)verify(native[0]===x.h&&native[1]===x.i,'literal inverse mark');
 const oldPhase=phase(old,Q), freshPhase=phase(fresh,q);
 x.hw=native; x.old=old; x.fresh=fresh; x.c=[oldPhase,mul(oldPhase,freshPhase)];
 if(!rows.has(p))rows.set(p,[]);
 rows.get(p).push(x);
}
verify((targets[0].h+targets[1].h)%41===0&&targets[0].i*targets[1].i%41===1,'literal inverse identity');
const sums=[], stats=[];
for(const [p,rs] of rows) {
 const gen=Array.from({length:p-2},(_,i)=>i+2).find(g=>new Set(Array.from({length:p-1},(_,t)=>pow(g,t,p))).size===p-1);
 const logs=new Map(Array.from({length:p-1},(_,t)=>[pow(gen,t,p),t]));
 let KK=[[0,0],[0,0]],BB=[[0,0],[0,0]],means=[[0,0],[0,0]],vk=0,vb=[0,0];
 const moments=[],active=[];
 for(let a=0;a<p;a++)for(let b=0;b<p-1;b++){
  const S=[[0,0],[0,0]];
  for(const x of rs) {
   const char=exp(a*x.hw[0]/p+b*logs.get(x.hw[1])/(p-1));
   S[0]=add(S[0],mul(x.c[0],char));S[1]=add(S[1],mul(x.c[1],char));
  }
  for(let j=0;j<2;j++)means[j]=add(means[j],S[j]);
  const k=mul(S[0],conj(S[1])), bt=mul(S[0],S[1]);KK[0]=add(KK[0],k);BB[0]=add(BB[0],bt);
  vk+=norm(S[1]); vb=add(vb,mul(S[1],S[1]));
  if(a&&b)active.push(S[1]);
 }
 const total=p*(p-1), sc=z=>scale(1/total,z);
 eq(sc(means[0]),[0,0],'literal null-mean');
 const cov=rs.reduce((s,x)=>add(s,mul(x.c[0],conj(x.c[1]))),[0,0]);
 let pc=[0,0], pb=[0,0];
 for(const x of rs)for(const y of rs)if((x.hw[0]+y.hw[0])%p===0&&x.hw[1]*y.hw[1]%p===1){
  pc=add(pc,mul(x.c[0],y.c[1]));pb=add(pb,mul(x.c[1],y.c[1]));
 }
 eq(sc(KK[0]),cov,'physical covariance');eq(sc(BB[0]),pc,'literal inverse covariance');eq(sc(vb),pb,'mixed self pseudo-covariance');
 verify(Math.abs(vk/total-rs.length)<eps,'diagonal mismatch');
 if(p===41)verify(Math.abs(norm(pb)-4)<eps,'antipodal fully eccentric example lost');
 const activeMean=scale(1/active.length,active.reduce(add,[0,0]));
 sums.push({p,rows:rs.length,active,fullVar:vk/total,pseudo:sc(vb)});
 stats.push({p,fullSelf:vk/total,pseudo:sc(vb),activeMean});
}
const [u,v]=sums;
// Remove BOTH entire prime buckets; the surviving expression is exactly the real cross term.
const fullCrossVariance=2*(u.fullVar*v.fullVar+mul(u.pseudo,conj(v.pseudo))[0]);
verify(Math.abs(fullCrossVariance-4)<eps,'true cross-prime variance');
const z=u.active.find(z=>norm(z)>2);verify(z,'nonzero old+fresh row term');
const prods=v.active.map(s=>2*mul(z,conj(s))[0]);
const min=Math.min(...prods), max=Math.max(...prods);verify(min<-2&&max>2,'both unrectified signs available');
console.log(JSON.stringify({E,C,Q,marks:targets.map(({F,p,q,t,hw,old,fresh})=>({F,p,q,t,hw,old,fresh})),stats,fullCrossVariance,min,max}));
