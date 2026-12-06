'use strict';
// Exact rational coordinates for three elementary maps to torsion curves.
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>y?gcd(y,x%y):abs(x);
class Rat{
 constructor(n,d=1n){if(d===0n)throw Error("denom");const g=gcd(n,d)*(d<0n?-1n:1n);this.n=n/g;this.d=d/g;}
 static r(x){return x instanceof Rat?x:new Rat(BigInt(x));}
 add(x){x=Rat.r(x);return new Rat(this.n*x.d+x.n*this.d,this.d*x.d);}
 neg(){return new Rat(-this.n,this.d);}
 sub(x){return this.add(Rat.r(x).neg());}
 mul(x){x=Rat.r(x);return new Rat(this.n*x.n,this.d*x.d);}
 div(x){x=Rat.r(x);return new Rat(this.n*x.d,this.d*x.n);}
 pow(k){return new Rat(this.n**BigInt(k),this.d**BigInt(k));}
 eq(x){x=Rat.r(x);return this.n===x.n&&this.d===x.d;}
}
const pow=(x,k)=>x**BigInt(k);
function classRep(x,k){
 let d=abs(x),c=1n;
 for(let p=2n;p**BigInt(k)<=d;p++)
   while(d%(p**BigInt(k))===0n){d/=p**BigInt(k);c*=p;}
 return [x<0n?-d:d,c];
}
let cubic=0, quartic=0, split=0, classOblique=0;
for(let B=-8n;B<=8n;B++)for(let Z=-8n;Z<=8n;Z++)if(B||Z){
 for(let r=0n;r<5n;r++){
   const P=B+r*Z,Q=(2n*r+1n)*B-Z;
   if(!Q)continue;
   for(const [a,b] of [[1n,1n],[-2n,1n],[3n,-7n]]){
    const v3=a*pow(P,3)+b*pow(Q,3);
    if(v3){
     const [d,c]=classRep(v3,3),p=new Rat(P,c),q=new Rat(Q,c);
     assert.equal(d*c**3n,v3);
     const X=p.mul(q).mul(-4n*a*b),Y=p.pow(3).mul(a).sub(q.pow(3).mul(b)).mul(4n*a*b);
     assert(Y.pow(2).eq(X.pow(3).add((4n*a*b*d)**2n)));
     assert(Y.div(4n*a*b).add(d).div(2n*a).eq(p.pow(3)));
     assert(new Rat(d).sub(Y.div(4n*a*b)).div(2n*b).eq(q.pow(3)));
     cubic++;
    }
    const v4=a*pow(P,4)+b*pow(Q,4);
    if(v4){
     const [d,c]=classRep(v4,2),u=new Rat(P,Q),w=new Rat(c,Q*Q),al=new Rat(a,d),be=new Rat(b,d);
     assert.equal(d*c*c,v4);assert(w.pow(2).eq(al.mul(u.pow(4)).add(be)));
     const X=al.mul(u.pow(2)), Y=al.mul(u).mul(w);
     assert(Y.pow(2).eq(X.pow(3).add(al.mul(be).mul(X))));
     assert(X.div(al).eq(u.pow(2)));
     quartic++;
    }
   }
   const prod=P*Q*(2n*P-3n*Q)*(3n*P+5n*Q);
   if(prod){
    const [d,c]=classRep(prod,2),z=new Rat(P,Q),w=new Rat(c,Q*Q),C=new Rat(6n,d);
    assert.equal(d*c*c,prod);
    const X=C.mul(z), Y=C.mul(w),la=new Rat(3n,2n),mu=new Rat(-5n,3n);
    assert(Y.pow(2).eq(X.mul(X.sub(C.mul(la))).mul(X.sub(C.mul(mu)))));
    assert(X.div(C).eq(z));
    split++; if(r)classOblique++;
   }
 }
}
// Distinct exact leading coefficients and disjoint actual pairs,
// two exact score values within one genuine globally isolated native class.
const rootTuples=[[2n,16n],[6n,48n],[9n,15n],[27n,45n]];
const D=247n,s=152n, ss=rootTuples.map(([x,y])=>x**3n+y**3n);
assert.equal(new Set(rootTuples.flat()).size,8);
assert(ss.every(v=>v%D===s));
assert.equal(new Set(rootTuples.map(([x,y])=>x**3n%D)).size,4);
assert.equal(new Set(rootTuples.map(([x,y])=>y**3n%D)).size,4);
assert.deepEqual(ss,[4104n,110808n,4104n,110808n]);
assert.equal(1n**3n+8n**3n,19n*3n**3n);
assert.equal(3n**3n+5n**3n,19n*2n**3n);
assert(cubic&&quartic&&split&&classOblique);
console.log({cubic,quartic,split,classOblique, actualNative:[Number(D),Number(s)], leadingValues:[513,152]});
