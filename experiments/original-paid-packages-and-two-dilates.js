// Actual cubic endpoint and package-kernel diagnostics. All combinatorial tests exact; no asymptotic claim.
// node experiments/original-paid-packages-and-two-dilates.js
'use strict';
const assert=(v,m)=>{if(!v)throw Error(m)},f=x=>x**3,gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
const m=12,J=Array.from({length:Math.floor(3*m/2)-m+1},(_,i)=>i+m);
const A1=J.map(x=>m*x),A2=J.map(x=>(m+1)*x),A=[...new Set([...A1,...A2])],q=m**3;
assert(A1.filter(x=>A2.includes(x)).length===1&&A.reduce(gcd,0)===1&&Math.max(...A)<2*Math.min(...A),'critical shell');
let tested=0;for(let u=-37;u<=37;u++)for(let v=-37;v<=37;v++)if(u*v&&gcd(u,v)===1){let all=new Set;for(const x of A)for(const y of A)all.add(u*x+v*y);assert(all.size>=J.length**2,'all-slope footprint lower');tested++;}
const b=A2.filter(x=>!A1.includes(x));assert(b.every(x=>f(x)%q!==0)&&A1.every(x=>f(x)%q===0),'offset maturity');
let good=0,avg=0;
for(let a=0;a<q;a++){let z=0;for(const x of A)z+=Math.cos(2*Math.PI*((a*(f(x)%q))%q)/q);avg+=z;if(z>=J.length/3)good++;}
assert(Math.abs(avg/q-J.length)<1e-9&&good>=q/4,'grid coherence fraction');
const n=15,raw=Array.from({length:n},(_,i)=>i+1),bins=[raw.slice(0,4),raw.slice(4,8),raw.slice(8,12),raw.slice(12)];
const add=(m,k,w)=>m.set(k,(m.get(k)||0)+w),conv=(a,b)=>{let c=new Map;for(const [i,v]of a)for(const [j,w]of b)add(c,i+j,v*w);return c;};
function chord(A,B){let r=new Map;for(const x of A)for(const y of B)add(r,f(x)-f(y),1);return r;}
function eighth(r){let r4=conv(r,r),t=0;for(const [d,m] of r4)t+=m*(r4.get(-d)||0);return t;}
const rr=chord(raw,raw),r4=conv(rr,rr),r6=conv(rr,r4),T=eighth(rr),S=bins.map(b=>eighth(chord(b,b))**.2).reduce((s,x)=>s+x,0);let bad=0;
for(let i=0;i<bins.length;i++)for(let j=0;j<bins.length;j++)if(i===j || (i^1)===j){for(const [d,c]of chord(bins[i],bins[j]))bad+=c*(r6.get(-d)||0);}
assert(bad>0 && bad<T && bad<=2**.75*S**1.25*T**.75+1e-5,'true two-slot package graph');
const tau=k=>{let x=0;for(let i=1;i<=k;i++)if(k%i===0)x++;return x;};
for(let d=1;d<=72;d++){let y=0;for(let q=1;q<=39;q++){let c=0;for(let a=0;a<q;a++)if(gcd(a,q)===1)c+=Math.cos(2*Math.PI*((a*d)%q)/q);assert(Math.abs(c-Math.round(c))<1e-8,'Ramanujan integer');y+=Math.abs(c)/q;}assert(y<=(1+Math.log(39))*tau(d)+1e-9,'all reduced denominators');}
console.log(JSON.stringify({rawSize:A.length,slopesChecked:tested,equalTailGrid:q,alignedOffsets:good,scalar:T,markedOriginalEight:bad,properPackageGraphStops:true}));
