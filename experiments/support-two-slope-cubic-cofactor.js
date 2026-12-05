'use strict';
const ok=(b,msg)=>{if(!b)throw Error(msg)};
let completion=0, model=0, recognized=0, square=0;
for(const p of [31,101,103]){
 const m=x=>(x%p+p)%p;
 const inverse=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inverse");while(e){if(e&1)a=m(a*b);b=m(b*b);e>>=1;}return a;};
 const trim=a=>{while(a.length>1&&!a[a.length-1])a.pop();return a};
 const add=(A,B)=>trim(Array.from({length:Math.max(A.length,B.length)},(_,i)=>m((A[i]||0)+(B[i]||0))));
 const sc=(A,x)=>trim(A.map(a=>m(a*x)));
 const mul=(A,B)=>{const C=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=m(C[i+j]+A[i]*B[j]);return trim(C);};
 const evalpoly=(b,x)=>b.reduceRight((a,v)=>m(a*x+v),0);
 let seed=104729;
 const rnd=()=>{seed=(seed*48271)%2147483647;return m(seed)};
 for(let i=0;i<6200;i++){
  const t=m(1+rnd());if(!t)continue;
  const z=rnd(),K=rnd(),w=[m(3*z*z+K),m(-3*z),1],H=add(mul([0,1],w),[m(-t)]);
  const c=[rnd(),rnd()],a=[rnd(),rnd(),rnd()],b=[rnd(),rnd(),rnd()],d=[rnd(),rnd()],e=[rnd(),rnd()];
  if(i%6===0){c[0]=m(1+rnd());c[1]=0;e[1]=0;b[0]=0;b[1]=m(-e[0]);b[2]=0;a[1]=m(-d[0]);a[2]=m(-d[1]);}
  const compose=L=>L.reduceRight((P,a)=>add(mul(P,w),[a]),[0]);
  const lhs=compose(c), mid=add(mul([0,1],compose(add(a,mul([0,1],d)))),sc(compose(d),-t));
  const rhs=mul(H,add(mul([0,1],compose(add(b,mul([0,1],e)))),sc(compose(e),-t)));
  if(lhs.length<2&&lhs[0] && mid.length<=3 && rhs.length<=4){
   ok(c[1]===0&&e[1]===0&&b[0]===0&&m(b[1]+e[0])===0&&b[2]===0,"only normalized cubic constant term");
   ok(m(a[1]+d[0])===0&&m(a[2]+d[1])===0,"only normalized cubic linear term");
   recognized++;
  }
  const j=rnd(),k=rnd(),W=evalpoly(w,j),G=m(j*W);
  const homogeneous=(a,d)=>m(a.reduce((s,x,l)=>s+x*Math.pow(j,d-l)*Math.pow(G,l),0));
  // Use bounded arguments in this exact finite-field test.
  const F=m(homogeneous(c,1)*k*k+(homogeneous(a,2)+homogeneous(d,1)*(G-t))*k+(G-t)*(homogeneous(b,2)+homogeneous(e,1)*(G-t)));
  ok(F===m(j*(evalpoly(lhs,j)*k*k+evalpoly(mid,j)*k+evalpoly(rhs,j))),"two skew boundary substitution");
  model++;
  let A=rnd(),C=m(1+rnd()),E=m(1+rnd()),F1=m(1+rnd()),D=rnd();
  if(!C||!E||!F1)continue;
  if(i%4===0) A=m((C*E-D*D*inverse(4*t))*inverse(F1));
  const q2=[m(-4*C*E*t),m(-4*C*E*D*inverse(F1)),m(4*C*E*A*inverse(F1)-4*C*C*E*E*inverse(F1)*inverse(F1))];
  const W0=m(A*j-D-F1*W),B0=m(W0-2*C*E*inverse(F1)*j);
  ok(m(W0*W0+4*C*E*(G-t))===m(B0*B0+evalpoly(q2,j)),"head-independent square completion");
  const disc=m(D*D+4*t*(A*F1-C*E));
  ok(m(q2[1]*q2[1]-4*q2[0]*q2[2])===m(16*C*C*E*E*inverse(F1)*inverse(F1)*disc),"fixed quadratic discriminant");
  ok(disc===m(D*D+4*(-t)*(C*E-A*F1)),"physical chord switching invariance");
  if(!disc){
   ok(q2[0]!==0,"nonzero quadratic defect");
   if(q2[2]){const root=m(-q2[1]*inverse(2*q2[2]));ok(evalpoly(q2,root)===0,"double root defect")}
   else ok(q2[1]===0,"constant defect");
   square++;
  }
  completion++;
 }
}
ok(square>100&&recognized>100,"nonvacuous residual classification");
console.log(JSON.stringify({completion,model,recognized,square}));
