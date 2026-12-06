# Overheight critical-trace primes cannot serve many true rational shores

**Unrestricted scalar \(E_8\) OPEN.** This is a genuine per-prime upper and a lower on the number of successful late names, not an upper on their total number. It applies at a sufficiently large fixed power of the **raw abscissa height**, independent of the calibration's height. Thus making the measuring bank very large in the [calibrated critical trace supplier](support-cm-short-inert-trace.md) does not give a small global name list for free.

Let the actual common integer level be \(s\ne0\), and \(X=N_E/s,\ U=N_F/s\), \(X\ne U\), with \(N_E,N_F\ne0\). Suppose \(\max(|s|,|N_E|,|N_F|)\le P\); on the original fixed-cubic stock \(P=O_\kappa(M^3)\). Freeze any rational common calibration \(X'=X/(aX+b),\ U'=U/(aU+b)\) and one prime \(q\) at which it has integral coefficients with \(b\) a unit. Consider only actual live reductions \(X',U'\notin\{0,\pm1,\infty\}\), \(X'\ne U'\), with calibrated Abel trace \(\mathcal T'\equiv2\bmod q\), and with \(sN_EN_F\) a \(q\)-unit. If \(q>C P^{48}\) for one absolute \(C\), there are at most **nine distinct exact rational pairs \((X,U)\)**. In particular this measured prime has at most \(Ln^2\) actual ordered eight-root records, even when one has not supplied the exact level, fields, trace or earlier roots.

## Exact coefficient descent

Write \(R=1/X,\ S=1/U,\ A=R+S,\ V=RS\); then the transformed reciprocals are \(a+bR,a+bS\). Clearing the denominators of the exact critical trace gives the sparse polynomial
\[
 \begin{split}
 G_{a,b}(R,S)
  &=(2a+bA)(1-a^2-abA-b^2V)-b^2(A^2-4V).
 \end{split}
\]
It has five coefficients in \(AV,A^2,V,A,1\). Its leading \(AV\) coefficient is \(-b^3\); normalizing it to \(1\), let the other four coefficients be \(p,v,m,c\). They satisfy
\[
 p=(a+1)/b,\quad v=(2a-4)/b,\qquad
 k=(2p-v)/6=1/b,\quad u=p-k=a/b,
 \qquad m=3u^2-k^2,\quad c=2u(u^2-k^2).                       \tag{1}
\]
In particular the parameter orbit in this sparse coefficient space has an explicit rational inverse on \(2p-v\ne0\), with two fixed-degree polynomial relations. There is no hidden choice of Galois descent or geometric automorphism.

For every actual measured pair multiply its five monomial evaluations by \((N_E N_F)^2\). The result is an integer row of entries of height \(O(P^4)\) because \(R=s/N_E,\ S=s/N_F\). All its \(5\times5\) minors vanish modulo \(q\) by the true common calibration. They have height \(O(P^{20})\), hence vanish over \(\mathbb Q\). If the exact rank is four, a four-row minor reads its unique relation up to scale with integer coefficients of height \(O(P^{16})\). At least one rank-four minor is a \(q\)-unit, so the unique exact relation reduces to the native \(G_{a,b}\). Its \(AV\) coefficient is nonzero and a unit in this primitive choice; normalize by it. Equations (1) have degree at most three with fixed rational coefficients. Clearing the common coefficient denominator of size \(O(P^{16})\), the two equations lift from modulo \(q\) to exact equality, since \(q>CP^{48}\). The common coefficient \(k=(2p-v)/6\) is a native unit. Thus the exact relation is \(G_{a_*,b_*}\) with rational \(b_*=1/k,\ a_*=u/k\), and these parameters have the same residues as \(a,b\).

But [the rational critical trace fibre](support-cm-short-inert-trace.md#2-short-calibration-boxes-from-a-complete-curve-estimate) is \(X_0(24)\), with no live rational pairs. The rational transformed values using \(a_*,b_*\) are in its live chart: their reductions are exactly the actual live native values, so no forbidden zero, branch, infinity, or equality can hold exactly. This contradicts rank four.

If the exact rank is at most three, the native nullspace has at least two independent polynomials in the displayed five monomials. At least one of them is not proportional to the absolutely irreducible \(G_{a,b}\): irreducibility follows by the invertible reciprocal affine change from the critical trace quartic with four simple branch roots. Both plane polynomials have degree at most three. Their native intersection therefore has at most nine points by Bézout. Reduction is injective on the relevant small-height rational pairs since cross numerators have height \(O(P^2)<q\). This proves the claim. For each of those exact rational pairs, the [two-root unknown-lag receiver](support-cm-abel-trace-price.md#2-reading-the-true-level-from-one-chord-and-an-abscissa) applies directly; it does not require that the pair have originated from one exact trace fibre.

## Original-stock implication and precise limit

Run the actual positive \(\mathcal T'\equiv2\bmod q\) supplier with one fixed polynomial exponent high enough that its new bank satisfies \(q>CP^{48}\), and retain, if desired, the [same-place exact valuation-one and independent earlier Frobenius constraints](support-cm-inert-and-ramified-trace.md). The old physical names remain bounded attachments from the already counted records. For an original excess \(T\ge n^{5+\delta}\), the resulting genuine \(T/L\) mass requires at least \(T/(Ln^2)\ge n^{3+\delta}/L\) **distinct** late \(q\)-names globally. This is a post-calibration statement (unlike a bound for menus fixed before random calibration). It uses exactly the two-root dimension in the real trace decoder. It rules out a corresponding global small name alphabet on this huge-prime route; it does not prohibit a larger bank or close the scalar theorem. In particular the argument does not apply at the much smaller within-ambient-height calibration scales, and it does not bound the number of distinct primes across the whole original corpus.

[Regression](../experiments/check_support_cm_overheight_occupancy.js) verifies the sparse polynomial, exact coefficient inverse, and the overheight finite-field occupancy on a small rational test set. That test is algebraic, not a simulated arbitrary-set excess.
