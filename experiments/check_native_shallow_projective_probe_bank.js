// Uniform projective separation of actual high-order shallow probes on the entire joint label group.
const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(x,n)=>(x%n+n)%n;
let seed=762137;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor((seed/4294967296)*n)}
let out=[];
for(let p of [11,17,19,29,31,43]){let n=p-1,ks=[...Array(n).keys()].filter(k=>n/gcd(k,n)>Math.sqrt(p)),
 B=Array.from({length:192},()=>[1+rand(p-1),ks[rand(ks.length)]]);
 let max=0,minProjective=2, tested=0;for(let h=0;h<p;h++)for(let z=0;z<n;z++){if(!h&&!z)continue;
 let a=0,b=0;for(let [t,k] of B){let angle=2*Math.PI*mod(t*h*n+k*z*p,p*n)/(p*n);a+=Math.cos(angle);b+=Math.sin(angle)}
 let bias=Math.hypot(a,b)/B.length;max=Math.max(max,bias);minProjective=Math.min(minProjective,Math.sqrt(2-2*bias));tested++;}
 if(max>.82)throw Error("insufficient projective separation");
 // Keeping only primitive tame characters has an exact order-two common phase on the nonsquare sign.
 for(let k=1;k<n;k++)if(gcd(k,n)===1&&mod(k*(n/2),n)!==n/2)throw Error("sign-alias check");
 out.push([p,B.length,tested,+max.toFixed(5),+minProjective.toFixed(5)])}
console.log(JSON.stringify(out));