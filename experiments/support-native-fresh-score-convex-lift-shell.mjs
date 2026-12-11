import assert from 'node:assert/strict';
const cube = x => x*x*x;
const mod = (x,p) => (x%p+p)%p;
const abs = x => x<0n?-x:x;
const prime = n => {if(n<2n)return false; for(let d=2n;d*d<=n;d++)if(n%d===0n)return false; return true;};
const sqrt = n => {let a=0n,b=n+1n;while(b-a>1n){const z=(a+b)/2n;if(z*z>n)b=z;else a=z;}return a;};
const sorted = xs => [...xs].sort((x,y)=>x<y?-1:x>y?1:0);
const det = (a,b,c) => a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function model(r,s,H,m) {
    const p=r*r+r*s+s*s;
    assert(prime(p)); assert(p>m); assert(r>=4n*s&&r<=100n*s);
    const gap=2n*cube(H)*(r**6n-s**6n), tStar2=H*H*r*s;
    const t0=sqrt(tStar2)+1n;
    assert(gap>0n && gap%p===0n && H<p && t0*t0>tStar2);
    const make=t=>{
        const A=r*t-H*s*s,B=-r*t-H*s*s,C=s*t+H*r*r,D=-s*t+H*r*r;
        const roots=[A,D,-B,-C], lo=cube(-B)+cube(-C), up=cube(A)+cube(D);
        const exact=(r**3n-s**3n)*(t**3n-3n*tStar2*t)+H**3n*(s**6n-r**6n);
        assert.equal(lo,exact); assert.equal(up-lo,gap); assert.equal(mod(lo,p),0n);
        return {t,roots,lo,res:roots.map(x=>mod(cube(x),p))};
    };
    const real=Array.from({length:Number(m)},(_,j)=>make(t0+BigInt(j)));
    const bands=Array.from({length:4},(_,i)=>sorted(real.map(z=>abs(z.roots[i]))));
    for(let i=0;i<4;i++)for(let j=0;j<i;j++)assert(bands[i].at(-1)<bands[j][0]||bands[j].at(-1)<bands[i][0]);
    const used=new Set(), kept=[];
    for(const v of real)if(new Set(v.res).size===4&&!v.res.some(x=>used.has(x))){
        kept.push(v);for(const x of v.res)used.add(x);
    }
    assert(kept.length>=Number(m)/12); assert(kept.length>=10);
    assert.equal(used.size,4*kept.length);
    assert(kept.every((z,i)=>i===0||z.lo>kept[i-1].lo));
    const head=kept[0], x=kept.slice(1);
    const options=x.flatMap(a=>x.flatMap(b=>x.filter(d=>new Set([a,b,d]).size===3)
        .map(d=>[a,b,d])));
    let actual=0;
    let q=p + 2n*m*r;
    while(!prime(q)||((r**3n-s**3n)%q===0n))q++;
    const cells=new Set(),atoms=new Map(); let surfHits=0;
    for(const a of x){
        const av=mod(a.lo,q);
        atoms.set(av,(atoms.get(av)||0)+1);
    }
    assert(Math.max(...atoms.values())<=3);
    for(const [a,b,d] of options){
        const scores=[gap+head.lo+b.lo,gap+head.lo+d.lo,gap+a.lo+b.lo,gap+a.lo+d.lo];
        if(new Set(scores).size<4)continue;
        assert.equal(new Set([...head.roots,...a.roots,...b.roots,...d.roots].map(abs)).size,16);
        assert.equal(scores[0]+scores[3],scores[1]+scores[2]);
        assert.equal(mod(head.lo-a.lo,p),0n);
        const zz=[a.lo,b.lo,d.lo].map(z=>mod(z,q));
        if(mod(zz[0]*zz[1]+zz[2],q)===0n)surfHits++;
        cells.add(zz.join(','));
        actual++;
    }
    assert(actual>=options.length*0.9);
    assert(cells.size>=actual/27);
    assert(surfHits<=3*x.length**2);
    const mid=Math.floor(x.length/2);
    const lo=[x[0].lo,x[1].lo,x[2].lo];
    const differences=[[x[mid].lo-lo[0],0n,0n],[0n,x[mid+1].lo-lo[1],0n],[0n,0n,x[mid+2].lo-lo[2]]];
    assert(det(...differences)>0n);
    const rawWidth=bands.map(b=>b.at(-1)-b[0]).reduce((w,x)=>x>w?x:w,0n);
    assert(rawWidth<q);
    console.log(JSON.stringify({p:String(p),freshQ:String(q),parameters:Number(m),retained:kept.length,
        realPrivateLedgers:actual,tripleCells:cells.size,surfaceHits:surfHits,maxResidueAtom:Math.max(...atoms.values()),
        rawWidth:String(rawWidth),scoreWidth:String(x.at(-1).lo-lo[0]),stationaryScoreBoxDet:String(det(...differences))}));
}
model(29n,7n,100n,96n);
model(37n,4n,150n,122n);
