'use strict';function check(){
function ck(v,m){if(!v)throw Error(m)} const K=12;let checks=0, pairs=0,zerosMax=0;
const data=[[1020,1012,262,246],[1004,988,265,233],[1001,101,365,81],[7,5,10,31],[1223,1131,33,19],[611,944,19,53],[102,185,121,291],[1909,1719,320,209]];
for(const r of [13,17,19,23,31,47,67,89,199]){const m=x=>(x%r+r)%r;function L(v,c){return v.reduceRight((a,x)=>m(a*c+x),0)}function same(a,b){return a.every((v,i)=>m(v-b[i])===0)}
for(const a of data)for(const b of data)for(const x of data)for(const y of data){
let z=0;for(let d=0;d<K;d++){let p=L(a,d),q=L(b,d),u=L(x,d),v=L(y,d),sq=(e,f)=>m((e+f+11)**2);let h=m(sq(p,u)-sq(p,v)-sq(q,u)+sq(q,v));ck(h===m(2*(p-q)*(u-v)),'exact additive curl');if(!h)z++;checks++;}
if(same(a,b)||same(x,y))ck(z===K,'real alias');else{ck(z<=6,'Vandermonde discriminant');zerosMax=Math.max(zerosMax,z);}pairs++;
}}
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a};const primes=[13,17,19];let shifts=0;for(let m=1;m<230;m++)for(let v=1;v<180;v++){let M=primes.reduce((a,b)=>a*b,1),bad=primes.filter(p=>m%p!==0&&v%p!==0).reduce((a,b)=>a*b,1);ck(M/bad===gcd(M,m*v),'squarefree alias divisor');shifts++;}return{testedPrimeRectangles:pairs,testedPhysicalSquareCurls:checks,maxNonaliasVanishingCoordinates:zerosMax,squarefreeAliasingIdentities:shifts};}if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check()));