# B10 checkpoint 02 — affine-center compatibility and the zero-mode obstruction

**Date:** 2026-12-02 (UTC+8)  
**Branch:** \`research/aux-b10-compatibility-audit\`  
**Status:** exact interfaces reconciled; the global \(\beta=0\) transfer remains OPEN. No scalar-eighth closure is claimed.

## 1. Source pins

- A02 natural coordinates: \`notes/a02-natural-record-coordinates.md\`, blob \`ec91e0fb6ff0df5940d742a0fddc55e7a9f132cf\`.
- A02 fixed-outer eight-fibre theorem: \`notes/a02-fixed-outer-eight-fibre-switching-code.md\`, blob \`0e5e1df08a149c0219fa6aea6a7f4ead46e4dc8e\`.
- A02 hybrid exact-shift energy: \`notes/a02-hybrid-exact-shift-modular-energy.md\`, blob \`3a5ea24dc2240856891cdcf8435026679477eb75\`.
- A05 \(\Delta\Tau\)-Jacobi operator: \`notes/a05-deltatau-jacobi-operator.md\`, blob \`e0e64532f985d90335db83f9cfe66fcbe09ec276\`.
- A05 affine-center fibre: \`notes/a05-affine-center-degree-six-fibre.md\`, blob \`062b146e9bc5f8bc8258e64a638d7c52c65a4fa5\`.
- A05 center discriminant / reducible classification: blobs \`00c5a835525e818bf0c916ba3f2b979dfb34477a\` and \`b705ea5d9b4f8bfb32d78e96a228ed6b2c166d41\`.
- A05 square-neutral mode payment: blob \`7d180c9bba93ec715d452f664282cb7e420c7936\`.
- A08 critical affine source: A08 branch note blob \`e1af866c34f62a61d1d8f0ab2079d6847c467f06\`.

## 2. Exact same-record coordinate dictionary

For two records on the same exact scalar level, write A02's natural differences
\[
u=\Delta\Sigma,\quad v=\Delta h,\quad z=\Delta\Tau,\quad
y=\Delta q,\quad \omega=\Delta\Omega.
\]
Its row/column increments are
\[
a_0=(u+v)/2,\quad b_0=(v-u)/2,\quad
c_0=(z+y)/2,\quad d_0=(y-z)/2.
\]

The A05 Jacobi coordinates are exactly
\[
\Delta\mathcal A=3c_0,\qquad
\Delta\mathcal B=-3d_0.
\]
Hence
\[
\Delta\mathcal A+\Delta\mathcal B=3z,\qquad
-\Delta\mathcal A\Delta\mathcal B
=9c_0d_0=\frac94(y^2-z^2)=W_\square.
\]
A05's fixed Jacobi line \(s=3z\) and A02's secondary code \(W_\square\) are therefore the sum and product of the same two actual modular increments. Fixing \((z,W_\square)\) leaves at most two ordered pairs \((\Delta\mathcal A,\Delta\mathcal B)\), and the character product is constant on that fibre:
\[
\chi(\Delta\mathcal A)\chi(\Delta\mathcal B)=\chi(-W_\square).
\]
The Weil/Jacobi cancellation is across different \(W_\square\)-fibres on the fixed-sum line, not inside one product fibre.

The A05 affine center is also the A02 mixed-resultant coordinate:
\[
\Theta_{\mathbf Q}
=\frac{\omega}{2}+\frac{3(y^2-z^2)}{8u}
=\frac{\omega}{2}+\frac{W_\square}{6u}.
\]
A02's exact mixed-resultant identity becomes
\[
96\Delta_\square R
=(v^2-u^2)(24h^2+24hv+u^2+7v^2)
+32u\Theta_{\mathbf Q}.
\]
Thus \(\Theta_{\mathbf Q}\) is not independent once the source, \(u,v\), and achieved mixed resultant are fixed.

On A02's generic fixed-outer branch \(a_0b_0c_0\ne0\), fixing the two actual outer pairs and then \(b_0,\Delta_\square R,W_\square\) leaves at most eight inner transitions. This is compatible with, and sharper than, treating A05's 24-fibre center bound as an independent selector. It still does not bound the number of distinct center/shift buckets.

## 3. A08 physical phase-coherence obstruction

For
\[
X_r=pA_0+rv,\qquad v=(289,78,2809,2808),
\]
put
\[
S_v=\sum_i v_i^2=15864950,\qquad
Q_v=v_1^2-v_2^2-v_3^2+v_4^2=71820.
\]
For \(d=r_1-r_0\), \(R=r_1+r_0\), direct polarization gives
\[
\Delta\Tau=d(2pS_{A_0,v}+S_vR),\qquad
\Delta q=d(2pQ_{A_0,v}+Q_vR).
\]
Therefore
\[
\boxed{
W_\square\equiv C_*d^2R^2\pmod p,\qquad
C_*=\frac94(Q_v^2-S_v^2)=-566305830877725,
}
\]
and
\[
\Delta\Tau\equiv S_vdR\pmod p.
\]
Outside a finite bad-prime set and for \(1\le r_0<r_1\le\sqrt p\), both labels are nonzero, and
\[
\chi_2(W_\square)=\chi_2(C_*)
\]
for every parameter pair. At \(p=10007\) this common value is \(-1\); at \(p=100019\) it is \(+1\).

The exact regression checks all 4,950 pairs among \(r=1,\ldots,100\) at \(p=10007\). On the 15-record subfamily with common \((p,t,T)\), common lifted shift, injective root scores, and 60 distinct physical roots:
- all 105 unordered pair transitions have distinct \(\Delta C\bmod p\) and nonzero \(\Delta\Tau\bmod p\);
- all have the same \(\chi_2(W_\square)=-1\);
- the record-level cofactor ratio \(\Omega_{\rm cofactor}/g\) is also constant, equal to \(3436\bmod p\);
- the 105 exact mixed-resultant values \(\Delta_\square R\) are distinct (104 residues modulo \(p\)).

Thus both obvious quadratic-character phases are aligned on a genuine physical critical-height, common-\(T\), common-lift, linearly large family, while the mixed-resultant/affine-center coordinate still varies. The family remains linear in the number of records and is a matching, not a superlinear cycle-rich maximal-band witness.

## 4. Why the local bounds still do not imply \(\beta=0\)

A code-level stress test (not a physical cubic-root counterexample) uses \(n=100\), \(m=n^2=10000\), \(p=10007\), and \(2m\) records of weight \(1/(2m)\). For each exact shift \(1\le\tau<m\), connect \(i\) to \(i+\tau\) when both lie in \(\{0,\ldots,m-1\}\), with potentials
\[
C_i=\Sigma_i=i,\quad \mathcal A_i=i,\quad
\mathcal B_i=2i,\quad \Omega_i=0.
\]
Then each edge has
\[
\Delta C=\Delta\Sigma=\Delta\Tau=\tau,\quad
W_\square=-2\tau^2,\quad
\Theta_{\mathbf Q}=-\tau/3.
\]
Every source has degree one at each fixed exact shift, each fixed source/\((u,z,\Theta_{\mathbf Q})\) fibre has size one, and \(\chi_2(W_\square)\) is constant.

The hybrid coefficients are
\[
\nu(\tau,W_\square)=\frac{m-\tau}{4m^2}.
\]
They satisfy
\[
\sum_{\tau,W_\square}|\nu|^2
=\frac{66656667}{32000000000000}<n^{-2},
\]
but
\[
\sum_{\tau,W_\square}\nu
=\frac{9999}{80000}>\frac19.
\]
Thus the exact-shift degree, atom cap, hybrid \(L^2\), center-fibre, and fixed-shift square-root bounds do not formally control the physical zero auxiliary frequency. The model is not asserted to satisfy the exact cubic moment variety; a closing proof must use that missing polynomial/root provenance or the superlinear cycle structure.

## 5. Regression status and live successor

The standard-library script \`auxiliary/B10/compatibility_checks.py\` now contains:
- the corrected A05 minus-sign determinant regression;
- A08 common-\(T\), common-lift, root-disjoint matching checks;
- B02's \(\alpha=211\), 15 distinct \((J,Q)\) calibration;
- 105 exact A02/A05 mixed-resultant / affine-center identity checks;
- 4,950 A08 quadratic-phase checks;
- the abstract \(\beta=0\) stress test;
- the six-way taxicab raw-cycle / companion-repeat obstruction.

The algebraic subtests were independently executed during this pass. They are finite regressions, not an asymptotic proof.

**Next:** B04 must test one actual A05 rainbow cycle with all endpoints and companions retained, using a non-cocyclic phase such as integer \(\Omega\) or mixed resultant. B02 must bound aggregate \((J,Q)\)-support on those same cycle edges. A08's constant-\(\chi_2(W_\square)\) family is the mandatory negative control. No scalar-eighth closure or signed cancellation theorem is claimed.
