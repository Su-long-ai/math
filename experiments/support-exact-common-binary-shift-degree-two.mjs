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
