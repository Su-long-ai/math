// node experiments/support_hereditary_polymark_fixture.js
"use strict";
function test(){
 const primes=[17,23,29,41],m=primes.reduce((a,b)=>a*b,1),n=300,P=x=>x*x*x,mod=(x,h)=>(x%h+h)%h,assert=(v,msg)=>{if(!v)throw Error(msg)};
 const groups=new Map,byT=new Map;for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y){const a=P(x)-P(y),g=mod(a,m);if(!groups.has(g))groups.set(g,[]);groups.get(g).push([x,y,a]);}
 const counters=[0,0];let example=null;
 function gen(x,y,z,w,h){const roots=[x,y,z,w],sf=roots.map(a=>mod(P(a),h)),g=mod(P(x)-P(y),h);return g&&new Set(sf.map(a=>Math.min(a,h-a))).size===4&&!sf.includes(0)&&new Set(roots.map(a=>mod(3*a*a,h))).size===4&&[x-y-z+w,x-y+z-w,x+y-z-w,x*x-y*y-z*z+w*w].every(v=>mod(v,h)!==0)}
 function freeze(r,s){const [x,y,z,w]=r,[a,b,c,d]=s;const left=[x,w,b,c],right=[y,z,a,d];if(new Set([...left,...right]).size<8||left.reduce((a,b)=>a+b,0)===right.reduce((a,b)=>a+b,0))return false;
 const pairs=A=>A.flatMap((x,i)=>A.slice(i+1).map(y=>[x,y]));for(const f of [v=>v,v=>v*v,P]){let q=new Set(pairs(left).map(([x,y])=>f(x)+f(y)));if(pairs(right).some(([x,y])=>q.has(f(x)+f(y))))return false;}
 for(let i=0;i<4;i++){let score=left.filter((_,j)=>j!==i).reduce((s,z)=>s+P(z),0);if(P(Math.round(Math.cbrt(score)))===score)return false;}return true;}
 loop:for(const [g,B]of groups)for(const [x,y,a]of B)for(const [z,w,b]of B){let t=a-b;if(t<=0||new Set([x,y,z,w]).size!==4)continue;counters[0]++;if(!primes.every(h=>gen(x,y,z,w,h)))continue;counters[1]++;const r=[x,y,z,w];if(!byT.has(t))byT.set(t,[]);let rows=byT.get(t);for(const s of rows){if(freeze(r,s)){example={p:primes,t,records:[r,s],native:[g,mod(P(s[0])-P(s[1]),m)],first_rows:[B.length,groups.get(mod(P(s[0])-P(s[1]),m)).length]};break loop;}}rows.push(r);}
 assert(example,"true four-prime fully frozen pair exists");assert(example.t%m===0,"exact composite carries");return {tried:counters,example};
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());