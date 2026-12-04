'use strict';
const mod=(x,q)=>(x%q+q)%q, assert=(x,m)=>{if(!x)throw new Error(m);};
function inv(a,q){let b=q,x=1n,y=0n;a=mod(a,q);while(b){const d=a/b;[a,b]=[b,a-d*b];[x,y]=[y,x-d*y];}assert(a===1n,'unit');return mod(x,q);}
const div=(a,b,q)=>mod(a*inv(b,q),q);
const g=([x,y])=>x**3n-y**3n, d=([x,y])=>x-y, mid=([x,y])=>x+y;
const quad=(x,y)=>x*x+x*y+y*y;
const xN=(a,b)=>{const [x,y]=a,[u,v]=b,j=x-y,r=u-v;
  return [(u**3n-x**3n)*(j*quad(u,v)-r*quad(x,y)),(u-x)*quad(v,y)-(v-y)*quad(u,x)];};
const E=[[59n,12n],[362n,148n]],F=[[31n,355n],[129n,142n]],a=5n,p=30029n,q=137n;
const [j,k,r,s]=[...E,...F].map(d),m=j-k,mp=r-s,S=j+r,t=g(E[0])-g(E[1]);
assert(t===g(F[0])-g(F[1])&&t%p===0n&&t%q!==0n,'true original level');
assert(new Set(E.flat().concat(F.flat())).size===8,'eight true positive roots');
assert([m-mp,S-2n*a,k+s,k-s,j-a,r-a].every(x=>mod(x,q)!==0n),'live Möbius gates');
function liftSqrt(target,known,q,e){let y=mod(known,q),pow=q;
  assert(mod(y*y-target,q)===0n&&y!==0n,'given smooth base branch');
  for(let i=1;i<e;i++){
    assert((target-y*y)%pow===0n,'previous level lift');
    y+=pow*div((target-y*y)/pow,2n*y,q);pow*=q;
  }
  assert(mod(y*y-target,pow)===0n,'lift identity');return y;
}
function chart(jj,e){
 const Q=q**BigInt(e),KE=div(g(E[0]),(j-a)**2n,Q),KF=div(g(F[0]),(r-a)**2n,Q);
 const rr=mod(S-jj,Q),kk=mod(jj-m,Q),ss=mod(rr-mp,Q);
 const G=mod(KE*(jj-a)**2n,Q),H=mod(KF*(rr-a)**2n,Q);
 function chord(gap,score,b){
    const y2=div(4n*score-gap**3n,3n*gap,Q),y=liftSqrt(y2,mid(b),q,e);
    const out=[div(y+gap,2n,Q),div(y-gap,2n,Q)];
    assert(mod(g(out)-score,Q)===0n&&mod(d(out)-gap,Q)===0n,'true branch score-gap Hensel');
    return out;
 }
 const el=chord(jj,G,E[0]), il=chord(kk,G-t,E[1]), fl=chord(rr,H,F[0]), jl=chord(ss,H-t,F[1]);
 const hh=mod((G-H)*(div(rr,jj-rr,Q)+div(kk,kk-ss,Q)),Q);
 const [u,v,w,z]=[xN(el,fl),xN(il,jl),xN(el,il),xN(fl,jl)].map(([A,B])=>div(A,B,Q));
 const V=div(u*v,w*z,Q); assert(mod(V,q)!==0n,'literal V unit');
 return {hh, Vs:[mod(V*jj,Q),mod(V*(jj-a),Q)]};
}
let checks=0, depthResults=[];
const L=div(g(E[0]),(j-a)**2n,q);
assert(L===div(g(F[0]),(r-a)**2n,q),'one first-digit common shifted curvature');
const derivative=div(L*(S-2n*a)*(m-mp)*(m+mp-S),(k-s)**2n,q);
assert(derivative!==0n,'first-digit derivative is a unit');
for(const e of [2,3,4]){
 const J=q**BigInt(e-1),Q=q*J,B=chart(mod(j,Q),e),T=chart(mod(j+J,Q),e);
 const slopes=T.Vs.map((x,i)=>{assert((x-B.Vs[i])%J===0n,'V coarse output fixed');return div((x-B.Vs[i])/J,B.Vs[i],q);});
 assert(mod(slopes[0]-slopes[1],q)===mod(inv(j,q)-inv(j-a,q),q),'gauge slope difference');
 const gauge=slopes.findIndex(x=>x!==0n);assert(gauge>=0,'one primitive V gauge');
 const hh=new Set(),vs=new Set();
 for(let z=0n;z<q;z++){
  const A=chart(mod(j+z*J,Q),e);
  assert(mod(A.hh-B.hh-z*J*derivative,Q)===0n,'additive last-digit line');
  for(let i=0;i<2;i++)assert(mod(A.Vs[i]-B.Vs[i]*(1n+z*J*slopes[i]),Q)===0n,'Mellin last-digit line');
  hh.add(A.hh);vs.add(A.Vs[gauge]);checks++;
 }
 assert(hh.size===Number(q)&&vs.size===Number(q),'both primitive-coordinate lines are injective');
 depthResults.push({e,gauge,slopes:slopes.map(String)});
}
console.log(JSON.stringify({p:String(p),q:String(q),t:String(t),additiveDerivative:String(derivative),checks,depthResults}));
