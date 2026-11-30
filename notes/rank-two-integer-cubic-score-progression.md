# Rank-two integer score progressions cannot contain nearly linear cubic sets

For each fixed integral cubic \(P\) and fixed \(M/n^2\) bounds, there
are positive constants \(\delta,c\) such that, if \(M\asymp n^2\),
every integer rank-at-most-two progression
\[
 {\cal P}=v+d_1[0,L_1-1]+d_2[0,L_2-1],
 \qquad L_1L_2\le n^{2+\delta},
\]
contains fewer than \(n^{1-c}\) different actual values \(P(x)\)
with \(1\le x\le M\). This is uniform in its two generators and
shift, and does not require the presentation to be proper. It is
a fixed-power improvement over the critical square-root volume
scale, not a complete eighth-moment bound for unrestricted sets.
In particular it does not assert that small polynomial additive
energy inherently produces a rank-two progression.

## 1. An absolute rational-window consequence

There are sufficiently small fixed losses \(\gamma>0\) and \(c>0\)
such that no reduced rational phase \(\omega\) of terminal
continued-fraction denominator
\[
       n^{4-\gamma}\le Q\le O_P(n^6)
\]
can put \(n^{1-c}\) actual \(P(x)\), \(n^{2-\gamma}\le x\le M\),
inside a single arc of half-width \(n^{-4+\gamma}\).
All constants can be taken uniform in the rational numerator and
the phase center. Here is the complete denominator split.

* Fix a small band exponent \(\rho>0\). If the terminal \(Q\) is
  below \(n^{5-\rho}\), the actual rational residue window has
  \(H\ll 1+Qn^{-4+\gamma}\ll n^{1-\rho+\gamma}\) terms. The
  [prime-power profile bound](real-cubic-bohr-rational-gap.md)
  \(M^\eta(1+H+M/Q^{1/k_*}+MH/Q)\), with \(k_*\le3\), gives
  a fixed saving.
* If any reduced convergent denominator is in
  \([n^{5-\rho},n^{5+\rho}]\), the [unbalanced
  predecessor cut](balanced-cubic-carrier-local-determinants.md)
  and the [balanced local closure](balanced-cubic-weierstrass-blowup-cut.md)
  give a fixed saving, allowing the band denominator to be the
  **terminal** convergent. The usual consecutive-convergent
  approximation bounds hold with the harmless nonstrict
  endpoint in this case. The proofs apply to the actual
  Bohr-root count, not just a Fourier event.
* Otherwise a consecutive pair skips the band before reaching
  the terminal \(Q\). The [rational jump estimate, §4](real-cubic-bohr-rational-gap.md)
  says that near-linear actual occupancy either contradicts the
  rational-window bound, or its upper denominator is at least
  \(n^{7-O(\rho+\gamma+c+\eta)}\) (the worst case \(k_*=3\)).
  For the small chosen losses this exceeds the actual terminal
  denominator \(O_P(n^6)\). In this bounded-height application
  no comb or ambient spectral carrier is needed at this step.

One chooses \(\rho\) and the auxiliary fixed margins for the balanced
local arguments first, and only then chooses \(\gamma,c,\eta\) small
enough. The several fixed power savings allow uniform small losses.

## 2. Making the physical steps bounded

Write \(V=L_1L_2\) and suppose there is a set \(A\) of at least
\(n^{1-c}\) actual roots in the progression. We can select just
\(\lfloor n^{1-c}\rfloor\) and remove the fixed finite initial
noninjective portion. Represent each by a genuine lattice point
of the coefficient rectangle and restrict to the physical
\(P\)-value range of diameter \(O_P(M^3)\). Fix one occupied
coefficient lattice point as the origin and let \(B=K-K\), where
\(K\) is the coefficient rectangle intersected with that range
strip. Then \(B\) is a symmetric convex body, its area is
\(O(V)\), and every integer difference \(v\in B\) has
\(|d\cdot v|\ll_P M^3\).

If the occupied differences have rank at most one, they lie
on a primitive integer lattice line, with \(O(V)\) possible
positions (use either nonzero integer direction coordinate).
Their scores are in one ordinary progression of length \(O(V)\),
or are a single value. The [cubic ordinary progression cap](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box)
is \(O_{P,\eta}(M^\eta V^{1/3})\), contradicting the size of \(A\).

Otherwise the successive minima \(\lambda_1\le\lambda_2\)
of \(B\) for \(\mathbb Z^2\) satisfy \(\lambda_2\le1\).
Choose a primitive \(v_1\in\lambda_1 B\) and an independent
\(w\in\lambda_2 B\). A unimodular partner \(v_2\) can be
chosen with \(v_2=w/\det(v_1,w)+t v_1\), \(|t|\le1/2\):
start from any unimodular partner and adjust by an integer
multiple of \(v_1\). Thus \(v_2\in(3/2)\lambda_2 B\).
The integer coordinates of a lattice point of \(B\) in
this basis are bounded by \(O(1/\lambda_1),O(1/\lambda_2)\),
respectively. Indeed the determinant with the other basis
vector is bounded by its corresponding \(\lambda_j\) times
\(O(\operatorname{area}(B))\), and Minkowski's second
theorem gives \(\operatorname{area}(B)\asymp
1/(\lambda_1\lambda_2)\). The resulting enclosing progression
therefore has lengths whose product is \(O(V)\) and actual
steps \(|d\cdot v_i|\ll_P M^3\). Degenerate zero steps
again reduce to rank one. Replace the original presentation
by this one for the following argument.

