# Inert cross-base graph: close the internal-gap, internal-lambda, and vertical common-curve lanes

**Status: proved the final within-book cross-base graph routing. The unrestricted scalar eighth remains OPEN at excess-mass coverage before entering this book.** Together with `support-cross-base-inert-tangent-graph-sparse.md`, this converts a genuinely high-center synchronized book with near-full heavy base subsets into \(K^{2-o(1)}\) **original distinct zero-curl rectangles** having a cross-gap or cross-\(\lambda\) match. The incidence proof does not require these centers to share one global derivative colour. It does not count a projected match once for every forgotten center.

## 1. Notation, live inputs, and source/target Laurent terms

Use the same native good \(q\equiv11\bmod12\), fixed \(p\)-rows, nonzero \(q\)-native exact level \(h\), signed-root/signed-score injective actual support, root-private \(K\)-member book, and fixed physical horizontal translation \(d_*\). For horizontal edges \(E=(d_1,d_2)\) and \(F=(d_3,d_4)\), the selected chord has gap \(r_i\), sum \(t_i\), endpoints \(a_i=(t_i+r_i)/2,v_i=(t_i-r_i)/2\), divided difference \(Q_i=Q(a_i,v_i)=(r_i^2+3t_i^2)/4+\kappa\), score \(D_i=r_iQ_i\), and \(\lambda_i=Q_i/r_i\). Chord gaps and scores are units. A **cross-match** means \(r_i=r_k\) or \(\lambda_i=\lambda_k\) for \(i\in\{1,2\}\), \(k\in\{3,4\}\), not between the two chord roles in one edge. Nonresonance ensures four distinct outer records.

For source \(c=(X,Y)\) with \(j=X-Y,s=X+Y\), keep the genuine \(\zeta_i=r_i(g-D_i)/(j-r_i)\), \(g=f(X)-f(Y)\), and
\[
 \nu_i=\frac{(f(a_i)-f(X))(jQ_i-r_i Q_c)}{g\,B_i},\qquad
 B_i=(a_i-X)Q(v_i,Y)-(v_i-Y)Q(a_i,X),\qquad Q_c=Q(X,Y).
\]
Comparison is \(\zeta_2-\zeta_1=\zeta_4-\zeta_3\), \(\nu_2\nu_3=\nu_4\nu_1\). Finite role orientations are refined as in the cross-base extraction; the two representations are exactly these physical ratios. Signs of \(f(a_i)+f(v_k)\) are units on the signed-score-clean port. The exact expansion
\[
 B_i=\frac{j+2r_i}{4}s^2+\frac{(r_i-j)t_i}{2}s
   -j^3/4-j\kappa-jt_i^2/2+\kappa r_i+r_i^3/4-r_it_i^2/4 \tag{1}
\]
will be used in both directions.

For fixed nonzero source gap \(j\) and \(z_i=r_i/(j-r_i)\), if \(j+2r_i\ne0\) then as \(s\to\infty\),
\[
 \nu_i=\frac{r_i}{2j(j+2r_i)}s
   \left(1+\frac{3j+2t_i/(1+3z_i)}s+O(s^{-2})\right).
 \tag{2}
\]
If \(j+2r_i=0\), its pole order is two rather than one, because the \(s\)-linear coefficient in (1) is nonzero for a live chord (\(t_i\ne0\)). Conversely, holding \(j,s,r_i\) fixed and varying \(t_i\to\infty\), when \(2j+r_i\ne0\),
\[
 \nu_i=-\frac{3j}{8g(2j+r_i)}t_i^3
 \left(1+\frac{3r_i+2(r_i-j)s/(2j+r_i)}{t_i}+O(t_i^{-2})\right).
 \tag{3}
\]
If \(2j+r_i=0\) this has order four, for generic fixed \(s\ne0\). These are formal Laurent expansions of the exact rational coordinates; they do not assert that physical roots can be sent to infinity.

## 2. Nonvertical internal aliases are not independent exceptional graph branches

Assume no cross-match. If the gaps of all four targets are distinct, the additive curve is geometrically nonsplit wherever it has live points, by the nonsquare leading coefficient at infinity in the companion tangent note. Suppose \(E\) has internal \(\lambda_1=\lambda_2\). Then cancel the common \(j\lambda_1-Q_c\) from its multiplicative ratio, giving
\[
 \frac{\nu_2}{\nu_1}
 =\frac{r_2(f(a_2)-f(X)) B_1}{r_1(f(a_1)-f(X))B_2}.
 \tag{4}
\]
Evaluate on the normalized component at the reflected point \(c=d_1^\vee=(-v_1,-a_1)\), \(j=r_1\), \(s=-t_1\). The scalar numerator factors are units, and \(B_1=0\). Under the internal equality \(\lambda_1=\lambda_2\) the exact other denominator identity is
\[
 B(d_1^\vee,d_2)=(r_1-r_2)(a_1+a_2)(v_1+v_2)\ne0. \tag{5}
\]
Expansion using \(3t_i^2+r_i^2+4\kappa=4\lambda_1r_i\) proves (5). Thus (4) vanishes. On the other edge, the two \(\nu\) numerator factors are units because there is no cross-\(\lambda\) match and no signed-score alias; its denominators are units off the **cross reflected** denominator graph. The latter is still \(O(K^{3/2}+K)\), by the cross-pole lemma with the changing source chord \(d_i^\vee\) rather than \(d_i\). A rational denominator identically zero would leave no live component. This proves no new internal \(\lambda\) lane. If neither edge has an internal \(\lambda\) equality, the all-forward-tangent cut remains as in the companion note.

