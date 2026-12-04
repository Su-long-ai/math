'use strict';
const ok=(s,m)=>{if(!s)throw Error(m)};
function receiverTest(q,kappa){
 const md=x=>(x%q+q)%q, sq=x=>md(x*x), f=x=>md(x*x*x+kappa*x), co=(x,y)=>md(x*x+x*y+y*y+kappa);
 const bucket=Array.from({length:q},()=>[]);
 for(let x=0;x<q;x++)bucket[f(x)].push(x);
 const PM=(a,b)=>md(a-b)===0||md(a+b)===0;
 const fields=x=>x.every(a=>a&&f(a)&&md(3*a*a+kappa));
 const deadPhi=(a,b,c,d)=>{
   const j=md(a-b),r=md(c-d),S=md(f(c)-f(a)),G=md(f(a)-f(b));
   return [j,r,S,G,md(j-r),md(j*co(c,d)-r*co(a,b)),md((c-a)*co(d,b)-(d-b)*co(c,a))].some(z=>z===0);
 };
 const known=(x,y,u,v)=>{const S=md(f(x)+f(v));return !S||PM(x,v)||PM(f(x),f(v));};
 let total=0,bad=0,badNoAlias=0,cap=0;
 for(let x=0;x<q;x++)for(let v=0;v<q;v++){
   if(known(x,0,0,v))continue;
   const S=md(f(x)+f(v)),gap=md(x-v),rec=new Set();
   for(let y=0;y<q;y++)for(const u of bucket[md(S-f(y))]){
     const A=[x,y,u,v];if(!fields(A))continue;
     const alias=A.some((a,i)=>A.slice(0,i).some(b=>PM(a,b)||PM(f(a),f(b))));
     const dead=deadPhi(x,y,u,v)||deadPhi(x,u,y,v);
     total++;
     if(!alias&&!dead)continue;
     bad++;rec.add(y+':'+u);
     const cross=[y,u].some(c=>[x,v].some(a=>PM(c,a)||PM(f(c),f(a))));
     const negSelf=PM(y,u)||PM(f(y),f(u));
     if(cross)continue;
     if(negSelf){ok(md(f(y)-f(u))===0&&md(2*f(y)-S)===0,'known S≠0, negative self alias fixes exact residue score');continue;}
     badNoAlias++;
     ok([x+y-u-v,x+u-y-v,x+v-y-u].some(z=>md(z)===0),'native actual failures exactly allowed linear folds here');
     ok(sq(y-u)===sq(gap),'dead-chart raw diagonal-gap-square correspondence');
     ok(bucket[S].length<=3,'cubic unit counting');
   }
   cap=Math.max(cap,rec.size);
 }
 ok(cap<=87,'bounded native receiver for every exact positive-pair input');
 return {q,kappa,total,bad,badNoAlias,cap};
}
const local=[];for(const q of [13,17,19,23,29,31,43])for(const a of [-11,0,7])local.push(receiverTest(q,a));
ok(local.some(o=>o.badNoAlias>0),'genuine non-alias vertical degeneracy checked');
if(require.main===module)process.stdout.write(JSON.stringify({localFields:local.length,nativeRows:local.reduce((a,o)=>a+o.total,0),checkedNonaliasDead:local.reduce((a,o)=>a+o.badNoAlias,0),largestReceiver:Math.max(...local.map(a=>a.cap))})+'\n');
