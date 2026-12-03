"use strict";
const cb=x=>x*x*x,ck=(b,s)=>{if(!b)throw Error(s);};
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const samples=[];
for(let u=1;u<=18&&samples.length<6;u++)for(let v=u;v<=u+1&&samples.length<6;v++){
 const A=BigInt(12*u+3),K=BigInt(48*v+4),q0=Number(cb(A)+2n*cb(K));
 if(!prime(q0)||q0%12!==11)continue;
 const q=BigInt(q0),sg=x=>{const y=((x%q)+q)%q;return y>q-y?q-y:y;};
 const P=2n*cb(K)-cb(A),L=4n*P,t=L**3n*q;
 const a1=-A*(cb(A)+4n*cb(K)),k1=2n*K*(cb(A)+cb(K));
 const [x,w,y,z]=[7n*k1,k1,6n*k1,-4n*a1],a=L*A;
 ck(cubex(x,w,y,z)===t&&t%q===0n&&L%q!==0n,"exact source row and signed prime");
 const used=new Set([x,w,y,z,a].map(sg)),rawMom=new Set;
 if(used.size!==5||used.has(0n))continue;
 let count=0,max=0n;
 for(let T=1n;;T++){
  const d=L*K*(1n+6n*T**3n),b=L*K*(6n*T**3n-1n),c=6n*L*K*T*T;
  if(d>q*q)break;
  const words=[d,b,c].map(sg);
  if(new Set(words).size!==3||words.some(r=>!r||used.has(r)))continue;
  words.forEach(r=>used.add(r));
  ck(cubex(a,d,b,c)===t,"same actual integer h");
  const h=a+d-b-c,qu=a*a+d*d-b*b-c*c;
  rawMom.add(((h%q+q)%q).toString()+":"+((qu%q+q)%q).toString());
  count++;max=max>d?max:d;
 }
 const n=Math.floor(q0/4),reserved=used.size;
 const available=(q0-1)/2-reserved;
 ck(n-reserved<=available&&sg(q*q+1n)===1n&&q*q+q/2n<2n*q*q,"enough literal padding roots from complete signed interval");
 ck(rawMom.size===count&&count>0,"critical signed dictionary and distinct words");
 samples.push({u,v,q:q0,n,targetRows:count,actualCore:reserved,maxRoot:String(max),sameExactT:String(t),MUpper:String(2n*q*q)});
}
function cubex(a,b,c,d){return cb(a)+cb(b)-cb(c)-cb(d);}
ck(samples.length>=4,"critical samples");
console.log(JSON.stringify(samples));
