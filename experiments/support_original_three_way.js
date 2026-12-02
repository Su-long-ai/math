'use strict';
function check(){
 const max=70,C=x=>x*x*x,P=new Map(),cubes=new Set();
 for(let x=1;x<=max;x++){cubes.add(C(x));for(let z=x+1;z<=max;z++){let e=C(x)+C(z);if(!P.has(e))P.set(e,[x,z]);}}
 const B=[...P.keys()], add=(u,v)=>[...P.get(u),...P.get(v)],sum=a=>a.reduce((s,v)=>s+v,0);
 function good(y,u,v){
  let l=add(u,y-u),r=add(v,y-v);if(new Set([...l,...r]).size<8||sum(l)===sum(r))return false;
  for(const a of [l,r])for(let x of a)if(cubes.has(y-C(x)))return false;
  for(let i=1;i<4;i++)for(let j=0;j<i;j++)for(let s=1;s<4;s++)for(let t=0;t<s;t++)
   if(l[i]+l[j]===r[s]+r[t]||l[i]**2+l[j]**2===r[s]**2+r[t]**2||C(l[i])+C(l[j])===C(r[s])+C(r[t]))return false;
  return true;
 }
 let examined=0;
 for(let h=1;h<=4000;h++){let vv=B.filter(b=>P.has(b+h)&&new Set([...P.get(b),...P.get(b+h)]).size===4);
  if(vv.length<3)continue;
  let buckets=new Map();
  for(let v of vv)for(let x of B){const y=x+v;if(!buckets.has(y))buckets.set(y,[]);let p=buckets.get(y);
   for(let i=0;i<p.length;i++){const a=p[i];if(!good(y,x,a)||!good(y+h,x,a))continue;
    for(let j=0;j<i;j++){const b=p[j];if(!good(y,a,b)||!good(y+h,a,b)||!good(y,x,b)||!good(y+h,x,b))continue;
     const s=[a,b,x], ar=[y,y+h].map(c=>B.filter(k=>P.has(c-k)).length);
     if(Math.floor(Math.log2(ar[0]))!==Math.floor(Math.log2(ar[1])))continue;
     return {range:max,h,y,ar,s,shift:s.map(k=>P.get(k)),mates:[y,y+h].map(c=>s.map(k=>P.get(c-k)))};
    }
   }
   p.push(x);
  }
  if(++examined===300)break;
 }
 throw Error('No filtered two-center triple in tested windows');
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check()));