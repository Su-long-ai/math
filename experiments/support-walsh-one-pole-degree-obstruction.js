'use strict';
const f=(x,k)=>x*x*x+k*x, der=(x,k)=>3n*x*x+k;
const cases=[
 {name:'pure-four',K:0n,head:2n,t:7n,C:-1n, m:4,lo:3,ed:1, q:T=>-(9n*T**3n+1n), a:T=>-9n*T**4n,b:T=>9n*T**4n+3n*T},
 {name:'pure-three',K:0n,head:3n,t:29n,C:2n,m:3,lo:2,ed:0,q0:0n,q:T=>-6n*T*T,a:T=>1n-6n*T**3n,b:T=>6n*T**3n+1n},
 {name:'nonpure-three',K:-3n,head:4n,t:46n,C:-6n,m:3,lo:2,ed:0,q0:1n,q:T=>-2n-6n*T*T,a:T=>1n-3n*T-6n*T**3n,b:T=>1n+3n*T+6n*T**3n}
];
function degree(values) {
 const r=values.slice();let e=0,last=-1;
 while(r.length){if(r[0]!==0n)last=e;e++;for(let i=0;i+1<r.length;i++)r[i]=r[i+1]-r[i];r.pop();}
 return last;
}
let records=0,coeffs=0;
for(const {name,K,head,t,C,m,lo,ed,q0,q,a,b} of cases){
 const c=T=>a(T)+b(T);
 const vals=fn=>Array.from({length:17},(_,i)=>fn(BigInt(i-8)));
 if(degree(vals(a))!==m||degree(vals(b))!==m||degree(vals(q))!==lo||degree(vals(c))!==ed||3*lo-2*m!==ed)throw Error('degree law');
 if(ed===0){ const cc=c(0n); if(der(q0,K)!==0n||4n*C!==cc**3n+4n*K*cc+4n*f(q0,K))throw Error('critical constant');}
 else if(c(0n)!==0n||f(q(0n),K)!==C)throw Error('visible literal cubic');
 if(C!==t-f(head,K))throw Error('exact fixed level constant');
 for(let s=-20n;s<=20n;s++){
  if(f(a(s),K)+f(b(s),K)+f(q(s),K)!==C)throw Error('global polynomial identity');
  coeffs++;
 }
 for(let s=2n;s<=20n;s++){
   const raw=[head,-q(s),-a(s),b(s)];
   if(raw.some(z=>z<=0n)||new Set(raw).size!==4||f(raw[0],K)-f(raw[1],K)-f(raw[2],K)+f(raw[3],K)!==t)
    throw Error('not genuinely four private positive roots');
   records++;
 }
}
console.log(JSON.stringify({records,integerPolynomialEvaluations:coeffs,cases:cases.map(x=>x.name)}));

let twists=0;
for(const p of [7,13,19,31,37,43]){
 const red=x=>(x%p+p)%p;
 const pow=(x,n)=>{let a=1;for(x=red(x);n;n>>=1,x=x*x%p)if(n&1)a=a*x%p;return a;};
 const om=Array.from({length:p-2},(_,i)=>i+2).filter(a=>pow(a,3)===1);
 if(om.length!==2)throw Error('root-of-unity bank');
 for(const [d,e] of [[4,3],[3,2]])for(const ω of om){
    for(let a=1;a<p;a++)if(pow(a,d)===ω&&pow(a,e)===ω)throw Error('affine scalar stabilizer');
    twists++;
 }
}
console.log(JSON.stringify({finiteLeadingPowerTwistChecks:twists}));
