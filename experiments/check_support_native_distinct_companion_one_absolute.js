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
  let high=0,resonance=0;
  for(let i=0;i<2;i++)for(const V of [1,2,3,7]){
   let t=term(-2,one),v=term(-3,F(V)),S=phase(t,v,i),T=div(F(j[i]),F(G[i]));
   check(eq(coeff(S,-4),T)&&eq(coeff(S,-3),mul(T,div(F(2),F(V)))),"a^(3/2) profile");
   t=term(-1,one);v=term(-2,F(V));S=phase(t,v,i);
   check(eq(coeff(S,-2),T)&&eq(coeff(S,-1),mul(T,add(F(x),div(F(2),F(V))))),"a^2 profile");
   high+=2;
  }
  for(let i=0;i<2;i++)for(const w of [omega,omegabar]){
    const delta=div(mul(F(kappa),sub(one,w)),mul(F(3),mul(w,w))),v1=sum(term(-1,w),term(1,delta));
    const v2=minus(minus(a,cn(j[i])),term(1,F(2)));
    const S=sum(P(v1),P(v2)),theta=phase(a,v2,i);
    check(eq(coeff(S,-3),F(2))&&eq(coeff(S,-2),F(-3*j[i])),"source resonance score expansion");
    check(eq(coeff(theta,-3),div(F(-1),F(G[i]))),"source resonance phase leading");
    resonance++;
  }
  let finiteHead=0;
  for(let i=0;i<2;i++){
   const Y=y[i],J0=j[i],R0=F(3*x*x+kappa),S0=F(3*Y*Y+kappa);
   if(z(R0))continue;
   const l=div(S0,R0),u=neg(div(add(sub(F(3*x),mul(F(3*Y),mul(l,l))),div(mul(sub(one,l),sub(R0,mul(S0,l))),F(J0))),R0));
   const a0=plus(cn(x),term(1,one)),v0=sum(cn(Y),term(1,l),term(2,u)),j0=cn(J0);
   const cross=minus(times(minus(a0,cn(x)),R(v0,cn(Y))),times(minus(v0,cn(Y)),R(a0,cn(x))));
   const D=minus(P(a0),P(v0)),gap=minus(a0,v0);
   const zz=mul(F(J0),add(R0,S0));
   const relation=minus(times(gap,minus(D,cn(G[i]))),times(term(0,zz),minus(gap,j0)));
   check(lead(relation)>=3,"fixed first absolute voltage at x,y through second order");
   const Q=mul(mul(F(3),sub(one,l)),add(F(2*x+Y),mul(F(x+2*Y),l)));
   check(eq(coeff(cross,2),Q),"finite head shared-pole second coefficient");
   for(const [p,y0] of [[x,Y],[-Y,-x]])for(const d of [2,3,4]){
    const P0=plus(cn(p),term(1,one)),gap=plus(j0,term(d,F(2))),V0=minus(P0,gap);
    const dd=minus(P(P0),P(V0)),voltage=quot(times(gap,minus(dd,cn(G[i]))),minus(gap,j0));
    const phaseHere=phase(P0,V0,i);
    check(eq(coeff(V0,0),F(y0))&&lead(voltage)===1-d,"voltage pole at finite corner");
    check(lead(phaseHere)>=0,"phase remains bounded at finite voltage pole");
    finiteHead++;
   }
  }
  return {q,kappa,high,resonance,finiteHead};
}
function finite(q,kappa){
 const m=t=>(t%q+q)%q,P=t=>(t=m(t),m(t*t*t+kappa*t));
 const inv=Array(q).fill(0);inv[1]=1;for(let r=2;r<q;r++)inv[r]=m(-Math.floor(q/r)*inv[q%r]);
 const div=(a,b)=>m(m(a)*inv[m(b)]),R=(a,b)=>m(a*a+a*b+b*b+kappa);
 const x=1,Y=[2,3],J=Y.map(y=>m(x-y)),G=Y.map(y=>m(P(x)-P(y)));
 if(G.some((g,i)=>!g||!m(kappa*kappa+J[i]*g))||!m(2*x+Y[0])||!m(3*x*x+kappa)||!m(2*x*x-x*Y[0]+2*Y[0]*Y[0]+kappa)||!m((x+2*Y[0])**3-2*(2*x+Y[0])**3))return null;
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
 let comparisons=0,regular=0,max=0,maxIdentity=0;
 for(let x=0;x<q;x++)for(const [b,c] of [[0,0],[1,0],[0,1],[2,-1],[3,7]]){
  const hist=new Map();
  for(let y=0;y<q;y++){
   const out=bins[m(x+b)*q+m(y+c)];
   for(const u of bins[x*q+y])for(const v of out){
    const d=m(v.score-u.score);if(!d)continue;
    const first=div(v.t,u.t),key=(d*q+first)*q+div(v.s,u.s),N=(hist.get(key)||0)+1;
    hist.set(key,N);comparisons++;
    if(first!==1){max=Math.max(max,N);regular++;}else maxIdentity=Math.max(maxIdentity,N);
   }
  }
 }
 return {q,kappa,comparisons,regular,max,maxIdentity};
}
function run(){return {series:[17,23,29,41,47,59].flatMap(q=>[0,1,7].map(k=>test(q,k))),fields:[17,29,41].flatMap(q=>[0,1,7].map(k=>finite(q,k))).filter(Boolean)};}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));