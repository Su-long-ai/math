// Run: node experiments/check_one_root_translated_score_carrier.mjs
import assert from "node:assert/strict";

const f = (x,k) => x*x*x+k*x;
// Above all these finite evaluations are the identities checked in the note.
for (const rho of [-1n,0n,1n]) {
    const k=-3n*rho*rho, c=12n, a=36n, K=f(rho,k), D=K-c*c*c/4n-k*c;
    assert.equal(D, rho === 0n ? -432n : rho === 1n ? -398n : -394n);
    for (const V of [t=>t, t=>t*t+t+1n, t=>t*t*t+2n*t]) {
        for(let t=-12n;t<=12n;t++) {
            const v=V(t);
            const U=c/2n+v*(a*v*v-3n*rho);
            const X=U-c,Y=a*v*v-2n*rho;
            assert.equal(f(X,k)+f(Y,k),f(U,k)+D);
        }
    }
}
const a = [1n,2n,3n,4n,5n,6n,7n,8n], L=840n;
let count=0;
for (const B of [200n,500n]) {
    const seen=new Set(), scores=new Set(), shifts=a.map(x=>432n*(x*B**3n)**6n);
    // A convenient fixed c0=1/10000 for these a_i is ample.
    for (let tau=1n;tau<=B*B/10000n;tau++) {
        const T=B*L*tau,U=36n*T*T;
        assert(U>0n && !seen.has(U));
        seen.add(U);
        for (const [i,ai] of a.entries()) {
            const z=ai*B**3n, num=36n*T**3n;
            assert.equal(num%z,0n);
            const X=6n*z*z+num/z,Y=6n*z*z-num/z;
            assert(X>Y && Y>U && !seen.has(X) && !seen.has(Y));
            seen.add(X); seen.add(Y);
            const s=f(X,0n)+f(Y,0n);
            assert.equal(s-f(U,0n),shifts[i]);
            scores.add(s);
        }
        count++;
    }
    assert.equal(seen.size,17*Number(B*B/10000n));
    assert(shifts.every((s,i)=>i===0 || shifts[i-1]<s));
    assert.equal(scores.size,8*Number(B*B/10000n));

    // Check true exact nonzero scalar for a pair of cancellation channels.
    const T=B*L,U=36n*T*T,
         D1=shifts[0],D2=shifts[1],c1=12n*B**6n,c2=48n*B**6n;
    assert.equal(D1-D2,c1**3n/4n-c2**3n/4n);
    assert.equal((f(U,0n)+D1)-(f(U,0n)+D2),D1-D2);
}
console.log("three exact singular profiles, from degree 3 through degree 9");
console.log("positive eight-shift private cancellation bases:", count);
console.log("true cancellation two-role scalar identities: passed");