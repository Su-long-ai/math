#!/usr/bin/env node
const assert=require("node:assert/strict");
const F=x=>x*x*x, m0=(x,p)=>(x%p+p)%p;
const ts=[1n,240n,23n,262n],ds=[1n,12n,-9n,-10n];
assert.equal(ts.reduce((s,t,i)=>s+t*t*ds[i],0n),0n);
assert.equal(ds.reduce((s,d)=>s+d*d*d,0n),0n);
const find=m=>{
 const plus=ts.map((t,i)=>t+(2n*t+ds[i])*m),minus=ts.map((t,i)=>t+(2n*t-ds[i])*m);
 const [x,y,X,Y,u,v,U,V]=[plus[0],minus[0],minus[1],plus[1],minus[2],plus[2],plus[3],minus[3]];
 const A=x-X,B=y-Y,AF=u-U,BF=v-V,dA=A-AF,dB=B-BF,C=F(x)-F(y)-F(X)+F(Y),CF=F(u)-F(v)-F(U)+F(V);
 const r=x-u,s=y-v,N=r*s-(X-U)*(Y-V),D=dA*dB,Cp=F(x)-F(X)-F(u)+F(U),t=F(x)-F(y)-F(u)+F(v);
 assert.equal(new Set([x,y,X,Y,u,v,U,V]).size,8);assert.ok([x,y,X,Y,u,v,U,V].every(q=>q>0n));
 assert.equal(C,CF);assert.ok(C!==0n&&Cp!==0n&&t!==0n);
 assert.equal(dA,-6n*m);assert.equal(dB,6n*m);assert.equal(N,-60n*m*m);assert.equal(D,-36n*m*m);
 assert.equal(Cp%3n,0n);
 for(const [z,r0] of [[A,-239n],[B,-239n],[r,-22n],[x+u-A,263n]])assert.equal(m0(z,m),m0(r0,m));
 assert.equal(m0(Cp,3n),0n);
 return { roots:[x,y,X,Y,u,v,U,V],C,Cp,t,D,N };
};
for(const m of [1n,2n,3n,101n,103n,107n,1009n,1013n,1000003n])find(m);
const fixture=find(1013n),p=3659n;
assert.equal(p%3n,2n);
assert.equal(fixture.t%p,0n);
const [x,y,X,Y,u,v,U,V]=fixture.roots,j=x-y,r=X-Y,k=u-v,s=U-V,a=F(x)-F(y),d=F(X)-F(Y),A=x-X,B=y-Y,AF=u-U,BF=v-V;
assert.equal(new Set([...fixture.roots,...fixture.roots.map(x=>-x)].map(x=>m0(x,p))).size,16);
const flags=[...fixture.roots,a,d,a-d,a+d,j+r,j-r,k+s,k-s,j*k-r*s,A+B,AF+BF,A*A*A-B*B*B,AF*AF*AF-BF*BF*BF,fixture.Cp,fixture.D,fixture.N];
assert.ok(flags.every(z=>z%p!==0n));
assert.ok([F(X*y)-F(Y*x),F(X*x)-F(Y*y),F(U*v)-F(V*u),F(U*u)-F(V*v)].every(z=>z%p!==0n));
console.log("PASS growing eight-root integer collision and invisible denominator gcd; native inert p",String(p),"lag",String(fixture.t));
