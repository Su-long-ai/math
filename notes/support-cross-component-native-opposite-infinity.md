# Opposite native infinity pole between two different actual curve components

This strengthens the [low-degree same-component receiver](https://github.com/Su-long-ai/math/blob/670241dfa9dd5395d681ba5ae78e8d0381080bad/notes/support-native-low-degree-opposite-infinity-receiver.md). On the same old \(p\mid t,C,a\), the source and target need not lie on the same reduced geometric component. The chosen horizontal orientation can depend on the **ordered pair of components**. This is an operator upper for a literal phase with a fixed nonzero additive frequency, **not** a positive supplier or a way to change the phase after measuring a lower.

Let \(X_s,X_t\) be genuine bounded-degree reduced geometrically integral curves in the product \(E_a\times E_{a-C}\) of the two smooth old chord cubics, with both chord projections dominant for both curves. Assume that the source has affine span at least three. If its affine span were two, each linear projection of the plane would have rank two since the corresponding image contains a nonlinear elliptic cubic; hence each would be a linear isomorphism of planes taking \(X_s\) birationally onto the old chord curve. This is excluded by the explicit nonpure native \(j\)-gate in the cited note. For pure cubes the corresponding arithmetic Stein-field exclusion and good reduction are still required. No condition is imposed on the affine span of the target.

Write \(H'\) for the actual alternate additive phase, and use the second orientation obtained by replacing each actual lower chord \((U,V)\) by \((-V,-U)\) on both shores. It preserves the old score, lower gap, true row roster, and source–target equality modulo the already named \(p\). We keep the integer \(\mathcal A=Cks(jk-rs)(j-r)(k-s)\) of the old chart, unchanged by the orientation, together with its ordinary unit flags.

## 1. Cross-component geometry at infinity

At an unequal infinity place of the target, the relative order-two-type polar linear functional is supported on the two coordinates of the smaller chord on the source. It is nonconstant there because the corresponding source projection dominates a nonlinear plane cubic. Thus assume all target infinity places are balanced, and as in the previous note use
\[
 v/u\to\omega,\quad U/u\to\rho,\quad V/U\to\eta,
 \qquad \omega^3=\eta^3=1,\quad \rho\ne0 .
\]
All three values of the upper infinity slope \(\omega\) occur on the target, by dominance of its upper chord map on the projective normalization. The unflipped form is available at \(\rho^3\ne1\) and has the relative polar coefficient vector
\[
 \Lambda(\omega,\eta,\rho)=
 \left(\frac{\rho}{(\rho-1)^2},\
        \frac{\eta\rho}{(\eta\rho-\omega)^2},\
       -\frac1{(\rho-1)^2},\
       -\frac{\omega}{(\eta\rho-\omega)^2}\right).
\]
The flipped form has slopes \((\omega,\eta^{-1},-\eta\rho)\) in the new source coordinates. At least one orientation is available at every place. If \(X_s\) spans four-space, all such forms are nonconstant on it. Otherwise a form can be constant only by matching, up to scalar, its unique normal \(c=(A,B,D,E)\), or \(c^\flat=(A,B,-E,-D)\) after the flip. All available forms have four nonzero entries; if an entry of \(c\) vanishes this cannot happen.

We show that it is impossible for **every** available form to match its source normal. This does not require the target to lie in the source's hyperplane.

* At a place where **both** orientations are available, \(\rho^3\notin\{1,-1\}\). If both match, the first-versus-third ratios give \(\rho=-A/D=-A/(\eta E)\), hence \(\eta=D/E\). The second-versus-fourth ratio of the unflipped form gives \(B/D=-\eta\rho/\omega\), hence \(\omega=A/B\). Also \((A/D)^3=(A/E)^3\notin\{1,-1\}\). With this same normal at any single-orientation pole, matching would require either \((A/D)^3=1\) in the original coordinates or \((A/E)^3=-1\) in the flipped coordinates. Thus no single-orientation pole can match after a both-matching place. If every pole then matched, all must be both-orientation and must have \(\omega=A/B\), impossible.
* Otherwise every pole has just one available orientation, whose \(\rho=-\sigma\) with \(\sigma^3=1\). Work in that orientation. If the form matches the fixed normal, its first-versus-third ratio fixes \(\sigma\). Set \(\tau=\omega/(\eta\sigma)\in\mu_3\). Its second-versus-first ratio simplifies to
\[
 \frac BA=\frac{\varepsilon(\sigma)}{\varepsilon(\tau)\,\omega},
 \qquad
 \varepsilon(z)=(1+z)^2/z=
 \begin{cases}4&z=1,\\1&z\ne1,\ z^3=1.\end{cases}
\]
Cubing this equality distinguishes the two possibilities for \(\varepsilon(\tau)\) in characteristic zero or \(p>63\). For a fixed normal and a fixed orientation, \(\omega\) is therefore uniquely determined at a matching pole. With only two orientations this misses at least one of the three necessary upper slopes.

We obtain a target pole with nonconstant source linear functional in one of the two actual orientations. The relative phase of two source points has order \(2m\) at this pole unless their linear functional values agree. For each source the latter equation cuts \(O_D(1)\) partners, by Bézout on \(X_s\). Good reduction does not require that the selected pole be rational over \(\mathbb F_p\).

## 2. Mixed curve/curve and curve/surface exponents

Assume the additive frequency is fixed nonzero and \(p\) exceeds the bounded pole order. Weil on the geometric \(X_t\) gives \(O_D(\sqrt p)\) for each nonexceptional pair of source points. Bounded-conductor Kummer factors can be kept. There are \(O_D(p)\) source states and only \(O_D(1)\) exceptional partners per source; they give \(O_D(p)\) individual terms. Schur on the row Gram yields the same \(O_D(p^{3/4})\) curve-to-curve norm as on a self block. At the selected target infinity both cross gaps are nonconstant, so row-specific alternate denominator failures delete only \(O_D(1)\) target points on that component. As before, no arbitrary pair mask is freely inserted.

There is also an original-prime rectangular comparison with one curve and the other side diffuse in the complete raw surface. In the [complete-surface H′ Gram](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md), the old off-exception estimate is \(O(p^{3/2})\) and equal two-gap exceptional partners have bounded raw degree. Restrict its source to \(O_D(p)\) genuine states on a curve while keeping the full surface target. Its row Gram norm is now \(O_D(p^{5/2})\), hence its operator norm is \(O_D(p^{5/4})\). Reversing which side is the curve is legal: the bracket defining \(H'\) is symmetric under source–target transposition (numerator and denominator both negate), while the true alternate score difference negates. The old literal integer changes by \(\mathcal A(F,E)/\mathcal A(E,F)=jr/(ks)\), an actual product of unary factors on old units. Thus transposition only changes the additive sign and unary Mellin gauges.

Together with the \(O(p^{7/4})\) surface/surface norm these are the exponents
\[
 \|K_{\alpha,\beta}\|\ll_D p^{(\alpha+\beta)/2-1/4},
 \qquad (\alpha,\beta)\in\{(1,1),(1,2),(2,1),(2,2)\}.
\]
For example, if the actual raw atom caps on one fixed old score slice are bounded by \(L m_s/p^\alpha\), \(L m_t/p^\beta\), with \(m_s,m_t\) the true respective masses and \(L\) a common loss factor, the signed bilinear sum is \(O_D(Lp^{-1/4}m_sm_t)\). Such caps may **not** be inferred from geometric dimension alone. Alternatively caps \(Lm_C/p^{1+\alpha},Lm_C/p^{1+\beta}\) relative to the entire old side give \(O_D(Lm_C p^{-5/4}\sqrt{m_s m_t})\) per slice. Summation over the same actual \(a\)-slices is then by Cauchy, not by imposing uniformity of every slice.

Consequently the cross-curve terms need not be discarded just because two different geometric components are used. But a fixed-phase operator on an unpartitioned union, an arbitrary number of component labels, or a two-sided row-dependent choice of modes does not follow. In particular selecting a favorable orientation pair by pair is not a lower on that literal orientation. This preserves the previously identified excess-sensitive signed-lower gap.
