// node experiments/original-real-crossed-denominator-native-cancellation.js
'use strict';
const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x),mod=(x,p)=>(x%p+p)%p;
function factors(z){z=Math.abs(z);let out=[];for(let a=2;a*a<=z;a++)if(z%a===0){out.push(a);while(z%a===0)z/=a;}if(z>1)out.push(z);return out;}
const ck=(ok,s)=>{if(!ok)throw Error(s);};
function run(n,k){let f=x=>x*x*x+k*x,A=Array.from({length:n},(_,i)=>i+1),groups=new Map(),stats={proper:0,poles:0,direct:0,reflected:0,atBoth:0,exceptional:0,completeCases:[],fullOnly:0}, seen=new Set();
 for(const a of A)for(const b of A)for(const y of A)for(const v of A){let t=f(a)-f(b)-f(y)+f(v);if(!t||new Set([a,b,y,v]).size!==4)continue;
 if(!groups.has(t))groups.set(t,[]);groups.get(t).push([a,b,y,v]);}
 for(const [t,R] of groups)for(const X of R)for(const Y of R){let [a,b,y,v]=X,[A,B,Z,V]=Y;if(new Set([...X,...Y]).size!==8)continue;
 let l=a-b,e=y-v,r=A-B,s=Z-V,alpha=l-r,beta=e-s,J=l*e-r*s,D=alpha*beta,score=f(a)-f(b)-f(A)+f(B);
 if(!D||!J||!score)continue;stats.proper++;ck(score===f(y)-f(v)-f(Z)+f(V),'exact same t');
 let den=Math.abs(D)/gcd(D,J),raw=Math.abs(D)/gcd(D,J*score),d=gcd(alpha,beta),i=alpha/d,j=beta/d,Eu=l*j+e*i;
 ck(den/gcd(den,score)===raw,'actual denominator');ck((den*l)%i===0&&(den*e)%j===0,'primitive factors');
 if(Eu!==0)ck((den*Eu)%(d*i*j)===0,'scale divides fixed residual');else {stats.exceptional++;ck((2*l-r)*(2*e-s)===r*s,'reverse S=1 factorization');}
 const target=factors(raw),norm=factors(den),forbidden=new Set(factors(3*l*e*t)), words=[1,1,1,1];
 for(const q of norm){if(forbidden.has(q)||target.includes(q))continue;stats.poles++;ck(score%q===0,'canceled pole');
 let candidates=[];if(alpha%q===0){if(!mod(a-A,q)&&!mod(b-B,q))candidates.push(0);if(!mod(a+B,q)&&!mod(b+A,q))candidates.push(1);}
 if(beta%q===0){if(!mod(y-Z,q)&&!mod(v-V,q))candidates.push(2);if(!mod(y+V,q)&&!mod(v+Z,q))candidates.push(3);}ck(candidates.length,'crossed root-pair alternatives');
 let h=candidates[0];words[h]*=q;if(h%2)stats.reflected++;else stats.direct++;if(!mod(alpha,q)&&!mod(beta,q))stats.atBoth++;
 if(!seen.has(h)&&stats.completeCases.length<4){stats.completeCases.push({h,q,t,X,Y});seen.add(h);}}
 let fs=[f(a)-f(A),f(a)+f(B),f(y)-f(Z),f(y)+f(V)],gs=[f(b)-f(B),f(b)+f(A),f(v)-f(V),f(v)+f(Z)];
 for(let i=0;i<4;i++)ck(fs[i]%words[i]===0&&gs[i]%words[i]===0,'assigned product is common genuine score divisor');if(raw>1&&norm.every(q=>!target.includes(q)||!forbidden.has(q)))stats.fullOnly++;
 }
 return stats;}
let out=[run(17,0),run(16,-2),run(16,3)];
console.log(JSON.stringify(out));