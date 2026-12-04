// Same target head, different tails: new dual reference branch used by the third-reference cut.
function run(p,k,X,Y,x,B,A,tau,alpha,omega){
  const n=11,m=v=>(v%p+p)%p,arr=()=>Array(n).fill(0),c=v=>[m(v),...Array(n-1).fill(0)],add=(a,b)=>a.map((v,i)=>m(v+b[i])),neg=a=>a.map(v=>m(-v)),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>a.map((_,i)=>m(a.slice(0,i+1).reduce((z,v,j)=>z+v*b[i-j],0))),pow=(a,j)=>j?mul(a,pow(a,j-1)):c(1),scale=(a,v)=>mul(a,c(v)),invn=a=>{for(let j=1;j<p;j++)if(m(j*a)===1)return j;throw 'nonunit'},inv=a=>{let b=arr();b[0]=invn(a[0]);for(let i=1;i<n;i++)b[i]=m(-b[0]*a.slice(1,i+1).reduce((s,v,j)=>s+v*b[i-j-1],0));return b},div=(a,b)=>mul(a,inv(b)),val=a=>a.findIndex(v=>v!==0),fp=X=>m(3*X*X+k),f=z=>add(pow(z,3),scale(z,k)),Q=(u,v)=>add(c(k),add(pow(u,2),add(mul(u,v),pow(v,2)))),t=arr();t[1]=1;const t2=pow(t,2),t3=pow(t,3);
  const den=add(c(1),add(scale(t,2*Y-3*X),div(scale(t2,fp(Y)),sub(c(1),scale(t,Y)))));
  let h=c(0);for(let i=0;i<n+1;i++)h=div(mul(t,add(c(fp(X)),pow(h,2))),den);
  const z=add(c(X),h), rhs=add(c(1),add(scale(t2,k),mul(t3,sub(add(f(c(x)),c(tau)),f(z)))));let u=c(omega);
  for(let i=0;i<7;i++)u=sub(u,div(sub(add(pow(u,3),scale(mul(t2,u),k)),rhs),add(scale(pow(u,2),3),scale(t2,k))));
  if(val(sub(add(pow(u,3),scale(mul(t2,u),k)),rhs))!==-1||h[1]!==fp(X))throw 'bad lift';
  let N= sub(mul(sub(scale(t,alpha),u),add(c(1),add(mul(t,z),mul(t2,add(pow(z,2),c(k)))))),mul(sub(mul(t,z),c(1)),add(add(scale(t2,alpha*alpha+k),scale(mul(t,u),alpha)),pow(u,2))));
  let D=sub(mul(sub(z,c(alpha)),add(c(1),add(u,add(pow(u,2),scale(t2,k))))),mul(mul(t,sub(c(1),u)),Q(z,c(alpha))));
  if(val(N)!==0||val(D)!==1||m(f(c(X))[0]-f(c(alpha))[0])===0)throw 'primitive pole';
  // t^2 times numerator determinant and denominator of phi((B,A),e).
  let n2=sub(scale(add(c(1),add(mul(t,z),mul(t2,add(pow(z,2),c(k))))),B-A),scale(mul(t,sub(mul(t,z),c(1))),Q(c(B),c(A))[0]));
  let d2=sub(mul(sub(z,c(B)),add(c(1),add(scale(t,A),scale(t2,A*A+k)))),mul(mul(t,sub(c(1),scale(t,A))),Q(z,c(B))));
  if(B!==X||A===Y||val(n2)!==0||val(d2)!==2||val(sub(f(z),f(c(B))))!==1)throw 'bad same-head reference';if(d2[2]!==m(2*(A-Y)*fp(X)))throw 'same-head switch coefficient';
  return true;
}
let count=0,splitheads=0;
for(const p of [13,19,31,37,43,61,67,73,79,97]){
 const m=v=>(v%p+p)%p, f=(x,k)=>m(x*x*x+k*x);
 const pw=[...Array(p).keys()].filter(w=>w!==1&&m(w*w+w+1)===0);
 for(const k of [0,-3,7])for(let x=1;x<p&&x<16;x++){
  if(!m(3*x*x+k))continue;
  for(let alpha=0;alpha<p;alpha++){if(m(alpha*alpha+alpha*x+x*x+k)!==0)continue;
    const raws=[...Array(p).keys()];let X=raws.find(z=>m(3*z*z+k)&&f(z,k)!==f(x,k));let Y=raws.find(z=>m(3*z*z+k)&&z!==X&&f(z,k)!==f(X,k));let B=X;let A=raws.find(z=>z!==B&&z!==Y&&f(z,k)!==f(X,k));if([X,Y,B,A].some(v=>v===undefined))continue;
    splitheads++;for(let tau of [0,2,9])for(let w of pw){run(p,k,X,Y,x,B,A,tau,alpha,w);count++}
  }
 }
}
if(count===0)throw 'empty regression';
console.log(JSON.stringify({splitheads,primitiveBranches:count}));