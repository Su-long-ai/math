"use strict";
const ck=(a,s)=>{if(!a)throw Error(s);}, P=x=>x**3n, G=(z,J)=>P(z)-P(z-J);
const F=(J,K,S)=>J*((3n-S)+3n*(3n-J)**2n*K+3n*(3n-J)*K**2n+K**3n)+K*(S-G(1n,J));
function test(){
 const A=new Set([1n]);let rows=0;
 for(let s=2n;s<130n;s++){
  const x=1n,y=6n*s**3n-1n,u=6n*s*s,v=6n*s**3n+1n;
  for(const a of [y,u,v]){ck(a>0n&&!A.has(a),"three genuinely distinct growing modulo-six physical sequences");A.add(a);}
  ck(P(v)-P(y)-P(u)===2n&&P(x)-P(y)-P(u)+P(v)===3n,"direct Werebrow identity, true fixed t");
  const J=x-y,K=u-v,S=P(x)-P(y),X=J-1n,h=G(1n,J)-3n,Q=u*u+u*v+v*v;
  ck(h===X**3n-2n&&K!==0n&&K*Q===h&&Q>0n,"true lower cubic cofactor, not residue surrogate");
  const C=(J,K)=>(K-(J-1n)+2n)**3n-6n*((J-1n)-1n)**2n;
  ck(C(J,K)===0n&&C(J,0n)===-h&&F(J,K,S)===0n,"physical cusp, full irreducible global carrier and constant coefficient");
  rows++;
 }
 let classicalCharts=0;for(let s=-16n;s<=16n;s++){const A=9n*s**4n,B=3n*s-9n*s**4n,C=1n-9n*s**3n;ck(P(A)+P(B)+P(C)===1n,"Mahler degree-four actual polynomial chart constant is a cube");classicalCharts++;}
 let boundaries=0;
 for(let J=-15n;J<=15n;J++){
  ck(F(J,0n,3n)===0n&&F(0n,J,0n)===0n&&F(J,J,9n)===J*(3n+24n*J-6n*J*J),"full global degree-one G primitive test and distinguished lines");
  boundaries+=3;
 }
 ck(A.size===3*rows+1,"exact palette size");
 return {physicalRows:rows,roots:A.size,maxRoot:String([...A].reduce((x,y)=>x>y?x:y)),t:3,classicalCharts,boundaryChecks:boundaries,localSlopes:[0,1],globalSlopes:[0,1]};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
