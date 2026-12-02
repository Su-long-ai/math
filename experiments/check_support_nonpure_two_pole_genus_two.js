// Finite geometric regression: bounded genus-two carriers on two nonisogenous score elliptics.
// Run: node experiments/check_support_nonpure_two_pole_genus_two.js
const q=103, k=-1, a=1, b=7;
const range=[...Array(q).keys()];
const mod=x=>((x%q)+q)%q;
const inv=x=>{const y=range.find(z=>mod(x*z)===1);if(y===undefined)throw Error('zero');return y;};
const assert=(c,s)=>{if(!c)throw Error(s);};
const H=s=>mod(s*s*(16*k**3+27*s*s));
const j=s=>mod(-4096*k**6*inv(H(s)));
const branch=s=>[0,...range.filter(h=>mod(h**3+4*k*h-4*s)===0)];
const Bs=branch(a), Bt=branch(b);
assert(j(a)===49 && j(b)===93 && Bs.length===4 && Bt.length===4,'smooth different j');
// Align 0,17,28 with 0,34,78, using a fractional linear transformation.
const v=mod((34*inv(17)-78*inv(28))*inv(78-34));
const u=mod(34*v+34*inv(17));
const M=h=>h===null?mod(u*inv(v)):mod(v*h+1)===0?null:mod(u*h*inv(v*h+1));
assert(M(0)===0 && M(17)===34 && M(28)===78 && u!==0,'Möbius match');
const common=Bs.filter(h=>Bt.includes(M(h)));
assert(common.length===3 && (8-common.length)-3===2,'V4 genus two');
const BB=s=>mod(-128*k**3-432*s*s), AA=mod(-48*k*k);
const all=s=>[null,...range.flatMap(x=>range.filter(y=>mod(y*y-x**3-AA*x-BB(s))===0).map(y=>[x,y]))];
const E1=all(a),E2=all(b);
assert(E1.length===120 && E2.length===92,'point counts');
const key=P=>P===null?'O':P.join(',');
const pkey=P=>P.map(key).join('|');
function add(P,Q){
  if(P===null)return Q;if(Q===null)return P;
  if(P[0]===Q[0] && mod(P[1]+Q[1])===0)return null;
  const m=P[0]===Q[0]?mod((3*P[0]*P[0]+AA)*inv(2*P[1])):mod((Q[1]-P[1])*inv(Q[0]-P[0]));
  const x=mod(m*m-P[0]-Q[0]), y=mod(m*(P[0]-x)-P[1]);
  return [x,y];
}
const neg=P=>P===null?null:[P[0],mod(-P[1])];
const sum=(P,Q)=>[add(P[0],Q[0]),add(P[1],Q[1])];
const minus=(P,Q)=>sum(P,Q.map(neg));
const h=(P,s)=>P===null?0:mod(P[0]+4*k)===0?null:mod(12*s*inv(P[0]+4*k));
const C=E1.flatMap(P=>E2.filter(Q=>h(Q,b)===M(h(P,a))).map(Q=>[P,Q]));
const polygon=C.filter(P=>P.every((Q,i)=>Q!==null&&h(Q,i?b:a)!==null));
assert(polygon.length>25,'many finite rational points on the fiber product');
const infinity=s=>all(s).filter(P=>P===null||mod(P[0]+4*k)===0);
const I1=infinity(a),I2=infinity(b);
assert(I1.length===3&&I2.length===3,'both physical infinity triples split');
// This is just a rational sample of the geometric classification.
const infinityPairs=I1.flatMap(P=>I2.map(Q=>[P,Q]));
const H0=infinityPairs[0];
const indexed=new Set(C.map(pkey));
const throughOne=C.map(P=>minus(H0,P));
assert(new Set(throughOne.map(pkey)).size===C.length,'one pole translates');
const throughTwo=infinityPairs.slice(1).map(H=>{
  const delta=minus(H,H0);
  return C.filter(P=>indexed.has(pkey(sum(P,delta)))).length;
});
assert(throughTwo.every(m=>m<C.length),'each second distinct pole restricts translates');
const P0=polygon[0];
const chosenShift=minus(H0,P0);
const shifted=new Set(C.map(P=>pkey(sum(P,chosenShift))));
const affinePoint=polygon.map(P=>sum(P,chosenShift)).find(P=>P.every((Q,i)=>Q!==null&&h(Q,i?b:a)!==null));
assert(affinePoint && shifted.has(pkey(H0)) && shifted.has(pkey(affinePoint)),'a pole and a true affine point');
console.log('q',q,'j',j(a),j(b),'M',u,v,'common branches',common.join(','),
  'base rational points',C.length,'rational translates through two chosen poles',throughTwo.join(','));

// At a finite unramified source point one can read the two invariant
// differential coordinates from dh_2=M'(h_1) dh_1 on the fiber product.
const dh=(P,s)=>mod(-24*s*P[1]*inv(mod((P[0]+4*k)**2)));
const tangent=([P,Q])=>{
  const den=mod(v*h(P,a)+1);
  return mod(u*inv(den*den)*dh(P,a)*inv(dh(Q,b)));
};
const U0=polygon.find(P=>P[0][1]&&P[1][1]);
const U1=polygon.find(P=>P[0][1]&&P[1][1]&&tangent(P)!==tangent(U0));
const V0=U1.map(neg), V1=U0.map(neg);
assert(pkey(minus(U1,U0))===pkey(minus(V1,V0)),'symmetric pairs give same true product difference');
assert(tangent(U0)!==tangent(V0) && tangent(V0)===tangent(U1),'pole tangent does not descend');
console.log('equal product difference with two different pole tangent coordinates:',
  tangent(U0), tangent(V0));
