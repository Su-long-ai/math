"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
function mul(a,b){let r=[];a.forEach((x,i)=>{r=add(r,Array(i).fill(0n).concat(b.map(y=>x*y)));});return r;}
const cube=a=>mul(mul(a,a),a),evalP=(a,x)=>a.reduceRight((v,q)=>v*x+q,0n),trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a;};
function run(){
  const X=[2n,4n,42n],Y=[-2n,4n,-42n],Z=[-1n,16n,21n],W=[1n,16n,-21n];
  const F=trim(add(cube(X),cube(Y))),G=trim(add(cube(Z),cube(W)));
  check(String(F)===String(G)&&F.length===6&&F.every((c,i)=>i%2===1||c===0n),"nontrivial odd quintic representations");
  const P=[0n,1n], Pc=[3n,1n];
  let translated=[], T=[1n];
  for(const a of F){translated=add(translated,T.map(x=>a*x));T=mul(T,Pc);}
  check(translated[4]===15n*translated[5],"unique center from top coefficients");
  check(evalP(translated,-3n)===0n&&evalP(add(translated,[17n]),-3n)===17n,"nonzero shift cannot share odd center");
  const mod=101n,m=x=>(x%mod+mod)%mod;
  let count=0;
  for(let t=0n;t<mod;t++) {
    const scores=[X,Y,Z,W].map(a=>m(evalP(a,t)**3n));
    const signs=scores.map(c=>c<c*-1n+mod?c:mod-c);
    if(new Set(signs).size!==4||signs.includes(0n))continue;
    check(m(scores[0]+scores[1])===m(scores[2]+scores[3]),"genuine native quintic decompositions");
    count++;
  }
  return {quinticCoefficients:F.map(String),shiftedCenter:"-3",goodModulo101Parameters:count};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));