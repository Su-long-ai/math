# Degree-five collapsed raw surfaces: the two-infinity elliptic alternative

This extends the [degree-four raw projection classification](support-quartic-product-score-projection-torsion.md), not the separate global scalar argument. On the exact unit locus \(Zg(g-t)\ne0\) at a true nonzero \(t\), every collapsed curve image of a genuine degree-\(\le5\) raw equation is rational, or has genus one of one of the following explicit forms:
\[
 g(g-t)=Z(AZ^2+BZ+C+Dg),\qquad
 g(g-t)=Z(AZ^2+BZ+C+Dg+E Zg).
\]
As elsewhere it is only claimed for two-dimensional components whose actual algebraic image under \((jk,g)\) is a curve. Missing-boundary components are directly paid. In the second model with \(E\ne0\), the two marked infinity points give the exact condition for the separating boundary-unit strategy, and bounded relations have polynomial-height certificates.

## 1. Genuine degree-five coefficient classification

Use the previous integral-fibre argument and parity basis \(1,m,n,mn\), with \(j,k,C_1=g/j,C_2=(g-t)/k\) having polynomial weights \(1,1,2,2\). The \(m,n\) coefficients have even weighted degree at most four and give exactly the prior classification; the \(mn\) coefficient has degree at most three, hence otherwise rational. For the even coefficient the general form is
\[
 P_5(j,k)+P_3(j,k)C_1+Q_3(j,k)C_2
            +L_1(j,k)C_1^2+L_2(j,k)C_1C_2+L_3(j,k)C_2^2
\]
with linear \(L_i\). Substitute \(k=Z/j\), and collect true Laurent-\(j\) coefficients. Any nonzero coefficient at most linear in \(g\) gives only rational images, as before. The possible exponents carrying a quadratic in \(g\) are \(-3,-2,-1,0,1,2,3\). The positive exponents mirror the negative ones by exchanging the two chords and replacing \(g,t\) by \(g-t,-t\). Multiplication by a power of the unit \(Z\) to effect this mirror does not change the conclusion.

* At exponent \(-3\) the possible terms are \(AZ^3+BZ^4+CZ^2g+DZg^2\). Setting \(v=g/Z\) and dividing by \(Z^3\) yields an equation linear in \(Z\), or univariate in \(v\).
* At exponent \(-2\) the possible terms are \(AZ^2+BZ^3+CZg+DZ^2g+EZ^2(g-t)+F g^2\), with arbitrary coefficient constants in this bullet. Setting \(v=g/Z\) and dividing by \(Z^2\) again gives linear \(Z\). In both bullets the irreducible components of any nontrivial coefficient relation are rational.
* At exponent \(-1\) the possible terms are \(AZ+BZ^2+CZ^3+Dg+EZg+FZ(g-t)+Gg^2+H g(g-t)\). Thus its relation is a plane cubic at most, with \(g\)-quadratic term a constant times \(g^2\), and at \(Z=0\) the polynomial is a scalar multiple of \(g^2\) plus a scalar multiple of \(g\). If \(P_1=(0,t)\) is missing, clear coefficient denominators and use the literal \(k\mid g-t,\ k\mid Z\): \(k\) divides the fixed nonzero value of this polynomial at \(P_1\). That is divisor-many gaps; choosing one true lower head and using the opposite exact score gives \(Ln\) actual rows. Similarly a missing \(P_0\) at any other mode is paid by \(j\) and polynomial evaluation at \((0,0)\). If both points are present at this mode and the coefficient is quadratic in \(g\), it is exactly the first announced shape after scaling.
* At exponent zero the possible terms are \(A+BZ+CZ^2+Dg+EZg+F(g-t)+GZ(g-t)+H g(g-t)/Z\). Multiply by \(Z\); the only nonrational case is exactly the second announced shape.

Every positive-genus irreducible image lies on the zero locus of at least one nonzero coefficient polynomial (basis reduction and the generic complete fibre), so the list is exhaustive for the declared degree. Coefficient heights are polynomial for the bounded-minor helper envelope. A nonzero missing-boundary value is used only when it is the chosen true integer polynomial's value, not merely the value of a rationally rescaled form of unbounded height. If using an externally supplied shape with many actual points, its rational projective curve equation can instead be recovered by the bounded evaluation kernel, as in the main rational receiver.

