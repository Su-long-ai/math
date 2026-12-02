'use strict';
function wedgeTest(){
function sf(v){let n=Math.abs(v),d=Math.sign(v);for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e%2)d*=p}return d*n}
const first=[128,5,174,148],second=[164,7,191,138]; // both (x,y,u,v)
const f=x=>x**3-x,q=12853,p=11783;
const score=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]),a=e=>f(e[0])-f(e[1]);
if(score(first)!==70698||score(second)!==70698||score(first)%p||(a(first)-a(second))%q||new Set([...first,...second]).size!==8)throw Error('not actual two-prime record');
const d1=sf((first[0]-first[1])*(second[0]-second[1])),d2=sf((first[0]-first[2])*(second[0]-second[2]));const h= f(first[0])-f(second[0])-f(first[1])+f(second[1])-f(first[2])+f(second[2]);if(f(second[3])-f(first[3])!==h)throw Error('terminal score');
const A=[1,2,4,5,8,10,13,16,20,24,29,35];
let b=A.map(x=>{let m=new Map();for(let y of A)if(y!==x){let c=sf(x-y);m.set(c,(m.get(c)||0)+1)}return m});
let w=0,upper=0,mass=0;for(let i=0;i<A.length;i++){let si=[...b[i].values()].reduce((s,k)=>s+k*k,0);mass+=si;for(let j=0;j<A.length;j++){let sj=[...b[j].values()].reduce((s,k)=>s+k*k,0);upper+=si*sj; let x=A[i],xp=A[j];let allowed1=0,raw=0;
const dFirst=(i+j)%2===0?-3:2;
for(const y of A)if(y!==x)for(const yp of A)if(yp!==xp&&sf(dFirst*sf(x-y))===sf(xp-yp)){allowed1++;const dependsOnY=(y+2*yp)%3===0?7:-2;let allowed2=0;
for(const u of A)if(u!==x)for(const up of A)if(up!==xp&&sf(dependsOnY*sf(x-u))===sf(xp-up))allowed2++;
if(allowed2**2>si*sj)throw Error('adaptive arm bound');
raw+=allowed2;
}if(allowed1**2>si*sj||raw>si*sj)throw Error('pair CS');w+=raw}}
if(w>mass*mass||upper!==mass*mass)throw Error('sum');return {trueActual:{t:score(first),q,p,dFirst:d1,dSecond:d2,actualLastDifference:h},denseExample:{weightedWedges:w,upper,sumLocalEnergy:mass}};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&module===require.main)console.log(wedgeTest());
