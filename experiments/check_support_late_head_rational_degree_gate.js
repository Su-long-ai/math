"use strict";
const assert=(b,m)=>{if(!b)throw new Error(m);};
const trim=a=>{a=a.slice();while(a.length>1&&!a.at(-1))a.pop();return a;};
const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)));
const sc=(a,s)=>trim(a.map(x=>x*s));
const mul=(a,b)=>{const z=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return trim(z);};
const cube=a=>mul(a,mul(a,a));
const fp=(a,k)=>add(cube(a),sc(a,k));
const ev=(a,t)=>a.reduceRight((r,c)=>r*t+c,0n);
function run(){
 const mahler=[[0n,0n,0n,0n,9n],[0n,3n,0n,0n,-9n],[1n,0n,0n,-9n]];
 const werb=[[1n,0n,0n,6n],[1n,0n,0n,-6n],[0n,0n,-6n]];
 for(const [c,x] of [[1n,mahler],[2n,werb]]){
  const S=x.map(cube).reduce(add);
  assert(S.length===1&&S[0]===c,"historical square/polynomial calibration");
 }
 let tested=0,physical=0,independent=0,example=null;
 for(let a=-3n;a<=3n;a++)if(a)for(let R=-10n;R<=10n;R++)if(R)
  for(const h of [-17n,-11n,7n,13n,23n]){
   const k=-3n*a*a, // use Y=2z so that all atoms are integral polynomials
    C=[-2n*a,0n,-6n*R], W=mul(add(C,[-a]),[0n,2n]),
    A=add([R],W.map(w=>w/2n)),B=add([R],W.map(w=>-w/2n)),
    bs=[[h],A,B,C], S=ev(fp([h],k),0n)+2n*ev(fp([R],k),0n)-2n*a**3n;
   const F=bs.map(x=>fp(x,k)).reduce(add);
   assert(F.length===1&&F[0]===S,"literal signed true level");
   assert(add(A,B).length===1&&ev(add(A,B),0n)===2n*R,"old constant r");
   tested++;
   for(let j=1;j<4;j++){
    const others=[0,1,2,3].filter(i=>i!==j);
    for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){
     // 4*(f(new_head)+2*f((other_pair_sum)/2)); κ-term correct.
     const q=add(bs[others[u]],bs[others[v]]);
     const nf=add(sc(fp(bs[j],k),4n),add(cube(q),sc(q,4n*k)));
     assert(nf.length>1,"any other actual head is independent on first leaf");
     independent++;
    }
   }
   for(const t of [-2n,-1n,1n,2n]) {
    const values=bs.map(x=>ev(x,t)), pos=values.filter(x=>x>0n).length;
    if(!S||pos!==2||values.some(x=>!x)||new Set(values.map(x=>String(x<0n?-x:x))).size!==4) continue;
    const f=x=>x**3n+k*x;
    assert(values.reduce((s,x)=>s+f(x),0n)===S,"true all-private signed row");
    physical++;
    if(!example&&a===1n&&R===-4n&&h===-11n&&t===1n)example={heads:values.map(String),k:String(k),S:String(S),R:String(R)};
   }
  }
 assert(example,"positive-alphabet original critical fixture");
 return {tested,independent,physical,example};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
