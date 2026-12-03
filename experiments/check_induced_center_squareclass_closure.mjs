// Reproduce with Node: node experiments/check_induced_center_squareclass_closure.mjs
import assert from "node:assert/strict";

const t = 4048n, f = x => BigInt(x) ** 3n - 3n * BigInt(x);
const X = [10, 14, 18], Y = [9, 17, 47];
const W = [[0, 0, 22, 19, 1], [0, 2, 54, 37, -1],
           [1, 1, 46, 45, 1], [1, 0, 13, 5, -1],
           [2, 2, 49, 25, 1], [2, 1, 15, 6, -1]];
const holes = [[0, 1, 7940n], [1, 2, 105028n], [2, 0, -1028n]];
const mark = (i, j) => t - f(X[i]) + f(Y[j]);
const marks = [...W, ...holes].map(([i,j]) => mark(i,j));
const abs = x => x < 0n ? -x : x;
assert.equal(new Set([...X, ...Y, ...W.flatMap(x => x.slice(2,4))]).size, 18);
assert(marks.every(d => d !== 0n && abs(d) < f(201)-f(200)));
const R = new Map(marks.map(d => [d, []]));
for (let u=4;u<=200;u++) for (let v=4;v<=200;v++) {
    const d=f(u)-f(v);
    if (R.has(d)) R.get(d).push([u,v]);
}
for (const [i,j,d] of holes) {
    assert.equal(mark(i,j), d);
    assert.deepEqual(R.get(d), []);
}
const centers = [];
let num=1n, den=1n;
for (const [i,j,u,v,sign] of W) {
    assert.deepEqual(R.get(mark(i,j)),[[u,v]]);
    const C=f(X[i])+f(u), D=f(Y[j])+f(v);
    assert(C>0n && D>0n);
    assert.equal(C-D,t);
    centers.push(C);
    num *= sign===1 ? C : D;
    den *= sign===1 ? D : C;
}
assert.equal(new Set(centers).size,6);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const g=gcd(num,den);
assert.equal(num/g,5761875875n);
assert.equal(den/g,38400803352n);
const isSquare=x=>{
    if (x<0n) return false;
    let a=0n,b=x+1n;
    while (b-a>1n) {
        const c=(a+b)/2n;
        if (c*c>x) b=c; else a=c;
    }
    return a*a===x;
};
assert(!isSquare(num/g));

for (let h=-8n;h<=8n;h++) {
    if (!h) continue;
    for (let a=(h>0n?h:0n)+1n;a<37n;a++) for(let b=a+1n;b<=37n;b++) {
        for (const sign of [1,-1]) {
            // lam=L/K, and integer Mobius coefficients obtained directly
            // by multiplication through K.
            const [L,K] = sign===1 ? [a*b,(a-h)*(b-h)] : [a*(b-h),b*(a-h)];
            const [A,B,C,D] = sign===1 ?
                [h*L,-h*h*L,L-K,-L*h] : [h*K,0n,K-L,L*h];
            assert(C && C*a+D && A*D-B*C);
            assert.equal(A*a+B,b*(C*a+D));
            assert.equal((C*B-A*D)%(C*a+D),0n);
        }
    }
}
const independent = J => {
    for (let s=1;s<64;s++) {
        let a=1n;
        for (const [i,C] of centers.entries()) if (s&(1<<i)) {
            a *= (C+2n*J)*(C-t+2n*J);
        }
        if (isSquare(a)) return false;
    }
    return true;
};
let J=1n;
while (J<200n && !independent(J)) J++;
assert(J<200n);
console.log("true private C6: six unique witnesses and three nonzero full holes");
console.log("alternating exact eta:", (num/g).toString()+"/"+(den/g).toString());
console.log("all 63 exact squareclass subsets nontrivial at baseline J =", String(J));
console.log("Möbius lifts: both orientations passed");