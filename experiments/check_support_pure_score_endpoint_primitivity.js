(() => {
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p;
const trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a;};
function mgcd(a,b,p){
 a=trim(a.map(x=>mod(x,p))); b=trim(b.map(x=>mod(x,p)));
 const inv=x=>{for(let y=1n;y<p;y++)if(mod(y*x,p)===1n)return y;throw Error("not a unit");};
 while(b.length){const c=a.slice(),v=inv(b.at(-1));while(c.length>=b.length){const j=c.length-b.length,u=mod(c.at(-1)*v,p);b.forEach((x,i)=>c[i+j]=mod(c[i+j]-u*x,p));trim(c);}a=b;b=c;}
 return a.length-1;
}
function mul(a,b){const z=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>z[i+j]+=x*y));return z;}
const evalp=(a,x)=>a.reduceRight((v,c)=>v*x+c,0n);
const deriv=a=>a.slice(1).map((x,i)=>x*BigInt(i+1));
const cube=x=>x**3n;
function read(block){
 const [X,Y,A,B]=block.map(BigInt),h=Y-X,m=A-B,K=A+B-X-Y,b=B-X,v=A-Y;
 const H=m-h,C=(A-X)**2n-b*b-h*h,D=(A-X)**3n-b**3n-h**3n;
 const a=cube(X)-cube(Y),t=a+cube(A)-cube(B);
 const I=3n*C*C-4n*H*D,J=3n*C*h*h-2n*D*h-2n*H*h**3n,z=B-(X+v);
 ck(-I===z**4n+12n*v*h*z*z-12n*v*h*(h-v)*z-12n*v*v*h*h,"monic leading quartic");
 ck((-2n*D+3n*C*h)**2n-4n*D*(D-3n*C*h+3n*H*h*h)===3n*h*h*I,"unnormalized multiplier discriminant");
 ck(2n*J===2n*h**4n-m*h*(3n*K*K+m*m+h*h),"score quadratic midpoint");
 return {X,Y,A,B,h,m,H,C,D,I,J,a,t,quad:[-(h**4n)*t*t,2n*J*t,I]};
}
for(let X=-2;X<=3;X++)for(let Y=4;Y<=7;Y++)for(let A=8;A<=11;A++)for(let B=12;B<=16;B++)read([X,Y,A,B]);
const T3=mul([-5n,1n],[5n,-10n,1n]), T4=mul([3n,0n,1n],[13n,-2n,1n]);
const Tlead=[321n,-396n,102n,-12n,1n],prod=mul(mul(T3,T4),Tlead);
ck(mgcd(prod,deriv(prod),101n)===0,"squarefree degree-eleven witness");
for(let B=-3n;B<=11n;B++)ck(evalp(Tlead,B)===-read([1,3,5,B]).I,"lead witness coefficients");
const first=read([13,5,18,51]),second=read([6,3,4,50]),p=251n,q=269n,t=first.t;
ck(t===-124747n&&t===second.t&&t%p===0n&&t%q!==0n&&first.a-second.a===7n*q,"genuine exact original marks");
for(const l of [p,q]){
 const rr=[13n,5n,18n,51n,6n,3n,4n,50n].map(x=>mod(cube(x),l));
 ck(rr.every(x=>x!==0n)&&new Set([...rr,...rr.map(x=>l-x)]).size===16,"original whole signed-score clean");
}
ck(first.m*second.h-second.m*first.h===-q,"distinct exact slopes with the same original q slope");
const pK=e=>[e.t*e.h,e.H];
const kg=[...Array(Number(q))].map((_,i)=>BigInt(i)).filter(s=>mod(evalp(pK(first),s),q)===0n);
ck(kg.length===1&&mod(evalp(pK(second),kg[0]),q)===0n,"same canonical Kummer point");
for(const e of [first,second]){
 ck(mod(e.I*e.H*e.D*e.h*e.m,q)!==0n&&
 mgcd(e.quad,deriv(e.quad),q)===0&&mod(evalp(e.quad,first.a),q)!==0n,"good branches; actual q score noncritical");
 const Q=[3n*e.H*e.h*e.h,3n*e.C*e.h,e.D],G=[3n,3n,1n];
 ck(mgcd(Q,deriv(Q),q)===0&&mgcd(Q,G,q)===0,"two simple Q poles, no cancelled score pole");
 ck(mgcd(e.quad,pK(e),q)===0,"Kummer point separate from the own quadratic branches");
 // In score base, r satisfies (S Q+t h^3 G)(r)=0.
 // Its norm r is (3Hh² S+3t h³)/(D S+t h³), and
 // Q(r)=-t h³ G(r)/S. Therefore Norm(W³) has a simple pole
 // at S_K and total pole order two at infinity, modulo cubes.
}
ck(mgcd(first.quad,second.quad,q)===0,"no other common finite branch over Fbar_q");
const evali=(a,b,c,x)=>a*x*x+b*x+c;
ck(77n**2n-4n*55n*25n===429n&&evali(55n,-77n,25n,1n)===3n,"positive distinct projective seed witness");
const out={squarefree_certificate_prime:101,checked_front_monomials:480,actual_marks:[251,269],
 original_same_q_score:Number(mod(first.a,q)), distinct_exact_slopes:["33/8","46/3"],
 common_kummer_score:Number(kg[0]), common_quadratic_branches:0};
if(typeof console!=="undefined")console.log(out);
return out;
})()
