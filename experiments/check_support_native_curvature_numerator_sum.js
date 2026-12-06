"use strict";
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const Q=(x,y,k)=>x*x+x*y+y*y+k;
const mod=(a,p)=>(a%p+p)%p;
const pow=(a,n,p)=>{let v=1n;a=mod(a,p);for(;n;n>>=1n,a=a*a%p)if(n&1n)v=v*a%p;return v};
const vunit=(n,p)=>{assert(n);while(n%p===0n)n/=p;return n};
function mark(x,y,X,Y,k){
 const rE=y-x,rF=Y-X,fE=Q(x,y,k),fF=Q(X,Y,k);
 const D=rE*fF-rF*fE,N=(x-X)*Q(y,Y,k)-(y-Y)*Q(x,X,k);
 const L=(rF-rE)*(x-Y)*(X-y);
 assert(D+N===L,"literal full numerator sum");
 return {rE,rF,D,N,L,fE,fF};
}
let ids=0,excl=0;
for(let k=-4n;k<=4n;k++)for(let x=1n;x<=11n;x++)for(let y=1n;y<=13n;y++)for(let X=1n;X<=19n;X++)for(let Y=1n;Y<=17n;Y++){
 mark(x,y,X,Y,k);ids++;
}
function factors(x,y,X,Y,k){
 const rE=y-x,rF=Y-X,c=Q(x,y,k)**2n-k*rE*rE,n=Q(x-X,y-Y,0n);
 return [n,rE*rE*n-4n*c,(n+4n*k)*rF*rF-4n*Q(X,Y,k)**2n];
}
for(let k=-2n;k<=3n;k++)for(let x=1n;x<=8n;x++)for(let y=1n;y<=10n;y++){
 if(x===y)continue;
 let count=0,degBound=21;
 for(let X=1n;X<=50n;X++){
  if(X===y||2n*x===X+y){count++;continue;}
  const h1=x,h2=X+y-x; 
  if(factors(x,y,X,h1,k).some(z=>z===0n)||factors(x,y,X,h2,k).some(z=>z===0n))count++;
 }
 assert(count<=degBound,"bounded exceptional heads before all resultant roots");
 excl+=count;
}
const E0=[61795321n,59273063n,30267096n,1114829n],F0=[96567969745n,96565641263n,4023616896n,1308605n];
const q=5693n,D0=39097n,base=2n,t=e=>e[0]**3n-e[1]**3n-e[2]**3n+e[3]**3n;
const labels=[];
for(const scale of [1n,base]){
 const E=E0.map(x=>x*scale),F=F0.map(x=>x*scale),[x,y]=E,[X,Y]=F;
 assert(new Set([...E,...F].map(x=>String(mod(x,q)))).size===8 &&t(E)===t(F)&&t(E)%D0===0n&&t(E));
 const {rE,rF,D,N,L,fE,fF}=mark(x,y,X,Y,0n);
 assert(D!==0n&&D%q===0n&&N%q!==0n);
 const chi=(x)=>pow(x,(q-1n)/2n,q),u=vunit(D,q),ku=mod(fE*pow(rE,q-2n,q),q);
 assert(ku===mod(fF*pow(rF,q-2n,q),q));
 const PHI=mod(rE*fE*rF*fF*N*N*pow(u*u,q-2n,q),q);
 assert(chi(PHI)===1n);
 const chi4=pow(PHI,(q-1n)/4n,q);
 assert(chi4===chi(ku*rE*rF*L*pow(u,q-2n,q)));
 labels.push([chi(L),chi4]);
}
assert(labels[0][0]===q-1n&&labels[1][0]===1n&&labels[0][1]+labels[1][1]===q);
console.log("PASS",ids,"literal integer numerator identities;",excl,"exceptional-head tests; actual L and quartic Φ signs",labels.map(a=>a.map(z=>z===1n?"+":"-").join("")).join("/"));
