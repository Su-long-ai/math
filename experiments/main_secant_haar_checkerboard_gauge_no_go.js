// Exact regression: secant three-shift squareclass is not a row/column gauge
// of the existing complete-checkerboard rational word.
//
// Cubic f(x)=x^3+x. Current secant-row convention is (a,v;b,u),
// while the checkerboard word uses (a,b,u,v).

function bgcd(a,b){ a=a<0n?-a:a; b=b<0n?-b:b; while(b){ const t=a%b; a=b; b=t; } return a; }
class Rat {
  constructor(n,d=1n){
    if(d===0n) throw new Error("zero denominator");
    if(d<0n){n=-n;d=-d;}
    const g=bgcd(n,d); this.n=n/g; this.d=d/g;
  }
  add(o){ o=R(o); return new Rat(this.n*o.d+o.n*this.d,this.d*o.d); }
  sub(o){ o=R(o); return new Rat(this.n*o.d-o.n*this.d,this.d*o.d); }
  mul(o){ o=R(o); return new Rat(this.n*o.n,this.d*o.d); }
  div(o){ o=R(o); return new Rat(this.n*o.d,this.d*o.n); }
  eq(o){ o=R(o); return this.n===o.n && this.d===o.d; }
  toString(){ return this.d===1n ? String(this.n) : String(this.n)+"/"+String(this.d); }
}
function R(x){ return x instanceof Rat?x:new Rat(BigInt(x)); }
function f(x){ x=BigInt(x); return x*x*x+x; }
function Q(x,y){ x=BigInt(x); y=BigInt(y); return x*x+x*y+y*y+1n; }

function phi(c,d){
  const a=BigInt(c[0]), b=BigInt(c[1]), x=BigInt(d[0]), y=BigInt(d[1]);
  const U=f(x)-f(a);
  const N=(a-b)*Q(x,y)-(x-y)*Q(a,b);
  const D=(x-a)*Q(y,b)-(y-b)*Q(x,a);
  if(D===0n || U===0n || N===0n) throw new Error("non-live phi");
  return new Rat(U*N,D);
}
function word(rowE,rowF){
  const A=BigInt(rowE[0]), V=BigInt(rowE[1]), B=BigInt(rowE[2]), U=BigInt(rowE[3]);
  const X=BigInt(rowF[0]), W=BigInt(rowF[1]), B2=BigInt(rowF[2]), U2=BigInt(rowF[3]);
  const p1=phi([A,B],[X,B2]);
  const p2=phi([U,V],[U2,W]);
  const p3=phi([A,B],[U,V]);
  const p4=phi([X,B2],[U2,W]);
  return p1.mul(p2).div(p3.mul(p4));
}
function moment(row){
  const a=BigInt(row[0]), v=BigInt(row[1]), b=BigInt(row[2]), u=BigInt(row[3]);
  const d=a+v-b-u;
  const q=a*a+v*v-b*b-u*u;
  return [d,q];
}
function level(row){
  const a=BigInt(row[0]), v=BigInt(row[1]), b=BigInt(row[2]), u=BigInt(row[3]);
  return f(a)+f(v)-f(b)-f(u);
}
function secant(A,B){
  const m1=moment(A), m2=moment(B);
  const d=m1[0], q=m1[1], e=m2[0], r=m2[1];
  if(d===e) throw new Error("vertical secant");
  return new Rat(q,d).sub(new Rat(r,e)).div(new Rat(d-e));
}
function Xi(A,B){
  const s=secant(A,B);
  return s.mul(s.add(1)).mul(s.add(2));
}
function H(A,B){ return Xi(A,B).div(word(A,B)); }

const E1=[18,8,22,2];
const E2=[9,23,24,15];
const F1=[12,6,11,17];
const F2=[13,7,16,14];

for(const r of [E1,E2,F1,F2]){
  if(level(r)!==-4310n) throw new Error("wrong level");
}
const all=E1.concat(E2,F1,F2);
if(new Set(all).size!==16) throw new Error("roots are not fully distinct");

const hol=H(E1,F1).mul(H(E2,F2)).div(H(E1,F2).mul(H(E2,F1)));
const expected=new Rat(
  -138033064918494762489294189773020730653n,
   242893223510154373267632299509062639840n
);
if(!hol.eq(expected)) throw new Error("holonomy mismatch: "+hol.toString());
if(hol.n>=0n) throw new Error("expected a negative rational, hence nonsquare");

console.log("PASS");
console.log("level = "+level(E1).toString());
console.log("holonomy = "+hol.toString());
console.log("negative rational => nontrivial rational squareclass");
