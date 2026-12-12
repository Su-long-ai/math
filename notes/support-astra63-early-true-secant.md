# A single early true secant already has a small global inventory

**Status: proved true source-only receiver and a separate unmarked bank lift. The unrestricted scalar eighth moment is OPEN.** No early secant menu is supplied here. The true receiver works even for arbitrary source-dependent affine target readings, and the modular comparison does not claim an estimate at the present \(T/p\) signed-numerator scale.

Let \(f\in{\mathbb Z}[t]\) be a fixed cubic, \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and \(T=T_8(A)\). Set \(L=M^{o(1)}\) for factors replaceable, throughout, by an arbitrarily small power of \(M\), with constants depending on \(f\) and that power. The actual words are ordered, with two quartets \(P,Q\) of the same integer score. Change the sign of \(f\) if necessary and make the integral affine inflection change \(x\mapsto 3ax+b\) for original leading terms \(ax^3+bx^2\) with \(a>0\). Equality of quartet scores is unchanged, and the new normalized score is \(s(x)=x^3+\kappa x\), \(\kappa=3(3ac-b^2)\) for original linear coefficient \(c\). All subsequent raw coordinates, derivatives, and secant parameters use this normalization.

Remove the \(O_f(1)\) original roots for which the new coordinate is not on the positive, strictly increasing tail of \(s\). Words with at least one such root have absolute count \(O_f(T^{7/8})\), since a fixed root in any fixed slot costs at most \(\int|F_A|^7\le T^{7/8}\) by orthogonality. Positive retained roots also give strict real convexity, since \(s''(x)=6x>0\). Denote
\[
 C_3(P,Q)=\sum_i(Q_i-P_i)^3,\qquad U(P,Q)=\sum_i s'(P_i)(Q_i-P_i).
\]

## 1. True affine receivers after the four physical source roots

For each source \(P\), allow a menu of \(J\ge1\) affine functions \(h_P(Q)\) of the four **real raw** target coordinates. The functions may be arbitrary and selected separately for every source; they must be fixed before the target, not just fitted after seeing an accepted tuple. The union of all true words counted by \(C_3(P,Q)=h_P(Q)\) satisfies
\[
 \boxed{N_J \ \ll\ T^{7/8}
       + L J\big(n^4+n^2\sqrt{T}\min\{\sqrt n,M^{1/8}\}\big).}     \tag{1}
\]
An accepted test with real coefficients can be replaced by one with rational coefficients of polynomial height, without losing its original accepted tuples: take a maximal independent set of at most five rows \((1,Q)\) from these tuples and solve those integer linear equations with right sides \(C_3(P,Q)\). Every remaining row is a rational linear combination and its right side satisfies the same combination because the original system was consistent. This replacement can only add tuples and is only a counting argument.

Fix the actual quartet score \(z\). The number of possibilities for either shore is \(r_z\), with \(\sum_z r_z=n^4,\ \sum_z r_z^2=T\), or at most these original values after truncation. Reduce the graph to one test per source by summing over the \(J\) menu indices. At fixed \(P\), the receiver in target variables \(X\) is one affine quadric
\[
 G_P(X)
   =3\sum_i P_i X_i^2+\sum_i(\kappa-3P_i^2)X_i
      +\sum_i P_i^3 +h_P(X)-z=0,                               \tag{2}
\]
after subtracting \(C_3(P,X)=h_P(X)\) from the actual cubic
\(\sum_i(X_i^3+\kappa X_i)=z\). In particular its quadratic top depends only on the source, never on the test coefficients.

### A compact common curve for any two different sources

