
'use strict';
const assert=(x,s)=>{if(!x)throw Error(s);};
const p=107,q=179,bias=7645,t=2502136,h=-995904,cube=x=>x**3;
const UP=[[8,136],[60,132]], UM=[[4,152],[41,151]],
      VP=[[2,24],[18,20]], VM=[[50,96],[59,93]];
const A=[...UP.flat(),...UM.flat(),...VP.flat(),...VM.flat()],mod=(x,p)=>(x%p+p)%p;
const color=new Map();
for(const [sets,which] of [[UP,[1,0]],[UM,[0,0]],[VP,[1,1]],[VM,[1,0]]])
 for(const a of sets)for(let i=0;i<2;i++)color.set(a[i],which[i]);
assert(new Set(A).size===16&&p%3===2&&q%3===2,'two actual inert primes');
assert(mod(t-bias,p)===0&&mod(h+bias,q)===0&&mod(t-bias,q)&&mod(h+bias,p),'the literal double affine marks');
for(const pr of [p,q])assert([1,2,3].every(k=>new Set(A.map(x=>mod(x**k,pr))).size===16),'complete raw, signed raw and cubic injectivity');
const cf=x=>cube(x)+bias*color.get(x);
function assign(r,s) {
 const [x,u,y,v]=r,[a,w,V,B]=s;
 assert(new Set([...r,...s]).size===8,'literal private old edge');
 assert(cube(x)+cube(u)-cube(y)-cube(v)===t&&cube(a)+cube(w)-cube(V)-cube(B)===t,'unshifted exact t in both actual rows');
 assert(cube(x)+cube(u)-cube(a)-cube(w)===h&&cube(y)+cube(v)-cube(V)-cube(B)===h,'unshifted exact h on both paired planes');
 assert(cf(x)+cf(u)-cf(y)-cf(v)===t-bias&&cf(a)+cf(w)-cf(V)-cf(B)===t-bias,'same global two-color true score, original scalar curl zero');
 assert(cf(x)+cf(u)-cf(a)-cf(w)===h+bias&&cf(y)+cf(v)-cf(V)-cf(B)===h+bias,'same global two-color q plane');
}
function compute(pr,r,s) {
 const m=x=>mod(x,pr), f=x=>m(cube(x)),Rf=(a,b)=>m(a*a+a*b+b*b), I=[0,1];
 for(let i=2;i<pr;i++)I[i]=m(-Math.floor(pr/i)*I[pr%i]);
 const div=(a,b)=>{assert(m(b),'all rational denominators are live');return m(m(a)*I[m(b)]);};
 function port(x,y,a,b) {
  let j=x-y,l=a-b,u=a-x,v=b-y,d=j-l,G=f(x)-f(y),D=f(a)-f(b);
  const N=j*j*Rf(a,b)-G*l,E=u*Rf(b,y)-v*Rf(a,x);
  assert([j,l,u,v,d,G,D,G-D,N,E,f(a)-f(x),f(b)-f(y)].every(z=>m(z)!==0),'all literal native and crossed port flags');
  return {j,l,u,v,d,G,D,theta:div(m(f(a)-f(x))*m(N),m(j*G)*m(E))};
 }
 const [x,u,y,v]=r,[a,w,V,B]=s,c=port(x,y,a,V),d=port(u,v,w,B),e=m(c.G-c.D);
 assert(e===m(d.D-d.G),'literal active levels opposite');
 const H=m(e+div(e*c.u,c.d)+div(e*d.u,d.d)),L=div(-e*c.v,c.d);
 const Q=m(div(d.G,d.D)*div(f(v)-f(B),f(u)-f(w))*c.theta*d.theta),
       R=div(m(c.G)*m(d.D),m(c.D)*m(d.G));
 return {H,L,Q,R,R1:div(c.G,c.D)};
}
const rr=[UP[0].concat(VP[0]),UP[1].concat([...VP[1]].reverse())],
      ss=[UM[0].concat(VM[0]),UM[1].concat(VM[1])];
const old=rr.flatMap(r=>ss.map(s=>{assign(r,s);compute(p,r,s);return compute(q,r,s);}));
const cross=[0,1].flatMap(i=>[0,1].map(j=>{
 const r=UP[i].concat(VP[j]),s=UM[i].concat(VM[j]);assign(r,s);compute(p,r,s);return compute(q,r,s);
}));
function pow(a,e) {let y=1;while(e){if(e&1)y=y*a%q;a=a*a%q;e>>=1;}return y;}
function hol(M,k){return M[0][k]*M[3][k]*pow(M[1][k]*M[2][k]%q,q-2)%q;}
function delta(M,k){return mod(M[0][k]-M[1][k]-M[2][k]+M[3][k],q);}
assert(delta(old,'H')===0&&delta(old,'L')===127,'one-port additive not an old paired additive coboundary');
assert(hol(old,'R')===1&&hol(old,'Q')===75&&pow(75,(q-1)/2)===1,'old R and native quadratic phase close');
assert(hol(cross,'R')===140&&pow(140,(q-1)/2)===q-1,'same R is not a crossed-row coboundary even quadratically');
assert(hol(old,'R1')===1&&hol(cross,'R1')===28&&pow(28,(q-1)/2)===q-1,'first-port R1 has the same frame-specific gauge obstruction');
console.log({p,q,bias,old,cross,crossR1:hol(cross,'R1'),oldHol:[delta(old,'H'),delta(old,'L'),hol(old,'Q'),hol(old,'R')],crossR:hol(cross,'R')});
