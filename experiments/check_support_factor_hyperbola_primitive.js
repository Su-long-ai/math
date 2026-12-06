
const assert=require("node:assert/strict");
const mod=(a,q)=>(a%q+q)%q;
function pow(a,e,q){let t=1;a=mod(a,q);while(e>0){if(e%2)t=t*a%q;a=a*a%q;e=Math.floor(e/2);}return t;}
const leg=(u,q)=>{let c=pow(u,(q-1)/2,q);return c===q-1?-1:c;};
const inv=(u,q)=>{assert(mod(u,q));return pow(u,q-2,q);};
let pairs=0,unary=0,modsum=0,characters=0,squaredNormChecks=0;
for(const q of [11,23,47,59,71])for(const s of [1,2,3,q-1]){
 const full=[...Array(q-1)].map((_,i)=>[i+1,s*inv(i+1,q)%q]);
 const d=(q-1)/2,two=new Map(),one=new Map(),sumBins=new Map();
 for(const P of full)for(const R of full){
   let [x,y]=P,[X,Y]=R,a=mod(x-X,q),b=mod(y-Y,q),ts=mod(x+X,q),qs=mod(y+Y,q);
   if(!a){assert.equal(b,0);continue;}
   assert(b);assert.equal(mod(ts*ts-a*a+4*s*a*inv(b,q),q),0);
   let key=a+','+b+','+leg(ts,q);assert(!two.has(key));two.set(key,P);pairs++;
   if(leg(x,q)===leg(X,q)){let k=[a,b,leg(x,q)].join(',');assert(!one.has(k));one.set(k,R);unary++;
    assert(ts&&qs);assert.equal(x*X%q,mod(s*ts*inv(qs,q),q));
    const sk=[ts,qs].join(',');sumBins.set(sk,(sumBins.get(sk)||0)+1);
   }
 }
 for(const r of sumBins.values()){assert(r<=2);modsum++;}
 const mat=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>a&&b&&leg(1-4*s*inv(a*b,q),q)>=0?1:0));
 for(let a=1;a<q;a++)assert.equal(mat[a].reduce((s,x)=>s+x,0),d);
 for(let b=1;b<q;b++)assert.equal(mat.reduce((s,row)=>s+row[b],0),d);
 let g=2,log;for(;g<q;g++){
  log=new Map();let c=1;for(let j=0;j<q-1;j++){log.set(c,j);c=c*g%q;}if(log.size===q-1)break;
 }assert(log.size===q-1);
 const lam=(Math.sqrt(q)+1)/2;
 for(let tau=1;tau<q-1;tau++){
   let x=0,y=0;for(let z=1;z<q;z++)if(mat[1][z]){
    let u=2*Math.PI*tau*log.get(z)/(q-1);x+=Math.cos(u);y+=Math.sin(u);}
   assert(Math.hypot(x,y)<=lam+1e-8);characters++;
 }
 for(let trial=0;trial<12;trial++){
   const f=mat.map((row,a)=>row.map((active,b)=>active*Math.sin(2.345+a*b*(1.234+trial)+a*b*b)));
   const R=f.map(row=>row.reduce((s,x)=>s+x,0)/q),C=Array.from({length:q},(_,b)=>f.reduce((s,row)=>s+row[b],0)/q);
   const m=R.reduce((s,x)=>s+x,0)/q;
   let old=0,mixed=0;for(let a=0;a<q;a++)for(let b=0;b<q;b++){old+=f[a][b]**2;mixed+=(f[a][b]-R[a]-C[b]+m)**2;}
   assert(mixed+1e-8>=(1/2-lam/(q-1))*old);squaredNormChecks++;
 }
}
let exactLag=0;
for(let x=1n;x<=8n;x++)for(let y=1n;y<=8n;y++)
for(let X=1n;X<=8n;X++)for(let Y=1n;Y<=8n;Y++){
 const h=x+y,q=x*x-x*y+y*y+1n,H=X+Y,Q=X*X-X*Y+Y*Y+1n,a=H-h,b=Q-q,t=H*Q-h*q;
 assert.equal(t,a*q+b*h+a*b);
 if(a&&t){
  assert.equal((a*h+2n*b)**2n+3n*(a*(x-y))**2n,4n*b*b+4n*a*(t-a*b)-4n*a*a);exactLag++;
 }
}
console.log({pairs,unary,modsum,characters,squaredNormChecks,exactLag});

const p=23,s=1,real=[[14,61],[44,52],[4,54],[42,43]];
const data=real.map(([x,y])=>{let h=x+y,Q=x*x-x*y+y*y;return {x,y,h,Q,S:h*Q};});
assert.equal(new Set(real.flat().map(x=>mod(x,p))).size,8);
assert(data.every(o=>mod(o.S,p)===s&&leg(o.h,p)===1));
assert.equal(data[0].S-data[1].S,3933);assert.equal(data[2].S-data[3].S,3933);
for(let [i,j] of [[0,1],[2,3]]){
 let x=data[i],y=data[j],a=mod(x.h-y.h,p),b=mod(x.Q-y.Q,p);
 const cand=[];
 for(let v=1;v<p;v++){
   const w=mod(v-a,p);if(!w||leg(v,p)!==1||leg(w,p)!==1)continue;
   if(mod(s*inv(v,p)-s*inv(w,p),p)===b)cand.push([v,w]);
 }
 assert.equal(cand.length,1);assert.equal(cand[0][0],mod(x.h,p));assert.equal(cand[0][1],mod(y.h,p));
}
console.log({realMatching:true,p,s,t:3933,defects:[data[0].h-data[1].h-data[2].h+data[3].h,data[0].Q-data[1].Q-data[2].Q+data[3].Q]});