Let \(P,R\) be two different sources of the same actual score. They are not proportional: on the retained positive monotone tail multiplying all coordinates by a positive number larger or smaller than one strictly changes the score. At infinity the two quadratic equations amount to requiring the square coordinates \([X_i^2]\) to belong to the rational projective line
\[
        \ell=\{\sum_iP_iY_i=\sum_i R_iY_i=0\}\subset{\mathbb P}^3.
\]
The remaining infinity equation is the Fermat cubic \(\sum_i X_i^3=0\). This cubic contains **no component** of the inverse image of \(\ell\) under the finite coordinate-squaring map. To prove this, parametrize \(\ell\) by four rational linear forms \(\ell_i(u,v)\), allowing some to vanish identically. Group the nonzero forms up to proportionality, and choose a nonzero base form. Modulo a constant square and after division by the base, the distinct nonbase group ratios are independent square classes over \(\mathbb C(u/v)\): each has its own simple zero off the base zero. On any component of the inverse image, each group of proportional forms has fixed relative signs of its square roots. The different group terms in the cubic are linearly independent over \(\mathbb C(u/v)\) (including the base group as the trivial square class). If the cubic vanished identically, each group sum would vanish separately, so each group would have at least two coordinates. There are at least two groups, since the image is a line; hence exactly two groups, of sizes two and two, with no identically zero coordinate. Within either group its actual ratio \(X_i/X_j=d\) would satisfy \(d^2\in\mathbb Q^\times\) and \(d^3=-1\), whence \(d=-1\) and \(\ell_i=\ell_j\). The line of square coordinates would then have two equal-coordinate pairs and contain a point supported on one pair with both entries equal to one. This contradicts the strictly positive coefficients of \(\sum_i P_iY_i\). The argument permits coincident branch points and vanishing coordinate forms; it does not assume generic sources.

The infinity intersection is therefore finite. A projective component of dimension at least two would meet the infinity hyperplane in positive dimension, so the common affine solutions of the three equations lie in boundedly many curves and points of total degree at most \(3\cdot2\cdot2=12\), by Bézout. None of their real points can lie at infinity, because \(\sum_i P_i X_i^2\) is positive definite over \(\mathbb R\). Each curve has at most \(O(n)\) points in the four-coordinate alphabet by choosing one nonconstant coordinate and using Bézout on each of its \(n\) hyperplanes.

