// Run: node experiments/check_parallel_induced_domino_center_class.mjs
import assert from "node:assert/strict";

const P=x=>BigInt(x)**3n-3n*BigInt(x), N=90;
const x=[3,21,26], rows=[
    {t:-53100n,y:[29,5,42],w:[[47,51],[39,46],[12,40],[87,90],[34,33],[37,31]]},
    {t:19892n,y:[29,5,10],w:[[38,22],[56,52],[32,28],[14,6],[34,33],[37,31]]}
];
const orientation=[[0,0],[1,0],[1,1],[2,1],[2,2],[0,2]],
      holepos=[[0,1],[2,0],[1,2]];
const V=new Map;
for(let i=2;i<=N;i++)for(let j=2;j<=N;j++)if(i!==j){
    const d=P(i)-P(j);
    V.set(d,(V.get(d)||0)+1);
}
for(const row of rows) {
    const mark=(i,j)=>row.t-P(x[i])+P(row.y[j]);
    const roots=[...x,...row.y,...row.w.flat()];
    assert.equal(new Set(roots).size,18);
    assert(roots.every(r=>r>=2&&r<=N));
    row.d=orientation.map(([i,j],a)=>{
        const d=mark(i,j);
        assert(d && V.has(d));
        const [u,v]=row.w[a];
        assert.equal(P(u)-P(v),d);
        return d;
    });
    row.h=holepos.map(([i,j])=>{
        const d=mark(i,j);
        assert(d && !V.has(d));
        return d;
    });
}
assert.equal(new Set(rows.flatMap(r=>r.w.slice(0,4).flat())).size,16);
const D=[-9180n,-24192n,-8300n], delta=72992n;
for(const row of rows)assert.deepEqual(row.d.slice(1,4).map((d,j)=>d-row.d[j]),D);
for(let j=0;j<4;j++)assert.equal(rows[1].d[j]-rows[0].d[j],delta);
assert.deepEqual(rows[0].h,[-53008n,-46296n,11664n]);
assert.deepEqual(rows[1].h,[19984n,26696n,11664n]);
const [A,B,C]=D, dirs=[A,B,C,A+B,B+C,A+B+C,delta];
const R=h=>[...V].reduce((s,[d,w])=>s+w*(V.get(d+h)||0),0);
assert.deepEqual(dirs.map(R),[620,589,428,444,300,200,376]);

let num=1n,den=1n;
for(let j=0;j<4;j++){
    const [x0,y0]=rows[0].w[j].map(P),[x1,y1]=rows[1].w[j].map(P);
    const cc=x1+y0, dd=x0+y1;
    assert.equal(cc-dd,delta);
    num*=j%2?dd:cc; den*=j%2?cc:dd;
}
const gcd=(a,b)=>b?gcd(b,a%b):a, g=gcd(num,den);
assert.equal(num/g,1580115025223n);
assert.equal(den/g,356907160467n);
const isSquare=x=>{
    let a=0n,b=x+1n;
    while(b-a>1n){let c=(a+b)/2n;if(c*c>x)b=c;else a=c;}
    return a*a===x;
};
assert(!(isSquare(num/g)&&isSquare(den/g)));

let algebra=0;
for(let a=2;a<=10;a++)for(let b=3;b<=12;b++)
for(let c=4;c<=9;c++)for(let d=2;d<=8;d++){
    const xi=P(a),yi=P(b),xk=P(c),yk=P(d);
    if(xi===xk||yi===yk)continue;
    for(const [u,v] of [[11,17],[25,18],[16,12],[9,20]]){
        const x=P(u),y=P(v),L=(x+yi)*(y+xk),K=(y+xi)*(x+yk);
        const aa=L*yk-K*yi,bb=L*yk*xi-K*yi*xk,
              cc=K-L,dd=K*xk-L*xi;
        assert.equal(aa*dd-bb*cc,L*K*(yk-yi)*(xk-xi));
        assert.equal(x*(cc*y+dd),aa*y+bb);
        assert(cc*y+dd);
        assert.equal((cc*bb-aa*dd)%(cc*y+dd),0n);
        algebra++;
    }
}
console.log("two actual full-support private C6 dominoes; all six directions and four holes passed");
console.log("true alternating center holonomy:",(num/g).toString()+"/"+(den/g).toString());
console.log("exact rational two-step Möbius checks:",algebra);