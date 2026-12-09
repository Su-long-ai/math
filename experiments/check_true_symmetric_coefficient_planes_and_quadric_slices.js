// True triple sums in a fixed cubic alphabet; exact invariant identities and classification of exceptional leading forms.
'use strict';const ck=(z,s)=>{if(!z)throw Error(s);},big=x=>BigInt(x),f=x=>x*x*x-3n*x;
const roots=[];for(let x=-44;x<=44;x++)if(Math.abs(x)>1)roots.push(big(x));const by=new Map();
for(let i=0;i<roots.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
 let r=[roots[i],roots[j],roots[k]],q=r.map(f),[u,v,w]=q,s=u+v+w,e=u*v+v*w+w*u,h=u*v*w;if([u+v,u+w,v+w].some(z=>z===0n))continue;
 let t=by.get(s)||[];t.push({r,q,e,h});by.set(s,t);}
let best=[...by].sort((x,y)=>y[1].length-x[1].length)[0],S=best[0],T=best[1];ck(T.length>=5,'no real nontrivial triple fiber');let lines=0,pairs=0,zero=0;
for(let i=0;i<T.length;i++)for(let j=0;j<i;j++){
const x=T[i],y=T[j],A=y.h-x.h,B=x.e-y.e,D=A*x.e+B*x.h;ck(A||B,'two different sorted score triples share invariants');
for(const z of T){if(A*z.e+B*z.h!==D)continue;if(B){const prod=z.q.reduce((p,u)=>p*(B*u+A),1n),target=B**2n*D+B*A**2n*S+A**3n;
ck(prod===target,'incorrect three-factor price');if(prod===0n)zero++;else pairs++;}else{const [u,v,w]=z.q,U=u-v,V=u+v-2n*w;ck(3n*U*U+V*V===4n*(S*S-3n*z.e),'incorrect binary norm');}}lines++;}
const discr=(q,y)=>{let [a,b,c,d,e,f]=q;return (b+(c+2*d)*y+e*y*y)**2-4*(a+b*y+d*y*y)*(d+e*y+f*y*y);};
const rank=(q)=>{let [a,b,c,d,e,f]=q,M=[[2*a,b,c],[b,2*d,e],[c,e,2*f]],det=M[0][0]*(M[1][1]*M[2][2]-M[2][1]*M[1][2])-M[0][1]*(M[1][0]*M[2][2]-M[2][0]*M[1][2])+M[0][2]*(M[1][0]*M[2][1]-M[2][0]*M[1][1]);if(det)return 3;for(let i=0;i<3;i++)for(let j=0;j<i;j++)for(let k=0;k<3;k++)for(let l=0;l<k;l++)if(M[i][k]*M[j][l]!==M[i][l]*M[j][k])return 2;return 1;};
let forms=0,par=0;for(let h=0;h<5**6;h++){let k=h,q=[];for(let i=0;i<6;i++){q.push(k%5-2);k=Math.floor(k/5);}if(!q.some(z=>z))continue;const all=[-2,-1,0,1,2].every(y=>discr(q,y)===0),special=q[0]===0&&q[1]===0&&q[4]===0&&q[5]===0&&q[2]===-4*q[3];ck(all===(rank(q)===1||special),'missed exceptional leading form');forms++;if(all)par++;}let rr=[0,0,-4,1,0,0];ck([-3,0,5,9].every(y=>discr(rr,y)===0)&&rank(rr)===3,'universal nonsingular tangent');
const result={trueTripleSum:S.toString(),distinctScoreTriples:T.length,example:T.slice(0,5).map(z=>z.r.map(String)),linesThroughTwo:lines,checkedNonzeroProducts:pairs,checkedZeroProducts:zero,checkedNonzeroIntegerForms:forms,smallRankOneCases:par};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;