# Literal recut additive collisions are quadratic gap-score incidences, and their exact form is divisor-thin

**Proved exact fixed-graph bound and independent-prime diagnostic.** Two true source chords of distinct gaps and two true target chords giving the same literal *relative additive recut* already put their four gap-score points on one quadratic graph. In exact rational arithmetic every graph of this form has only subpower many true cubic chords, including its homogeneous norm case. For congruences at a varying prime there is a precise four-chord determinant. No independence of the old native prime label is inferred.

Use the genuine C08 CP20 additive port \(\zeta(c,d)=r(G-D)/(j-r)\) (not the graph voltage) from [the physical relative recut](support-cp20-recut-relative-book.md). For a directed physical chord \(d=(a,b)\), write \(r=a-b,\ D=P(a)-P(b)\), both exact; similarly \(j,G\) for source \(c\) and \(j',G'\) for source \(c'\). Use a fixed integral cubic and all live denominators nonzero over the field in question.

## 1. True four-chord interpolation

For distinct source gaps \(j\ne j'\), the given relative recut equality \(\zeta(c,d)-\zeta(c',d)=h\) is exactly
\[
 rD=U r^2+V r+W,\qquad
 (U,V,W)=\frac1{j'-j}
       \left(G'-G-h,\ Gj'-G'j+h(j+j'),\ -hjj'\right).     \tag{1}
\]
The sign agrees with the original order of the subtraction. At \(r=j\), the right-hand side specializes to \(jG\); at \(r=j'\) it specializes to \(j'G'\). Thus the graph does not only contain the candidate point \((r,rD)\): it contains both **actual source** gap-score points as well. The pole flags for \(d\) mean these formal evaluations at the sources are not additional live edges.

Two distinct targets \(d,d'\) with that same relative label therefore give the actual four-chord graph relation. Conversely if the two true source and two true target points lie on one graph of this form and all live denominators hold, its constant term gives the unique
\(h=-W(j'-j)/(jj')\); comparison at the two source gaps fixes the other coefficients, so the original recut labels really agree. A graph is determined by three actual points with distinct gaps. If both source gaps are equal, the distinct-gap argument is inapplicable; on the original chart the exact relative recut becomes \((G-G')r/(j-r)\), a Möbius function for \(G\ne G'\) and a fixed label otherwise.

## 2. Every exact rational graph is arithmetically thin

Take any rational \(U,V,W\) of polynomial height in the true input bound \(M\), and solve (1) over the original integers. Exclude raw gap \(r=0\). Write \(rD=r^2 Q(a,b)\) with \(Q(a,b)=(P(a)-P(b))/(a-b)\) the integer divided-difference polynomial. Clear a fixed common denominator of \(U,V,W\).

* If \(W\ne0\), the raw integer gap \(r\) divides the nonzero cleared integer \(W\), hence has \(M^{o(1)}\) signed possibilities. For fixed \(r\), (1) fixes \(D\), and \(P(a)-P(a-r)=D\) is a genuine quadratic in \(a\).
* If \(W=0,V\ne0\), divide the cleared equation once by \(r\); the raw integer gap now divides the nonzero cleared integer \(V\), with the same conclusion.
* If \(W=V=0\), \(Q(a,b)=U\). In the fixed affine depression \(A=3a_0a+b_0,\ B=3a_0b+b_0\), where \(a_0,b_0\) are the leading and quadratic coefficients of \(P\), the equation is the integer positive Eisenstein norm \(A^2+AB+B^2=\mathrm{constant}\). Negative right side has no points; the zero case has only the origin. For a nonzero right side, the standard divisor count in the Euclidean Eisenstein integer ring gives \(M^{o(1)}\) pairs (multiply the integer norm identity by fixed coefficients if necessary). This includes exact zero cubic score without a separate finite-field degeneracy.

Therefore the exact graph contains only \(M^{o(1)}\) physical chords, even before imposing the original fixed level or restricting to the user's sparse input. Interpolation coefficients through three actual distinct gaps have polynomial height automatically, so no height hypothesis is being imposed on an unknown menu.

For a true finite chord inventory of size \(K\), the number of ordered configurations in (1) with three designated distinct-gap chords and an arbitrary fourth live chord is \(\ll M^{o(1)}K^3\), when the equality is **exact**. A repeated gap on a graph fixes its exact score too, giving at most two actual chord lifts. Thus repeated-gap cases of this four-chord configuration cost at most \(O(K^3)\) if they are considered separately. An equal-gap source diagonal also cannot be treated as a new gratis exact graph; apply the actual Möbius observation in §1.

## 3. What varying primes can and cannot give

For a fixed actual quadruple of chords with three distinct gaps, form the exact integer determinant with rows \((1,r_i,r_i^2,r_iD_i)\):
\[
 \Delta=\det(1,r_i,r_i^2,r_iD_i)_{i=1}^4 .
\]
Its height is \(O_P(M^7)\) by column degrees. On the modular live diagram, whenever those three gap differences remain nonzero and the two real targets share the relative additive recut, \(p\mid\Delta\). Thus a nonexact quadruple can satisfy the relative additive recut match at at most \(O_P(\log M/\log Q)\) primes \(p\in[Q,2Q]\). The exact determinant-zero part is already the thin real graph from §2, not an arbitrary modular slice. For a **pre-frozen single** weighted dictionary and a prime averaged over a genuine independent bank \(\mathcal P\), this immediately yields the mean bound of the exact-graph count plus \(K^4 O(\log M/\log Q)/|\mathcal P|\) in the unweighted case (and the same argument termwise for fixed nonnegative physical weights). No such gain follows when the counted \(p\) is an original divisor already coupled to the exact carry and used to select the root-private book. In particular, the existing [real CP20 book theorem](support-cp20-recut-relative-book.md) and [its diagonal obstruction](support-cp20-centered-axis-counterexample.md) do not supply this independent-prime condition.

The [regression](../experiments/check_support_recut_quadratic_gap_score.js) verifies the exact Eisenstein norm \(1729\) on four disjoint real chords, and a real congruence at \(p=167,h=20\) with exact determinant \(6885744\ne0\), so modular incidence is not silently promoted to rational equality.
