'use strict';
function check(){
 const n=34, B=new Map(),F=x=>x*x*x,assert=(b,s)=>{if(!b)throw Error(s)};
 const cubes=new Set(Array.from({length:n},(_,i)=>F(i+1)));
 for(let x=1;x<=n;x++)for(let y=x+1;y<=n;y++){let b=F(x)+F(y);if(!B.has(b))B.set(b,[x,y]);}
 let H=new Map(),bvals=[...B.keys()];for(let b of bvals)for(let c of bvals)if(b!==c){let t=b-c;if(!H.has(t))H.set(t,[]);H.get(t).push([b,c]);}
 const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
 const valid=(b,c,d,e)=>{
  const left=[...B.get(b),...B.get(e)],right=[...B.get(c),...B.get(d)];
  if(new Set([...left,...right]).size!==8)return false;
  if(sum(left,F)!==sum(right,F)||sum(left,x=>x)===sum(right,x=>x))return false;
  for(let i=0;i<4;i++){for(let j=0;j<i;j++)for(let k=0;k<4;k++)for(let l=0;l<k;l++){
   if(left[i]+left[j]===right[k]+right[l]||left[i]**2+left[j]**2===right[k]**2+right[l]**2)return false;}
   if(cubes.has(sum(left,F)-F(left[i]))||cubes.has(sum(right,F)-F(right[i])))return false;
  }return true;
 };
 let result;
 for(const c of bvals){
  let spoke=[];for(const b of bvals){if(b===c)continue;let good=(H.get(b-c)||[]).filter(([d,e])=>valid(b,c,d,e));
   if(good.length<2)continue;spoke.push([b,good]);if(spoke.length>42)break;
  }
  for(let i=0;i<spoke.length&&!result;i++)for(let j=i+1;j<spoke.length&&!result;j++){
   let [[b,g],[v,h]]=[spoke[i],spoke[j]],base=[...B.get(b),...B.get(v),...B.get(c)];
   if(new Set(base).size!==6||b===v)continue;
   for(let [d,e] of g){for(let [s,t] of h){
    let all=[...base,...B.get(d),...B.get(e),...B.get(s),...B.get(t)];
    if(new Set(all).size!==14)continue;
    assert((d-e)-(s-t)===b-v,'double defect');assert(valid(b,c,d,e)&&valid(v,c,s,t),'not filtered');
    result={base:[b,v],common:c,differences:[b-c,v-c],opposite:[[d,e],[s,t]],trueSpokeMultiplicities:[g.length,h.length],roots:all};break;
   }if(result)break;}
  }
  if(result)break;
 }
 assert(result,'missing actual double-spoke motif');
 const ledger=[];for(let si=0;si<=8;si++)for(let z=0;2*z+si<=8;z++)for(const tau of [1/12,1/6,1/4,2/7]){
  let j=si<=4?si/2:3*si/4-1;
  let e=z+si-(1+tau)*(si-j);
  assert(e<=Math.max(4,5-3*tau)+1e-9,'sampling exponent');ledger.push(e);
 }
 return {n,pairs:B.size,ledger:ledger.length,example:result};
}
if(typeof module!=='undefined' && require.main===module)console.log(JSON.stringify(check()));