"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const f=(x,k)=>x*x*x+k*x, add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const I=[0,1,2,3];
let collisionRows=0,fullDiff=0,mixed3=0,aligned2=0,opposed2=0,exception=0;
for(const k of [0,7,-3]){
 for(const E of [[1,1,1],[1,-1,1],[-1,1,-1]]){
  const A=Array.from({length:12},(_,i)=>i+4);
  const B=new Map(),C2=new Map(),C3=new Map();
  for(const x of A)for(const y of A)for(const z of A){
    if(new Set([x,y,z]).size!==3)continue;
    const a=E[0]*x,b=E[1]*y,d=E[2]*z,S=f(a,k)+f(b,k)+f(d,k),u=a+b,c=a-b,c3=u-d;
    assert(u!==0,"same-sum cancellation only true repeated raw endpoint");
    assert(f(u+d,k)-S===3*(a+b)*(b+d)*(d+a),"ternary aligned factor identity");
    assert((S+f(c3,k))%u===0,"actual raw mixed triple divider");
    const F=2*u*u+3*(a-b)**2+3*(d-c3)**2+8*k;
    assert(4*(S+f(c3,k))===u*F && F>0,"positive mixed-triple exceptional bracket");
    const row={a,b,d,S,u,c};
    if(!B.has(S))B.set(S,[]);B.get(S).push(row);
    add(C2,[S,u].join());add(C3,[S,c].join());
    mixed3++;
  }
  for(const L of B.values())for(const r of L)for(const t of L){
    if(r.u===t.u){
      const D=f(r.d,k)-f(t.d,k);
      assert(D===3*r.u*(r.a*r.b-t.a*t.b),"aligned pair comparison");
      if(D===0)assert(r.a*r.b===t.a*t.b,"aligned equal third perfect recovery");
      aligned2++;
    }
    if(r.c===t.c){
      const h=r.u,g=t.u,e=h-g,D=4*(f(t.d,k)-f(r.d,k));
      assert(D===e*(h*h+h*g+g*g+3*r.c*r.c+4*k),"mixed pair divisor equation");
      if(D!==0){
        assert(e!==0&&D%e===0,"nonzero divisor");
        assert((2*h-e)**2+(2*r.c)**2===(4*D/e-e*e-16*k)/3,"positive binary norm");
        fullDiff++;
      } else exception++;
      opposed2++;
    }
  }
  collisionRows+=B.size;
 }
}
assert(fullDiff>0&&exception>0&&aligned2>1000,"exercise both physical comparison branches");
let bits=0,anchored=0,chartCount=0;
const E=[1,-1,1,-1];
for(let mask=1;mask<16;mask++){
  const S=I.filter(i=>mask&(1<<i));if(S.length<2)continue;
  for(let m=0;m<2**(S.length-1);m++){
    let V=I.map(i=>S.includes(i)?(i===S[0]?1:(m&(1<<(S.indexOf(i)-1))?-1:1)):0);
    const isRigid=V.every((u,i)=>u===E[i]*E[0]*V[0]);
    // raw every sign vector; score all except rigid native quartic
    bits+=isRigid?1:2;
    if(S.includes(0)){
      const rel=I.slice(1).map(i=>V[i]*E[i]);
      const fixed=S.length===4&&new Set(rel).size===1;
      anchored+=fixed?1:2; chartCount++;
    }
  }
}
assert(bits===71&&anchored===50,"bundle size exact");
let nullOverlap=0;
for(const k of [0,7,-3,-7,-13])for(let a=-10;a<=10;a++)for(let b=a+1;b<=10;b++){
 let c=-a-b;if(c<=b||a*b+a*c+b*c!==k)continue;
 assert(a*a+b*b+c*c===-2*k&&f(a,k)===f(b,k)&&f(b,k)===f(c,k),"three integer roots imply bounded score");
 nullOverlap++;
}
assert(nullOverlap>0,"three-root overlap fixture exists only boundedly");
console.log(JSON.stringify({collisionRows,fullDiff,mixed3,aligned2,opposed2,exception,bits,anchored,chartCount,nullOverlap}));

