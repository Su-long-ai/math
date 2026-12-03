# Bounded-height number-field intermediates on an actual low-difference score strip

**Proved.** Let \(\mathscr S\) be an injective set of actual **integer** scores in one original low-difference strip, with \(D=|\mathscr S-\mathscr S|\). Suppose some leaves supply a parameter \(z\) in **one common number field** \(K\) of degree at most \(r\), of absolute multiplicative height at most \(M^{C}\), and one fixed rational score function \(R\in K(z)\) of degree at least two and at most \(d\), with coefficients of absolute height at most \(M^C\) after projective normalization. The actual score is \(R(z)\) (a verified fixed invertible affine normalization is harmless). This sector has at most \(O_{\epsilon,r,d,C}(M^\epsilon\sqrt D)\) genuine scores. If \(R\) has at least two distinct geometric poles, there are only \(O_{\epsilon,r,d,C}(M^\epsilon)\).

The field may vary **between charts or instances**; there is no field-discriminant, class-number, integral-basis or global primitive-pair cost in the bound. The field must be common to the retained leaves of that chart. It cannot vary with the parameter: \(R(z)=z^2\), \(z=\sqrt{s}\in\mathbb Q(\sqrt{s})\) for squarefree scores \(s\le n\), already contradicts the claimed exponent in that different quantifier (linearly many scores, difference set at most \(2n\)). This extends the [rational](support-native-rational-binary-score-carrier.md) and [Eisenstein](support-native-eisenstein-low-difference-score-carrier.md) payments. It does **not** force an intermediate chart to exist on the heavy carrier.

No rational section of the original raw pair is required for the degree-at-least-two conclusion. The real roots may lie on finite positive-genus sheets above the supplied \(z\); the proof reads actual integer scores and their actual parameter values only. The parameter height must be justified when the chart is applied. For example if \(z\) is read by a nonconstant bounded-degree polynomial-height coordinate equation at an actual bounded-height root, its height is automatically polynomial: clear the coefficient denominators, multiply the unknown by the leading coefficient to get a monic integral polynomial, and use the ordinary root/height bound. If the chart is genuinely a rational raw-pair parametrization and \(R\) has degree one, the rational section obstruction below is available; a degree-one *intermediate score parameter* on a nonrational raw sheet is not excluded by that obstruction.

## 1. Two uniform height facts

In bounded degree, polynomial absolute heights imply polynomial upper magnitudes at every embedding, also for nonzero reciprocals. Clearing a bounded number of coefficient denominators can use a rational integer of polynomial size: use norms of their denominator ideals, which annihilate the corresponding finite ideal quotients. Thus all fixed-degree algebraic eliminants below have polynomial height, even when the common base field itself moves under the degree bound.

For a given nonzero polynomial-height \(C_0\in\mathcal O_F\) in **any** bounded-degree number field \(F\), the number of fractional ideals with valuations bounded in absolute value by those of \((C_0)\) is \(M^{o(1)}\). Indeed \(N(C_0)\) is a nonzero rational integer of polynomial size, with at most \([F:\mathbb Q]\) prime ideals above each rational prime, and \(\prod_{p}(2v_p(|N(C_0)|)+1)^{[F:\mathbb Q]}\) is subpower. Each such principal fractional ideal has at most \((\log M)^{O_{[F:\mathbb Q]}(1)}\) generators of polynomial height, uniformly in \(F\): relative to one such generator, all others differ by units with bounded \(O(\log M)\) logarithmic embedding coordinates. Distinct non-torsion unit log vectors have uniform positive separation in bounded degree. For example, units with all log magnitudes at most one have minimal polynomials of bounded degree with uniformly bounded conjugate roots and hence belong to a finite algebraic-number set; take its smallest positive log norm. The kernel consists of roots of unity and has uniformly bounded size. Packing that box proves the assertion, without needing a field regulator bound.

## 2. Multiple poles: use *local* primitive pairs and a ratio of factors

Choose coprime homogeneous forms \(F(a,b),G(a,b)\in\mathcal O_K[a,b]\) of a common degree for \(R\), of polynomial height. Homogeneous Bézout identities give a fixed nonzero polynomial-height \(L\in\mathcal O_K\) and a fixed power \(N\) with \(L a^N,L b^N\in(F,G)\). Obtain these by homogenizing the two ordinary coprime affine resultant identities. There is no common projective root.

