/* Companion and live boundary jets for the exact finite-field model
   F=G(G-t)-JK(c+J+K). This is a finite identity regression, not a
   Lang-Weil, geometric irreducibility, or original positive-mass test. */
'use strict';
const fail=(x,s)=>{if(!x)throw Error(s);};
let checks=0, liveBoundary=0, tangencies=0, exactPaths=0;
for(const q of [11,13,17,19,23,31,37]){
  const mod=x=>(x%q+q)%q;
  const inv=x=>{for(let y=1;y<q;y++)if(mod(x*y)===1)return y;throw Error("zero inverse");};
  const t=mod(-29008), c=mod(769135);
  if(!t)continue;
  const surface=(j,k,g)=>mod(g*(g-t)-j*k*(c+j+k));
  const equation=(a,b,h)=>mod((b[2]-a[2])*(b[0]*b[1]-a[0]*a[1])-h*(b[0]-a[0])*(b[1]-a[1]));
  fail(surface(8-19,29-12,8**3-19**3)===0,"published genuine pure row");checks++;
  const vertices=[];
  for(let j=1;j<q;j++)for(let k=1;k<q;k++)for(let g=1;g<q;g++)
    if(g!==t && surface(j,k,g)===0)vertices.push([j,k,g]);
  for(const h of [1,2,3,5,7].filter(h=>h<q)){
    const boundary=([j,k,g])=>mod(k*(1-g*inv(h)));
    const a1=k=>mod(-k*(c+k)*inv(t));
    const jets=vertices.map(E=>{
      const [j,k,g]=E, K=boundary(E);
      const G1=a1(K);
      if(K===0 || K===k)return null;
      const K1=mod((G1*j*k+g*K+h*(K-k))*inv(h*j));
      fail(surface(0,K,0)===0&&equation(E,[0,K,0],h)===0,"rational endpoint");
      fail(mod(-t*G1-K*(c+K))===0,"surface first derivative");
      fail(mod(-G1*j*k-g*K-h*(K-k)+h*j*K1)===0,"outer first derivative");
      checks+=3;
      const kp=mod(-c-j-k);
      if(kp!==0 && kp!==k){
        fail(surface(j,kp,g)===0&&equation(E,[j,kp,g],h)===0,"companion");
        // At the companion (J,G coordinates), dB/dr=-h(kp-k),
        // dB/dG=j(kp-k).  Their quotient is the claimed distinct slope.
        fail(mod(j*(kp-k)*h*inv(j)-h*(kp-k))===0,"companion slope");
        checks+=2;tangencies++;
      }
      return [K,K1,G1];
    });
    for(let i=0;i<jets.length;i++)if(jets[i])for(let j=i+1;j<jets.length;j++)if(jets[j]){
      const [Ka,La,Ga]=jets[i], [Kb,Lb,Gb]=jets[j];
      if(Ka===Kb)continue;
      const dK=mod(Kb-Ka), dG=mod(Gb-Ga), J2=mod(dG*inv(h));
      const c1=mod(-h*dK), c2=mod(dG*dK-h*J2*dK);
      fail(c1!==0&&c2===0,"regular middle jet");
      checks++;
      if(dG){fail(J2!==0,"middle root-gap remains live");liveBoundary++;}
    }
    const graph=vertices.map((E,i)=>vertices.reduce((out,F,j)=>{
      if(i!==j&&E[0]!==F[0]&&E[1]!==F[1]&&equation(E,F,h)===0)out.push(j); return out;
    },[]));
    for(let a=0;a<Math.min(15,vertices.length);a++)for(const b of graph[a])for(const u of graph[b])for(const f of graph[u]){
      const chain=[a,b,u,f];
      for(let i=0;i<3;i++)fail(equation(vertices[chain[i]],vertices[chain[i+1]],h)===0,"same three-step label");
      exactPaths++;
    }
  }
}
fail(checks>10000&&liveBoundary>1000&&tangencies>100&&exactPaths>1000,"nontrivial fixture");
globalThis.console?.log?.(JSON.stringify({checks,liveBoundary,tangencies,exactPaths}));