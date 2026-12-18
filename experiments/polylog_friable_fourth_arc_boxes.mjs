import assert from "node:assert/strict";

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const dist=x=>Math.abs(x-Math.round(x));
const phi=x=>Math.max(0,2-Math.abs(x));
const phihat=x=>x===0?4:(Math.sin(2*Math.PI*x)/(Math.PI*x))**2;
const isprime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
const sum=a=>a.reduce((x,y)=>x+y,0);
const divsmooth=(n,y)=>{for(let q=2;q<=y;q++)while(n%q===0)n/=q;return n===1;};
const close=(actual,want,error)=>assert.ok(Math.abs(actual-want)<=error,
  "actual="+actual+" expected="+want+" error="+error);

let points=0,witnesses=0,overlaps=0,aliases=0,energies=0,relativeAlias=Infinity;
for(const [T,Q,B,p] of [[30,7,7,127],[35,2,2,149],[35,9,14,149],[21,10,2,431]]){
  assert.ok(isprime(p)&&p>=4*T*Math.max(1,Q/B));
  const qs=Array.from({length:Q},(_,i)=>i+1);
  const reduced=qs.map(q=>Array.from({length:q},(_,a)=>a).filter(a=>gcd(a,q)===1));
  assert.deepEqual(reduced[0],[0]);
  const ram=(q,n)=>sum(reduced[q-1].map(a=>Math.cos(2*Math.PI*a*(((n%q)+q)%q)/q)));
  const hat=n=>B/T*sum(qs.map(q=>ram(q,n)/q*phihat(n*B/(q*T))));
  close(hat(0),4*B/T*sum(qs.map(q=>reduced[q-1].length/q)),1e-12);
  const smooth=Array.from({length:T},(_,i)=>i+1).filter(n=>divsmooth(n,5));
  const pair=new Map;
  for(const n of smooth)for(const m of smooth)pair.set(n+m,(pair.get(n+m)||0)+1);
  const exact=sum([...pair.values()].map(v=>v*v));
  const vals=[],energiesGrid=[];
  for(let j=0;j<p;j++){
    let value=0,hits=0;const theta=j/p;
    for(const q of qs)for(const a of reduced[q-1])for(let k=-2;k<=2;k++){
      const t=q*T/B*(theta-a/q-k);
      if(Math.abs(t)<=1+1e-12)hits++;
      value+=phi(t);
    }
    vals.push(value);points++;
    const member=qs.some(q=>T*dist(q*theta)<=B+1e-12);
    if(member){witnesses++;assert.ok(value>=1-1e-12);}
    if(hits>1)overlaps++;
    const re=sum(smooth.map(n=>Math.cos(2*Math.PI*n*theta)));
    const im=sum(smooth.map(n=>Math.sin(2*Math.PI*n*theta)));
    energiesGrid.push((re*re+im*im)**2);
  }
  close(sum(energiesGrid)/p,exact,1e-8);energies+=exact;
  const M=72;
  const error=2*T*sum(qs.map(q=>q*reduced[q-1].length))/
    (Math.PI**2*B*p*p*(M-1/2))+1e-10;
  const multiplier=n=>sum(vals.map((v,j)=>v*Math.cos(2*Math.PI*n*j/p)))/p;
  for(let n=-2*T;n<=2*T;n++){
    let weight=0;for(let l=-M;l<=M;l++)weight+=hat(n+l*p);
    const grid=multiplier(n);
    close(grid,weight,error);aliases++;
    if(n===0)relativeAlias=Math.min(relativeAlias,Math.abs(grid-hat(0)));
  }
  let exactWeightedGrid=0;
  for(const [s,x] of pair)for(const [t,y] of pair)exactWeightedGrid+=x*y*multiplier(s-t);
  close(exactWeightedGrid,sum(vals.map((x,j)=>x*energiesGrid[j]))/p,1e-7);
}
assert.ok(overlaps>0&&witnesses>0&&witnesses<points&&relativeAlias>0);
console.log({points,witnesses,overlaps,aliases,energies,
  gridZeroAliasLowerObserved:relativeAlias});