If \(r_1=r_2=r\) and \(r_3,r_4\) are distinct and different from \(r\), the additive derivative of \(E\) is \(r(D_1-D_2)/(j-r)\) with true nonzero numerator. In fact, at equal gap \(Q_1-Q_2=3(a_1-a_2)(a_1+a_2-r)\), a unit by signed-root cleanliness. The coefficient of \(g\) in the other derivative is \((r_4-r_3)j/((j-r_3)(j-r_4))\), nonzero at \(j=r\). Thus \(g\) has a simple pole at \(r\), and \(s\) a pole on the additive cover above \(r\). The expansion (2) still gives its leading terms as \(j\to r\), since \(j-r=O(s^{-2})\). The ratio \(\nu_2/\nu_1\) tends to 1, but the other ratio tends to
\[
 \frac{r_4/(r+2r_4)}{r_3/(r+2r_3)},
\]
which differs from 1; or it has a zero/pole if one \(r+2r_i=0\). This prevents a common nonvertical component. If both edges have an internal equal gap and their two gaps differ, additive equality already confines \(j\) to finitely many values: equality of two distinct simple-pole functions is not a rational identity. Thus nonvertical internal gap equalities are gone as well.

## 3. Vertical common lines: fixed first edge and source gap leave constantly many opposite edges

Fix a nonzero source gap \(j\) different from the four target gaps, as required on the live chart. A vertical common component is a full \(s\)-line at this fixed \(j\), not merely a high-amplitude finite subset. Both original comparisons must therefore hold identically in \(s\).

### 3.1 Both edges have unequal internal gaps

Assume no cross-gap match, so all four target gaps are distinct. Equality of the coefficients of the nonconstant \(g\) gives
\[
 z_2+z_3=z_1+z_4=Z.
\]
At most one gap can satisfy \(j+2r_i=0\), so by (2) such a gap would give an unmatched pole order, impossible. Matching leading Laurent terms in (2) now gives
\[
 \frac{z_2 z_3}{1+3Z+9z_2z_3}
 =\frac{z_1 z_4}{1+3Z+9z_1z_4}.
\]
The products differ because equal sum and equal product would identify the two underlying sets of gaps. Therefore \(Z=-1/3\), and \(z_3=-1/3-z_2,z_4=-1/3-z_1\) fix both opposite gaps in terms of \(E,j\). The next coefficient of (2) fixes
\[
 t_4=c\,t_3+b,\qquad c=z_1/z_2\ne0
\]
for a known \(b\), since \(1+3z_4=-3z_1\) and \(1+3z_3=-3z_2\). The constant term of the additive comparison is \(\sum_i\epsilon_i z_i D_i=0\), where \(\epsilon=(-1,+1,+1,-1)\). As each \(D_i=r_i(r_i^2+3t_i^2+4\kappa)/4\), this is quadratic in \(t_3\) after the linear substitution. It has at most two solutions unless identically zero, in which case its linear coefficient forces \(b=0\).

It remains to rule out an identity in the free \(t=t_3\) on that last branch. Equation \(\nu_4/\nu_3=\nu_2/\nu_1\) is an identity in \(s\), and we regard the left side as a rational function of \(t,s\), with \(t_4=ct\). If one of \(2j+r_3,2j+r_4\) vanishes, the two target-side orders in (3) differ, excluding any nonzero constant in \(t\). Otherwise the \(1/t\) term of the normalized ratio (3) is
\[
 3(r_4/c-r_3)+2s\left(\frac{r_4-j}{c(2j+r_4)}-\frac{r_3-j}{2j+r_3}\right).
\]
The coefficient of \(s\) vanishes only if \(z_1+z_2=1/3\), by \(z_1\ne z_2\) and the fixed formulas for \(z_3,z_4\). In this exceptional case the constant term is still nonzero, since
\[
 r_4/c-r_3=
 -j\frac{(6z_2-1)(9z_2^2-3z_2+1)}{(3z_2-2)(3z_2-1)(3z_2+1)}.
\]
The denominators are units by the live gap formulas, \(6z_2-1\ne0\) since \(z_1\ne z_2\), and the quadratic has discriminant \(-27\) nonsquare at \(q\equiv2\bmod3\). Thus the function is nonconstant in \(t\). Clearing the bounded-degree denominators and comparing any nonzero \(s\)-coefficient leaves only \(O(1)\) actual values of \(t\).

