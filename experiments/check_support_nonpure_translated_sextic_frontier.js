'use strict';
const ck=(x,m)=>{if(!x)throw new Error(m);};
const a={p:31,k:6,C:14,D:2,l:2,rho:20,h:-42892,t:140740,
  rows:[[2,52,37,51],[3,5,1,35]]};
const {p,k,C,D,l,rho,h,t,rows}=a;
const m=r=>((r%p)+p)%p;
function pow(x,n){let y=1;for(;n;n>>=1,x=m(x*x))if(n&1)y=m(y*x);return y;}
const inv=x=>{ck(m(x)!==0,'inverse');return pow(m(x),p-2);};
const f=x=>x*x*x+k*x;
const score=(x,w)=>f(x)+f(w);
const canon=(C,u)=>m(u*u*u-12*k*u*u-432*C*C);
const trace=C=>-Array.from({length:p},(_,u)=>{const q=pow(canon(C,u),(p-1)/2);return q===p-1?-1:q;}).reduce((a,b)=>a+b,0);
function rem(A,B){let a=A.slice();for(let i=a.length-1;i>=B.length-1;i--){const lambda=m(a[i]*inv(B.at(-1)));for(let j=0;j<B.length;j++)a[i-B.length+1+j]=m(a[i-B.length+1+j]-lambda*B[j]);}while(a.length&&!a.at(-1))a.pop();return a;}
function gcd(A,B){while(B.length){const r=rem(A,B);A=B;B=r;}return A;}
const coeff=C=>[m(-432*C*C),0,m(-12*k),1];
const aff=[coeff(D)[0],0,m(coeff(D)[2]*l*l),pow(l,3)];
ck(gcd(coeff(C),[0,m(-24*k),3]).length===1 && gcd(coeff(D),[0,m(-24*k),3]).length===1,'smooth Weierstrass curves');
ck(gcd(coeff(C),aff).length===1,'no finite branch value in common over algebraic closure');
ck(trace(C)===0 && trace(D)===-9,'supersingular versus ordinary, not geometrically isogenous');
ck(m(C-D)===m(h) && m(h)!==0 && t!==0 && m(t)===0,'genuine distinct switched carry');
for(const [x,w,y,z] of rows){
 const s=x+w, S=y+z, d=x-w, e=y-z;
 ck(score(x,w)-score(y,z)===h,'literal shared h');
 ck(m(score(x,w))===C && m(score(y,z))===D,'true carries');
 ck(m(S)===m(rho*s) && !m(C*l*rho-D),'ordinary sum relation and Weierstrass scale');
 const u=m(12*C*inv(s)),v=m(36*C*d*inv(s)),U=m(12*D*inv(S)),V=m(36*D*e*inv(S));
 ck(m(v*v)===canon(C,u) && m(V*V)===canon(D,U) && U===m(l*u),'two literal quadratic branches');
 ck(!m((D-C*rho**3)*s*s+3*D*d*d-3*C*rho*e*e+4*k*(D-C*rho)),'canonical spatial quadric');
}
const raw=rows.flat().map(x=>Math.min(m(x),p-m(x)));
const val=rows.flat().map(x=>Math.min(m(f(x)),p-m(f(x))));
ck(new Set(raw).size===8 && new Set(val).size===8,'eight private raw and score classes up to sign');
const [r0,r1]=rows;
ck(score(r0[0],r0[1])-score(r1[0],r1[1])===t && score(r0[2],r0[3])-score(r1[2],r1[3])===t,'same true ordered nonzero t');
ck((r0[0]+r0[1])*(r1[2]+r1[3])!==(r1[0]+r1[1])*(r0[2]+r0[3]),'same modular slope does NOT lift to exact');
let normIdentity=0;
for(let x=1;x<=16;x++)for(let w=1;w<=16;w++)for(let y=1;y<=8;y++)for(let z=1;z<=8;z++){
 const s=x+w, S=y+z, d=x-w, e=y-z, level=score(x,w)-score(y,z);
 ck(4*level===s*(s*s+3*d*d+4*k)-S*(S*S+3*e*e+4*k),'exact ordinary-sum norm');
 normIdentity++;
}
console.log(JSON.stringify({p,traces:[trace(C),trace(D)],commonGeometricBranchValues:1,h,t,privateSlots:8,normIdentity}));
