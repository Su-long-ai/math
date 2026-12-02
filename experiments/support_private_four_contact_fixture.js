// node experiments/support_private_four_contact_fixture.js
"use strict";
function test(){
 const primes=[17,23],m=391,n=240,Lx=[5,7,11,13,41,43],Ly=[19,29,31,37,47,53],P=x=>x**3,mod=(x,h)=>(x%h+h)%h,assert=(v,msg)=>{if(!v)throw Error(msg)};
 const roots=Array.from({length:n},(_,i)=>i+1), D=new Map;for(const x of roots)for(const y of roots)if(x!==y){const a=P(x)-P(y);if(!D.has(a))D.set(a,[]);D.get(a).push([x,y])}
 function gen(r,h){const [x,y,z,w]=r,S=r.map(P).map(a=>mod(a,h));return mod(P(x)-P(y),h)&&new Set(S.map(v=>Math.min(v,h-v))).size===4&&!S.includes(0)&&new Set(r.map(v=>mod(3*v*v,h))).size===4&&[x-y-z+w,x-y+z-w,x+y-z-w,x*x-y*y-z*z+w*w].every(z=>mod(z,h)!==0)}
 function froze(r,s){const [x,y,z,w]=r,[a,b,c,d]=s,U=[x,w,b,c],V=[y,z,a,d];if(new Set([...U,...V]).size!==8||U.reduce((a,b)=>a+b)===V.reduce((a,b)=>a+b))return false;
 const pairs=A=>A.flatMap((x,i)=>A.slice(i+1).map(y=>[x,y]));for(const f of [x=>x,x=>x*x,P]){let set=new Set(pairs(U).map(([x,y])=>f(x)+f(y)));if(pairs(V).some(([x,y])=>set.has(f(x)+f(y))))return false}
 return U.every((_,j)=>{const a=U.filter((_,i)=>i!==j).map(P).reduce((a,b)=>a+b);return P(Math.round(Math.cbrt(a)))!==a})}
 function labels(r){const [x,y,z,w]=r;return [Lx.filter(q=>(x-z)%q===0),Ly.filter(q=>(y-w)%q===0)]}
 function privatePair(r,s,t){
 const [x,y,z,w]=r,[a,b,c,d]=s,plus=[x,w,b,c],minus=[y,z,a,d],own=[[x,z],[w,y],[c,a],[b,d]];
 const opts=[...labels(r),...labels(s)].map((arr,i)=>arr.filter(q=> t%q!==0&&(own[i][0]-own[i][1])%(q*q)!==0&&(P(own[i][0])-P(own[i][1]))%(q*q)!==0&&plus.every(v=>minus.every(u=>v===own[i][0]||u===own[i][1]||(P(v)-P(u))%q!==0))));
 for(const q of opts[0])for(const v of opts[1])for(const q2 of opts[2])for(const v2 of opts[3])if(new Set([q,v,q2,v2]).size===4)return[q,v,q2,v2];return null;
 }
 let examined=0;for(let j=1;j<=400;j++){let t=j*m,R=[];for(const [w,F]of D){const Z=D.get(w-t);if(!Z)continue;for(const [a,b]of F)for(const [c,d]of Z){let r=[a,b,c,d];if(new Set(r).size===4&&labels(r).every(a=>a.length)&&primes.every(h=>gen(r,h)))R.push(r)}}
 for(let i=0;i<R.length;i++)for(let l=0;l<i;l++){let r=R[i],s=R[l];examined++;if(!froze(r,s))continue;const aux=privatePair(r,s,t);if(aux){assert(t%m===0,'native mark');return {p:primes,t,records:[r,s],contacts:aux,examined}}}}
 throw Error('fixture not found');
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());