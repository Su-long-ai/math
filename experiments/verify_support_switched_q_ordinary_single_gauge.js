
'use strict';
const assert=(x,s)=>{if(!x)throw Error(s);};
const ez=[0,0],o=[1,0],w0=[0,1],w1=[-1,-1],mu=[o,w0,w1],neg=[-1,0];
const a=(x,y)=>[x[0]+y[0],x[1]+y[1]],sc=(x,m)=>[x[0]*m,x[1]*m],
      p=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]],
      c=x=>[x[0]-x[1],-x[1]],z=x=>!x[0]&&!x[1];
for(const sigma of mu.map(x=>sc(x,-1)))for(const lambda of [w0,w1]){
 const up=a(o,sc(sigma,-1)),down=a(o,sc(lambda,-1));
 assert(!z(a(p(up,c(down)),sc(p(c(up),down),-1))),'all six constant-e exceptions are genuinely nonreal');
}
function test(q,w){
 const m=x=>(x%q+q)%q,I=[0,1];for(let i=2;i<q;i++)I[i]=m(-Math.floor(q/i)*I[q%i]);const d=(a,b)=>{if(!m(b))throw 0;return m(m(a)*I[m(b)]);};
 const md=x=>m(x[0]+x[1]*w),C=x=>m(x*x*x),E=(X,A)=>m(A-X-(A*A+A*X+X*X)),B=(X,A)=>m(X*X*m(A*A+A+1)-C(X)*(A-1));
 const h=[o,...mu.map(x=>sc(x,-1))],hrev=[o,neg,sc(w1,-1),sc(w0,-1)];
 const trim=f=>{while(f.length&&!f.at(-1))f.pop();return f;};
 function remainder(f,g){f=f.slice();for(let i=f.length-1;i>=g.length-1;i--){let v=m(f[i]*I[g.at(-1)]);for(let j=0;j<g.length;j++)f[i-g.length+1+j]=m(f[i-g.length+1+j]-v*g[j]);}return trim(f);}
 const gcd=(f,g)=>g.length?gcd(g,remainder(f,g)):f;
 const cases=[];
 for(let i=0;i<h.length;i++)for(const flip of [false,true]){
  const Z1=h[i],Z2=hrev[i],P=p(Z1,Z1),Q=p(Z2,Z2);
  // Normalized E=Zi-Zi^2(3z^2+3z+1), and B/X^2=Zi^2(z+1)+Zi(2z+1)+1.
  // E at w=-1-z is unchanged, while the second B undergoes that affine substitution.
  const E1=[a(Z1,sc(P,-1)),sc(P,-3),sc(P,-3)],E2=[a(Z2,sc(Q,-1)),sc(Q,-3),sc(Q,-3)];
  const T1=[a(a(P,Z1),o),a(P,sc(Z1,2))],T2=[a(a(Q,Z2),o),a(Q,sc(Z2,2))];
  if(flip){T2[0]=a(T2[0],sc(T2[1],-1));T2[1]=sc(T2[1],-1);}
  if(i>0){
   const pol=[E1,E2,T1,T2].map(x=>x.map(md));
   assert(pol.every(f=>f.at(-1)!==0),'true degree preserved in split test fields');
   for(const e of pol.slice(0,2))for(const b of pol.slice(2))assert(gcd(e,b).length===1,'all four exact leading cancellation resultants are nonzero');
  }else{
   assert(E1.every((x,j)=>z(a(x,sc([[0,0],[-3,0],[-3,0]][j],-1)))),'only forbidden z=0,-1 in positive boundary');
  }
  const z0=md(Z1),sy=md(Z2);assert(m(z0*sy)===1,'balanced ordinary branch reciprocal true raw shifts');
  const hit=new Map();let witness;
  for(let v=0;v<q&&!witness;v++)try{
   const zz=flip?m(-1-v):v,X=m(z0*v),A=m(z0*(v+1)),U=m(sy*zz),W=m(sy*(zz+1));
   const R=d(C(X),C(A)-1);if(!R||R===1||!U||!m(C(W)-1))continue;
   const S=d(m(m(C(A)-C(X))*B(X,A))*B(U,W),m(m(m(X*U)*C(X)*m(C(W)-1))*E(X,A))*E(U,W));
   if(!S)continue;
   assert(m(C(A)-C(X)-C(W)+C(U))===0,'same true fixed active score in both normalized ports');
   assert(R===(i===0?d(v*v,v*v+3*v+3):d(C(v),C(v+1)+1)),'exact ratio in prime-degree map');
   const old=hit.get(R);if(old&&old.S!==S)witness={old,a:{v,R,S}};hit.set(R,{v,R,S});
  }catch(e){if(e!==0)throw e;}
  assert(witness,'Q distinguishes the prime-degree R fibre in this real ordinary branch');
  cases.push({i,flip,witness});
 }
 return{q,cases};
}
console.log(JSON.stringify([test(31,5),test(97,35)]));
