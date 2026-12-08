// Actual old/native plus two mixed secondary primes; finite multiplicative-order audit.
const E=[41,72,61,81],F=[6,24,22,29],[a,y,A,Y]=E,[b,v,B,V]=F,f=x=>x**3;
const j=a-y,r=A-Y,k=b-v,s=B-V,C=f(a)-f(y)-f(A)+f(Y),t=f(a)-f(y)-f(b)+f(v),mixed=j*k-r*s;
const mod=(x,p)=>(x%p+p)%p;function pow(x,e,p){let y=1;x=mod(x,p);for(;e;e>>=1,x=x*x%p)if(e%2)y=y*x%p;return y;}
const cp=f(a)-f(A)-f(b)+f(B),N=(b-a)*(v-y)-(B-A)*(V-Y),den=(a-b-A+B)*(y-v-Y+V),h=q=>mod(mod(cp,q)*mod(N,q)*pow(den,q-2,q),q);
if(C!==133||f(b)-f(v)-f(B)+f(V)!==C||t!==-11*13*19*107||mixed!==418)throw Error('bad physical octet');
const active=q=>[C,j-r,k,s,k-s,mixed,cp,N,den].every(x=>mod(x,q));if(!active(107))throw Error('lost original native chart');
const rows=[];for(const q of [11,19]){if(mixed%q||!mod(den,q))throw Error('not a mixed local port');
 const orders=[0,1].map(l=>{const x=mod(h(q)-l,q);if(!x)throw Error('zero shift');let e=1;while(pow(x,e,q)!==1)e++;return e;});if(orders.some(n=>n<=4))throw Error('small-set unit-subgroup violation');rows.push([q,h(q),orders]);}
const lists=[[2,3,5],[2,5,11,13],[3,7,19,107],[11,13,19,107],[2,3,5,7,11,13,17,19]],ranks=[.25,.5,.75];let checks=0;
for(const X of [30,210,3000,17000])for(const primes of lists){let supported=0;for(let n=1;n<=X;n++){let k=n;for(const p of primes)while(k%p===0)k/=p;if(k===1)supported++;}for(const e of ranks){const rhs=X**e*primes.reduce((a,p)=>a/(1-p**(-e)),1);if(rhs+1e-7<supported)throw Error('finite support-menu bound failed');checks++;}}
const result={E,F,C,lag:t,mixed,native:107,freshData:rows,rankinChecks:checks};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;