After a bounded integral projective shear make the leading coefficient \(c=G(1,0)\ne0\); an exceptional \(\infty\) parameter costs at most one score. In a splitting field \(F'\) of bounded degree over \(\mathbb Q\), write the roots of \(G(T,1)\) with multiplicity as \(\alpha_i\). The numbers \(\beta_i=c\alpha_i\) are algebraic integers of polynomial height by their monic equation. Then
\[
 c^{d_R-1}G(a,b)=\prod_i(ca-\beta_i b)
\]
for \(d_R=\deg R\). Choose two distinct pole roots \(\beta_1,\beta_2\).

We do **not** require a global primitive pair in \(\mathcal O_K^2\). At any finite prime \(\mathfrak p\) of \(F'\), take a local scalar multiple \((a_{\mathfrak p},b_{\mathfrak p})\) of \((z,1)\) with both valuations nonnegative and their minimum zero. The actual \(R(z)\in\mathbb Z\) gives \(v(F)\ge v(G)\) at this pair. Since one of the local coordinates is a unit, the homogeneous identities imply
\[
                       0\le v(G(a_{\mathfrak p},b_{\mathfrak p}))\le v(L).
\]
All the linear factor values at this local pair are integral. Their product identity bounds each factor valuation between 0 and \(v(c^{d_R-1}L)\). Therefore the single global element
\[
       \rho(z)=\frac{cz-\beta_1}{cz-\beta_2}\in F'^{\times}
\]
has fractional ideal valuations bounded in absolute value by those of \((c^{d_R-1}L)\): the chosen common local scalar cancels from the ratio. Its absolute height is polynomial. Section 1 bounds possible \(\rho(z)\) by \(M^\epsilon\). Since the two roots are distinct, this Möbius ratio recovers \(z\) uniquely. This proves the multipole bound even for repeated poles, and never enumerates ideal classes or invokes an unbounded-height Thue theorem.

## 3. One pole: a single integral parameter scaling, not a denominator-class loss

A unique geometric pole is K-rational, since all conjugates fix it; its height is polynomial by the denominator equation. Move it to infinity by a polynomial-height Möbius map. In the new parameter \(u\), \(R\) is a polynomial \(R_0(u)\) of degree \(d_R\ge2\). Choose a fixed polynomial-height integer \(m\ne0\) so \(P_0=mR_0\in\mathcal O_K[u]\), with leading coefficient \(c\ne0\). For a true integer score \(S\), the element \(x=cu\) is integral because
\[
               P(x):=c^{d_R-1}P_0(x/c)=c^{d_R-1}m S
\]
is a monic integral equation for \(x\). This uses one common scale; the original parameter denominators do not have to be enumerated.

For each nonzero exact score difference \(N\), a true pair satisfies
\[
       P(x)-P(x')=c^{d_R-1}m N.
\]
Thus the nonzero integral element \(x-x'\) divides a fixed polynomial-height nonzero right-hand side. Section 1 gives \(M^\epsilon\) choices; for each the finite-difference polynomial in the other parameter has degree exactly \(d_R-1\) in characteristic zero. Choose one actual point for each distinct original score, and count ordered pairs across the actual difference set. This gives the asserted \(M^\epsilon\sqrt D\), using first a smaller \(\epsilon\) to absorb harmless constants and exponents.

## 4. The optional raw-chart degree-one check

If \(X(z),Y(z)\in K(z)\) are rational functions that really generate the physical pair, a degree-one \(R\) lets us reparametrize them by the true rational \(S\). At every actual \(S\) both coordinates are rational integers. If for some embedding of constants one conjugate function differs, its nonzero difference has only boundedly many such \(S\)'s. Otherwise both functions descend to \(\mathbb Q(S)\), and the [actual cubic binary-score degree-one obstruction](support-native-rational-binary-score-carrier.md#1-a-cubic-two-root-score-has-no-nonconstant-degree-one-rational-parametrization) applies. On a positive-genus raw sheet this descent argument is neither needed for degree at least two nor granted if only the base score coordinate is supplied.

[Exact bounded-degree controls](../experiments/verify_support_number_field_low_difference_score_carrier.js) verify the local-factor ratio at actual integer scores in different quadratic fields, and demonstrate why using a different parameter field for each score would be false. The proof above, not a finite test, supplies the uniform height and ideal estimates.
