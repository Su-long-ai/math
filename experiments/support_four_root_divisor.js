"use strict";
function checks(){
const ok=(q,w)=>{if(!q)throw Error(w)}, A=[1,2,4,6,9,12],P=x=>x**3+2*x*x-x, gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const tuples=A.flatMap(a=>A.flatMap(b=>A.flatMap(c=>A.map(d=>[a,b,c,d])))), menu=v=>{const s=3*v[0]+5*v[1]+7*v[2]+11*v[3];return [...new Set([2+s%9,2+(s*v[0]+v[3])%13,2+(v[0]*v[2]+v[1]*v[3])%11])]};
let signs=0,trials=0,attached=0,T=null,largestRatio=0;
for(let mask=0;mask<16;mask++){
 let main=new Map,tag=new Map;for(let v of tuples){const h=v.reduce((s,x,i)=>s+((mask>>i)&1?1:-1)*P(x),0);main.set(h,1+(main.get(h)||0));for(const m of menu(v)){const k=h+","+m;tag.set(k,1+(tag.get(k)||0))}}
 const energy=[...main.values()].reduce((a,v)=>a+v*v,0),gram=[...tag.values()].reduce((a,v)=>a+v*v,0);
 if(T===null)T=energy;ok(energy===T,'all sign Gram = scalar eight');ok(gram<=3*T,'arbitrary selector list intersection bound');largestRatio=Math.max(largestRatio,gram/T);signs++;
}
// Exact union never exceeds indicator sum, including fully adaptive list depending on all four roots.
for(const v of tuples)for(const x of A)for(const y of A){if(x===y)continue;const D=P(x)-P(y),L=menu(v);const t=L.filter(m=>D%m===0).length;ok((t>0?1:0)<=t,'unmark');attached+=t;trials++}
let partitions=0,pitches=0,maxClasses=0;for(const p of [2,3,5,7])for(let e=1;e<=5&&p**e<=1000;e++)for(const [A0,B,C] of [[1,0,0],[2,1,-1],[3,2,4],[-2,5,3]]){
 const m=p**e;let bins=new Map;for(let z=0;z<m;z++){const s=((A0*z**3+B*z*z+C*z)%m+m)%m,h=gcd(m,3*A0*z*z+2*B*z+C),a=Math.round(Math.log(h)/Math.log(p)),pitch=e>2*a?p**(e-a):1,k=s+","+h;if(!bins.has(k))bins.set(k,new Set);bins.get(k).add(z%pitch);ok(pitch>=m/(h*h),'local pitch');pitches++}
 for(const r of bins.values()){ok(r.size<=3,'at most three lifted congruence classes');maxClasses=Math.max(maxClasses,r.size);partitions++}
}
return {signs,energy:T,largestGramOverEnergy:largestRatio,trueMenuChordChecks:trials,multipleWitnessesWithMultiplicity:attached,localRootPitches:pitches,partitions,maxClasses};
}
if(typeof module!=='undefined'&&require.main===module)console.log(checks());