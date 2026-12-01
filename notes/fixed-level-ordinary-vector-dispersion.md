# Predictor-free dispersion under true edge resampling at a cubic level

This note proves expansion in the **physical root-vector difference set**, not in a scalar score or projected chord difference set. No curve, ratio, prime or companion forecast is supplied. The conclusion can turn ordinary vector concentration into a sharp fixed-L bound. It does not, by itself, produce concentration from a heavy scalar moment.

## 1. A true single-anchor 3-root row expands by \(4/3\)

Let \(B\) be any finite set of genuine integer triples on
\[
 S_U:\quad \epsilon_1 f(x_1)+\epsilon_2 f(x_2)+\epsilon_3 f(x_3)=U,
 \qquad f(x)=x^3+\kappa x,\ \epsilon_i\in\{-1,1\}.
\]
Assume no two terms in the three physical roles cancel identically by equality or reflection: forbid \(x_i=x_j\) when \(\epsilon_i=-\epsilon_j\) and \(x_i=-x_j\) when \(\epsilon_i=\epsilon_j\). The usual positive physical supports with genuine opposite-distinctness satisfy this. Then
\[
                        |B-B|\gg |B|^{4/3}.
\]
Constants are absolute and independent of \(\kappa,U\), including when these move. This applies directly to actual completions sharing one physical endpoint in a fixed four-root level.

The top homogeneous ternary diagonal cubic is smooth in the projective plane and hence absolutely irreducible. Consequently the affine \(S_U\) is absolutely irreducible too, even if the affine model is singular. No nonzero translation stabilizes it: its defining polynomials would agree up to a scalar, which is 1 by their equal top part, while their degree-two difference has nonzero coefficients \(3\epsilon_i v_i\) for a nonzero translation \(v\). Thus \(S_U\cap(S_U+v)\) is a union of at most boundedly many bounded-degree curves for each \(v\ne0\).

There are at most three B points on an affine line. Otherwise the line lies in \(S_U\) and has rational direction \(w\ne0\) (because it contains two integral points). The leading cubic \(\sum_i\epsilon_i w_i^3=0\) cannot have all three involved terms nonzero by Fermat exponent three. Exactly two directions are nonzero, with equal absolute values. The quadratic coefficient at any chosen actual base point forces \(\epsilon_i x_i+\epsilon_j x_j=0\) in those roles. This is exactly one of the forbidden cancellations. One nonzero direction is impossible by the same leading coefficient. Thus all lines intersect B in at most three points.

Every irreducible nonlinear curve C of bounded degree has uniformly bounded nonzero difference multiplicities: C and \(C+w\) cannot agree for \(w\ne0\), because then it contains the full line of any point along w (all integer translates lie on it, so every defining polynomial on that line vanishes identically). Distinct irreducible curves have only boundedly many points in common by Bézout.

Let \(b=|B|,D=|B-B|\). Choose a nonzero actual difference v with \(|B\cap(B+v)|\gg b^2/D\), averaging the off-diagonal pairs. If that is bounded, \(D\gg b^2\). Otherwise take one nonlinear curve component of the intersection carrying \(\gg b^2/D\) supported points; its own differences are in \(B-B\) and have bounded multiplicity. Hence \(D\gg (b^2/D)^2\), as asserted.

## 2. Whole fixed nonzero level in four genuine root slots

Let \(A_i\subset\mathbb Z\) be arbitrary, \(\max|A_i|\le n\), and \(B\) any actual finite subset of
\[
 X_L:\quad \sum_{i=1}^4\epsilon_i f(x_i)=L\ne0
\]
in their product. Both common cubics \(f=x^3+\kappa x\), varying \(\kappa\), and a fixed ordinary integral cubic after affine depression are allowed (use its exact nonconstant score; the four signs are balanced in the main application). Put \(b=|B|,\ D=|B-B|\). Let m be any upper bound on the number of actual B points on each affine line, so \(m=n\) always works. Then
\[
 D\gg \min\left\{\frac{b^2}{m},\,\frac{b^{4/3}}{m^{1/3}},\,b^{8/7}\right\}.
\]
For \(b\ge m\), this becomes \(D\gg b\min\{(b/m)^{1/3},b^{1/7}\}\). In particular if actual whole fixed-L blocks have \(D\le Kb\), then either \(b\ll mK^3\) or \(b\ll K^7\). Thus a subpower ordinary vector doubling constant implies \(b\ll M^\eta n\) at the actual fixed score, even in arbitrary physical sparse sets.

First \(X_L\) is absolutely irreducible and invariant under no nonzero translation, by the same top-part and degree-two arguments as in section 1. There is **no affine plane** in \(X_L\), including when its affine model happens to be singular. Indeed on a plane write its four coordinates \(\ell_i(t,s)+c_i\), with linear parts of rank two. Cubes of up to four linear forms with distinct projective slopes are linearly independent in the binary cubic space (Vandermonde after a projective slope change avoiding infinity). Thus the vanishing leading cubic requires each nonzero slope group to have at least two members. Rank two forces exactly two slope groups of size two and no zero direction. In one group write \(\ell_i=\lambda\ell_j\), so \(\epsilon_i\lambda^3+\epsilon_j=0\). The degree-two terms for each group vanish independently, giving \(c_i=\lambda c_j\). Therefore each pair's cubic parts cancel identically. If \(\kappa\ne0\), its affine-linear contribution can be constant only when each of the two independent slopes has zero coefficient, giving zero constant too because \(c_i=\lambda c_j\). For \(\kappa=0\) nothing is left. This contradicts \(L\ne0\).

