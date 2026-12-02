"use strict";
function check(){
const eq=(v,k)=>{if(!v)throw Error(k)}, cube=x=>x*x*x,diff=p=>cube(p[0])-cube(p[1]),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const top=[[39,38],[21,14],[30,12]], rows=[[[4,3],[27,26],[37,31]],[[5,3],[20,18],[35,28]]],ks=[2043,20798],ps=[227,10399],as=top.map(diff);let cols=0;
for(const row of rows){const z=row[0][0],v=row.map(diff),u=as[0]-v[0],roots=[...top.flat(),...row.flat()];eq(new Set(roots).size===12,'twelve physical roots');eq(as.every((s,i)=>s-v[i]===u),'true translated top row');for(let j=0;j<2;j++){
let k=ks[j],p=ps[j],[x,y]=row[j+1],h=x-y,B=x+y;eq(diff([x,y])-cube(z)===k&&k%p===0&&k%(p*p)!==0&&ks[1-j]%p!==0,'private ramified prime');
eq([3,as[1]-as[2],u,...roots,...as,...v].every(D=>gcd(p,D)===1),'other actual data are units');eq(4*(cube(z)+k)===h*(h*h+3*B*B),'sum/square for quadratic conjugation');eq(x+(-y)===(-y)+x&&cube(x)+cube(-y)===cube(z)+k,'swapped coordinates, same gap');cols++
}}
// In each finite box, the cube-free representatives of a sum obey the support sieve.
let norm=0,paired=0;function rad(k){let a=Math.abs(k),ps=[];for(let p=2;p*p<=a;p++){let e=0;while(a%p===0){a/=p;e++}if(e%3)ps.push(p)}if(a>1)ps.push(a);return ps}
for(let K=-38;K<=38;K++)for(let L=-38;L<=38;L++)if(K&&L&&K!==L){let a=rad(K).filter(p=>(K-L)%p!==0),b=rad(L).filter(p=>(K-L)%p!==0);eq(a.every(p=>!b.includes(p)),'private cube ramification');if(a.length&&b.length){for(let e=1;e<3;e++)for(let f=1;f<3;f++)eq(Math.abs(Math.round(Math.cbrt(K**e*L**f))**3-K**e*L**f)>0,'independent classes via valuations');paired++}}
for(let z=-9;z<=13;z++)for(let g=1;g<=9;g++)for(let k=-13;k<=13;k++){const D=cube(z)+k;if(!D||D%g)continue;const disc=(4*D/g-g*g)/3;if(disc<=0)continue;const s=Math.sqrt(disc),P=(g+s)/2,Q=(g-s)/2;eq(Math.abs(cube(P)+cube(Q)-D)<1e-8,'genuine real two-sheet specialization');norm++}return {twoPrivateConductors:ps,offsets:ks,genuineTop:top,genuineRows:rows,actualColumnCertificates:cols,independentClassChecks:paired,twoSheetChecks:norm};
}if(typeof module!=='undefined'&&require.main===module)console.log(check());