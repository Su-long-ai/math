import assert from 'node:assert/strict';
const ab=x=>x<0n?-x:x;
const gcd=(a,b)=>{while(b!==0n)[a,b]=[b,a%b];return ab(a);};
const Q=(n,d=1n)=>{assert(d!==0n);const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g];};
const add=([a,b],[c,d])=>Q(a*d+c*b,b*d), neg=([a,b])=>[-a,b];
const sub=(x,y)=>add(x,neg(y)), mul=([a,b],[c,d])=>Q(a*c,b*d);
const div=([a,b],[c,d])=>Q(a*d,b*c), scale=(a,x)=>mul(Q(a),x);
const sq=x=>mul(x,x), cu=x=>mul(sq(x),x);
const rp=(x,e)=>e===0n?Q(1n):mul(x,rp(x,e-1n));
const val=(n,p)=>{let v=0;while(n%p===0n){n/=p;v++;}return v;};
const vq=([a,b],p)=>{assert(a!==0n);return val(a,p)-val(b,p);};
let geometricSections=0;
for(const k of [-9n,-2n,1n,3n,8n]) for(const L of [4n,7n,19n]) {
  const s=Q(-k*k,L), br=add(Q(2n*L,3n*k),Q(k*k,3n*L));
  const d2=scale(-3n,sq(br)); // d=(sqrt(-3))*br
  const origin=add(cu(s),add(scale(3n,mul(s,d2)),scale(4n*k,s)));
  assert.deepEqual(origin,Q(4n*L));
  const X=sub(div(Q(12n*L),s),Q(4n*k)),Y2=mul(sq(div(Q(36n*L),s)),d2);
  const a=-48n*k*k,b=-128n*k**3n-432n*L*L;
  assert.deepEqual(Y2,add(cu(X),add(scale(a,X),Q(b))));
  const psi=add(scale(3n,rp(X,4n)),add(scale(6n*a,sq(X)),sub(scale(12n*b,X),Q(a*a))));
  assert.notEqual(psi[0],0n);geometricSections++;
}
const t0=96n,labels=[];
for(const m of [6n,8n,12n,16n,24n]) {
  const raw=[(m*m+t0/m)/2n,(m*m-t0/m)/2n];
  assert(raw.every(v=>v>0n));assert.notEqual(raw[0],raw[1]);
  const u=raw[0]**3n+raw[1]**3n;
  for(const t of [Q(-7n,5n),Q(111n),Q(31n,12n)]) {
    const d=scale(1n,mul(t,Q(1n,m))), x=mul(add(Q(m*m),d),Q(1n,2n));
    const y=mul(sub(Q(m*m),d),Q(1n,2n));
    const shift=mul(sub(sq(t),Q(t0*t0)),Q(3n,4n));
    assert.deepEqual(sub(add(cu(x),cu(y)),Q(u)),shift);
  }
  labels.push({u:String(u),pair:raw.map(String)});
}
function same(x,y){return x[0]===y[0]&&x[1]===y[1];}
function plus(P,R) {
  if(!P)return R;
  if(!R)return P;
  const [x,y]=P,[u,v]=R;
  let m;
  if(same(x,u)) {
    if(same(y,neg(v)))return null;
    m=div(scale(3n,sq(x)),scale(2n,y));
  } else m=div(sub(v,y),sub(u,x));
  const w=sub(sub(sq(m),x),u);
  return [w,sub(mul(m,sub(x,w)),y)];
}
const formalLow=[];
for(const p of [5n,7n,11n,13n]) {
  const d=p, A=1n,t0=1n,u=A*t0*t0+432n*d**6n/(A**3n);
  const P=[Q(u*A,d*d),Q(u*A*A*t0,d**3n)];
  let z=null;
  for(let m=1;m<=9;m++) {
    z=plus(z,P);assert(z);
    const [X,Y]=z;
    assert.deepEqual(sq(Y),sub(cu(X),Q(432n*u*u)));
    const rawDiff=div(Y,scale(3n,X));
    assert(vq(rawDiff,p)<=-1);
    formalLow.push([String(p),m,vq(rawDiff,p)]);
  }
}
console.log(JSON.stringify({geometricSections,sharedQuadraticTrueLabels:labels,formalLow},null,2));

