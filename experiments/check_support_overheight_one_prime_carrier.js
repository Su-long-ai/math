'use strict';
const t=14740n,c=49n,M=48n,q=(1n<<61n)-1n,m=(q-1n)/2n;
const E=[3n,2n,33n,37n];
const data=[[21n,36n,28n,42n],[23n,19n,26n,30n],[26n,11n,23n,22n],[29n,24n,20n,23n]];
const K=1248n,H=1394n;
const primes=[3n,5n,7n,11n,13n,31n,41n,61n,151n,331n,1321n];
const A=(b,msg)=>{if(!b)throw Error(msg);};
const f=x=>x**3n+x,g=([x,y])=>f(x)-f(y),level=P=>g(P)-g(P.slice(2));
const mod=x=>(x%q+q)%q,mul=(a,b)=>mod(a*b);
function pow(x,n){let y=1n;for(x=mod(x);n;n>>=1n,x=mul(x,x))if(n&1n)y=mul(x,y);return y;}
function inv(x){A(mod(x)!==0n,'nonunit');return pow(x,q-2n);}
let ll=4n;for(let i=0;i<59;i++)ll=mod(ll*ll-2n);A(ll===0n,'Lucas-Lehmer prime check');
let rem=m;
for(const p of primes){for(let a=2n;a*a<=p;a++)A(p%a!==0n,'factor not prime');A(rem%p===0n,'missing factor');while(rem%p===0n)rem/=p;}
A(rem===1n,'incomplete order factorization');
function phase(base,L){
 let a=1n,b=1n;
 for(const z of L){a=mul(a,base+z);b=mul(b,base-z);}
 A(a&&b,'vanishing phase');
 return mul(a,inv(b));
}
function exactOrder(z){return pow(z,m)===1n&&primes.every(p=>pow(z,m/p)!==1n);}
function det(A){if(A.length===0)return 1n;return A[0].reduce((s,x,j)=>s+((j%2===0)?1n:-1n)*x*det(A.slice(1).map(r=>r.filter((_,i)=>j!==i))),0n);}
const signs=[1n,-1n,-1n,1n,-1n,1n,1n,-1n];
const result=[];
for(const F of data){
 const roots=E.concat(F);
 A(level(E)===t&&level(F)===t&&new Set(roots).size===8,'bad eight-root record');
 A(F[0]+F[2]===c,'bad target carrier');
 const a=g(E),b=g(E.slice(2)),d=g(F),e=g(F.slice(2));
 A(a+e===b+d,'bad exact scalar equation');
 A(new Set([a,b,d,e].map(x=>x<0n?-x:x)).size===4 && [a,b,d,e].every(x=>x!==0n),'score aliases');
 const V=phase(K,[a,-b,-d,e]),U=phase(H,roots.map((x,i)=>signs[i]*f(x)));
 A(exactOrder(V)&&exactOrder(U),'bad original dual power mark');result.push([String(V),String(U)]);
}
const rows=data.map(z=>[1n,...z]);
const cof=rows[0].map((_,j)=>((j%2===0)?1n:-1n)*det(rows.map(r=>r.filter((_,i)=>i!==j))));
A(q>5n**5n*M**5n,'not over safe integer minor height');
A(cof[1]!==0n&&mod(cof[1])!==0n&&cof[0]===-c*cof[1]&&cof[2]===0n&&cof[3]===cof[1]&&cof[4]===0n,'integer/modular linear kernel differs');
// An independent symbolic polynomial check of the leading ternary form of the exact carrier.
// Substitute u=c-x: g(x,y)-g(u,v)-t = 2x^3-y^3+v^3 + lower degree.
for(const x of [-3n,-1n,0n,2n,7n])for(const y of [-1n,1n,3n])for(const v of [-4n,4n]){
 const rhs=2n*x**3n-y**3n+v**3n-3n*c*x*x+(3n*c*c+2n)*x+y*(-1n)+v-c**3n-c-t;
 A(level([x,y,c-x,v])-t===rhs,'mixed carrier coefficient');
}
const constant=(3n*c*c+4n)*inv(2n)%q; // derivative of 2w^3 + (3c²/2+2)w
const sq=(u)=>{let a=pow(u,(q+1n)/4n);return mod(a*a-u)===0n?a:null;};
let NR=2n;while(pow(NR,(q-1n)/2n)!==q-1n)NR++;
function sq2(u){const h=sq(u);return h===null?[0n,sq(mul(u,inv(NR)))]:[h,0n];}
const scale=([a,b],s)=>[mul(a,s),mul(b,s)];
const plus=([a,b],[c,d])=>[mod(a+c),mod(b+d)];
const vals=(v)=>[v,scale(v,-1n)];
const critA=scale(sq2(mul(-constant,inv(6n))),mul(constant,2n*inv(3n)));
const critF=scale(sq2(mul(-1n,inv(3n))),2n*inv(3n));
for(const a of vals(critA))for(const y of vals(critF))for(const z of vals(critF)){
 const [re,im]=plus(plus(a,y),z); A(re!==mod(t)||im!==0n,'unexpected singular native carrier');
}
console.log({prime:String(q),m:String(m),t:String(t),markedRows:data.length,vanishingLine:cof.map(String),result});
