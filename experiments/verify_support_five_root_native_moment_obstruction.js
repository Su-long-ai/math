"use strict";
const ck=(x,s)=>{if(!x)throw Error(s);};
const abs=x=>x<0n?-x:x, cube=x=>x*x*x;
const out=[];
for(const p of [101,227,401,1019,2003]){
 const P=BigInt(p), red=x=>((x%P)+P)%P;
 const sg=x=>{let y=red(x);return y>P-y?P-y:y;};
 let eta=1n;while(eta<P&&red(cube(eta)+2n)!==0n)eta++;
 ck(eta<P&&p%3===2,"inert root");
 const K=5n*P+1n,A=P+eta,Q=2n*cube(K)-cube(A),L=4n*Q;
 const t0=cube(A)+2n*cube(K),t=L**3n*t0;
 const a1num=-A*(cube(A)+4n*cube(K)),k1num=2n*K*(cube(A)+cube(K));
 ck(a1num<0n&&k1num>0n&&red(Q)!==0n&&t!==0n&&red(t)===0n,"true tangent score and native level");
 ck(cube(a1num)+2n*cube(k1num)===cube(Q)*t0,"exact tangent identity");
 const first=[7n*k1num,k1num,6n*k1num,-4n*a1num];
 const [x,w,y,z]=first;ck(cube(x)+cube(w)-cube(y)-cube(z)===t,"first literal quartet");
 const a0=L*A,used=new Set(first.concat([a0]).map(sg));
 if(used.size!==5||used.has(0n)){console.log(JSON.stringify({p,excluded:true,signs:first.concat([a0]).map(x=>String(sg(x)))}));continue;}
 const rawMom=new Set,ordinaries=new Set;
 let kept=0,max=a0;
 for(let k=1;k<p;k++){
  const T=BigInt(k);
  const d=L*K*(1n+6n*T**3n),b=L*K*(6n*T**3n-1n),c=6n*L*K*T*T;
  const signs=[d,b,c].map(sg);
  if(new Set(signs).size!==3||signs.some(x=>!x||used.has(x)))continue;
  signs.forEach(x=>used.add(x));
  ck(d>0n&&b>0n&&c>0n&&cube(a0)+cube(d)-cube(b)-cube(c)===t,"true same exact scalar t");
  const h=a0+d-b-c,u=a0*a0+d*d-b*b-c*c;
  ck(h===L*(A+2n*K-6n*K*T*T),"literal ordinary moment");
  ck(u===L*L*(A*A+24n*K*K*T*T*T-36n*K*K*T*T*T*T),"literal quadratic moment");
  rawMom.add(String(red(h))+":"+String(red(u)));ordinaries.add(String(red(h)));
  max=max>d?max:d;max=max>b?max:b;max=max>c?max:c;
  kept++;
 }
 ck(kept>p/40&&rawMom.size===kept&&ordinaries.size===kept,"growing distinct literal moment words");
 out.push({p,kept,n:5+3*kept,scalarT:String(t),height:String(max),moments:rawMom.size});
}
console.log(JSON.stringify(out));
