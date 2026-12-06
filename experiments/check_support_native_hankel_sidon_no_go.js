"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
function binary(A,sign){
 const B=new Map();
 for(const x of A)for(const y of A){const s=x+sign*y;B.set(s,(B.get(s)||0)+1);}
 return B;
}
function energies(A){
 const P=binary(A,1),D=binary(A,-1);
 assert([...P.values()].every(v=>v<=2),"actual binary score Sidon sums");
 assert([...D].every(([d,v])=>d===0?v===A.length:v===1),"actual nonzero differences unique");
 const V=new Map();
 for(const [a,w] of P)for(const [b,u] of P){const s=a+b;V.set(s,(V.get(s)||0)+w*u);}
 const sq=M=>[...M.values()].reduce((s,w)=>s+w*w,0);
 const T=sq(V),E4=sq(P),n=A.length;
 assert(n**8<=V.size*T&&T<=2*n**6,"genuine sixth-scale eighth score energy");
 return {T,E4,supp:V.size};
}
const out=[];
for(const p of [7,13,19,31]){
 const n=p-1,b=Array.from({length:n},(_,i)=>2*p*(i+1)+(i+1)**2%p);
 const X=Array.from({length:n},(_,i)=>p*p+2*(i+1));
 const A=b.map(x=>p**6+3*p**3*x);
 const e=energies(b),d=energies(A);
 assert(e.T===d.T&&e.E4===d.E4,"exact all-score balancing invariant under dilation");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   const scaled=(A[j]-A[i])/(p**4*(X[j]-X[i]));
   assert(scaled>1&&scaled<5,"derivative-scale comparability");
 }
 assert(A.every((a,i)=>Math.abs(a-X[i]**3)<20*p**4),"near-cubic physical height, not equality");
 const U=101*103,V=107*109,D=U*V;
 assert(gcd(p,D)===1&&U>n&&V>n,"two actual separated CRT products");
 const sums=[...binary(A,1).keys()];
 assert(new Set(sums.map(s=>mod(s,D))).size===sums.length,"true score-sum CRT isolation");
 out.push({p,n,...e,binary:sums.length});
}
console.log("Exact positive Hankel Sidon score obstruction:",JSON.stringify(out));
