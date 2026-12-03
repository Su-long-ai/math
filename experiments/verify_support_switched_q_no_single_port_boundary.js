
'use strict';
const assert=(x,s)=>{if(!x)throw Error(s);};
const Z=[0,0], O=[1,0], W=[0,1], W2=[-1,-1], mu=[O,W,W2];
const az=(a,b)=>[a[0]+b[0],a[1]+b[1]], nz=(a,k)=>[a[0]*k,a[1]*k],
      mz=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],
      zero=a=>a[0]===0&&a[1]===0;
const trim=a=>{while(a.length&&zero(a.at(-1)))a.pop();return a;};
const add=(...s)=>trim(Array.from({length:Math.max(...s.map(x=>x.length))},(_,i)=>s.reduce((v,x)=>az(v,x[i]||Z),Z)));
const scale=(a,c)=>trim(a.map(x=>mz(x,c)));
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=az(c[i+j],mz(a[i],b[j]));return trim(c);};
const evalz=(P,x)=>P.slice().reverse().reduce((y,p)=>az(mz(y,x),p),Z);
function divideLinear(P,a) {
 const Q=Array(P.length-1).fill(Z);
 for(let k=P.length-2;k>=0;k--)Q[k]=az(P[k+1],mz(a,Q[k+1]||Z));
 assert(zero(az(P[0],mz(a,Q[0]))),'primitive exact exceptional factor');
 return Q;
}
function exact(i,j,h){
 const I=mu[i],J=mu[j],dif=az(J,nz(I,-1));
 let E1,E2,B1,B2;
 if(i===j){
  const a=nz(I,h),X=[Z,a],A=[a,a],U=scale(X,I),V=scale(A,I);
  const b=mz(I,a);
  E1=add([a],scale(add(mul(A,A),mul(A,X),mul(X,X)),[-1,0]));
  E2=add([b],scale(add(mul(V,V),mul(V,U),mul(U,U)),[-1,0]));
  B1=add(scale(A,a),A,X,[O]);B2=add(scale(V,b),V,U,[O]);
 }else {
  const A=[O,Z,nz(I,-1)],X=[O,Z,nz(J,-1)],U=scale(X,I),V=scale(A,J),d2=mz(dif,dif);
  E1=add([Z,Z,Z,d2],scale(add(mul(A,A),mul(A,X),mul(X,X)),[-1,0]));
  E2=add([Z,d2],scale(add(mul(V,V),mul(V,U),mul(U,U)),[-1,0]));
  B1=add(mul(A,[O,O]),X,[Z,dif]);B2=add(mul(V,[O,O]),mul(U,[Z,O]),[Z,Z,dif]);
 }
 const forbidden=i===0?(j===0?(h===1?[-1,0]:null):O):null;
 if(forbidden) {
  assert([E1,E2,B1,B2].every(P=>zero(evalz(P,forbidden))),'only true forbidden raw e=0 template');
  [E1,E2,B1,B2]=[E1,E2,B1,B2].map(P=>divideLinear(P,forbidden));
 }
 return [E1,E2,B1,B2];
}
function one(q,w) {
 const m=x=>(x%q+q)%q,inv=[0,1];for(let i=2;i<q;i++)inv[i]=m(-Math.floor(q/i)*inv[q%i]);
 const div=(a,b)=>{if(!m(b))throw 0;return m(m(a)*inv[m(b)]);};
 const modc=a=>m(a[0]+a[1]*w),cu=x=>m(x*x*x),BT=(X,A)=>m(X*X*m(A*A+A+1)-cu(X)*(A-1)),E=(X,A)=>m(A-X-(A*A+A*X+X*X));
 assert(m(w*w+w+1)===0&&w!==1,'actual embedding of Eisenstein integers in test field');
 const trimq=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;};
 function rest(a,b){a=a.slice();for(let i=a.length-1;i>=b.length-1;i--){let c=m(a[i]*inv[b.at(-1)]);for(let j=0;j<b.length;j++)a[i-b.length+1+j]=m(a[i-b.length+1+j]-c*b[j]);}return trimq(a);}
 const gcd=(a,b)=>b.length?gcd(b,rest(a,b)):a;
 const out=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const h of i===j?[1,-1]:[0]){
  const I=modc(mu[i]),J=modc(mu[j]),P=exact(i,j,h);
  const s=P.map(f=>trimq(f.map(modc)));
  assert(s.every((f,i)=>f.length===P[i].length),'exact degree preserved, no misleading modular Sylvester resultant');
  for(let u=0;u<2;u++)for(let v=2;v<4;v++)assert(gcd(s[u],s[v]).length===1,'bounded excluded primes are the fixed nonzero resultants');
  const hit=new Map;let witness;
  for(let z=0;z<q&&!witness;z++)try {
    let X,A;
    if(h){const Z=m(h*I);X=m(Z*z);A=m(Z*(z+1));}
    else {A=div(1-I*z*z,(J-I)*z);X=div(1-J*z*z,(J-I)*z);}
    const U=m(I*X),W=m(J*A),R=div(cu(X),cu(A)-1),S=div(m(m(cu(A)-cu(X))*BT(X,A))*BT(U,W),m(m(m(X*U)*cu(X)*m(cu(W)-1))*E(X,A))*E(U,W));
    if(!R||R===1||!S)continue;
    assert(m((A-X)*(W-U))===1,'actual uncrossed graph H numerator is ab-r1*r2, not the other H');
    const r1=h===1?div(z*z,z*z+3*z+3):h===-1?div(cu(z),cu(z+1)+1):div(cu(1-J*z*z),cu(1-I*z*z)-cu((J-I)*z));
    assert(R===r1,'reduced rational-parametric score ratio');
    const cg=h===1?div(-z*z,3*(z+1)):h===-1?div(-cu(z),3*z*z+3*z+2):div(cu(1-J*z*z),m(-3*(J-I)*m(-I-J)*z*z*(z-I)*(z-J)));
    assert(cg===div(R,R-1),'homogeneous primitive denominator pattern');
    const old=hit.get(R);if(old&&old.S!==S)witness={old,a:{z,R,S}};
    hit.set(R,{z,R,S});
  }catch(e){if(e!==0)throw e;}
  assert(witness,'Q is not a rational function of R in this prime-degree branch');
  out.push({i,j,h,gcds:4,witness});
 }
 return {q,w,out};
}
console.log(JSON.stringify([one(31,5),one(97,35)]));
