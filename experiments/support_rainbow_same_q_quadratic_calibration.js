function check(a,msg){if(!a)throw Error(msg);}
const mod=(x,q)=>((x%q)+q)%q;
function inv(a,q){a=mod(a,q);for(let b=1;b<q;b++)if(a*b%q===1)return b;throw Error("not a unit");}
function pow(x,e,q){let r=1;for(;e;e=Math.floor(e/2)){if(e%2)r=mod(r*x,q);x=mod(x*x,q);}return r;}
function jDiv(g,t,q){
 const d=new Map();
 for(const [root,a] of [[-g,1],[g,-1],[t-g,-1],[g-t,1]]){
   const z=mod(root,q);d.set(z,(d.get(z)||0)+a);
 }
 return d;
}
let poles=0,aliasPoles=0;
for(const q of [5,7,11,13,17,19,23,29,31,37,41,47])
for(let t=1;t<q;t++)for(let g=1;g<q;g++)for(let h=1;h<q;h++){
 if(g===t||h===t)continue;
 const A=jDiv(g,t,q),B=jDiv(h,t,q),ex=new Set([...A.keys(),...B.keys()]);
 const dif=[...ex].map(z=>(A.get(z)||0)-(B.get(z)||0));
 if(g===h||mod(g+h,q)===t){check(dif.every(v=>v===0),"exact midpoint alias");aliasPoles++;}
 else {check(dif.some(v=>Math.abs(v)===1),"unmatched simple place including 2-to-4 support");poles++;}
}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function F(a,b=1n){const d=gcd(a,b),s=b<0n?-1n:1n;return [a*s/d,b*s/d];}
const mul=([a,b],[c,d])=>F(a*c,b*d), div=([a,b],[c,d])=>F(a*d,b*c);
const eq=([a,b],[c,d])=>a===c&&b===d;
function plus([a,b],[c,d]){return F(a*d+b*c,b*d);}
function minus(x,y){return plus(x,F(-y[0],y[1]));}
function round([a,b]){return a<0n?-round(F(-a,b)):(2n*a+b)/(2n*b);}
const rootPairs=[[32,7],[29,40],[35,1],[2,9],[19,10],[11,42],[14,41],[24,16],[27,15]];
check(new Set(rootPairs.flat()).size===18,"true old rainbow slots are private");
const [a,b1,b2,c1,c2,...es]=rootPairs.map(([u,v])=>BigInt(u)**3n-BigInt(v)**3n);
const G=44n**3n,q=47;
const bigMod=a=>mod(Number(a%47n),47);
function R(K,x){return F(K+x,K-x);}
function V(K,a,b,c,e){return div(mul(R(K,a),R(K,e)),mul(R(K,b),R(K,c)));}
function J(K,u,d){return div(R(K,u),R(K,u-d));}
function res([a,b]){return mod(bigMod(a)*inv(bigMod(b),q),q);}
const K0=1000n*(G+1n)**3n,far=1000n*(G+1n)**5n;
let choices={};
for(let j=0n;j<47n;j++){
 const K=far+j;
 if(!bigMod(K)||[a,b1,c1,es[0]].some(z=>!bigMod(K+z)||!bigMod(K-z)))continue;
 const sign=pow(res(V(K,a,b1,c1,es[0])),23,q);
 if(!(sign in choices))choices[sign]=K;
}
check(choices[1]&&choices[46],"both actual old-cell calibration signs");
const Ks=[K0,choices[46],choices[1]];
const scale=Ks.map(K=>F(1n,K**3n)).reduce(plus);
let edges=0,highOrder=0,airySign=0;
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const b=[b1,b2][i],c=[c1,c2][j],e=es[2*i+j];
 const D=a-b,t=a-c,s=a+e, Vs=Ks.map(K=>V(K,a,b,c,e));
 check(a+e===b+c,"same genuine old eight-root relation");
 check(res(Vs[0])===6&&pow(6,23,q)===1,"unchanged single calibration torsion");
 check(pow(res(Vs[1]),23,q)===46&&pow(res(Vs[2]),23,q)===1,"prescribed signs on all four old rainbow edges");
 for(let j=0;j<3;j++){
   const K=Ks[j];
   check(eq(Vs[j],div(J(K,a,D),J(K,c,D)))&&eq(Vs[j],div(J(K,a,t),J(K,b,t)))&&eq(Vs[j],div(J(K,a,s),J(K,b,s))),"three literal recut identities");
 }
 const W=Vs.reduce(mul);
 const twoWeighted=mul(Vs[1],mul(Vs[0],Vs[0]));
 let order=1;for(let z=res(twoWeighted);z!==1;z=mod(z*res(twoWeighted),q))order++;
 check(order===46&&pow(res(Vs[1]),23,q)===46,"exact 2P sign on single calibration");highOrder++;
 const B0=-(Ks[1]**2n), scorePair=(x,y)=>(B0+x*x)*(B0+y*y);
 check(pow(res(F(scorePair(a,b),scorePair(c,e))),23,q)===pow(res(Vs[1]),23,q),"literal negative-base Airy bridge");airySign++;
 check(pow(res(W),46,q)===1&&pow(res(W),23,q)===46,"bare nonsquare composite mark");
 check(round(div(div(minus(W,F(1n)),plus(W,F(1n))),scale))===D*t*s,"exact Dts integral consensus");
 edges++;
}
// Finite character-orthogonality projector on raw residue labels.
let projections=0;
for(const [q,primitive,ks] of [[7,3,[2,6]],[11,2,[2,10]],[19,2,[2,6,18]],[47,5,[2,46]]]){
 for(const k of ks){
  if((q-1)%k||(q-1)/k%2!==1)continue;
  const H=(q-1)/k,log=new Map();
  for(let j=0,r=1;j<q-1;j++,r=mod(r*primitive,q))log.set(r,j);
  if(log.size!==q-1)continue;
  for(let v=1;v<q;v++){
   const j=log.get(v), fact=pow(v,k,q)===1&&pow(v,(q-1)/2,q)===q-1;
   let sum=0;
   for(let h=0;h<H;h++)sum+=Math.cos(2*Math.PI*h*j/H)-Math.cos(2*Math.PI*(h/H+1/2)*j);
   check(Math.abs(sum/(2*H)-Number(fact))<1e-8,"exact H and Hχ2 across composite q projector");
   projections++;
  }
 }
}
console.log({poles,aliasPoles,projections,edges,highOrder,airySign,oldQ:q,oldV:6,calibrationResidues:Ks.map(bigMod)});
