'use strict';
function runGapGate(){
const p=11783,q=12853,t=70698,k=-1,rows=[[128,5,148,174],[164,7,138,191]],mod=(x,m)=>((x%m)+m)%m;
const f=x=>x**3+k*x;
const i4=Array.from({length:q},(_,i)=>i).find(i=>4*i%q===1);
const b=g=>mod((mod(g**3+4*k*g,q))*i4,q);
const squares=new Set(Array.from({length:q},(_,i)=>i*i%q));
const chi=x=>mod(x,q)===0?0:squares.has(mod(x,q))?1:-1;
const exact=rows.map(([x,y,A,B])=>{const g=x-y,l=B-A,a=f(x)-f(y);if(a-f(B)+f(A)!==t)throw Error('exact level');return {g,l,a,p1:b(g),p2:mod(t+b(l),q)}});
const permit=(s,e)=>(chi(3*e.g*(s-e.p1))>=0&&chi(3*e.l*(s-e.p2))>=0);
const s=mod(exact[0].a,q);if(t%p||exact[0].a===exact[1].a||!exact.every(e=>mod(e.a,q)===s&&permit(s,e))||new Set(exact.flatMap(e=>[e.p1,e.p2])).size!==4)throw Error('real color');
for(const e of exact)for(let z=0;z<q;z++){const left=chi(3*e.g*(z-e.p1)),right=chi(3*e.l*(z-e.p2));const count= (1+left)*(1+right);if(permit(z,e)!==(count>0))throw Error('root number')}
const sizes=[exact.filter(()=>false).length,0,0];for(let z=0;z<q;z++){sizes[0]+=permit(z,exact[0])?1:0;sizes[1]+=permit(z,exact[1])?1:0;sizes[2]+=exact.every(e=>permit(z,e))?1:0}
return {p,q,t,s,offsets:exact.map(e=>[e.p1,e.p2]),individualAndJointPermissions:sizes};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&module===require.main)console.log(runGapGate());