### 3.2 Internal equal gaps

If just one edge has an internal equal gap, the coefficient of \(g\) in its additive derivative is zero, whereas the coefficient for the other is nonzero at this live \(j\). Thus a vertical identity is impossible.

Suppose both pairs have internal equal gaps \(r,r'\) respectively, with \(r\ne r'\). If exactly one is \(-j/2\), its own ratio has leading constant \(t_{\rm first}/t_{\rm second}\ne1\), whereas the regular pair has leading 1. Distinct chords with identical gap have distinct sums by root privacy. Both cannot be \(-j/2\) without a cross-gap match. Thus both are regular.

Let \(z'=r'/(j-r')\). Equality of the next \(1/s\) coefficient in (2) gives \(t_4-t_3=C(1+3z')\), \(C=(t_2-t_1)/(1+3z_1)\ne0\). Additive equality also gives
\[
 z'(D_3-D_4)=-\frac{3r'z'}4(t_4-t_3)(t_3+t_4)=B_E
\]
with \(B_E\ne0\) known. This determines \(t_3,t_4\) rationally in \(r'\). To show nonidentity, formally send \(r'\to0\); then \(t_4-t_3\to C\), while \(t_3+t_4\) has a pole of order two. By (3) at generic fixed \(s\), \(\nu_4/\nu_3\) tends to 1 as a function of \(r'\). But \(\nu_2/\nu_1\) is not identically 1 as a function of \(s\), since its \(1/s\) coefficient is nonzero. Hence a nonzero bounded-degree coefficient polynomial in \(r'\) must vanish, leaving only \(O(1)\) opposite gap/sum pairs.

In both cases each residue chord lifts to at most one physical chord and its companion exact difference has \(M^{o(1)}\) completions. For any fixed horizontal edge \(E\) and source gap \(j\), this proves an \(M^{o(1)}\) menu of \(F\) **before** summing over all actual centers. Summing by the actual centers' gap classes for each \(E\) costs \(M^{o(1)}L\), not \(M^{o(1)}LK\): each center contributes to just one gap in each finite role. Over all \(E\) the vertical component incidence is at most \(M^{o(1)}KL\). The bounded number of isolated Bézout points for remaining \((E,F)\) has the usual \(M^{o(1)}K^2\) cost.

## 4. Within-book routing and the remaining global coverage gate

The genuine high-center lower has \(LK^{2-o(1)}\) common-heavy-base incidences on each \(K\)-book with \(L\ge K^\eta\), for a fixed \(\eta>0\), with native weights dyadically comparable as in the original extraction. Remove the \(O(K)\) resonant column pairs; the \(O(K^{3/2}+K)\) ordinary or reflected cross-denominator pairs; the \(M^{o(1)}K\) all-forward-tangent pairs; the \(M^{o(1)}KL\) live vertical component incidences; and the isolated source points. These are all power lower order (after choosing the subpower exponents small relative to \(\eta\)). The remaining near-quadratic set of different base pairs must have an actual **cross gap or cross \(\lambda\)** between one record from \(E\) and one from \(F\). With the chosen slot orientation and the fixed translation, a named pair of those two physical records reads its originating pair of bases. Thus there are \(K^{2-o(1)}\) different literal original rectangles with this match on the same genuine \(p,q,i,i',h\) book, not merely witness multiplicity. This conclusion does not need a shared global \(b_e\).

For that output the projected \(M^{o(1)}n^5\) upper is genuinely global across native books: five roots read the chosen cross match and its mate (one or two residues), \(q\mid h\) attaches from the full first quartet, and \(p\) attaches from the exact nonzero upper-score difference between the two literal outer records. That difference is nonzero because their synchronized q-columns differ. Their original rows and level are read from the same pair and its attached primes. If one fixed direction is selected per original book, there is no subsequent multiplicity of regenerated books. Thus this method settles the high-center subcase on any bank-level family of high-center structured books with \(\sum_{\rm books}K^2\gg n^{5+\delta-o(1)}\) (or its correctly normalized weight analogue using the original marked census).

What is **not** proved is obtaining that aggregate coverage from a **single** large book, nor that the opposite low-center/two-center/coherence routes also supply it. A subpower proportion of each book is harmless only after showing it approximates the scale of the original book being charged. The present argument removes the old unknown local exceptional resultant from the *high-center* density argument and positions exactly the aggregate transfer still needed. It does not solve stationary small-excess extraction or the global theorem.

The exact reflection and expansion identities are checked in `experiments/support_cross_base_vertical_and_internal_alias.py`.
