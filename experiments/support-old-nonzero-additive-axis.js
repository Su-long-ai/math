'use strict';
const ok=(b,m)=>{if(!b)throw Error(m);}, mod=(x,p)=>(x%p+p)%p;
const f=x=>x**3,g=([x,y])=>f(x)-f(y),d=([x,y])=>x-y,Q=(x,y)=>x*x+x*y+y*y;
function invs(p){const a=[0];for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(mod(i*j,p)===1){a[i]=j;break;}return a;}
const p=47,t=-741895,E=[[67,62],[93,3]],F=[[13,5],[119,98]],inv=invs(p);
const R=([[x,y],[u,v]])=>[[x,u],[y,v]];
const H=(E,F)=>{
 const [j,k,r,s]=[...E,...F].map(d),U=mod(g(E[0])-g(F[0]),p),P=mod(j*k-r*s,p);
 ok([j-r,k-s,U].every(x=>mod(x,p)!==0),'true old literal additive unit charts');
 return mod(U*P*inv[mod((j-r)*(k-s),p)],p);
};
function VUnits([x,y],[u,v]){
 const j=x-y,r=u-v,N=j*Q(u,v)-r*Q(x,y),D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
 return [f(u)-f(x),N,D].every(x=>mod(x,p)!==0);
}
const h0=H(E,F),h1=H(R(E),R(F));
ok([E,F,R(E),R(F)].every(A=>g(A[0])-g(A[1])===t)&&t%p===0,'same actual old integer carry before/after the one physical alternate');
ok(h0===0&&h1===32,'the actual old additive zero becomes nonzero by one fixed recut');
ok([[E,F],[R(E),R(F)]].every(([e,c])=>VUnits(e[0],e[1])&&VUnits(c[0],c[1])&&VUnits(e[0],c[0])&&VUnits(e[1],c[1])),'all literal old V charts are live');
let checked=0,twoRoots=0;
for(const p of [29,41,47,67]){
 const inv=invs(p),m=x=>mod(x,p);
 let seed=131047+p;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
 for(let t=0;t<4800;t++){
  const j=1+rand(p-1),r=1+rand(p-1),k=1+rand(p-1),kp=1+rand(p-1);
  const h=1+rand(p-1),G=1+rand(p-1),Gp=1+rand(p-1);
  if(j===r||k===kp&&G===Gp)continue;
  let roots=0;
  for(let s=1;s<p;s++){
   if([k-s,kp-s,j*k-r*s,j*kp-r*s].some(z=>m(z)===0))continue;
   const Ha=m(G-h*(j-r)*(k-s)*inv[m(j*k-r*s)]),Hb=m(Gp-h*(j-r)*(kp-s)*inv[m(j*kp-r*s)]);
   if(Ha===Hb)roots++;
  }
  ok(roots<=(k===kp?0:2),'two source incidence curves do not have a common genuine component');
  if(roots===2)twoRoots++;
  checked++;
 }
}
ok(checked>10000&&twoRoots>1000,'completed many genuinely nontrivial incidence samples');
if(require.main===module)process.stdout.write(JSON.stringify({p,t,h0,h1,checked,twoRoots})+'\n');
