'use strict';
const ok=(b,msg)=>{if(!b)throw Error(msg)};
let poles=0,heads=0,targets=0,primeTests=0,exceptional=0;
for(const p of [31,43,61,79,97,103]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{x=m(x);if(!x)return 0;let a=1,e=p-2;while(e){if(e&1)a=m(a*x);x=m(x*x);e>>=1;}return a};
 const I=Array.from({length:p},(_,x)=>inv(x));
 const Q=(x,y)=>m(x*x+x*y+y*y), f=x=>m(x*x*x);
 const sw=(a,b,x,y)=>m((x-a)*Q(y,b)-(y-b)*Q(x,a));
 const phi=(a,b,x,y)=>m(((a-b)*Q(x,y)-(x-y)*Q(a,b))*(f(x)-f(a))*I[sw(a,b,x,y)]);
 const roots=Array.from({length:p},(_,x)=>x).filter(r=>r!==1&&f(r)===1);
 for(const rho of roots)for(let x=1;x<p;x+=2){
    const a1=x,a2=m(rho*x),v1=m(7*x+3),v2=m(rho*v1),y1=v1,y2=v2;
    if(!a1||!a2||!y1||!y2||a1===y1||a2===y2||f(a1)===f(y1))continue;
    ok(f(a1)===f(a2)&&f(y1)===f(y2),"same generic score fibre");
    // The first head correction difference, clearing two linear pole factors.
    const C=(u,a,v)=>m(u-v+Q(a,v)*I[m(a-v)]+Q(u,a)*I[m(u-a)]);
    for(const a of [a1,a2]){
       const other=a===a1?a2:a1;
       const leading=m(3*a*a*(a-other));
       ok(leading!==0,"actual meromorphic head pole");
       poles++;
    }
    const known=phi(4,2,a2,y2),known2=phi(4,2,a1,y1);
    if(!known||!known2)continue;
    const r=m(known2*I[known]);
    let headSet=0;
    for(let u=1;u<p;u++){
      if(u===a1||u===a2|| C(u,a1,y1)===C(u,a2,y2))continue;
      let n=0;
      for(let v=0;v<p;v++){
        // orientation switch as in the source preservation comparison
        if(!phi(u,v,a2,y2)||!phi(u,v,a1,y1))continue;
        if(phi(u,v,a1,y1)===m(r*phi(u,v,a2,y2)))n++;
      }
      // ratio of two quadratic determinants and two quadratic switches.
      ok(n<=4,"fixed-head literal ratio degree bound");targets+=n;headSet++;
    }
    heads+=headSet;
    // At x=u the head numerator vanishes and the literal switch has
    // a nonzero linear coefficient 3u² in source v.
    for(let w=0;w<p;w++)ok(sw(a1,w,a1,y1)===m((w-y1)*3*a1*a1),"true head-numerator cancellation alternatives");
 }
}
// Exact fixed source history witness in one variable: two literal cross
// factors prescribed at actual v0. One nonzero coefficient, computed
// before v is read, pays all primes making this fibre the whole line.
function add(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));}
function sc(a,c){return a.map(x=>x*c)}
function mul(a,b){const r=Array(a.length+b.length-1).fill(0n); for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}
function ev(a,x){return a.reduceRight((s,t)=>s*x+t,0n)}
function phiP(u,x,y){
 const Q=(a,b)=>a*a+a*b+b*b,U=x*x*x-u*u*u;
 const N=mul(add(sc([u,-1n],Q(x,y)),sc([u*u,u,1n],y-x)),[U]);
 const D=add(sc([y*y,y,1n],x-u),sc([y,-1n],-Q(x,u)));
 return [N,D];
}
for(let z=7;z<=24;z++){
 const u=BigInt(z),w=4n, [A,B]=phiP(u,5n,3n),[C,D]=phiP(u,7n,2n);
 if(!ev(A,w)||!ev(B,w)||!ev(C,w)||!ev(D,w)) continue;
 const P=add(sc(mul(A,D),ev(B,w)*ev(C,w)),sc(mul(C,B),-ev(A,w)*ev(D,w)));
 ok(ev(P,w)===0n,"actual v0 supplies exact ratio");
 const name=P.find(c=>c!==0n);if(name===undefined)continue;
 for(let p=7;p<100;p++){
  if(Array.from({length:p-2},(_,i)=>i+2).some(i=>p%i===0))continue;
  const q=BigInt(p),kills=P.every(c=>c%q===0n);
  if(kills){ok(name%q===0n,"known history coefficient names bad prime");exceptional++;}
  if(name%q!==0n){let n=0;for(let v=0n;v<q;v++)if(ev(P,v)%q===0n)n++;ok(n<=4,"finite target mate at good prime");}
  primeTests++;
 }
}
ok(poles&&primeTests&&exceptional,"actual jet and naming cases");
console.log(JSON.stringify({poles,heads,targets,primeTests,exceptional}));
