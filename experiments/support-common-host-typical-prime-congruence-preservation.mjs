import assert from 'node:assert/strict';
const p=1627n,r=37n,s=6n,H=20n,c=x=>x*x*x,abs=x=>x<0n?-x:x,md=(x,p)=>(x%p+p)%p;
const gap=2n*H**3n*(r**6n-s**6n), selected=[], oldResid=new Set(),usedRaw=new Set();
for(let t=301n;t<401n;t++){
    const A=r*t-H*s*s,B=-r*t-H*s*s,C=s*t+H*r*r,D=-s*t+H*r*r,
          raw=[A,D,-B,-C],lo=c(-B)+c(-C),up=c(A)+c(D),
          rs=raw.map(x=>md(c(x),p));
    assert.equal(up-lo,gap); assert.equal(md(lo,p),0n);
    if(new Set(rs).size!==4||new Set(raw.map(abs)).size!==4||rs.some(x=>oldResid.has(x))||raw.some(x=>usedRaw.has(abs(x))))continue;
    selected.push({raw,lo,up});
    for(const x of rs)oldResid.add(x);
    for(const x of raw)usedRaw.add(abs(x));
}
const stock=selected.flatMap(v=>v.raw),head=selected[0].raw[2],
      start=Array.from({length:8},(_,i)=>64n+160n*BigInt(i)), primes=[13n,17n,19n,23n,29n],N=11;
assert(selected.length>=30);
const M=stock.reduce((a,x)=>abs(x)>a?abs(x):a,0n);
assert(p*start[0]>2n*M);
for(let i=1;i<start.length;i++)assert(p*(start[i]-start[i-1]-BigInt(N-1))>2n*M);
function next(seed){
    let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
}
let answer=null,trials=0;
for(let seed=1;seed<=1500;seed++){
    trials++;
    const random=next(763431+seed*1009);
    const maps=start.map((A,j)=> {
        const m=new Map();
        // The source already assigns each actual upper slot its respective physical role.
        for(const v of selected){
            const x=v.raw[j%2];
            const keep=random()<0.78, shift=A+BigInt(Math.floor(N*random()));
            if(keep)m.set(x,x+p*shift);
        }
        return m;
    });
    const defects=Array.from({length:4},(_,j)=> selected.map(({raw,up})=>{
        const a=maps[2*j].get(raw[0]),b=maps[2*j+1].get(raw[1]);
        if(a===undefined||b===undefined)return null;
        return c(a)+c(b)-up;
    }));
    if(defects[0][0]===null)continue;
    const checks=primes.map(q=>{
        const target=md(defects[0][0],q);
        const picks=defects.map(d=>d.flatMap((x,i)=>x!==null&&md(x,q)===target?[i]:[]));
        let hits=0,exact=0;
        for(const x of picks[1])for(const y of picks[2])for(const z of picks[3]){
            if(new Set([0,x,y,z]).size!==4)continue;
            const v=[0,x,y,z].map(i=>selected[i]);
            const edges=[v[0].lo+v[2].lo,v[0].lo+v[3].lo,v[1].lo+v[2].lo,v[1].lo+v[3].lo];
            if(new Set(edges).size!==4)continue;
            const all=v.flatMap(({raw},j)=>[raw[2],raw[3],maps[2*j].get(raw[0]),maps[2*j+1].get(raw[1])]);
            assert.equal(new Set(all.map(abs)).size,16);
            const D=[0,x,y,z].map((i,j)=>defects[j][i]);
            assert(D.every(d=>md(d-D[0],p*q)===0n));
            hits++;exact+=Number(new Set(D).size===1);
        }
        return {q:Number(q),hits,exact};
    });
    if(checks.every(v=>v.hits>0)){
        const host=new Set([...stock,...maps.flatMap(m=>[...m.values()])]);
        assert.equal(host.size,stock.length+maps.reduce((a,x)=>a+x.size,0));
        answer={seed,trials,oldP:Number(p),oldHead:String(head),originalVertices:selected.length,
            originalRawRoots:stock.length,addedTrueRoots:host.size-stock.length,N,checks};
        break;
    }
}
assert(answer);
console.log(JSON.stringify(answer));
