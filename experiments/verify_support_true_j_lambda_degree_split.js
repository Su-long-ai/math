"use strict";
const A=(b,m)=>{if(!b)throw Error(m);};
const f=x=>x*x*x-x;
function V(R){
 const [a,b,c,d]=R,J=f(a)+f(b),t=J-f(c)-f(d),L=a+b-c-d,U=a*a+b*b-c*c-d*d,lm=(L*L-2n)**2n+3n*U*U;
 return {J,t,L,U,lm};
}
function row(B,s,e=1n){return [e*s+B*B,B*s-1n,B*s+1n,e*s-B*B];}
function reflection([a,b,c,d]){return [-c,-d,-a,-b];}
function model(B,e=1n){
 const C=B**6n-B*B,Q=48n*B*B*(e*B-1n)**2n,E=e*(3n*B**4n-1n)+2n*B,R=B**3n+e,lambda0=(4n*(B*B-1n)**2n-2n)**2n;
 const equation=(J,lambda)=>{const Z=lambda-lambda0;return Q**3n*(J-C)**2n-Z*(R*Z+E*Q)**2n;};
 return {C,Q,E,R,lambda0,equation};
}
let state=0,reflected=0,predictionAlias=0,strip=0;
for(const B of [2n,10n,20n,469n,899n]){
 const {C,Q,E,R:R3,lambda0,equation}=model(B),minus=model(B,-1n),t0=2n*B*B*(B**4n-1n);
 const ss=Array.from({length:20},(_,i)=>2n*B*B+BigInt(i+2)), L=ss.map(s=>row(B,s)),U=L.map(V),W=L.map(R=>V(reflection(R))),V2=ss.map(s=>V(row(B,s,-1n)));
 for(let i=0;i<L.length;i++){
  const R=L[i],N=U[i],O=W[i],[a,b,c,d]=R,z=ss[i];
  A(new Set(R).size===4&&N.t===t0&&N.lm===lambda0+Q*z*z,"actual cubic scalar/relative norm");
  A(N.J===R3*z**3n+E*z+C&&equation(N.J,N.lm)===0n,"one polynomial parameter at both true coordinates");
  const factor=N.L*a-(N.L*N.L+N.U)/2n;
  A(factor===-(b-c)*(b-d)&&factor&&((t0-f(a)+f(a-N.L))%factor===0n)&&((N.lm-4n*t0*N.L-4n)%factor===0n),"actual moment congruences keep unknown other upper score");
  state++;
  A(O.t===t0&&O.J===t0-N.J&&O.lm===N.lm&&equation(t0-O.J,O.lm)===0n,"reflection keeps true t and shifts axis label");
  reflected++;
  A(equation(O.J,O.lm)===0n&&V2[i].t===t0&&minus.equation(V2[i].J,V2[i].lm)===0n,'real reflected and alternate slope charts');if(equation(V2[i].J,V2[i].lm)===0n)predictionAlias++;
 }
 // Exact strip+replacement example: through four points on each true curve, omit BOTH factors.
 const upper=U.slice(0,4),lower=V2.slice(0,4);
 const H=(x,V)=>V.reduce((v,o)=>v*(x-o.J),1n);
 const P=(J,lm)=>minus.equation(J,lm)*H(J,upper)+equation(J,lm)*H(J,lower);
 for(const o of upper.concat(lower))A(P(o.J,o.lm)===0n,"single chosen integral combination vanishes on entire physical sample");
 A(U.slice(4).some(o=>P(o.J,o.lm)!==0n)&&V2.slice(4).some(o=>P(o.J,o.lm)!==0n),"strip and replace avoids each true low component");
 strip++;
}
let W=[];
for(let d=1;d<=8;d++){
 const a=[],b=[];
 for(let j=0;j<=d;j++){const i=d-j;if(3*i+4*j>=24)a.push(j);if(5*i+8*j>=40)b.push(j);}
 W.push([d,a,b]);
}
A(W[4][2].includes(5)&&W[5][1].join()==="6"&&W[6][1][0]===3&&W[6][2][0]===2&&W[7][1].length===9,"integer weighted thresholds");
A(state===100&&reflected===100&&predictionAlias<=4&&strip===5,"nonvacuous regression");
console.log(JSON.stringify({state,reflected,predictionAlias,strip,W}));