There is also the uniform arithmetic bound \(L M^{1/4}\) on this common codegree. Components over \(\mathbb Q\) that are not geometrically irreducible have their rational points in intersections of distinct geometric components, at bounded cost. A geometrically irreducible curve defined over \(\mathbb Q\) has even degree: its hyperplane section at infinity has no real points and its points with multiplicities are paired by complex conjugation. Degree \(\ge4\) now follows from [Pila, Density of integral and rational points on varieties, Theorem A](https://www.numdam.org/item/AST_1995__228__183_0.pdf), uniformly in ambient dimension and degree. For degree two, project its affine two-plane isomorphically by a pair of coordinate projections. The projected conic has no real point at infinity, since the affine plane projection is also a projective isomorphism respecting infinity. If more than four integer points are observed, their integer equations recover the quadratic up to scalar by Bézout; linear algebra gives coefficients of polynomial height. Write it as
\(a x^2+bxy+c y^2+d x+e y+g=0\), with \(D=4ac-b^2>0\). Completing squares gives
\[
 D(2ax+by+d)^2+(Dy+2ae-bd)^2=(2ae-bd)^2-D(4ag-d^2).
\]
At zero there is at most one point. Otherwise the element of the imaginary quadratic field with this norm has a principal ideal dividing the ideal of the fixed nonzero integer on the right. The number of ideal divisors is bounded by its ordinary divisor function squared, with at most six units, uniformly in the field. The square-completion coordinates are injective, giving at most \(L\) points. Thus the maximum common codegree is \(B\le L\min(n,M^{1/4})\).

For each score \(z\), the number of edges \(E_z\) of the receiver graph satisfies \(E_z\le r_z+\sqrt B\,r_z^{3/2}\): double-count common neighbors of distinct sources and apply Cauchy to target degrees. Then \(\sum_z r_z^{3/2}\le\sqrt{(\sum_zr_z)(\sum_zr_z^2)}=n^2\sqrt T\). Summing over menu indices proves (1). Any fixed finite collection of alignments is harmless by grouping the menu indices by permutation.

### In particular: a single literal secant parameter, without a second reading

On a proper true equal-score chord, the polynomial along the chord factors as
\[
      \sum_i s(P_i+t(Q_i-P_i))-z
            =t(t-1)\{C_3 t-U\}.
\]
Its actual third parameter is therefore \(\lambda=U/C_3\) with the projective convention. The equation for a prescribed finite nonzero \(\lambda\) is \(C_3=\lambda^{-1}U\), an allowed test (2). A third point at infinity prescribes \(C_3=0\). A tangent at \(P\) would require \(U=0\), impossible on the retained real positive stocks except \(P=Q\), by strict convexity. This also treats parameter coordinates equivalent to \(\lambda\) by a fixed projective change. It applies to a triple secant after an **aligned exactly identical integer** root is removed, but not merely after a raw congruence at a prime.

Thus even without using any second secant parameter, at polynomial height an unrestricted excess \(T\ge n^{5+\delta}\) leaves a power-small proportion on every source-only subpower menu of these **actual rational** parameters. At the critical height \(M\le n^{2+o(1)}\), even fifth-scale \(T\asymp n^5\) cannot be captured in such a menu: its relative share is \(n^{-1/4+o(1)}\). These claims do not give a source-only supplier. They say what must be overcome, and the second modular secant may still be meaningful even though naive real lifts of a short menu are insufficient.

## 2. Changing modular menus on the full, unmarked scores

For any distribution of distinct prime moduli, set
\[
 \Delta=\sup_{0<|m|\le C_f M^6}\Pr_p[p\mid m].
\]
Use at most \(J\) projective values of \([U:C_3]\) chosen from the source and \(p\), allowing degenerate \((0,0)\bmod p\) to pass. Starting from the **full unmarked** original score stock, let \(N_p\) count the actual words accepted. Then
\[
 \boxed{\mathbb E_p N_p
       \ \le\  O_f(T^{7/8}+n^4)+
        L J\big(n^4+n^2\sqrt T\,\min\{\sqrt n,M^{1/8}\}\big)
          + T\sqrt{J\Delta}.}                                  \tag{3}
\]
Indeed work at a positive source and a fixed alignment and use its \(r_z\) actual targets for the normalizer, omitting actual \(P=Q\). Assign each modulation-accepted target to one passing test. Within one test all ordered pairs of vectors \((U,C_3)\) have vanishing determinant modulo \(p\). Let \(e_i\) be the fraction, measured against \(r_z\), outside the largest **rational** projective class of test \(i\). The ordered pairs in that test from different rational classes have combined weight at least \(e_i^2\). The classes assign disjoint tuples, so \(\sum_i e_i^2\le D_P(p)\) where \(D_P(p)\) is the original \(r_z^{-2}\)-normalized count of target pairs with nonzero **integer** determinant divisible by \(p\). Since no targets in the original definition of \(D_P\) depend on the bank, \(\mathbb E_pD_P(p)\le\Delta\). Replacing all tests by their largest true rational class loses at most \(r_z\sqrt{J D_P(p)}\). Sum over sources, apply Jensen and (1). A fixed finite number of alignments can again be separated at constant cost. 

For a uniform polynomial-size bank of distinct comparable primes and polynomial height, \(\Delta\le L/\#\{\text{primes}\}\). Thus (3) forbids a large unmarked bank capture by tiny adaptive menus, but the \(\Delta^{1/2}\) term is not small enough compared with a native numerator of size \(T/p\) per prime. In particular it cannot be applied to a \(p\)-dependent marked stock by first normalizing as if that stock were independent of \(p\). No weights or finite-field phase are used to hide that missing step. The next test is whether common-neighbor pairs in the actual native score ledger enjoy a further power-saving determinant collision budget, or whether one can obtain an unmarked source-only supplier instead.

The sibling finite regression checks the actual oriented cubic factor, proper pure and nonpure score coincidences, exact affine rewritings, the square-class geometry at both generic and grouped rational lines, and the varying-prime palette loss. These are calibrations, not evidence for a growing unrestricted excess.

[GitHub Actions calibration #49036218115 / job 150831576673](https://github.com/Su-long-ai/math/actions/runs/49036218115/job/150831576673) passed at `704005c4`: 12 exact positive projective chart checks, one contained mixed-sign line, 10,032 genuine equal-score words (4,320 proper), 10,032 affine identities and 1,584 changing-prime palettes. The actual nonpure control `κ=2` uses `P=(1,13,16,18)`, `Q=(2,5,14,21)`, score `12222`, `(U,C3)=(-2685,-492)`.
