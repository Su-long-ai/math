// node experiments/check_support_exact_auxiliary_gap_ratio.js
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const md=(x,p)=>((x%p)+p)%p;
const Q=(x,y,k)=>x*x+x*y+y*y+k;
const f=(x,k)=>x*x*x+k*x;
const mf=(x,k,p)=>{const z=md(x,p);return md(z*z*z+k*z,p);};
const roots=(z,d)=>[z+2*d,z-2*d,2*z+d/2,2*z-d/2];
const diffs=(a,k)=>[f(a[0],k)-f(a[1],k),f(a[2],k)-f(a[3],k)];
function sig(x,p){x=md(x,p);return Math.min(x,p-x);}
function isos(xs,p,k){const R=xs.map(x=>sig(x,p)),S=xs.map(x=>sig(mf(x,k,p),p));return !R.includes(0)&&!S.includes(0)&&new Set(R).size===R.length&&new Set(S).size===S.length;}
function phiLive(x,y,u,v,k,p){
 const a=(mf(u,k,p)-mf(x,k,p))*((x-y)*Q(u,v,k)-(u-v)*Q(x,y,k));
 const b=(u-x)*Q(v,y,k)-(v-y)*Q(u,x,k);
 return md(a,p)!==0&&md(b,p)!==0;
}
function inv(a,p){for(let x=1;x<p;x++)if(md(a*x,p)===1)return x;throw Error("not a field unit");}
function run(){
 let nativePureCases=0;
 for(const p of [11,19,31,43,67,101,109,163])for(let mu=1;mu<p;mu++)if(md(mu**6,p)===1){
  const iv=inv(mu,p),iv2=inv(2,p);
  for(let r=1;r<p;r++)for(let n=1;n<p;n++){
   const m=md(mu*n,p),s=md(mu*mu*r,p);
   ok(md(r*m*m-s*n*n,p)===0&&md(r**3-s**3,p)===0,"pure unit degeneration equations");
   const a=md((m+r)*iv2,p),b=md((m-r)*iv2,p);
   const c=md((n+s)*iv2,p),d=md((n-s)*iv2,p);
   const sign=md(mu**3,p)===1?1:-1;
   ok(sign===1?(c===md(iv*a,p)&&d===md(iv*b,p)):(c===md(iv*b,p)&&d===md(iv*a,p)),"literal scaled/reversed raw degeneracy");
   ok(mf(c,0,p)===md(sign*mf(sign===1?a:b,0,p),p),"pure signed-score alias at original p");
   nativePureCases++;
  }
 }
 const fixture=[8,15,19,22,10,2,13,11],k0=80,p0=101,q0=337;
 const [G,I]=diffs(fixture.slice(0,4),k0),[H,J]=diffs(fixture.slice(4),k0),t0=G-I,delta0=G-H;
 ok(t0===606&&delta0===-5055&&H-J===t0&&I-J===delta0&&t0%p0===0&&delta0%q0===0,"true dual-marked nonpure resonance");
 ok([p0,q0].every(p=>isos(fixture,p,k0)),"whole genuine eight-root palette signed-isolated at both marks");
 const [a,b,x,y,c,d,u,v]=fixture;
 ok(3*8*12**2===3*2*24**2&&4*t0===8**3-2**3+4*k0*(8-2),"same real zero norm");
 ok([[a,b,c,d],[x,y,u,v],[a,b,x,y],[c,d,u,v]].every(z=>phiLive(...z,k0,q0)),"fully live relevant finite aux mixed phases");
 const growing=[]; const exactDiffs=(xs,k)=>{const z=xs.map(v=>BigInt(v)**3n+BigInt(k)*BigInt(v));return [z[0]-z[1],z[2]-z[3]];};
 for(const p of [101,257,1009,4001,10007]){
  const d=2*p+2,k=-21,t=126n*BigInt(p)*BigInt(p+1)*BigInt(p+2),X=[],used0=new Set,used1=new Set;
  for(let z=10*d;z<10*d+p;z++){
   const rs=roots(z,d), raw=rs.map(v=>sig(v,p)),scores=rs.map(v=>sig(mf(v,k,p),p));
   if(raw.includes(0)||scores.includes(0)||new Set(raw).size!==4||new Set(scores).size!==4||raw.some(v=>used0.has(v))||scores.some(v=>used1.has(v)))continue;
   for(const v of raw)used0.add(v);for(const v of scores)used1.add(v);
   X.push(rs);
  }
  ok(X.length>=Math.max(2,p/128),"linearly many p-clean distinct real parameter records");
  const [a,b,x,y]=X[0],src=[y,x,b,a], [G,I]=exactDiffs(src,k);
  ok(G-I===t&&t%BigInt(p)===0n&&G<0n&&I<0n,"reference reversed/swapped source exact carry");
  for(const rs of X.slice(1)){
   const [H,J]=exactDiffs(rs,k),z=(rs[0]+rs[1])/2,r=rs[0]-rs[1],s=rs[2]-rs[3],j=src[0]-src[1],l=src[2]-src[3];
   ok(H-J===t&&G-H===I-J&&G-H!==0n,"actual old nonzero exact carries and transverse gap");
   ok(r===4*d&&s===d&&BigInt(r)*BigInt(2*z)**2n===BigInt(s)*BigInt(4*z)**2n&&l*(s-r)+r*(l-j)===0,"same true exact lifted H1=0 and target ratio");
  }
  growing.push([p,X.length-1]);
 }
 return {nativePureCases,growing,finiteWitness:{p:p0,q:q0,t:t0,Delta:delta0}};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
