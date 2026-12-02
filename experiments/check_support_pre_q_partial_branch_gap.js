(() => {
"use strict";
function requireCheck(ok, detail) {
    if (!ok) throw new Error(detail);
}
// Sparse exact bivariate polynomials with BigInt coefficients. x,y
// are (v,r), then (alpha,L); plain JS for reproducible no-library tests.
class P {
    constructor(entries = []) { this.m = new Map(entries.filter(([,c]) => c !== 0n)); }
    static term(i,j,c) { return new P([[i + "," + j,BigInt(c)]]); }
    add(p) {
        if (!(p instanceof P)) p = P.term(0,0,p);
        const m = new Map(this.m);
        for (const [k,c] of p.m) m.set(k,(m.get(k)||0n)+c);
        return new P([...m]);
    }
    mul(p) {
        if (!(p instanceof P)) p = P.term(0,0,p);
        const m = new Map();
        for (const [k,c] of this.m) for (const [l,d] of p.m) {
            const [i,j]=k.split(",").map(Number);
            const [a,b]=l.split(",").map(Number);
            const key=(i+a)+","+(j+b);
            m.set(key,(m.get(key)||0n)+c*d);
        }
        return new P([...m]);
    }
    sub(p) { return this.add((p instanceof P) ? p.mul(-1n) : -BigInt(p)); }
    pow(n) { let p=P.term(0,0,1n); for (let i=0;i<n;i++) p=p.mul(this); return p; }
    div(k) {
        const q=BigInt(k);
        requireCheck([...this.m.values()].every(a=>a%q===0n),"nonexact integer division");
        return new P([...this.m].map(([ij,c])=>[ij,c/q]));
    }
    coeffX(d) {
        return new P([...this.m].filter(([ij])=>ij.split(",")[0]===String(d))
            .map(([ij,c])=>["0,"+ij.split(",")[1],c]));
    }
    equal(p) { return this.sub(p).m.size===0; }
}
const x=P.term(1,0,1n), y=P.term(0,1,1n), one=P.term(0,0,1n);
const t=one.sub(y).pow(2).mul(y.mul(2).add(1));
const B=one.sub(y.pow(2)).mul(3);
const C=t.mul(x.pow(2)).sub(B.mul(x).mul(2).div(3));
const D=B.mul(x.pow(2)).sub(t.mul(x.pow(3)).mul(2));
const Delta=D.sub(1).pow(2).mul(16)
    .add(C.add(1).mul(D.mul(4).sub(C.pow(2).mul(3)).sub(1)).mul(24));
const scaled=Delta.div(-8), w=one.sub(y);
let qq = P.term(0,0,0);
for(let j=0;j<=4;j++) {
    let coeff=P.term(0,0,0);
    for(let i=0;i<=j;i++) coeff=coeff.add(scaled.coeffX(j-i).mul(w.pow(i)).mul(i+1));
    qq=qq.add(coeff.mul(x.pow(j)));
}
const aa=y.sub(1).mul(y.mul(3).add(2));
const twoBB=y.sub(1).mul(y.pow(3).mul(27).add(y.pow(2).mul(27)).sub(y.mul(4)).sub(2));
requireCheck(scaled.equal(w.mul(x).sub(1).pow(2).mul(qq)),"virtual quartic factor");
requireCheck(qq.coeffX(0).equal(one) && qq.coeffX(1).equal(aa.mul(2)),"virtual first coefficients");
requireCheck(qq.coeffX(2).sub(aa.pow(2)).equal(twoBB),"virtual forced square coefficient");
requireCheck(qq.coeffX(3).sub(aa.mul(twoBB)).equal(y.pow(3).mul(y.sub(1).pow(3)).mul(-9)),"virtual cubic mismatch");

function pdisc(a,b,c,d) {
    return b.pow(2).mul(c.pow(2)).sub(a.mul(c.pow(3)).mul(4))
        .sub(b.pow(3).mul(d).mul(4)).sub(a.pow(2).mul(d.pow(2)).mul(27))
        .add(a.mul(b).mul(c).mul(d).mul(18));
}
const A1=x.mul(y).mul(2).add(x.pow(2)).sub(1);
const A2=x.mul(y.pow(2)).mul(3).add(x.pow(2).mul(y).mul(3)).add(x.pow(3)).sub(1);
const pure=pdisc(A2,A1.mul(3),x.sub(1).mul(3),one.mul(-1));
const factors=x.pow(2).mul(x.add(y).sub(1).pow(2))
    .mul(y.sub(1).pow(2).mul(9).add(x.mul(y.sub(1)).mul(4)).add(x.pow(2).mul(4))).mul(-27);
requireCheck(pure.equal(factors),"pure exceptional line factorization");

function mod(z,q){return ((z%q)+q)%q;}
function inv(z,q) {
    for(let j=1;j<q;j++) if(mod(j*z,q)===1) return j;
    throw new Error("nonunit");
}
function key(a,b){return a+","+b;}
function gamma(z,k,t,q) {
    const B=mod(3*z*z+k,q), ans=new Set();
    if(z===0) {
        if(mod(k,q)!==0) for(let c=0;c<q;c++) ans.add(key(c,mod(-4*k*k*k*inv(27*t*t,q),q)));
    } else for(let v=0;v<q;v++)
        ans.add(key(mod((t*v*v-2*B*v*inv(3,q))*inv(z,q),q), mod(B*v*v-2*t*v*v*v,q)));
    return ans;
}
function eqSet(a,b){return a.size===b.size&&[...a].every(x=>b.has(x));}
function shape(a,L,q){
    return [mod((2*a*L+a*a-1)*inv((a-1)**2,q),q),
        mod((3*a*L*L+3*a*a*L+a*a*a-1)*inv((a-1)**3,q),q)];
}
function bdisc(z,c,d,k,t,q) {
    const a=mod(d,q), b=mod(3*c*z,q), l=mod(3*z*z+k,q), r=mod(-t,q);
    return mod(b*b*l*l-4*a*l*l*l-4*b*b*b*r-27*a*a*r*r+18*a*b*l*r,q);
}
let q=101;
const W=79,Y=25,A=52,B0=87,k=1;
const f=u=>u*u*u+k*u, t0=f(A)-f(B0)-f(Y)+f(W);
requireCheck(t0===-40462,"genuine signed level");
const a0=mod((A-B0)*inv(Y-W,q),q), L0=mod((B0-W)*inv(Y-W,q),q);
const [c0,d0]=shape(a0,L0,q);
const names=Array.from({length:q},(_,z)=>z).filter(z=>bdisc(z,c0,d0,k,t0,q)===0);
requireCheck(names.join() === "49,64","genuine named rational branch values mod 101");
const [B49,B64]=names.map(z=>gamma(z,k,t0,q));
let first=0,both=0,oneRatio=0;
for(let a=2;a<q;a++) for(let L=0;L<q;L++) {
    if(new Set([0,1,L,mod(L+a,q)]).size!==4) continue;
    const [c,d]=shape(a,L,q);
    if(d===0||mod(3*c*c-4*d,q)===0||!B49.has(key(c,d))) continue;
    first++;
    if(B64.has(key(c,d))) both++;
    if(a===a0) oneRatio++;
}
requireCheck(first===94 && both===2 && oneRatio>=1 && oneRatio<=6,"actual one/two branch and ratio capacities");
q=103;
const omega=Array.from({length:q-2},(_,j)=>j+2).find(j=>mod(j*j*j,q)===1);
const z=5,zp=mod(5*omega,q);
requireCheck(eqSet(gamma(z,0,1,q),gamma(zp,0,1,q)),"pure orbit");
requireCheck(!eqSet(gamma(z,1,1,q),gamma(zp,1,1,q)),"nonpure orbit breaks");
// No external dependencies, and usable both with Node and tools.
const result = { virtual_quartic:"exact", pure_factorization:"exact",
    genuine_mod_101:{first,two_branches:both,one_branch_and_true_ratio:oneRatio},
    cube_orbit:"checked" };
if (typeof console!=="undefined") console.log(result);
return result;
})()
