#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const root=[[1,0],[0,1],[-1,-1]],add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],
  scl=([a,b],z)=>[a*z,b*z],neg=x=>scl(x,-1),sub=(a,b)=>add(a,neg(b)),sq=x=>mul(x,x),
  sum=(...x)=>x.reduce(add,[0,0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function prime23(a){a=Math.abs(a);if(!a)return false;while(a%2===0)a/=2;while(a%3===0)a/=3;return a===1;}
let leading=0;
function lines(l,i,k){
  const Q=[1,0],lambda=root[l],rho=root[i],mu=root[k],
  m=add(Q,lambda),j=sub(Q,lambda),n=mul(rho,add(Q,mu)),r=mul(rho,sub(Q,mu));
  const P=sum(sq(m),neg(mul(m,n)),sq(j),neg(mul(j,r)));
  const N=sum(sq(m),mul(m,n),scl(sq(n),-2),sq(j),mul(j,r),scl(sq(r),-2));
  const u=add(scl(m,2),n);
  return [sum(scl(mul(n,u),3),scl(P,3)),sum(scl(sq(u),3),scl(N,-3)),sum(scl(sq(n),3),N),sum(scl(mul(u,n),3),scl(P,3))];
}
const expected=new Map([["0,1",[1,3]],["1,2",[1,-1]],["2,0",[0,1]]]);
for(let i=0;i<3;i++)for(let k=0;k<3;k++){
  const [RA,RB,IA,IB]=lines(1,i,k),u=[[RA[0],RB[0]],[RA[1],RB[1]],[IA[0],IB[0]],[IA[1],IB[1]]];
  let D=0;for(const a of u)for(const b of u)D=gcd(D,a[0]*b[1]-a[1]*b[0]);
  const L=expected.get(i+","+k);
  if(L){assert.equal(D,0);assert.ok(u.some(a=>a[0]||a[1]));for(const a of u)assert.equal(a[0]*L[1]-a[1]*L[0],0);assert.ok(prime23(u.flat().reduce(gcd,0)));}else assert.ok(prime23(D));
  for(const [a,b] of [[1,0],[1,1]]){
    const [rA,rB,iA,iB]=lines(0,i,k),V=add(scl(rA,a),scl(rB,b)).concat(add(scl(iA,a),scl(iB,b)));
    if(k===0&&(i===1||i===2))assert.ok(V.every(z=>z===0));else assert.ok(prime23(V.reduce(gcd,0)));
  }
  leading++;
}
const mod=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{for(let y=1;y<p;y++)if(mod(x*y,p)===1)return y;throw Error("inverse");};
let coeff=0,triples=0,states=0,max=0;
for(const p of [11,17,23]){
  const m=x=>mod(x,p),ii=x=>inv(x,p),z=root[1],w=[1,2],K=sub(z,[1,0]);
  const modV=a=>a.map(m),eqp=(a,b)=>eq(modV(a),modV(b));
  for(let i=1;i<101;i++){
    const [x,y,X,Y]=[i**2+1,i**3-2,i*10+9,i*i-i+7].map(m),
      M=m(x+y),N=m(X+Y),j=m(x-y),r=m(X-Y);
    const denB1=sq(K), trueB1=sub(scl(z,M),[N,0]);
    const ansB1=scl(add([2*M+N,0],scl(w,N)),-ii(6));
    assert.ok(eqp(trueB1,mul(denB1,ansB1)));
    const trueB2=neg(add(scl(sub(scl(z,x),[X,0]),x-X),scl(sub(scl(z,y),[Y,0]),y-Y)));
    const P=m(M*M-M*N+j*j-j*r),Q=m(M*M+M*N-2*N*N+j*j+j*r-2*r*r);
    const ansB2=add([-P*ii(12),0],scl(w,-Q*ii(36)));
    assert.ok(eqp(trueB2,mul(mul(denB1,K),ansB2)));
    coeff++;
  }
  for(const kap of [0,1,3]){
    const f=x=>m(x*x*x+kap*x),a=2,d=3,C=m(a-d);
    if(!m(27*a*a+16*kap**3)||!m(27*d*d+16*kap**3))continue;
    if(kap&&!m(27*(a*a+d*d)+16*kap**3))continue;
    const pair=g=>Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>[x,y])).flat().filter(([x,y])=>m(f(x)-f(y))===g);
    const state=[];
    for(const [x,y] of pair(a))for(const [X,Y] of pair(d)){
      const A=m(x-X),B=m(y-Y),S=m(f(x)-f(X)),j=m(x-y),r=m(X-Y);
      if(!A||!B||!S||!m(S-C)||!m(A+B)||!m(j+r)||!m(j-r))continue;
      if(!m(x*x-x*X+X*X+kap)||!m(y*y-y*Y+Y*Y+kap))continue;
      if(!kap&&(!m((X*y)**3-(Y*x)**3)||!m((X*x)**3-(Y*y)**3)))continue;
      state.push({x,y,X,Y,A,B,S,low:m(X+Y)});
    }
    states+=state.length;
    const H=(E,F)=>{let D=m(E.A-F.A),E2=m(E.B-F.B);return D&&E2?m((E.S-F.S)*(m(E.x-F.x)*ii(D)+m(E.y-F.y)*ii(E2)-1)):0;};
    const A=state.map(E=>state.map(F=>H(E,F)));
    for(let i=0;i<state.length;i+=3)for(let j=2;j<state.length;j+=11)for(let k=3;k<state.length;k+=23){
      if(new Set([i,j,k]).size!==3||state[i].low===state[j].low)continue;
      const b=new Int16Array(p*p);
      for(let z=0;z<state.length;z++){
        const r=A[i][z],s=A[j][z],t=A[k][z];if(r&&s&&t)max=Math.max(max,++b[m(s-r)*p+m(t-r)]);
      }
      triples++;
    }
  }
}
assert.ok(leading===9&&coeff>0&&triples>0&&max>0);
console.log("PASS",leading,"all-characteristic leading table rows;",coeff,"primitive jets;",states,"eligible native rows;",triples,"relative source triples; observed live max",max);
