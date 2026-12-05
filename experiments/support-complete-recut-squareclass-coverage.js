'use strict';
const f=x=>x*x*x;
const Q=(x,y)=>x*x+x*y+y*y;
const level=a=>f(a[0])-f(a[1])-f(a[2])+f(a[3]);
function cof([x,y,u,v]) {return [(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)];}
function faces(A) {
  const ans=[];
  for (let a=0;a<3;++a) for(let b=a+1;b<3;++b) for(let h=0;h<2;h++) {
    let c=3-a-b, z=h<<c, roots=[z,z+(1<<a),z+(1<<b),z+(1<<a)+(1<<b)].map(i=>A[i]);
    ans.push({a,b,h,roots,nd:cof(roots)});
  }
  return ans;
}
function ports(A) {
  const ans=[];
  for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)
    for(const eps of [-1,1]) ans.push(A[i]+eps*A[j],f(A[i])+eps*f(A[j]));
  return ans;
}
function factors(x) {
  x=Math.abs(x); let ans=[];
  for(let q=2;q*q<=x;q+=(q===2?1:2)) if(x%q===0) {let v=0;while(x%q===0){v++;x/=q;}ans.push([q,v]);}
  if(x>1)ans.push([x,1]);return ans;
}
const live=(ports, p)=>ports.every(w=>w%p);
function witness(A) {
  if(new Set(A).size<8 || level(A.slice(0,4))!==level(A.slice(4)))return;
  const fs=faces(A), vals=ports(A);
  if(fs.some(F=>F.nd.includes(0)))return;
  const p=factors(level(A.slice(0,4))).find(([p])=>p>23 && live(vals,p) && fs.every(F=>live(F.nd,p)))?.[0];
  if(!p)return;
  const witnesses=[];
  for(let a=0;a<2;a++){
    let found;
    for(let i=0;i<fs.length;i++) {let F=fs[i];if(F.a!==a||F.b!==2)continue;
      for(let z=0;z<2;z++){
        const s=factors(F.nd[z]).find(([s,v])=>s>23&&v%2&&live(vals,s)&&F.nd[1-z]%s&&fs.every((X,j)=>j===i||live(X.nd,s)));
        if(s){found={i,z,...F,s:s[0],valuation:s[1]};break;}
      }
      if(found)break;
    }
    if(!found)return;witnesses.push(found);
  }
  return {p,witnesses, t:level(A.slice(0,4)),A};
}

// Actual cubic octet, actual first native prime, and two independent
// primitive valuation witnesses on intershore faces.
const A=[12,127,34,79,230,86,243,107];
const W=witness(A);
const assert=(ok,label)=>{if(!ok)throw new Error(label);};
assert(W&&W.t===-1592920&&W.p===5689,"same exact nonzero level and original unit prime");
assert(W.witnesses.map(w=>w.s).join(",")==="3259,29129","distinct exact nuisance valuations");
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
function rat(a,b){
  assert(b!==0n,"live ratio");
  const c=gcd(a,b); return b<0n?[-a/c,-b/c]:[a/c,b/c];
}
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const div=([a,b],[c,d])=>rat(a*d,b*c);
function face(a,b,c,h){
  const z=h<<c;
  const R=[z,z+(1<<a),z+(1<<b),z+(1<<a)+(1<<b)].map(i=>A[i]);
  const [N,D]=cof(R), U=f(R[2])-f(R[0]);return rat(BigInt(U)*BigInt(N),BigInt(D));
}
const V=[];
for(let a=0;a<3;a++){
  const b=(a+1)%3,c=(a+2)%3;
  V.push(div(mul(face(a,c,b,0),face(a,c,b,1)),mul(face(a,b,c,0),face(a,b,c,1))));
}
function vp(x,s){s=BigInt(s);x=abs(x);let v=0;while(x%s===0n){++v;x/=s;}return v;}
const signatures=W.witnesses.map(({s})=>V.map(([u,v])=>vp(u,s)-vp(v,s)));
assert(signatures.map(row=>row.map(v=>(v&1)).join("")).join(";")==="101;011","cross-face odd valuation incidence");
for(let m=0;m<8;m++) {
 const even=signatures.every(row=>row.reduce((e,v,i)=>e+v*((m>>i)&1),0)%2===0);
 assert(even===(m===0||m===7),"binary cycle-space coverage "+m);
}
let six=1n;
for(let bit=0;bit<3;bit++) for(let c=0;c<3;c++) if(c!==bit)
   six*=BigInt(f(A[(1<<bit)+(1<<c)])-f(A[1<<bit]));
const [num,den]=div(V.reduce(mul,[1n,1n]),[six,1n]);
function sqrt(n){
  assert(n>=0n,"signed rational square");
  if(n<=1n)return n;let u=n,v=(u+1n)/2n;
  while(v<u){u=v;v=(u+n/u)/2n;}return u;
}
assert(sqrt(num)**2n===num&&sqrt(den)**2n===den,"three complete true words yield six score edges modulo exact squares");
console.log(JSON.stringify({A,t:W.t,oldPrime:W.p,probes:W.witnesses.map(w=>w.s),signatures,rawScorePorts:ports(A).length},null,2));
