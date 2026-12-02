"use strict";function data(){
 const n=55,A=Array.from({length:n},(_,i)=>i+1),P=x=>x**3,assert=(x,s)=>{if(!x)throw Error(s)},sco=new Map;for(const x of A)for(const y of A)if(x!==y){const v=P(x)-P(y);if(!sco.has(v))sco.set(v,[x,y])}
 const pr=[];for(let p=2*n+1;p<=1300;p++)if(p%3===2&&!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))pr.push(p);
 const banks=[pr.filter((_,i)=>i%2===0),pr.filter((_,i)=>i%2===1)],ch=[...sco.keys()],ix=v=>sco.get(v),many=(vs)=>new Set(vs.flatMap(ix)).size===2*vs.length;let best=null,edges=0,groups=0;
 for(let ia=1;ia<Math.min(ch.length,160);ia+=3){
 const a=ch[ia],vert=banks.map(bank=>ch.map(v=>[v,v===a?0:bank.find(p=>(a-v)%p===0)]).filter(([v,p])=>p&&many([a,v])));
 const strips=new Map;for(const [c,q]of vert[1]){const row=[];for(const [b,p] of vert[0]){const d=b+c-a;if(!sco.has(d)||!many([a,b,c,d])||(a-c)%p===0||(a-b)%q===0)continue;row.push([b,p,d]);edges++}
 for(let i=0;i<row.length;i++)for(let j=i+1;j<row.length;j++){const [b,p,d]=row[i],[B,P,D]=row[j];if(p===P||!many([a,b,B,c,d,D]))continue;const key=b+','+B;if(!strips.has(key))strips.set(key,{a,bs:[b,B],ps:[p,P],rows:[]});strips.get(key).rows.push([c,q,d,D]);}
 }
 for(const s of strips.values()){groups++;if(!best||s.rows.length>best.rows.length)best=s}
 if(best&&best.rows.length>=7)break;
 }
 assert(best&&best.rows.length>=3,'actual marked strip');const {a,bs,ps,rows}=best;let refs=new Map;for(const [c,q,d,D]of rows){assert(d===bs[0]+c-a&&D===bs[1]+c-a&&many([a,...bs,c,d,D]),'integer strip');assert((a-c)%q===0&&bs.every((b,i)=>(a-b)%ps[i]===0&&((a-c)%ps[i])!==0&&((a-b)%q)!==0),'perpendicular true primes');const L=['q'+q,...[c,d,D].flatMap(ix).map(x=>'r'+x)];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const key=[L[i],L[j]].sort().join('_');refs.set(key,(refs.get(key)||0)+1)}}
 return {A:n,edges,nonemptyStripAnchors:groups,a,anchorRoots:[a,...bs].map(ix),nativePrimes:ps,codegree:rows.length,switchedPrimes:[...new Set(rows.map(x=>x[1]))],largestLabelPairDegree:Math.max(...refs.values()),firstRows:rows.slice(0,4)};
}if(typeof module!=='undefined'&&require.main===module)console.log(data());