// Genuine nonpure irreducible cubic orbit at κ=γ=1 and w=q/p=2.
const C=Q(225n,256n), A=Q(3n,4n), mp=[Q(-8n,15n),Q(-8n,15n),Q(-4n,15n)];
for(const N of [1n,2n,4n,8n]) for(const D of [1n,3n,5n,15n]) for(const sign of [-1n,1n]) {
  const x=Q(sign*N,D);
  assert.notEqual(add(cu(x),add(mul(mp[2],sq(x)),add(mul(mp[1],x),mp[0])))[0],0n);
}
function pzero(n){return new Array(n).fill(null).map(()=>Q(0n));}
function pmul(x,y) {
  const r=pzero(x.length+y.length-1);
  for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)r[i+j]=add(r[i+j],mul(x[i],y[j]));
  return r;
}
function red(r0) {
  const r=[...r0];
  for(let i=r.length-1;i>=3;i--)for(let j=0;j<3;j++)r[i-3+j]=sub(r[i-3+j],mul(r[i],mp[j]));
  return [...r,...pzero(3)].slice(0,3);
}
function vSolve(cols,y){
  const R=[0,1,2].map(i=>[...cols.map(c=>c[i]),y[i]]);
  for(let i=0;i<3;i++){
    let j=i;while(j<3&&R[j][i][0]===0n)j++;
    assert(j!==3);
    [R[i],R[j]]=[R[j],R[i]];
    const l=R[i][i];R[i]=R[i].map(z=>div(z,l));
    for(let k=0;k<3;k++)if(k!==i){const m=R[k][i];R[k]=R[k].map((z,a)=>sub(z,mul(m,R[i][a])));}
  }
  return R.map(row=>row[3]);
}
function evalp(p,x){let a=Q(0n);for(let i=p.length-1;i>=0;i--)a=add(mul(a,x),p[i]);return a;}
const traceValues=[];
for(const t of [Q(1n),Q(2n),Q(13n,7n)]) {
  const D=sq(t),L=add(mul(A,D),C);
  const Xvec=[scale(-4n,D),Q(0n),scale(12n,mul(L,D))];
  const Yvec=mp.map(c=>neg(mul(c,scale(36n,mul(L,sq(D))))));
  const X2=red(pmul(Xvec,Xvec)), X3=red(pmul(X2,Xvec)), bases=[[Q(1n),Q(0n),Q(0n)],Xvec,X2];
  const QY=vSolve(bases,Yvec), QX=vSolve(bases,X3);
  const h=[...QX.map(neg),Q(1n)], poly=pmul(QY,QY);
  const a=scale(-48n,sq(D)), b=mul(cu(D),sub(Q(-128n),scale(432n,sq(L))));
  poly[3]=sub(poly[3],Q(1n));poly[1]=sub(poly[1],a);poly[0]=sub(poly[0],b);
  const rem=poly.slice();
  const quot=[Q(0n),Q(0n)];
  for(let i=4;i>=3;i--){
    quot[i-3]=rem[i];
    for(let j=0;j<=3;j++)rem[i-3+j]=sub(rem[i-3+j],mul(quot[i-3],h[j]));
  }
  assert(rem.every(r=>r[0]===0n));
  const Xprime=div(neg(quot[0]),quot[1]),Yprime=neg(evalp(QY,Xprime));
  assert.deepEqual(sq(Yprime),add(cu(Xprime),add(mul(a,Xprime),b)));
  const X=div(Xprime,D),Y=div(Yprime,cu(t));
  const s=div(scale(12n,L),add(X,Q(4n))),d=div(mul(s,Y),scale(36n,L));
  const x=div(add(s,d),Q(2n)),y=div(sub(s,d),Q(2n));
  assert.deepEqual(add(add(cu(x),x),add(cu(y),y)),L);
  assert.notDeepEqual(x,y);
  const denom=x[1]*y[1]/gcd(x[1],y[1]), xi=x[0]*(denom/x[1]),yi=y[0]*(denom/y[1]);
  const cInteger=xi**3n+yi**3n+denom*denom*(xi+yi);
  assert.deepEqual(Q(cInteger,denom**3n),L);
  traceValues.push({t:t.map(String),x:x.map(String),y:y.map(String),scaledNonpure:[String(xi),String(yi)], scaledK:String(denom*denom), scaledGap:String(cInteger)});
}
console.log(JSON.stringify({actualIrreducibleCubicTrace:traceValues},null,2));

const unramified=[];
for(const t of [Q(2n),Q(3n,2n),Q(5n),Q(-3n,7n),Q(-2n)]) {
  const P=add(add(sq(t),t),Q(1n)), rt=div(Q(1n),t);
  const sx=div(scale(9n,t),P),d=add(div(scale(3n,mul(t,add(scale(2n,t),Q(1n)))),P),add(neg(t),sub(rt,Q(3n))));
  const x=scale(14n,add(sx,d)), y=scale(14n,sub(sx,d));
  const score=add(add(cu(x),cu(y)),scale(-10584n,add(x,y)));
  const predict=scale(148176n,sub(add(t,rt),Q(7n)));
  assert.deepEqual(score,predict);
  if(same(t,Q(2n))) {assert.deepEqual([x,y],[Q(33n),Q(39n)]);assert.deepEqual(score,Q(-666792n));}
  unramified.push({t:t.map(String),x:x.map(String),y:y.map(String),score:score.map(String)});
}
console.log(JSON.stringify({unramifiedNonpureTrueChart:unramified},null,2));
