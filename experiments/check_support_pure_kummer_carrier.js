(() => {
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p;
function evalp(a,x){return a.reduceRight((s,c)=>s*x+c,0n);}
function mul(a,b){const z=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>z[i+j]+=x*y));return z;}
function gcdDeg(a,b,p){
 const trim=x=>{while(x.length&&x.at(-1)===0n)x.pop();return x;};
 const inv=x=>{for(let y=1n;y<p;y++)if(mod(x*y,p)===1n)return y;throw Error("unit");};
 a=trim(a.map(x=>mod(x,p)));b=trim(b.map(x=>mod(x,p)));
 while(b.length){const c=a.slice(),v=inv(b.at(-1));while(c.length>=b.length){const j=c.length-b.length,u=mod(c.at(-1)*v,p);b.forEach((x,i)=>c[i+j]=mod(c[i+j]-u*x,p));trim(c);}a=b;b=c;}
 return a.length-1;
}
let seed=126749;
const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed;};
let tests=0;
for(const [p,k] of [[2,8],[3,5],[5,4],[7,3]])for(let D=1;D<=6;D++)for(let c=0;c<100;c++){
 const N=p**k, coeff=Array.from({length:D+1},()=>BigInt(rand()%101)-50n);
 if(coeff[D]===0n)coeff[D]=5n;
 if(c%4===0){const v=BigInt(p**(c%k));for(let j=0;j<=D;j++)coeff[j]*=v;}
 const hit=Array.from({length:N},(_,i)=>evalp(coeff,BigInt(i))%BigInt(N)===0n);
 function balls(a,m){let n=0;for(let i=a;i<N;i+=m){if(hit[i])n++;}
    if(n===0)return 0;if(n===N/m)return 1;
    let s=0;for(let j=0;j<p;j++)s+=balls(a+j*m,m*p);return s;
 }
 ck(balls(0,1)<=D,"maximal exact polynomial congruence balls never exceed degree"); tests++;
}
for(let j=-15n;j<=15n;j++){const u=3n+1024n*j;ck((u-3n)**2n/(2n**20n)===j*j,"huge divisor rescaled to an integer-valued quadratic with unit lead");}
const paid=new Set(),remaining=[];
for(let d=2;d<=8;d++)for(let e=2;e<=12;e++){
 const [a,b]=e<=3*d?[6*d-e,3*d*d]:[3,e];
 if(2*a<=b)paid.add(d+","+e);else remaining.push([d,e]);
}
ck(paid.has("3,5")&&remaining.map(x=>x.join(",")).join(";")==="2,2;2,3;2,4;2,5;3,2;3,3;3,4","exact mixed determinant remaining box");
const t=-124747n,B=[383397n,-2276n,1n],D=mul(B,B);
D[1]+=4n*t;D[2]-=4n;
const good=[5n,7n,11n,13n,17n,19n,23n,29n,31n].find(p=>gcdDeg(D,D.slice(1).map((x,i)=>x*BigInt(i+1)),p)===0);
ck(!!good&&B[0]!==0n&&evalp(B,t)!==0n,"positive-genus quadratic-discriminant and true corner simplicity");
for(const [X,Y,A,C] of [[13n,5n,18n,51n],[6n,3n,4n,50n]]){
 const a=X**3n-Y**3n,h=Y-X,m=A-C;
 ck(a+A**3n-C**3n===t&&a*m%h===0n&&(a-t)*h%m===0n,"true cubic quotient integrality");
 const U=a*m/h,V=(a-t)*h/m;
 ck(U*V===a*(a-t)&&U+V+evalp(B,a)===0n,"same genuine integral genus-one shell with both original marks");
}
const result={local_congruence_regressions:tests,degree_pairs:remaining,positive_genus_fixture:{t:Number(t),p:251,q:269,squarefree_mod:Number(good),quartic_in_quadric:true}};
if(typeof console!=="undefined")console.log(result);
return result;
})()