## 2. The degree-five two-infinity elliptic case

For the second shape write \(y=2g-t-DZ-EZ^2\). Then
\[
 y^2=(t+DZ+EZ^2)^2+4Z(AZ^2+BZ+C).
\]
If \(E\ne0\) this is a quartic; its genuinely positive-genus case is squarefree and has two rational infinities \(O_+,O_-\) distinguished by \(y/Z^2\to\pm E\). At each of them \(Z\) has a simple pole. The two distinct finite boundary points \(P_0=(Z,g)=(0,0)\), \(P_1=(0,t)\) have \(y=-t,+t\), and each has \(Z\) as local parameter. Hence
\[
 \operatorname{div}(Z)=P_0+P_1-O_+-O_-.
\]
Let \(\operatorname{Pic}^0\) denote the Jacobian of this elliptic normalization, without a choice of origin for the notation of differences. A rational function with divisor supported on these four places separates the two physical gaps iff there is a nonzero integer relation of the form
\[
       a(P_0-P_1)+b(O_+-O_-)=0 \quad\text{in }\operatorname{Pic}^0,
       \qquad a\ne0.                                      (1)
\]
Indeed twice any degree-zero divisor on the four places, minus the appropriate multiple of \(\operatorname{div}(Z)\), has the displayed shape with \(a\) equal to the difference of the two finite orders. Conversely a principal divisor of shape (1) gives a separating function. This is an exact existence obstruction for the strategy, not a guarantee that the relation, if it exists, has bounded coefficients.

Suppose now that \(|a|,|b|\) are bounded, taking \(a>0\) by reversing sign if needed. For a function \(w\) with the divisor in (1), \(U=Z^a w\) and \(V=Z^a/w\) are affine-regular and have respective finite divisors \(2aP_0\), \(2aP_1\). Their pole orders at both infinities are \(\le N=a+|b|\). An affine-regular function is \(P(Z)+yQ(Z)\) in this smooth affine model. The simultaneous pole bound implies \(\deg P\le N\), \(\deg Q\le N-2\): if leading orders match, cancellation at one infinity cannot cancel at the other with the opposite leading coefficient of \(y/Z^2\). To construct the desired functions, impose the stated orders at the four rational points as finitely many linear Taylor/Laurent conditions in this bounded basis. The formal expansions from \(y^2\) at the two finite points and the two infinities use only powers of nonzero bounded-height derivatives \(2t,\pm2E\) in denominators, so their truncated coefficients have polynomial height. Any nonzero solution has exactly the stated divisor by degree zero; it is a single projective kernel line. Bounded minors give integral polynomial \(U,V\), and their product is \(h Z^{2a}\) with nonzero rational scalar of polynomial height by comparison of the leading terms at infinity. Clear its denominator with a scalar multiple of \(U\). Since \(V(P_0)U(P_1)\ne0\), this gives the exact hypotheses of [the main boundary-unit theorem](https://github.com/Su-long-ai/math/blob/52ba683d/notes/original-boundary-unit-product-score.md). It yields \(Ln\) true rows for this curve at any true \(t\) and the corresponding scalar fifth-power cut.

For the one-infinity elliptic case, the preceding torsion criterion and certificate apply. For a two-infinity curve, for instance, bounded torsion of the finite point difference gives (1) with \(b=0\); the argument does not assume torsion or a uniformly short general relation. In the absence of (1) no boundary-only function can separate the actual gaps, and an unbounded relation does not automatically yield a uniform receiver. Dominant image surfaces and the remaining nonprincipal elliptic cases are not paid here. The unrestricted scalar estimate stays open.

[Finite regression](../experiments/check_support_native_product_score_degree5.js) checks the full Laurent support of all 50 even monomials and two actual same-level private pure-cubic rows on a separating two-infinity quartic, with exact squarefreeness certified modulo 13. This does not force the bounded divisor relation on an arbitrary positive-genus image.
