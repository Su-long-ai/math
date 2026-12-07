// Exact tests of the normalized, p-adic unit-part across-arm receiver.
const assert=require('node:assert/strict');
const C=220n, k=-111n, f=x=>x*x*x+k*x;
const R=t=>{let u=BigInt(t);return [140n*u*u+118n*u+17n,140n*u*u+108n*u+17n,
                                  70n*u*u+59n*u+10n,70n*u*u+19n*u-10n];};
const G=x=>f(x[0])-f(x[1]), Fc=x=>G(x)-f(x[2])+f(x[3]);
const reflect=([x,y,X,Y])=>[-y,-x,X,Y];
const normal=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const signedSet=(xs,p)=>new Set(xs.map(x=>Math.min(normal(x,p),normal(-x,p))));
const roots=[26748,453,22850,2820].map(R), p=167,q=191;
const edges=[[0,2],[1,2],[1,3],[0,3]];
const quad=(a,b,t)=>4n*t-a**3n+b**3n-4n*k*(a-b);
const dCub=(x,a)=>f(x)-f(x-a);
const lag=(x,y,a,b)=>dCub(x,a)-dCub(y,b);
function phase(E,F){
 const delta=E.map((x,i)=>x-F[i]), [a,b,c,d]=delta, top=G(E)-G(F), D=a*c-b*d;
 const J=D*(a-b)*(c-d)*c*d;
 return {a,b,c,d,D,top,J};
}
function factorCandidate(A,dd,e,B){
 // A=ac-bd, dd=c, e=d, B=a-b. These are four specified signed divisors of J.
 assert(dd!==e);
 const z=A-B*e;assert.equal(z%(dd-e),0n);
 const a=z/(dd-e), b=a-B;
 return [a,b,dd,e];
}
function feld(a,b,g,p){
 let h=[];
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  const X=BigInt(x),Y=BigInt(y);
  if(normal(f(X)-f(Y)-g,p)===0&&normal(lag(X,Y,a,b),p)===0)h.push([x,y]);
 }
 return h;
}
let checked=[];
for(const [i,j] of edges){
 const E=roots[i],F=roots[j],w=phase(E,F),{a,b,c,d,D,top,J}=w;
 assert(top!==0n);assert.equal(top%BigInt(p*q),0n);assert.equal(Fc(E),C);assert.equal(Fc(F),C);
 assert(normal(J,p)!==0);assert.deepEqual(factorCandidate(D,c,d,a-b),[a,b,c,d]);
 for(const dv of [D,c,d,a-b,c-d])assert.equal(J%dv,0n);
 assert.equal(lag(E[0],E[1],a,b),top);assert.equal(lag(E[2],E[3],c,d),top);
 const t1=quad(a,b,top),t2=quad(c,d,top);assert(t1&&t2);
 assert.equal(3n*(a*(2n*E[0]-a)**2n-b*(2n*E[1]-b)**2n),t1);
 assert.equal(3n*(c*(2n*E[2]-c)**2n-d*(2n*E[3]-d)**2n),t2);
 for(const [A,B,u,v,t] of [[a,b,E[0],E[1],t1],[c,d,E[2],E[3],t2]]){
  const xx=3n*A*(2n*u-A),yy=3n*(2n*v-B);
  assert.equal(xx*xx-A*B*yy*yy,3n*A*t);
 }
 let Co=top*J,nu=0, P=BigInt(p);
 while(Co%P===0n){Co/=P;nu++;}
 assert.equal(Co*P**BigInt(nu),top*J);assert.equal(Co%J,0n);
 const byHead=[];
 for(let y=0;y<p;y++)if(normal(lag(E[0],BigInt(y),a,b),p)===0)byHead.push(y);
 assert(byHead.length<=2);assert(byHead.includes(normal(E[1],p)));
 const up=feld(a,b,G(E),p), dn=feld(c,d,G(E)-C,p);
 assert(up.length<=6);assert(dn.length<=6);
 assert(up.some(([x,y])=>x===normal(E[0],p)&&y===normal(E[1],p)));
 assert(dn.some(([x,y])=>x===normal(E[2],p)&&y===normal(E[3],p)));
 checked.push({nu,byHead:byHead.length,upper:up.length,lower:dn.length});
}
// Find a true initially vanishing determinant repaired by the one permitted reflection.
let example;
for(let p=31;p<300&&!example;p++){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 for(let u=1;u<p&&!example;u++)for(let v=1;v<p&&!example;v++){
 const E=R(u),F=R(v),all=[...E,...F], w=phase(E,F),re=phase(reflect(E),F);
 if(new Set(all.map(String)).size!==8||signedSet(all,p).size!==8||signedSet(all,p).has(0))continue;
 if(w.top===0n||normal(w.top,p)||normal(w.D,p)||normal(w.a-w.b,p)===0||normal(w.c-w.d,p)===0)continue;
 if(normal(E[0]+E[1],p)===0)continue;
 const [a,b,c,d]=E.map((x,k)=>x-F[k]);
 // Keep the literal original H' numerator and both denominators live.
 if(normal((a-c)*(b-d),p)===0||normal((f(E[0])-f(E[2])-f(F[0])+f(F[2]))*(a*b-c*d),p)===0)continue;
 assert.equal(G(reflect(E)),G(E));assert.equal(Fc(reflect(E)),Fc(E));assert.equal(re.top,w.top);
 assert.equal(re.D-w.D,-(E[0]+E[1])*(w.c-w.d));
 assert(normal(re.D,p));assert(normal(re.J,p));
 example={p,u,v,oldDet:normal(w.D,p),newDet:normal(re.D,p),newJ:normal(re.J,p)};
 }
}
assert(example);
console.log(JSON.stringify({p,q,checked,reflection:example}));