## 3. The actual polynomial interval and the inverse phase

Put \(N_A=|A|\) and \(F_A(\alpha)=\sum_{x\in A}e(\alpha P(x))\).
Its four-fold score sums are in a progression of volume
\(O(V)\). Cauchy gives
\[
 \int |F_A|^8\gg N_A^8/V\gg n^{6-8c-\delta}.
\]
The localized uniform Hughes–Wooley bound, together with
Minkowski, lets us discard the roots below \(n^{2-\sigma}\)
for any small fixed \(\sigma>0\) with \(8c+\delta\ll\sigma\).
The retained set still has an eighth moment at the same
near-\(n^6\) lower scale and hence has size
\(n^{1-O(c+\delta+\eta)}\), by the ordinary divisor fourth
moment and \(L^\infty\). Moreover it has physical root
diameter at least \(n^{2-\sigma}\), or the same localized
bound on that translated root interval would contradict
its moment. On the monotone high tail the derivative
is \(\gg_P n^{4-2\sigma}\); hence its score diameter is
\(\gg_P n^{6-3\sigma}\).

Let \(g=\gcd(d_1,d_2)>0\) for the bounded generator
presentation. If \(g\ge n^\lambda\) for any fixed small
\(\lambda>0\), the actual roots lie in \(O(M^\eta)\) root
progressions of pitch \(\gg_P g^{1/3}\) because their
\(P\)-values all have the same residue modulo \(g\).
Applying the uniform translated/progression parameter
moment bound and Minkowski to these actual pieces gives
\(O(M^{O(\eta)}(1+M/g^{1/3})n^4)\), a fixed saving below
the already obtained moment for small enough \(c,\delta,\eta\).
Thus \(g<n^\lambda\).

Rename an axis so that
\(|d_1|L_1\gg n^{6-3\sigma}\), as forced by the score diameter.
Set \(q=|d_1|/g\) and choose an integer \(a\) with
\(a(d_2/g)\equiv1\bmod q\). The actual scores, at phase
\(\omega=a/(gq)\), have all their residues in one arc of
half-width \(O(L_2/q)\):
\(\omega d_1\) is an integer and \(\omega d_2\equiv1/q\).
Here
\[
 Q_{\mathrm{terminal}}\in[q,gq],\quad
 q\gg n^{4-3\sigma-\delta-\lambda},\quad
 gq\ll_P n^6,\quad
 L_2/q\ll n^{-4+\delta+\lambda+3\sigma}.
\]
The first interval follows since the numerator is a unit
modulo \(q\). Thus §1 applies to the actual high roots,
with \(\sigma,\lambda,c,\delta,\eta\) small in its fixed
margins. The retained near-linear root count contradicts
that absolute rational-window estimate. This proves the
stated progressions result (adjusting the small constants
\(c,\delta\) to account for the retained count).

In particular a near-maximal scalar sixth/eighth inverse
that furnishes a large chord or pair-sum set inside an
integer rank-two progression of volume \(n^{2+o(1)}\)
cannot survive by choosing an exceptional *individual*
period: some actual anchor then puts \(n^{1-o(1)}\)
true \(P(x)\)'s into its translate. Neither Balog–Szemerédi–
Gowers nor the stated progression result forces this
low rank. Rank three and higher, and direct target-scale
\(n^5M^\eta\) energy, are separate remaining questions.

## 4. The active dual rank, not merely the displayed rank

There is a consequence for every fixed-rank proper spectral
carrier defined in the [fine-grid inverse](fine-grid-cubic-spectral-carriers.md).
The actual lifted chord lattice in its dual box must span a
space of dimension \(s\ge3\), and a surviving integer
progression enclosing those actual chord coordinates needs
polynomially many genuinely different rank-two slices.

Indeed the full modular dual cardinality bound gives
\(n^{2+O_r(\text{losses})}\) choices of the integer first
coordinate (no wrap). For each it gives at most
\(O_r((1+W)^r)\) choices of all the other lift coordinates,
so the entire dual box also has \(n^{2+O_r(\text{losses})}\)
lattice points. Intersect its symmetric convex body with the
span of those points and take the rank-\(s\) lattice in that
span. For its successive minima \(\lambda_i\le1\), choose
a Mahler basis and use the same determinant-coordinate
argument as in §2, now with \(s\)-dimensional volumes and
Minkowski's second theorem. The enclosing box lengths are
\(O_s(1/\lambda_i)\). Their product is at most a constant
times the number of boxed lattice points: independent
vectors at the successive minima generate a whole inner
box with coefficient ranges of order \(1/\lambda_i\),
by convexity. Projecting this enclosing integer progression
onto the first coordinate therefore gives a genuine
rank-at-most-\(s\) integer score progression of volume
\(n^{2+O_r(\text{losses})}\), without any properness claim.

The Fejér lower bound yields \(n^{2-O_r(\text{losses})}\)
distinct actual cubic differences there. Fixing one actual
root puts \(n^{1-O_r(\text{losses})}\) true values into one
translate of that progression. If \(s\le2\) this contradicts
the theorem proved here. Even at larger \(s\), if the product
of all but two lengths were at most \(n^{c/2}\), freezing
those indices would cover the translate by at most
\(n^{c/2}\) such rank-two progressions, each containing
at most \(n^{1-c}\) genuine values. This also contradicts
the retained true-root count when the inverse losses are
small enough. Thus an increase in formal rank by adding
only negligible directions cannot account for the
unrestricted hard branch.
