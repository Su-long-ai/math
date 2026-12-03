"use strict";
const check=(value,message)=>{if(!value)throw Error(message);};
function test(q,kappa){
  const mod=x=>(x%q+q)%q, f=x=>mod(x*x*x+kappa*x);
  const I=Array(q).fill(0);I[1]=1;for(let i=2;i<q;i++)I[i]=mod(-Math.floor(q/i)*I[q%i]);
  const F=x=>[mod(x),0],zero=[0,0],one=F(1),omega=[0,1],omegabar=[q-1,q-1];
  const add=(x,y)=>[mod(x[0]+y[0]),mod(x[1]+y[1])], neg=x=>[mod(-x[0]),mod(-x[1])],sub=(x,y)=>add(x,neg(y));
  const mul=(x,y)=>[mod(x[0]*y[0]-x[1]*y[1]),mod(x[0]*y[1]+x[1]*y[0]-x[1]*y[1])],z=x=>x[0]===0&&x[1]===0,eq=(x,y)=>z(sub(x,y));
  const inv=x=>{const xc=[mod(x[0]-x[1]),mod(-x[1])],N=mul(x,xc);check(N[0],"field inverse");return mul(F(I[N[0]]),xc);};
  const div=(x,y)=>mul(x,inv(y));
  const squareRoots=new Map();for(let i=0;i<q;i++)for(let j=0;j<q;j++){const x=[i,j];squareRoots.set(mul(x,x).join(","),x);}
  const bound=13, term=(e,c)=>new Map([[e,c]]), cn=x=>term(0,F(x)), coeff=(p,e)=>p.get(e)||zero;
  const plus=(p,s)=>{const r=new Map(p);for(const [e,c] of s)r.set(e,add(coeff(r,e),c));return r;};
  const minus=(p,s)=>plus(p,new Map([...s].map(([e,c])=>[e,neg(c)])));
  const times=(p,s)=>{const r=new Map();for(const [e,c] of p)for(const [d,a] of s)if(e+d<=bound)r.set(e+d,add(coeff(r,e+d),mul(c,a)));return r;};
  const sum=(...ps)=>ps.reduce(plus),prod=(...ps)=>ps.reduce(times);
  const lead=p=>Math.min(...[...p].filter(([e,c])=>!z(c)).map(([e,c])=>e));
  function inverse(p){
    const l=lead(p),a=inv(coeff(p,l)),out=term(-l,a);
    for(let i=1;i<=bound+l;i++){
      let v=zero;for(let j=1;j<=i;j++)v=add(v,mul(coeff(p,l+j),coeff(out,i-j-l)));
      out.set(i-l,neg(mul(a,v)));
    }
    return out;
  }
  const quot=(p,s)=>times(p,inverse(s)), sq=p=>times(p,p), cub=p=>prod(p,p,p);
  function sqrt(p,goal){
    const l=lead(p);check(l%2===0,"integer expansion");
    const a=goal||squareRoots.get(coeff(p,l).join(","));
    check(a&&eq(mul(a,a),coeff(p,l)),"square root leading");
    const out=term(l/2,a),v=inv(mul(F(2),a));
    for(let i=1;i<=bound-l/2;i++){
      let n=coeff(p,l+i);
      for(let j=1;j<i;j++)n=sub(n,mul(coeff(out,l/2+j),coeff(out,l/2+i-j)));
      out.set(l/2+i,mul(v,n));
    }
    return out;
  }
  const x=1,y=[2,3],j=y.map(Y=>x-Y),G=y.map(Y=>mod(f(x)-f(Y))),J=j[0]-j[1];
  check(G.every(Y=>Y!==0),"source score unit");
  const P=a=>sum(cub(a),times(cn(kappa),a)),R=(a,v)=>sum(sq(a),times(a,v),sq(v),cn(kappa));
  const a=term(-1,one);
  function phase(a,v,i) {
    const C=minus(times(minus(a,cn(x)),R(v,cn(y[i]))),times(minus(v,cn(y[i])),R(a,cn(x))));
    const co=minus(times(cn(j[i]*j[i]),R(a,v)),times(cn(G[i]),minus(a,v)));
    return quot(times(minus(P(a),cn(f(x))),co),times(cn(j[i]*G[i]),C));
  }
  let long=0,short=0,tail=0;
  for(let i=0;i<2;i++)for(const w of [omega,omegabar]){
    const delta=div(mul(F(kappa),sub(one,w)),mul(F(3),mul(w,w)));
    const make=z0=>sum(term(-1,w),term(1,delta),term(2,div(F(-G[i]-z0),mul(F(3),mul(w,w)))));
    const T=inv(mul(F(j[i]),w)),K=div(add(F(j[i]),mul(F(2*x+y[i]),w)),F(3));
    const phase0=phase(a,make(0),i);
    for(const Z of [0,1,2,3,7]){
      const v=make(Z),p=phase(a,v,i),D=minus(P(a),P(v));
      check(eq(coeff(D,0),F(G[i]+Z))&&lead(D)>=0,"bounded D and its correct literal constant");
      check(eq(coeff(p,-1),T)&&eq(coeff(p,0),neg(mul(T,K))),"long leading and next coefficient");
      check(eq(sub(coeff(p,1),coeff(phase0,1)),neg(div(mul(T,F(j[i]*j[i]*Z)),mul(F(G[i]),mul(sub(one,w),sub(one,w)))))),"third long coefficient detects the absolute voltage");
      long++;
    }
    const root=div(F(1),w), wp=mul(w,w), eta=div(wp,w);
    const Kp=div(add(F(j[i]),mul(F(2*x+y[i]),wp)),F(3));
    check(!z(sub(Kp,mul(eta,K)))&&!z(root),"inert long sign cannot be exchanged");
    tail++;
  }
  for(let i=0;i<2;i++)for(const c of [F(0),F(1),F(2),F(-1),omega,omegabar]){
    const v=minus(a,term(1,c)),p=phase(a,v,i);
    const T=div(F(-3),F(2*G[i])),L=neg(div(add(F(x+y[i]),div(c,F(j[i]))),F(2)));
    check(eq(coeff(p,-3),T)&&eq(coeff(p,-2),mul(T,L)),"short phase coefficient detects c");
    short++;
  }
  return {q,kappa,long,short,tail};
}
function finite(q,kappa){
 const m=t=>(t%q+q)%q,P=t=>(t=m(t),m(t*t*t+kappa*t));
 const inv=Array(q).fill(0);inv[1]=1;for(let r=2;r<q;r++)inv[r]=m(-Math.floor(q/r)*inv[q%r]);
 const div=(a,b)=>m(m(a)*inv[m(b)]),R=(a,b)=>m(a*a+a*b+b*b+kappa);
 const x=1,Y=[2,3],J=Y.map(y=>m(x-y)),G=Y.map(y=>m(P(x)-P(y)));
 if(G.some((g,i)=>!g||!m(kappa*kappa+J[i]*g)))return null;
 const bins=Array.from({length:q*q},()=>[]);
 function label(a,v,i){
  const y=Y[i],j=J[i],g=G[i],r=m(a-v),d=m(P(a)-P(v));
  const N=m((P(a)-P(x))*(j*j*R(a,v)-g*r)),C=m((a-x)*R(v,y)-(v-y)*R(a,x));
  if(!r||!m(j-r)||!C||!N)return null;
  return [div(r*(g-d),j-r),div(N,j*g*C)];
 }
 for(let a=1;a<q;a++)for(let v=1;v<q;v++)for(let w=1;w<q;w++){
  if(v===w)continue;
  const x=label(a,v,0),y=label(a,w,1);if(!x||!y)continue;
  bins[x[0]*q+y[0]].push({score:m(P(v)+P(w)),t:x[1],s:y[1]});
 }
 let comparisons=0,max=0,nonempty=0;
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(const [b,c] of [[0,0],[1,0],[0,1],[2,-1],[3,7]]){
  const out=bins[m(x+b)*q+m(y+c)],hist=new Map();
  for(const u of bins[x*q+y])for(const v of out){
   const d=m(v.score-u.score);if(!d)continue;
   const key=(d*q+div(v.t,u.t))*q+div(v.s,u.s),N=(hist.get(key)||0)+1;
   hist.set(key,N);max=Math.max(max,N);comparisons++;
  }
  nonempty+=hist.size;
 }
 return {q,kappa,comparisons,max,nonempty};
}
function run(){return {series:[17,23,29,41,47,59].flatMap(q=>[0,1,7].map(k=>test(q,k))),fields:[17,29,41].flatMap(q=>[0,1,7].map(k=>finite(q,k))).filter(Boolean)};}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));