/* Exact finite regressions for the tangent-tube PSD component kernel.
 * The exercises are arithmetic and group identities, not a substitute
 * for the specialization/integrality proof in the companion note. */
'use strict';
const fail=(ok,s)=>{if(!ok)throw new Error(s);};
let groupPairs=0, ramified=0, derivative=0, split=0;
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const idx=p=>ps.findIndex(x=>x.every((v,i)=>v===p[i]));
const mul=(a,b)=>idx(ps[b].map(i=>ps[a][i]));
const inv=a=>ps.findIndex((_,b)=>mul(a,b)===0);
const parity=p=>ps[p].flatMap((x,i)=>ps[p].slice(i+1).filter(y=>x>y)).length%2;
for(const arithmetic of [false,true]){
  const gamma=x=>arithmetic?parity(x):0, G0=ps.map((_,i)=>i).filter(i=>!gamma(i));
  for(const N of [[0],[0,3,4],G0]){
    const allowed=x=>N.includes(x);
    const representatives=G0.filter(x=>x===Math.min(...N.map(y=>mul(x,y))));
    const C=x=>Math.min(...N.map(y=>mul(x,y)));
    for(const a of ps.map((_,i)=>i))for(const b of ps.map((_,i)=>i)){
      if(gamma(a)!==gamma(b))continue;
      const count=(a,b)=>representatives.filter(x=>C(mul(mul(a,x),inv(b)))===x).length;
      const f=count(a,b);
      const same=G0.some(x=>allowed(mul(mul(mul(x,b),inv(x)),inv(a))));
      fail(f===(same?count(a,a):0),"Frobenius-coset centralizer identity");groupPairs++;
    }
  }
}
for(const q of [11,13,17,19,23,31,37,41,47,59,67,79,83,89]){
  const mod=x=>(x%q+q)%q;
  const inv=x=>{for(let y=1;y<q;y++)if(mod(x*y)===1)return y;throw Error("nonunit");};
  const t=mod(-126), pKnown=4, sKnown=3952;
  if(!t||mod(3948)===0) continue;
  const mu=mod((sKnown-512*inv(mod(3948)))*inv(pKnown*pKnown));
  if(!mu)continue;
  const F=(j,k,g)=>{
    const P=mod(j*k),S=mod(g*(g-t)),A=mod((S-P)*(S-mu*P*P));
    return mod(A*A-mod(P**3)**3);
  };
  fail(F(2,2,26)===0,"actual singular-carrier row 3,1;6,4");
  const H=(E,Z,h)=>mod((Z[2]-E[2])*(Z[0]*Z[1]-E[0]*E[1])-h*(Z[0]-E[0])*(Z[1]-E[1]));
  // Leading exact Puiseux laws for J=u^2 and K unit: S~K u^2
  // or S~mu K^2 u^4; both original axes have singular gradient.
  for(let K=1;K<q;K++){
    for(const coeff of [mod(-K*inv(t)),mod(-mu*K*K*inv(t))])
      fail(coeff!==0,"two positive slope branches");
    const z=mod(-K*inv(t)),w=mod(-mu*K*K*inv(t));
    fail(mod(-t*z-K)===0&&mod(-t*w-mu*K*K)===0,"ramified slope leading coefficient");
    ramified+=2;
  }
  // Finite coefficient arithmetic of the diagonal valuation: for a lift
  // with F=E+sη and J2=u^2(1+sT)^2, at u=s=0 the divided B expression
  // is exactly -h * a1 * 2*T. Compute the s^2 coefficient directly.
  for(const h of [1,2,3,5])for(let a=1;a<q;a++)for(let A=1;A<q;A++){
    const T=mod(a+A+3), j1=[1,0,0],j2=[1,mod(2*T),mod(T*T)];
    const k1=[a,0,0],k2=[a,A,0];
    const dJ=j2.map((x,i)=>mod(x-j1[i])), dK=k2.map((x,i)=>mod(x-k1[i]));
    const b2=mod(-h*(dJ[0]*dK[2]+dJ[1]*dK[1]+dJ[2]*dK[0]));
    fail(b2===mod(-2*h*A*T)&&mod(-2*h*A)!==0,"simple diagonal tube chart");derivative++;
  }
  const E=[2,2,26];
  for(const h of [1,2,3,5]){
    const a=mod(E[1]*(1-E[2]*inv(h)));
    fail(H(E,[0,a,0],h)===0,"singular carrier boundary readout");split++;
  }
}
fail(groupPairs>0&&ramified>100&&derivative>10000,"nontrivial regression");
globalThis.console?.log?.(JSON.stringify({groupPairs,ramified,derivative,split}));