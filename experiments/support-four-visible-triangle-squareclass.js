/* Actual hidden-triangle parity words and four-known squareclass Gram. */
const req=(b,m)=>{if(!b)throw Error(m)},p=10007,mod=x=>(x%p+p)%p,bit=(m,i)=>(m>>i)&1;
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=mod(c[i+j]+x*y)));return c;};
function pow(x,k){let y=1;for(;k;k>>=1,x=x*x%p)if(k&1)y=y*x%p;return y}
const trim=a=>{while(a.length&&!a[a.length-1])a.pop();return a};
function gcd(a,b){a=trim([...a]);b=trim([...b]);while(b.length){const inv=pow(b[b.length-1],p-2);
 while(a.length>=b.length){const c=a[a.length-1]*inv%p,j=a.length-b.length;for(let i=0;i<b.length;i++)a[i+j]=mod(a[i+j]-c*b[i]);trim(a);}
 [a,b]=[b,a];}return a;}
function pol(x,k,m){const a=[[x,-1],[x,1],[x*x+k,x,1],[x*x+k,-x,1]];
 const e=[bit(m,0)^bit(m,2),bit(m,1)^bit(m,3),bit(m,2),bit(m,3)];
 return a.reduce((f,q,i)=>e[i]?mul(f,q):f,[1]);}
let models=0,maxd=0;
for(const k of [0,5,-12])for(let u=1;u<16;u++)for(let v=1;v<16;v++){
 const f=mul(pol(11,k,u),pol(23,k,v));
 req(f.length>=3&&gcd(f,f.slice(1).map((x,i)=>mod((i+1)*x))).length===1,'two-incident native polynomials squarefree positive anchors');
 maxd=Math.max(maxd,f.length-1);models++;
}
let words=0;
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
 const chosen=[a,b,c].filter(Boolean);if(chosen.length<2)continue;
 const pair=chosen.slice(0,2),f=mul(pol(11,5,pair[0]),pol(23,5,pair[1]));
 req(f.length>=3,'each multi-edge parity word has a genuine two-incident middle');
 words++;
}
req(words===4050&&maxd===12,'all literal multi-edge words');
function sf(x){if(!x)return 0;let t=Math.abs(x),a=Math.sign(x);for(let d=2;d*d<=t;d++){let k=0;while(t%d===0){k^=1;t/=d;}if(k)a*=d;}return a*t}
function classWord(x,y,z,k,type){
 if(type===0)return sf((x-y)*(x-z));
 if(type===1)return sf((x+y)*(y-z)*(z+x));
 const a=sf((x-y)*(x*x-x*y+y*y+k)),b=sf((x+z)*(x*x+x*z+z*z+k)),c=sf((y-z)*(y+z));
 const gcd=(u,v)=>v?gcd(v,u%v):u;
 const times=(u,v)=>u*v/gcd(Math.abs(u),Math.abs(v))**2;
 return times(times(a,b),c);
}
const inc=(m,k)=>m.set(k,(m.get(k)??0)+1),ss=m=>[...m.values()].reduce((s,u)=>s+u*u,0);
function hist(k,type,P){
 const samePairWord=!P;P=P??(s=>1);
 const N=15,A=Array.from({length:N},(_,i)=>i+4),f=z=>z**3+k*z,DD=new Map(),m=new Map(),nd=new Map(),Q=new Map(),B=new Map();let exact=0;
 for(const x of A)for(const y of A)if(x!==y)inc(DD,f(x)-f(y));
 const D=Math.max(...DD.values());
 for(const x of A)for(const y of A)for(const z of A){if(new Set([x,y,z]).size<3)continue;
  const s=f(x)+f(y)-f(z),d=sf(classWord(x,y,z,k,type)*sf(P(s)));if(!d)continue;
  inc(m,s+':'+d);inc(nd,d);
  for(const w of A)if(w!==x&&w!==y&&w!==z){const t=s-f(w);inc(Q,t+':'+d);if(!B.has(t))B.set(t,[]);B.get(t).push([x,y,z,w,d]);}
 }
 req(ss(Q)<=N*ss(m)+D*ss(nd),'actual fourfold class Gram incl. unequal fourth root recoveries');
 let witness;
 for(const [t,R] of B){
  for(const U of R){const d=U[4];for(const K of R){
   if((samePairWord&&K[4]!==d)||new Set([...U.slice(0,4),...K.slice(0,4)]).size!==8)continue;
   // Flip the complement four shore: exact same signed subtotal, all eight roots private.
   req(U.slice(0,4).reduce((s,z,i)=>s+(i<2?1:-1)*f(z),0)===t,'true missing scalar');
   req(K.slice(0,4).reduce((s,z,i)=>s+(i<2?1:-1)*f(z),0)===t,'true visible scalar');
   witness={t,hidden:U.slice(0,4),visible:K.slice(0,4),d};break;
  }if(witness)break;}if(witness)break;
 }
 req(witness,'physical opposite four witness with live class');
 return {k,type,classes:nd.size,maxClass:Math.max(...nd.values()),sumQsq:ss(Q),rhs:N*ss(m)+D*ss(nd),witness};
}
console.log(JSON.stringify({words,models,maxd,cases:[0,5].flatMap(k=>[0,1,2].map(t=>hist(k,t)))}));
function badSamples(){
 const roots=[10,-10],x=10,f=t=>t*t*t+5*t,A=Array.from({length:33},(_,i)=>i+5);
 const yy=12,r=roots[0],c=f(r)+f(x)+f(yy),P=t=>(t-c)*(t+1);
 let bad=[];
 for(const v of roots){const matches=A.filter(y=>!P(f(v)+f(x)+f(y)));req(matches.length<=6,'fixed low-degree P in exact subtotal loses only O(D) outer anchors');bad.push(matches);}
 req(bad[0].includes(yy),'actual composition crossing removed');
 return {bad,modified:[hist(0,0,s=>(s-89)*(s+3)),hist(5,2,s=>s+32)].map(o=>({k:o.k,type:o.type,maxClass:o.maxClass,gram:o.sumQsq,rhs:o.rhs,witness:o.witness}))};
}
console.log(JSON.stringify(badSamples()));