Now choose a nonzero first actual displacement v with \(\gg b^2/D\) true representations. The intersection \(X_L\cap(X_L+v)\) is a bounded-degree union of surfaces, and it has a component C containing a subset \(B_1\) of \(\gg b^2/D\) actual points. Its translation stabilizers span at most one complex direction: two independent stabilizing directions would put a whole affine plane through any of its points, because every defining polynomial vanishes on the integer grid of translations in the two directions. Thus at most \(m|B_1|\) pairs of \(B_1\) have stabilizing displacements (any such pairs lie on one family of parallel lines). If \(|B_1|\le2m\), the first bound \(D\gg b^2/m\) holds. Otherwise choose a nonstabilizing second actual displacement w such that \(B_1\cap(B_1+w)\) contains \(\gg |B_1|^2/D\) points. The two distinct irreducible surfaces have intersection of dimension at most one and bounded total degree. Choose a component with \(b_2\gg b^4/D^3\) actual points. If \(b_2\le 2m\) (including zero-dimensional components) then \(D\gg b^{4/3}/m^{1/3}\). Otherwise it is nonlinear because lines have capacity m. Its own difference multiplicities are bounded by the nonlinear-curve argument, yielding \(D\gg b_2^2\gg b^8/D^6\), as asserted.

Here the line cap m can also be bounded by \(O(1+\sqrt{P_L})\) where \(P_L\) counts the actual ordered unequal pairs of B on a line **contained** in \(X_L\): every other line has at most three B points, whereas a line with b' actual points contributes \(b'(b'-1)\). This connects the dispersion estimate to the already-known contained-line second moment without assuming every pair lies on a contained line.

For the pure cube on positive physical supports there is an immediate stronger residual: the existing pointwise affine-line theorem pays all actual nondegenerate rational affine line points at each nonzero L by \(O_\eta(M^\eta n)\). Opposite repeats have the same bound by direct binary factorization. Remove these branches before applying this lemma. The residual has at most three actual points on every line (if a contained line had two, it would be rational and already removed), so
\[
                 |B_{\rm residual}-B_{\rm residual}|\gg |B_{\rm residual}|^{8/7}
\]
with no \(m\)-loss. In particular a fixed-score excess beyond \(M^\eta n\) must expand in the actual ordinary vector variables by a fixed power, not merely a power of its excess.

The four-root translate argument also applies to any common polynomial \(P\) of degree \(k\ge3\) with fixed degree, for balanced signed roles and nonzero level. Translate the common root coordinate to remove the degree \(k-1\) term and subtract the constant so that \(P(0)=0\); neither operation changes the balanced level or the difference-set cardinality. The top diagonal form is smooth projectively; both translation and plane arguments remain valid, since at most four distinct projective linear slopes have independent \(k\)-th powers (use the first four Vandermonde rows), and the degree \(k-1\) terms again force the paired intercepts to be proportional when the slopes cancel at degree k. Each group then contributes a univariate polynomial in one of two independent affine coordinates. If the sum is constant, both are constant; \(P(0)=0\) forces both constants zero. This does not extend the pure-cube rational-line deletion to a general polynomial.

## 3. Transfer limit

The vector sets above retain every physical signed root. A Balog–Szemerédi–Gowers conclusion for the **scalar** cubic chord support does not bound \(|B-B|\) in \(\mathbb Z^4\). In fact outside shared endpoints the full vector of **coordinatewise scalar score differences** already distinguishes repeated-edge pairs up to a subpower loss, by four independent binary divisor bounds. Treating a small sum/difference set in one scalar projection as a small physical vector difference set would erase all those fibres. A remaining transfer must control the missing physical directions or use their spread quantitatively; no generic c_L theorem or unrestricted eighth moment is implied by this note.

## 4. Hereditary energy consequence

All set-difference estimates above apply to every subset of the same physical fibre. In particular for the line-removed pure-cube fibre, define its ordinary vector additive energy
\[
 \mathcal E(B)=\#\{(x_1,x_2,x_3,x_4)\in B^4:x_1-x_2=x_3-x_4
                   \text{ in all four physical coordinates}\}.
\]
Then \(\mathcal E(B)\ll_\epsilon b^{3-81/2200+\epsilon}\). To see this, put \(K=b^3/\mathcal E(B)\). [Bloom, Theorem 8](https://arxiv.org/pdf/2501.09470#page=6) gives a subset \(B'\) of size \(\gg_\epsilon bK^{-100/81-\epsilon}\) with \(|B'-B'|\ll_\epsilon K^{100/27+\epsilon}|B'|\). Since the expansion is hereditary, \(|B'|^{1/7}\ll_\epsilon K^{100/27+\epsilon}\). Substituting the size bound gives \(K\gg_\epsilon b^{81/2200-\epsilon}\), after rescaling epsilon. This is a true saving for repeated-edge fourfold ordinary vector differences, not the scalar Fourier energy of the chords. Likewise the three-root row's \(4/3\) expansion gives exponent \(81/1000-\epsilon\) of saving from 3 via the same calculation with 3 in place of 7. The vector-energy estimates do not imply the main scalar eighth bound without a further transfer.
