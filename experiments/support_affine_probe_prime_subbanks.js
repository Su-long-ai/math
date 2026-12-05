function check(a,msg){if(!a)throw Error(msg);}
const mod=(x,q)=>((x%q)+q)%q, f=x=>x**3;
const E=[2,3,5,10], F=[1,4,17,18], probes=[[21,36],[74,78]];
const A=[...E,...F,...probes.flat()];
const score=([x,y])=>f(x)-f(y), p=107,q0=11,qs=[29,47];
const D=score(E.slice(0,2))-score(F.slice(0,2));
const t=score(E.slice(0,2))-score(E.slice(2));
check(new Set(A).size===A.length,"all 12 physical endpoints private");
check(D===44&&t===856&&p!==q0&&t%p===0&&D%q0===0&&t%q0!==0&&D%p!==0,"original two old levels");
check(score(F.slice(0,2))-score(F.slice(2))===t,"exact original scalar");
for(const q of [p,...qs])for(const value of [x=>x,f]){
  check(new Set(A.flatMap(x=>[mod(value(x),q),mod(-value(x),q)])).size===2*A.length,"signed ambient injection");
}
for(let i=0;i<2;i++){
 const [x,y]=probes[i],q=qs[i];
 check(score([x,y])!==D&&mod(score([x,y])-D,q)===0,"true nonzero varying prime");
 check(A.filter(z=>mod(score([x,z])-D,q)===0).join(",")===String(y),"actual unique probe mate after q");
}
const twoPi=2*Math.PI;
function amp2(xs,beta){
 let re=0,im=0;for(const x of xs){re+=Math.cos(twoPi*x*beta);im+=Math.sin(twoPi*x*beta);}
 return re*re+im*im;
}
let checks=0;
for(let p0 of [2,3,5])for(let q1 of [3,5,7])for(let q2 of [5,7,11]){
 if(new Set([p0,q1,q2]).size<3)continue;
 for(const alpha of [[1,1],[2,-3],[3,4]]){
  const R=[1,3,4,13,19], raw=[1,2,5].map(f), probe=[];
  for(const x of raw)for(const y of raw)probe.push(x-y);
  let direct=0,fourier=0;
  for(const g of R)for(const h of R){
    const d=g-h;if(mod(d,p0)!==0)continue;
    for(const z of probe)for(const w of probe)
      if(mod(alpha[0]*d-z,q1)===0&&mod(alpha[1]*d-w,q2)===0)direct++;
  }
  for(let i=0;i<p0;i++)for(let j=0;j<q1;j++)for(let k=0;k<q2;k++){
    const val=amp2(R,i/p0+alpha[0]*j/q1+alpha[1]*k/q2)
      *amp2(raw,j/q1)*amp2(raw,k/q2);
    fourier+=val/(p0*q1*q2);
  }
  check(Math.abs(direct-fourier)<1e-6,"physical probe Fourier count");
  checks++;
 }
}
console.log({p,q0,qs,t,D,E,F,probes,probeScores:probes.map(score),checks});
