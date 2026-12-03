'use strict';
const ck=(b,m)=>{if(!b)throw Error(m);};
const q=83,p=47,H=1804005;
const V=[[72,135,39,99],[58,158,78,123],[93,117,21,84],[33,129,45,66]];
const sc=x=>x*x*x, arr=X=>X.map(sc), m=(x,q0=q)=>((x%q0)+q0)%q0;
const su=X=>X[0]+X[1], sv=X=>X[2]+X[3];
for(const X of V.map(arr))ck(su(X)-sv(X)===H,'true h on every literal vertex');
for(let j=0;j<V.length;j++)for(let k=j+1;k<V.length;k++){
 const t=su(arr(V[j]))-su(arr(V[k]));
 ck(!!t&&!m(t,p)&&m(t,q)&&m(H,p)&&!m(H,q),'genuine p/q transverse marks');
}
for(const r of [p,q]){
 const X=V.flat();ck(new Set(X.map(x=>m(x*x,r))).size===16&&new Set(X.map(x=>m(sc(x),r))).size===16,'full literal private original source');
}
const inv=[0];for(let j=1;j<q;j++){let r=1,b=j,e=q-2;while(e){if(e&1)r=m(r*b);e>>=1;b=m(b*b);}inv.push(r);}
const mul=(...x)=>x.reduce((a,b)=>m(a*b),1);
const quotient=(a,b)=>{ck(m(b)!==0,'unit denominator');return m(m(a)*inv[m(b)]);};
const X=arr(V[0]).map(x=>m(x)), Y=arr(V[1]).map(x=>m(x));
const [x,u,a,b]=X,S=m(x-u),R=m(a-b);
const [alpha,beta,gamma,delta]=Y.map((y,i)=>m(y-X[i]));
ck(S&&R&&m(S-R)&&m(S+R),'private source gap signs');
const exR=quotient(beta*(alpha+S),alpha*(beta-S)),exT=quotient(gamma*(delta-R),delta*(gamma+R));
function rawRat(B,A){
 const [v,w,z,d]=B.map((s,i)=>m(s-A[i]));
 ck(v&&w&&z&&d,'source/target disjoint score slots');
 return quotient(v*d,w*z);
}
const U=A=>[A[1],A[0],A[2],A[3]],Vv=A=>[A[0],A[1],A[3],A[2]];
const codes=X=>[m(su(X)),mul(X[0],X[1]),mul(X[2],X[3])], I=codes(X),J=codes(Y);
const first=new Map, relative=new Map, exceptional=new Map;
let count=0, degenerate=0;
const blocked=new Set([...X,...Y]);
for(let a1=0;a1<q;a1++)for(let a2=0;a2<q;a2++)for(let b1=0;b1<q;b1++){
 const W=[a1,a2,b1,m(a1+a2-b1)];
 if(new Set(W).size!==4||W.some(v=>blocked.has(v)))continue;
 if(m(su(W))===I[0]||m(su(W))===J[0]) continue;
 const A=m(a1-x),B=m(a2-u),C=m(b1-a),D=m(W[3]-b),T=m(A+B);
 const L=quotient(A,B),K=quotient(D,C),lambda=rawRat(W,X);
 const rho=quotient(rawRat(W,U(X)),lambda),tau=quotient(rawRat(W,Vv(X)),lambda);
 ck(rho!==1&&tau!==1&&mul(L,K)===lambda,'source-swap factors');
 ck(m(S*(1-tau)*lambda*(1+L)*(1+rho*L) - R*(rho-1)*(L+lambda)*(L+tau*lambda))===0,'quadratic decoder');
 const a0=quotient(S,rho-1),a_1=mul(rho,a0),c0=quotient(R,1-tau),c1=mul(tau,c0);
 ck(m(A-a0-a_1*L)===0&&m(D-c0-c1*K)===0,'linear-in-odds score coordinates');
 const f=quotient(a0+(a_1-beta)*L,a0-alpha+a_1*L),g=quotient(c0+(c1-gamma)*K,c0-delta+c1*K);
 const rel=quotient(lambda,rawRat(W,Y));
 ck(mul(f,g)===rel,'two-centre Möbius relation');
 const P=codes(W),dt=m(P[0]-I[0]),dk=m(J[0]-I[0]);
 const col=m(dk*(P[1]-I[1])-dt*(J[1]-I[1]))===0&&m(dk*(P[2]-I[2])-dt*(J[2]-I[2]))===0;
 const degen=rho===exR&&tau===exT;
 ck(degen===col,'double-constant locus is literal score-code collinearity');
 const put=(G,key)=>G.set(key,(G.get(key)||0)+1);
 put(first,[rho,tau,lambda].join(','));
 put(degen?exceptional:relative,[rho,tau,rel].join(','));
 count++;if(degen)degenerate++;
}
const mx=A=>{let v=0;for(const x of A.values())v=Math.max(v,x);return v;};
ck(count>100000&&degenerate>0&&mx(first)<=2&&mx(relative)<=4&&exceptional.size===1,'uniform nondegenerate fibres and one genuine exceptional relative value');
for(const leftZero of [false,true])for(const rightZero of [false,true]){
 const U1=leftZero?[-1,1]:[-1,0],U2=leftZero?[1,-1]:[0,-1],V1=rightZero?[-1,1]:[-1,0],V2=rightZero?[1,-1]:[0,-1];
 const M=[U1.concat(V1),U1.concat(V2),U2.concat(V1),U2.concat(V2)];
 let independent=false;
 for(let x=0;x<4;x++)for(let y=x+1;y<4;y++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
  if(m(M[x][i]*M[y][j]-M[x][j]*M[y][i],3))independent=true;
 ck(independent,'two independent cubic pole witnesses in every pure infinity shape');
}
console.log(JSON.stringify({q,targets:count,maxSingleSource:mx(first),maxNondegenerateRelative:mx(relative),degenerate,exceptionalSignatures:exceptional.size}));
