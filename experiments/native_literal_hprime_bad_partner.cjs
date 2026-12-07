#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const mod=(x,p)=>((x%p)+p)%p;
function inv(x,p){x=mod(x,p);for(let y=1;y<p;y++)if(mod(x*y,p)===1)return y;throw Error("inverse of zero");}
const d2=(a,b,c,d,p)=>mod(a*d-b*c,p);
function rank(rows,p){
 const A=rows.map(r=>r.map(x=>mod(x,p)));let i=0;
 for(let j=0;j<A[0].length&&i<A.length;j++){let k=i;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;
 [A[i],A[k]]=[A[k],A[i]];const s=inv(A[i][j],p);A[i]=A[i].map(x=>mod(s*x,p));
 for(let a=0;a<A.length;a++)if(a!==i){const m=A[a][j];A[a]=A[a].map((x,b)=>mod(x-m*A[i][b],p));}
 i++;}return i;
}
let algebra=0,pairs=0,normalPairs=0,max=0,bad=0,vertices=0;
for(const p of [11,17,23,29]){
 const m=x=>mod(x,p),mi=x=>inv(x,p);
 const w=[0,1],one=[1,0],zero=[0,0];
 const add=([a,b],[c,d])=>[m(a+c),m(b+d)], neg=([a,b])=>[m(-a),m(-b)], sub=(x,y)=>add(x,neg(y));
 const mul=([a,b],[c,d])=>[m(a*c-b*d),m(a*d+b*c-b*d)];
 const conj=([a,b])=>[m(a-b),m(-b)];
 const inverse=x=>{const y=conj(x),n=mul(x,y);assert.equal(n[1],0);assert.ok(n[0]);return y.map(z=>m(z*mi(n[0])));}
 const scl=(x,r)=>x.map(v=>m(v*r));
 const div=(x,y)=>mul(x,inverse(y));
 const key=x=>x.join(",");
 const w2=mul(w,w);
 function B1core(E,l,m0,k){let [x,y,X,Y]=E;return add(sub(scl(k,x),[X,0]),sub(scl(inverse(mul(m0,k)),y),scl(inverse(m0),Y)));}
 const specs=[
    [one,w,w, E=>[E[3]-E[2],E[0]+E[1]+E[3]]],
    [w,one,w2,E=>[-E[0]-E[2]-E[3],E[1]-E[0]]],
    [one,w,neg(w),E=>[E[3]-E[2],E[3]-E[0]-E[1]]],
    [w,one,neg(w2),E=>[E[0]-E[2]-E[3],E[0]-E[1]]]
 ];
 assert.equal(rank([[0,0,-1,1],[1,1,0,1],[-1,0,-1,-1],[-1,1,0,0]],p),4);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++){
  assert.ok(a||b);
  const C=[0,0,-a,a+b],D=[-a-b,b,-a,-a];
  assert.equal(rank([C,D],p),2);assert.ok(C[2]||C[3]);assert.ok(D[0]||D[1]);algebra++;
 }
 for(const [l,m0,k,Z] of specs)for(let i=0;i<31;i++){
  const E=[i,i*i+1,3*i*i-7,1-i**3].map(m),K=sub(k,one),L=sub(mul(m0,k),l);
  const direct=add(div(sub(scl(k,E[0]),[E[2],0]),mul(K,K)),div(sub(scl(mul(m0,k),E[1]),scl(l,E[3])),mul(L,L)));
  assert.equal(key(mul(mul(K,K),direct)),key(Z(E).map(m)));
  assert.equal(key(B1core(E,l,m0,k)),key(Z(E).map(m)));algebra++;
 }
 // Independent formal coefficient checks at the real pole directions.
 const p4=mi(4),p8=mi(8),p16=mi(16),p3=mi(3),p2=mi(2);
 for(let i=1;i<101;i++){
  const E=[i*i+3,i**3-2,5*i-2,7*i+1].map(m),[x,y,X,Y]=E,j=m(x-y),r=m(X-Y),d1=m(x-X),d2=m(y-Y);
  const s0=m((x+y+X+Y)*p2),s1=m((j*j-r*r)*p8),A=m(s0+d1),B=m(s0+d2);
  const cneg1=m((A+B)*p4-(x+y)*p2);
  const cneg2=m(s1*p2+(A*A+B*B)*p8-(x*A+y*B)*p4);
  assert.equal(cneg1,0);assert.equal(cneg2,0);
  const e=m((d1-d2)*p2),C=m(i*i+19);
  if(e){
   const r0=m(-(d1+d2)*p2),r1=m(-(j*j-r*r)*p8),r2=m(((x+y)*r1-C*p3)*p2);
   assert.equal(m(r0+d1),e);assert.equal(m(r0+d2),m(-e));
   assert.equal(m(2*r1*mi(e)**2+j*mi(e)-1),0);
   assert.equal(m((2*r2+C*p3-(x+y)*r1)*mi(e)**2),0);
  }
  algebra++;
 }
 // Full actual field chart; these finite cardinalities are only regression,
 // not a substitute for the geometric proof or the integer supplier.
 for(const kap of [0,1,-2]){
  const f=x=>m(x*x*x+kap*x),a=2,d=5%p,C=m(a-d);
  if(!m(27*a*a+16*kap**3)||!m(27*d*d+16*kap**3))continue;
  const pairsAt=g=>Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>[x,y])).flat().filter(([x,y])=>m(f(x)-f(y))===g);
  const pos=pairsAt(a),neg=pairsAt(d);
  const state=[];
  for(const [x,y] of pos)for(const [X,Y] of neg){
    const A=m(x-X),B=m(y-Y),j=m(x-y),r=m(X-Y),S=m(f(x)-f(X));
    const l=m(x*x-x*X+X*X+kap),mu=m(y*y-y*Y+Y*Y+kap);
    if(!A||!B||!m(A+B)||!m(j+r)||!m(j-r)||!S||!m(S-C)||!l||!mu)continue;
    if(!kap&&(!m((X*y)**3-(Y*x)**3)||!m((X*x)**3-(Y*y)**3)))continue;
    state.push({E:[x,y,X,Y],A,B,j,r,S,L:m(x+y+X+Y),T:m((S*B*B+(S-C)*A*A)*mi(A*B*(A+B))),dp:m(j*j-r*r)});
  }
  const val=(Ee,F)=>{
    const [x,y,X,Y]=Ee.E,[u,v,U,V]=F.E;
    const A=m(Ee.A-F.A),B=m(Ee.B-F.B);
    if(!A||!B)return 0;
    return m((Ee.S-F.S)*(m(x-u)*mi(A)+m(y-v)*mi(B)-1));
  };
  const same=(x,y)=>m(x-y)===0;
  function candidateBad(X,Y){
    const [x,y,U,V]=X.E,[xx,yy,UU,VV]=Y.E;
    if(same(X.A+X.B,Y.A+Y.B)&&same(x+y,xx+yy))return true;
    if(X.S===Y.S&&X.T===Y.T)return true;
    if(X.L===Y.L&&X.dp===Y.dp)return true;
    if(same(x+y,xx+yy)&&same(U+V,UU+VV))return true;
    if(X.S===Y.S&&(X.A===Y.A||X.B===Y.B || x===xx || y===yy))return true;
    if(X.S===Y.S){
      // mixed poles: a base change of the line coefficient in the
      // quadratic field; enforce equality as an actual field equation.
      for(const q of [w,w2]){
        for(const c of [div(q,sub(q,one)),div(one,sub(one,q))]){
          if(key(sub([x,0],scl(c,X.A)))===key(sub([xx,0],scl(c,Y.A))))return true;
          if(key(sub([y,0],scl(c,X.B)))===key(sub([yy,0],scl(c,Y.B))))return true;
        }
      }
    }
    const Z=specs.map(t=>t[3](X.E).map(m)),Z2=specs.map(t=>t[3](Y.E).map(m));
    if(Z.some((u,i)=>key(u)===key(Z2[i])))return true;
    return d2(...Z[0],...Z2[0],p)===0 && d2(...Z[1],...Z2[1],p)===0;
  }
  const cache=state.map(E=>Uint16Array.from(state,F=>val(E,F)));
  vertices+=state.length;
  for(let i=0;i<state.length;i++)for(let j=i+1;j<state.length;j++){
    // Sample the largest fields, enumerate the smallest pair of fields.
    if(p>17&&(i*403+j*109)%37!==0)continue;
    pairs++;
    if(candidateBad(state[i],state[j])){bad++;continue;}
    normalPairs++;
    const bins=new Uint16Array(p*p);
    for(let t=0;t<state.length;t++){
      const r=cache[i][t],s=cache[j][t];if(r&&s)max=Math.max(max,++bins[r*p+s]);
    }
  }
 }
}
assert.ok(algebra&&pairs&&normalPairs&&bad&&max>0&&max<=100);
console.log("PASS",algebra,"actual infinity coefficient identities;",vertices,"eligible field rows;",pairs,"source pairs;",normalPairs,"outside identified bad pairs;",bad,"bad partners; observed live joint max",max);
