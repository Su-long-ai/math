# Integrator checkpoint — the matching-cover p^{-1} reaches the physical-pair critical line, but not yet a contradiction

**Status: PROVED normalization/exponent ledger after C04/C08 cross-boundary closure. Scalar eighth remains OPEN.**

C04 and C08 now prove on the actual retained two-port carrier
\[
S_{\rm half}\ll M^{o(1)}K_tP,
\qquad
\mathcal E_{\rm C08}\ll M^{o(1)}K_tP^3.
\tag{1}
\]
On the edge-uniform branch
\[
K_t/P\le p^{-1+o(1)}=n^{-2+o(1)},
\]
so
\[
\boxed{
\mathcal E_{\rm C08}\ll M^{o(1)}p^{-1}P^4.
}
\tag{2}
\]

This is a genuine structural \(p^{-1}\), not a second Fourier normalization. It closes the boundary-forgetting/coherence loss.

However it does **not by itself** contradict the exact scalar lower.

## 1. Compare with the sharp dyadic ledger

On one dyadic row block \(N_g\asymp G\), \(N_h\asymp H\), C02 previously obtained, before the new \(p^{-1}\),
\[
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
n^2
\left(\frac{A_GA_H}{GH}\right)^4.
\tag{3}
\]
The exact hard-block lower is
\[
\mathcal E_{H,\nu}^{G,H}
\gg
M^{-o(1)}
\frac{S_{G,H}^8}{n^{16}},
\tag{4}
\]
where
\[
S_{G,H}=\rho A_GA_H.
\]

The matching-cover theorem supplies exactly one genuine factor
\[
p^{-1}=n^{-2+o(1)}
\]
to the same-frequency aggregation. Thus the corrected upper has critical shape
\[
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
\left(\frac{A_GA_H}{GH}\right)^4.
\tag{5}
\]

Comparing (4) and (5):
\[
\frac{S^8}{n^{16}}
\ll
\left(\frac{S}{\rho GH}\right)^4.
\]
Taking fourth roots gives
\[
\boxed{
\rho\,S_{G,H}\,GH
\ll
n^{4+o(1)}.
}
\tag{6}
\]

But \(S_{G,H}GH\) is, up to dyadic constants, the number of retained ordered physical record pairs in the block, and \(n^4\) is the absolute physical pair scale.

Therefore (6) is exactly the **critical line**. No contradiction follows from cardinality alone.

## 2. What is genuinely closed

The former factor-\(p\) analytic gap was real and is now removed:
- center synthesis: paid;
- boundary forgetting: paid;
- half-label same-frequency collision: paid by covariance-edge matching cover;
- no code/boundary direct sum or extra projector is used.

Thus the edge-uniform residual is no longer an operator-placement defect.

## 3. What remains

A scalar power counterexample surviving (6) must be a near-extremizer for the physical pair-count inequality. To close the edge-uniform branch one needs one of:

1. a strict power saving below \(n^4\) for the **live clean endpoint-disjoint, exact-level, cross-code** physical pair family;
2. a stability theorem showing near-\(n^4\) pair count forces a forbidden repeated-root/row/phase structure;
3. a structural transfer from near-critical pair saturation to C08's theta/supergraph return machinery, where the return colour has diagonal moments.

The complementary edge-concentrated branch remains separate and lives in the real small-row phase/lift regime.

## 4. Route decision

Do **not** describe C04/C08 matching cover as a full scalar closure.

Correct statement:
\[
\boxed{
\text{edge-uniform cross-boundary spectral loss is closed;}
\quad
\text{the surviving exponent problem is critical-line saturation.}
}
\]

The next useful theorem must be strict at the physical-pair scale; another \(O(1)\) or \(M^{o(1)}\) local fibre statement cannot provide that strictness.
