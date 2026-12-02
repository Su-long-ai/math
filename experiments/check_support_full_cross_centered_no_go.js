(() => {
"use strict";
const eq=(a,b,m)=>{if(a!==b)throw Error(m+": "+a+" != "+b)};
const A=(a,b)=>{let c=Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));while(c.length&&c.at(-1)===0n)c.pop();return c;};
const S=(a,b)=>a.map(x=>x*b), Sub=(a,b)=>A(a,S(b,-1n));
const Mul=(a,b)=>{const c=Array(a.length+b.length).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];while(c.length&&c.at(-1)===0n)c.pop();return c;};
const Pow=(a,n)=>{let b=[1n];while(n--)b=Mul(a,b);return b;};
const r=[0n,1n], r2=Pow(r,2),r3=Pow(r,3),one=[1n];
const expected=[
 "-1,-1,1","-1,-1,-1","-1","-1,-1,0,-1","1","-1,1,1","1,0,1,1","1,1,1",
 "-1,-1,1","1","-1,1,-1","1,0,1,-1","1,-1,1","-1,1,1","1,-1,0,-1","-1"
];
let table=0;
for(const e of [-1n,1n])for(const E of [-1n,1n])for(const i of [-1n,1n])for(const j of [-1n,1n]){
 const U=A(one,S(Mul(r,A(r,[E])),i)),R=A(r2,S(Sub(r,[E]),j));
 const F=A(Sub(U,R),Sub(r2,one)),m=Sub(r,[e]),D=A(A(r2,S(r,e)),one);
 const Q=A(Sub(Pow(U,3),Pow(R,3)),Sub(Pow(r,6),one));
 eq(Q.at(-1),i,"Q leading");eq(Q[0],j*E,"Q constant");
 const J=A(Mul(Q,Pow(m,2)),Mul(D,A(S(Pow(F,3),-1n),S(Mul(Mul(r,F),Pow(m,2)),3n*e))));
 while(J[0]===0n)J.shift();
 if(J.some(c=>c%24n!==0n))throw Error("not divisible by 24");
 eq(J.map(c=>c/24n).join(),expected[table++],"reduced table");
}
const K=(a,b)=>a.reduce((s,x)=>s*b.reduce((t,y)=>t*(x-y),1n),1n);
const sum=(xs,f=x=>x)=>xs.reduce((s,x)=>s+f(x),0n);
const pair=(a,f)=>{const r=[];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)r.push(f(a[i])+f(a[j]));return r};
const sf=n=>{let d=n<0n?-1n:1n;if(n<0n)n=-n;for(let p=2n;p*p<=n;p++){let odd=false;while(n%p===0n){n/=p;odd=!odd;}if(odd)d*=p;}return d*n;};
const sq=n=>{if(n<0n)return false;let l=0n,r=1n;while(r*r<=n)r*=2n;while(r-l>1n){const m=(r+l)/2n;if(m*m<=n)l=m;else r=m}return l*l===n;};
const f=x=>x**3n+144n*x,P=[76n,116n],N=[156n,60n],K0=K(P,N);
eq(sf(K0),7n,"known squareclass");
const scoreSet=new Set(Array.from({length:156},(_,i)=>f(BigInt(i+1))));
const classes=[];
for(const T of [2n,4n,6n]){
 const p=[100n+T,100n-T],n=[16n+5n*T/2n,16n-5n*T/2n],
       X=[...P,...p],Y=[...N,...n];
 eq(new Set([...X,...Y]).size,8,"distinct literal slots");
 if([...X,...Y].some(x=>x<=0n))throw Error("not positive");
 eq(sum(X,f),sum(Y,f),"true scalar equality");
 eq(sum(X)-sum(Y),144n,"same ordinary defect");
 for(const F of [x=>x,x=>x*x,f])if(pair(X,F).some(x=>pair(Y,F).includes(x)))throw Error("opposite pair test");
 for(let i=0;i<4;i++)if(scoreSet.has(sum(X.filter((_,j)=>i!==j),f)))throw Error("triple physical score alias");
 const whole=K(X,Y);
 if(whole%K0!==0n||!sq(whole/K0))throw Error("whole tag isn't the same exact signed class");
 classes.push(String(sf(K(p,n))));
}
eq(classes.join(),"12441,273,465","individual classes vary");
let oldTerminal=0;
for(let T=10n;T<=60n;T++) {
 const x=2n*T+1n,y=2n*T-1n,z=T+4n,w=T-4n;
 const g=x-y,j=z-w,S=x+y,V=z+w;
 eq(g*S*S,j*V*V,"noncentered fixed-level old terminal");
 eq(x**3n-y**3n-z**3n+w**3n,-126n,"true old noncentered score");
 oldTerminal++;
}
const result={exact_sign_tables:table,actual_frozen_aliases:3,whole_class:7,internal_classes:classes,noncentered_terminal_checks:oldTerminal};
if(typeof console!=="undefined")console.log(result);
return result;
})()
