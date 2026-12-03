
'use strict';
const assert=(ok,s)=>{if(!ok)throw Error(s);};
function run(q,k,y,v,bias,limit=q) {
 const m=x=>(x%q+q)%q,I=[0,1];for(let i=2;i<q;i++)I[i]=m(-Math.floor(q/i)*I[q%i]);
 const div=(a,b)=>{if(!m(b))throw 0;return m(m(a)*I[m(b)]);};
 const f=x=>m(x*x*x+k*x),Rf=(x,y)=>m(x*x+x*y+y*y);
 const A=Array.from({length:q},(_,i)=>i),T=A.map(()=>[]);
 for(const a of A)for(const b of A)if(a!==b)T[m(f(a)+f(b))].push([a,b]);
 const C=m(f(y)+f(v));
 function port(x,y,a,b) {
   const j=m(x-y),l=m(a-b),r=m(a-x),s=m(b-y),h=m(j-l),G=m(f(x)-f(y)),D=m(f(a)-f(b));
   const E=m(r*Rf(b,y)-s*Rf(a,x)),B0=m(j*j*Rf(a,b)-G*l),U=m(f(a)-f(x));
   if([j,l,r,s,h,G,D,G-D,E,B0,U,m(f(b)-f(y))].some(z=>!z))throw 0;
   return {j,l,r,s,h,G,D,E,B0,U,theta:div(U*B0,m(j*G)*E)};
 }
 const all=new Map,tfix=new Map,freeQ=new Map,old=new Map;
 let live=0,gated=0,tzero=0,hit=0,zeroBias=bias===0,example;
 const push=(map,id,J,d)=>{let r=map.get(id);if(!r)r={n:0,J,d,q:false};if(r.J!==J&&r.d!==d&&!r.q){r.q=true;hit++;}r.n++;map.set(id,r);};
 for(const x of A.slice(0,limit))for(const u of A) {
  const J=m(f(x)+f(u)),t=m(J-C);
  for(const [a,w] of T[m(J-bias)])for(const[V,B]of T[m(C-bias)]) {
   if(new Set([x,u,y,v,a,w,V,B]).size!==8)continue;
   try {
    const c=port(x,y,a,V),s=port(u,v,w,B),e=m(c.G-c.D);
    assert(e===m(s.D-s.G),'exact two q score planes');
    if(!m(c.r*c.r+c.r*c.s+c.s*c.s)){gated++;continue;}
    const H=m(e+div(e*c.r,c.h)+div(e*s.r,s.h)),L=div(-e*c.s,c.h);
    const R1=div(c.G,c.D),R2=div(s.G,s.D);
    assert(R1!==1&&R2!==1,'one active score ratio on each actual port');
    assert(div(e*R1,R1-1)===c.G&&div(e*R2,1-R2)===s.G,'the two exact old score gauges read e-linear chords');
    const Q=m(div(s.G,s.D)*div(f(v)-f(B),f(u)-f(w))*c.theta*s.theta);
    const Qsmall=div(m(m(f(B)-f(v))*c.U*c.B0)*s.B0,m(m(m(c.j*s.j)*c.G*s.D)*c.E)*s.E);
    assert(Q===Qsmall&&Q!==0,'literal cancelled degree-fourteen phase');
    const d=m(x+u-y-v-a-w+V+B);
    push(all,[H,Q,L,R1].join(':'),J,d);
    push(tfix,[t,H,L,R1].join(':'),J,d);
    push(freeQ,[H,L,R1,R2].join(':'),J,d);
    push(old,[H,Q,R1,R2].join(':'),J,d);
    live++;
    if(!t) {tzero++;if(!example)example={roots:[x,u,y,v,a,w,V,B],d,H,L,Q,R1,R2};}
   }catch(e){if(e!==0)throw e;}
  }
 }
 const mx=M=>{let val=0;for(const x of M.values())val=Math.max(val,x.n);return val;};
 assert(live>0&&tzero>0&&mx(all)<=7560&&mx(tfix)<=1620&&mx(freeQ)<=1620,'literal fibre profiles/counts including raw scalar residue zero');
 if(q%3===1)assert(gated>0,'split-prime norm gate is genuinely active');
 if(q%3===2)assert(gated===0,'inert normalized cube-root gate always holds');
 return {q,k,y,v,bias,live,gated,tzero,r1Max:mx(all),fixedTMax:mx(tfix),doubleGaugeMax:mx(freeQ),oldNoPortMax:mx(old),hit,example};
}
console.log(JSON.stringify([run(23,0,3,5,0),run(31,-3,5,13,7,14),run(29,6,5,19,0,14)]));
