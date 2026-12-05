# Complete additive and mixed sums on the genuine three-raw-root phase curves

This is a finite-field corollary of the [actual ordered raw inverse monodromy](support-raw-phase-ternary-monodromy.md), on its same fixed five-prefix and same literal exact field phase. The sum is on the completed curve. It is not a bound for an arbitrary physical subset of that curve or a scalar-to-signed transfer.

Keep the conditions and the \(O_r(1)\) exceptional exact phases of that note. Also discard the at most six values for which a finite score limit \(d/e\) at a coefficient-infinity point is one of the fixed shifted critical values of an inverse cubic. A given such limiting ratio is one point of the line at infinity and hence determines at most one value of the raw phase. In the pure case the same deletion for the fixed score shifts was already made. These extra exact-phase deletions still cost \(O_r(Ln^5)\) in the physical calibration.

Write \(\widetilde C\) for the normalization of the true projective three-raw-root completion curve, and its signed raw coordinate functions as \(X_1,X_2,X_3\). For **every** nonzero \(\lambda\in\mathbb F_q^3\), the function \(\lambda_1X_1+\lambda_2X_2+\lambda_3X_3\) has a pole of order one at some geometric place of \(\widetilde C\).

To verify it choose an index \(i\) with \(\lambda_i\ne0\), and an ordered score-infinity branch of type \((i,j)\): the \(i,j\) scores have simple poles with opposite nonzero leading coefficients, and the remaining score is finite. All three pair types exist by the geometric \(S_3\) cover. With local score parameter \(\tau\), the two true raw cubics each split over the tame extension with \(\varpi^3=\tau\); after multiplication by \(\varpi\), the three possible leading roots are the ordinary three cube roots of the corresponding nonzero score-leading coefficient. Their ratios therefore range over the three cube roots of \(-1\), and the third raw inverse is unramified at its finite value by the extra deletion. These possibilities are genuine places of the same irreducible raw curve: over the completed local field the generic degree-27 tensor of the three actual monic cubic inverses is exactly the product of the local choices modulo common inertia \(\varpi\mapsto\omega\varpi\), which does not change the ratio. The independent generic cubic inverses of the companion note ensure no component was silently discarded. At most one of the three ratios causes \(\lambda_iX_i+\lambda_jX_j\)'s leading coefficient to cancel. The selected place consequently gives a simple pole in the normalization.

Let \(B(X)\) be any bounded-degree rational decoration, nonzero as a function on this actual curve, and \(\chi\) any multiplicative character. Use the zero extension or equivalently sum on the open whose \(B\)-values are units. For nonzero \(\lambda\), Weil's curve bound now gives
\[
 \left|
 \sum_{X\ \mathrm{on\ the\ complete\ unit\ raw\ curve}}
 \chi(B(X))\,e_q(\lambda\cdot X)
 \right|\ \ll_{r,\deg B}\sqrt q .
\]
One simple pole is enough to exclude an additive Artin--Schreier coboundary. At that place the additive wild ramification cannot be cancelled by tame multiplicative ramification. The remaining conductor and geometric genus are bounded by the fixed complete-intersection degree. Passing from normalization points to the nonsingular affine points changes the bound only by \(O_{r,\deg B}(1)\), and the finitely many nonunit and singular points removed in the companion notes are handled separately by bounded degree. Without either nontrivial twist the completed curve has \(q+O_r(\sqrt q)\) points by geometric integrality. Consequently these bounds establish genuine completed ordinary-first-moment Fourier mixing, but also exhibit the square-root/error-versus-arbitrary-mask gap at the present positive scale.

### A digit formulation of the remaining arithmetic issue

For a genuine signed-isolated input each modulus-\(q\) raw residue \(u\) appearing in a given slot has one actual lift \(X=u+q h(u)\) in the original height box. Use a fixed ordinary integer representative \(u\) (with the physical sign included consistently). At critical height \(M\asymp n^2\) with \(q\asymp n^{1+\mu}\), the function \(h\) has size \(O(M/q)\). The unexposed three raw roots of any actual prefix lie on the above genuine raw curve, and their **exact** signed cubic level \(S_0\), not just a congruence, imposes the next-digit condition
\[
 \sum_{i=1}^3 f'(u_i) h(u_i)
       \equiv \frac{S_0-\sum_i f(u_i)}q\pmod q.
\]
The right side is the true integer carry, well-defined on that residue cubic. It depends on all three chosen integer representatives, and the left uses the very same physical input height functions across all actual prefixes. The completed linear Fourier bound does not control this arbitrary height-function cut. A uniform estimate for this actual common lift restriction on the supplied many true curves would be a different, genuinely arithmetic step back to the scalar problem; it has not been proved here.

[Finite normalization check](../experiments/check_support_actual_raw_linear_weil.js): at the actual two calibrated fixtures modulo 197, the complete affine unit raw curves have 174 and 111 points respectively; the script checks every nonzero multiple of four different raw linear directions with and without one fixed quadratic decoration. This is a normalization regression, not a proof of Weil's bound or of a physical masked estimate.
