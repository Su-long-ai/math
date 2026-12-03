# A common discriminant class prices a genuine two-column early moving-root lift

This cut starts with two actual lower row pairs and their two primitive directions, while the common moving root is not yet exposed. It is not a claim that the two lines have the same field class. It does not remove the separate fixed-top hub choice in the standard ten-root decoder.

Fix genuine literal lower pairs \((x_i,y_i)\), primitive directions \((a_i,b_i)\) with \(a_i b_i(a_i-b_i)\ne0\), and non-origin line intercepts \(d_i=a_i y_i-b_i x_i\ne0\), for \(i=1,2\). All data have polynomial height. For the same unknown true moving root \(z\), put \(t=z^3\), \(C_i=x_i^3-y_i^3-t\), and \(A_i=a_i^3-b_i^3\). Absorb a fixed negative common sign into \(z\) if necessary. The two physical polynomials are
\[
 F_i(s)=(x_i+a_i s)^3-(y_i+b_i s)^3-C_i .
\]
Their discriminants as functions of \(t\) satisfy
\[
 \Delta_i(t)=-27 A_i^2\big((t-\alpha_i)^2-\beta_i\big),\qquad
 \alpha_i=x_i^3-y_i^3+\frac{(a_i^3+b_i^3)d_i^3}{A_i^2},\qquad
 \beta_i=\frac{4(a_i b_i)^3d_i^6}{A_i^4}.
\]
This is [the exact parallel-line discriminant identity](support-pure-single-line-quadratic-torsion.md#5-dual-field-fibre-parallel-lines-at-one-exact-shift), after substituting the actual base root. In particular these are squarefree quadratics (as polynomials), with nonzero discriminants because \(\beta_i\ne0\).

## 1. Fixed ratio class, without knowing either field

Suppose that the signed square-class of \(\Delta_1(t)\Delta_2(t)\ne0\) is specified; in particular this is \(1\) if the two actual quadratic resolvent fields agree. One may also give a fixed prescribed twist such as \(-3\). For each such bounded-height class, there are at most \(M^\epsilon\) integer \(t\)'s, except for the previously paid dependent leading cubeclass sector:

* **Coprime quadratics.** Take the integral discriminant polynomials. The gcd of the two evaluated integers divides their fixed nonzero resultant. Thus the squarefree class of \(\Delta_1(t)\) is supported on the primes of the supplied product class and the resultant; there are only \(M^{o(1)}\) choices. For each one, the equation for \(\Delta_1(t)\) is a nonzero quadratic norm equation after completing the square as displayed above and clearing the fixed denominators. Nonzeroness of the norm constant is exactly \(\beta_1\ne0\). The uniform ideal-divisor/unit count (and direct factorization in the split case) gives \(M^{o(1)}\) bounded integers \(t\).
* **Exactly one common root.** This root is rational. Cancel its square contribution to the product class. The remaining two distinct rational linears give two integral linear polynomials after clearing fixed denominators. Their product has a fixed square-class, accounting also for the fixed leading coefficients. Their numerical gcd divides their nonzero resultant, so each has only \(M^{o(1)}\) possible square classes. For each pair, eliminate \(t\) between the two scaled squares; this is again a nonzero quadratic norm. The at most constant number of literal zeros can be counted by direct root checking.
* **Proportional quadratics.** Their normalized branch widths agree: \(\beta_1=\beta_2\). Therefore
  \[
  \left(\frac{a_1b_1d_1^2}{a_2b_2d_2^2}\right)^3
  =\left(\frac{A_1}{A_2}\right)^4 .
  \]
  Taking rational prime valuations gives \(A_1/A_2\in\mathbb Q^{*3}\). Thus the leading cubeclasses agree, exactly the case already paid in [the dependent-cubic-direction count](support-b10-dependent-cubic-directions.md). We do not bound all possible \(t\)'s for proportional polynomials by pretending their resultant is nonzero.

All factor coefficients and resultants have polynomial height. Because the counted \(t\) is an actual real cube, it determines \(z\) uniquely. A finite prescribed menu of product classes costs its literal size; bounding the number of classes after looking at unexposed roots is not a prior menu.

## 2. Witness and aggregate caution

The nondependent same-field case can occur in a literal row. For \(z=5\), use base pairs \((3,4),(15,25)\) and primitive directions \((-3,-2),(-3,-1)\). Then \(C_1=-162,C_2=-12375\), leading coefficients \(-19,-26\) are not in the same rational cubeclass, and at \(t=125\) the discriminants are \(-291\cdot810^2\) and \(-291\cdot6750^2\). The two quadratics in \(t\) are irreducible and coprime: their branch widths have distinct rational square classes \(6\) and \(3\). These are five nonzero distinct actual physical roots. This fixture certifies only a single compatible row, not a power-rich common-field supply.

The count genuinely removes an unknown **moving** root when only the two base lower pairs and primitive directions have been exposed. The present [positive ten-root decoder](support-b10-fricke-reduced-denominator.md#4-apply-to-the-original-u-weighted-positive-link-without-guessing-a-top) exposes an actual third chord, whose two moving roots are already at divisor cost from its nonzero exact score. Its later factor \(n\) counts a *different* fixed-top hub root, from which \(C_i\) has canceled after a true moving row and the two lower pairs are known. Consequently this new early cut cannot silently replace that factor \(n\). It requires a new one-row/earlier exposure budget or a genuinely small predicted field-ratio menu on the same original weighted sample.
