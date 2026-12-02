# A08 checkpoint: subgroup and cube-image stress tests do not exceed linear lifted support

**Status: PROVED exact finite audits; affine p-adic depth barrier proved.**

For the A08.17 direction \(v=(289,78,2809,2808)\) and base \(A_0\), replacing the interval parameter set by multiplicative subgroups gives critical-height physical root sets with:

- \(n=548,844,1228\);
- \(p=19181,43889,93329\), respectively;
- every nonzero score row populated;
- exact row sizes between \(5\) and \(28\);
- \(R_p(\pm p^3C_0)=n\);
- every other exact carry has support at most \(4\).

At \(p=19181,n=548\), all common-level active rows have four-distinct witnesses, all local first-prime generic quantities are nonzero, and the A02 lifted-target split is \(372,92,84\) across \(m=0,1,-1\). The exact normalized energy is
\[
\sum_{t\ne0}W_p(t)^2
=7.975950980858261\cdot10^{-7}
=0.23952099833556592\,n^{-2}.
\]

The opposite parameter extreme, where \(r^3\bmod p\) is an interval, gives \(n=392\), row sizes \(4\)--\(161\), and maximum support \(390\); all other carries have support at most \(8\). Thus additive structure in the cube image creates larger rows but still no superlinear active support.

The square-product affine polar cone has two rational planes, spanned by \((A_0,v)\) and \((B_1,v)\), on which
\[
F(sA_0+rv)=s^3C_0,\qquad F(sB_1+rv)=s^3C_1.
\]
For every prime \(p\nmid C_0C_1\), all nonzero levels in this affine architecture have \(p\)-adic valuation divisible by \(3\). Hence this entire affine construction is trapped at depth \(3\) and cannot probe A07's only potentially dangerous depth-one/small-gcd branch.

**Updated frontier:** stop changing the parameter set inside this affine plane. A08 must now search for a non-affine critical-height family with \(v_p(t)=1\), or derive a lifted quotient-carry upper in that branch.

Proof/regressions:
- notes/a08-multiplicative-subgroup-lifted-carry.md
- experiments/a08_multiplicative_subgroup_lifted_carry.py
- experiments/a08_inverse_cube_interval_lifted_carry.py
