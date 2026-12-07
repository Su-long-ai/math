// Two true cubic rows at one exact C and separate exact profile arithmetic checks.
const A=require("node:assert/strict");
const cube=x=>x*x*x, abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t;}return a;}
const rw=([x,y,u,v])=>({x,y,u,v,k:x-y,s:u-v,G:cube(x)-cube(y),C:cube(x)-cube(y)-cube(u)+cube(v)});
const E=rw([18n,9n,12n,1n]),F=rw([16n,8n,6n,2n]),rows=[E,F];
A.equal(E.C,3376n);A.equal(F.C,E.C);
A.equal(new Set([E.x,E.y,E.u,E.v,F.x,F.y,F.u,F.v].map(String)).size,8);
A.equal(E.G-F.G,1519n);
const q=E.G-F.G, u=7n*(cube(E.s)-cube(F.s)), v=q*7n*cube(F.s)-u*F.G;
const D0=G=>q*G, N0=G=>u*G+v;
let both=0,component=0,nonBinomial=0,poles=0;
for(const j of rows){
 A.equal(cube(j.s)*D0(j.G),cube(j.k)*N0(j.G));both++;
 A.equal(7n*cube(j.k),j.G);
 // k=U, G=7U^3: the true head certificate is not an identity.
 A.equal(j.k*j.k-3n*j.x*j.k+3n*j.x*j.x,7n*j.k*j.k);component++;
 const add=j.G*j.G*(j.G-E.G)*(j.G-F.G);
 A.equal(cube(j.s)*D0(j.G)+add*j.k*j.k*j.s-cube(j.k)*N0(j.G),0n); nonBinomial++;
 const evalDiff=cube(j.s)*D0(j.G)-cube(j.k)*(N0(j.G)+43n);
 A.notEqual(evalDiff,0n);A.equal(evalDiff%43n,-0n); // numerical modular fit, not a native score-injective bank.
}
const delta=F.G-E.G;
const curve1=(r,s)=>3n*E.G*s*s+delta*(r*r-s*s);
const curve2=(r,s)=>(E.G-4n*delta)*r*s+2n*delta*(r*r+s*s);
const lamNum=(r,s)=>22n*s-13n*(r-s),lamDen=(r,s)=>18n*s;
for(let t=1n;t<=2n;t++){
 const j=rows[Number(t-1n)];
 A.equal(curve1(t,1n),3n*j.G);
 A.equal(curve2(t,1n),t*j.G);
 A.equal(lamNum(t,1n)*j.k,lamDen(t,1n)*j.s);
}
const result=4n*delta*delta;
for(let r=-40n;r<=40n;r++)for(let s=1n;s<=40n;s++){
 if(!r||gcd(r,s)!==1n)continue;
 if(curve2(r,s)%(r*s)===0n){A.equal(result%(r*s),0n);poles++;}
 if(curve1(r,s)%(3n*s*s)===0n)A.equal(delta%s,0n);
}
// Exact envelope slopes of valuation lines for the non-binomial family:
// i=0 (constant N): 0 + 3z; i=1 (added): 2+2z; i=3: 1.
const lines=[[0,3],[2,2],[1,0]],best=(n,d)=>lines.map(([a,b])=>a*d+b*n);
let ties=0;
for(let d=1;d<=10;d++)for(let n=0;n<=d;n++) {
 const y=best(n,d),mi=Math.min(...y);
 if(y.filter(x=>x===mi).length>1){A.equal(3*n,d);ties++;}
}
A.ok(ties>0&&poles>0);
// Both interior Newton slopes 1/2 and 2/3 occur, while neither endpoint does.
// Interpolate the constant-in-lambda term through the two actual rows.
const L=E.k**5n*F.k**5n;
const evalConst=j=>-(j.G*j.s*j.s*j.k**3n+j.G**3n*j.s**5n);
const V1=evalConst(E)*F.k**5n,V2=evalConst(F)*E.k**5n;
const m0=V1-V2,n0=q*V2-m0*F.G;
A.notEqual(n0,0n);
for (const j of rows) {
 A.equal((m0*j.G+n0)*j.k**5n + q*L*(j.G*j.s*j.s*j.k**3n+j.G**3n*j.s**5n),0n);
}
const more=[[0,5],[1,3],[3,0]], observed=new Set();
for(let d=1;d<=12;d++)for(let n=0;n<=d;n++) {
 const y=more.map(([a,b])=>a*d+b*n),mi=Math.min(...y);
 if(y.filter(x=>x===mi).length>1)observed.add(String(n/d));
}
A.deepEqual([...observed].sort(),[String(1/2),String(2/3)].sort());
console.log(JSON.stringify({trueExactLevel:Number(E.C),actualPrivateRoots:8,cubicPowerProfile:both,componentHeadChecks:component,
 nonBinomialOneSlope:nonBinomial,onePoleTruePoints:2,twoPoleTruePoints:2,finiteTwoPoleParameterChecks:poles,multipleInteriorSlopes:["1/2","2/3"],
 numericalPerturbationIsNotNativeBank:true}));
