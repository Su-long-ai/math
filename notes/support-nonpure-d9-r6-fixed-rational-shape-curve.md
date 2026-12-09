# A fixed rational shape curve for the whole nonpure \(r\)-degree-six D9 gate

**Main scalar theorem OPEN.** There is a coefficient-independent normalization of every rational one-place raw-degree-nine carrier of degree pattern \((\deg r,\deg W,\deg Z)=(6,9,8)\), including index one and index two. Its actual coefficient space has dimension **at most one** on the retained smooth levels, not merely an expected dimension from residual equations. This turns the remaining classification into the arithmetic of finitely many fixed shape curves. It does not determine their genera or claim that any curve supplies an original signed signal.

## 1. A rational normalization with no root extraction

For an actual rational carrier on
\[
 f(J)+f(K)+f(Z)=\ell,\qquad f(x)=x^3+\kappa x,\quad \kappa\ne0 ,
\]
put \(r=J+K,\ W=J-K\). Take the birational normalization coordinate \(t\) on \(\mathbb P^1\) with its unique boundary point at infinity; it exists over \(\mathbb Q\) since this geometric point is rational on the normalized genus-zero curve. The normalized affine map is polynomial. Write \(W(t)=w_9t^9+w_8t^8+\cdots,\ Z(t)=z_8t^8+\cdots\), with \(w_9z_8\ne0\). Under \(t=aT+b\) and a common **raw** scaling by \(c\), there is a unique choice giving \(W_9=Z_8=1,\ W_8=0\):
\[
 b=-w_8/(9w_9),\qquad a=z_8/w_9,\qquad c=1/(z_8a^8).
\]
No choice of a ninth root, tangent place, or complex conjugate is needed. This is an algebraic change of the shape chart only, not a proposed alteration of the actual physical weight. It replaces \((\kappa,\ell)\) with \((k,l)=(c^2\kappa,c^3\ell)\). In particular \(l^2/k^3=\ell^2/\kappa^3\).

Over \(\overline{\mathbb Q}\), the ordered fixed affine shape space \(Y\) is the coefficient scheme of the identity
\[
 3rW^2+4Z^3+r^3+4k(r+Z)=4l
\]
with the preceding leading coefficients and \(\deg r=6,\ k\ne0\). Restrict to the smooth surface levels; the excluded possibilities have \(l^2/k^3\in\{-4/27,-4/3\}\), from the three critical raw coordinates of the same cubic. They have already the finite-level price. Restricting to the Picard gate's cubic section or the prescribed rational projection index only removes shapes; no such restriction is needed for the dimension bound.

Every triple in \(Y\) is birational onto its geometric image: the index \([\overline{\mathbb Q}(t):\overline{\mathbb Q}(r,W,Z)]\) divides each of \(6,9,8\) by composing the maps to each affine coordinate line, and their gcd is one. Thus no multiple-cover dimension occurs.

## 2. The fixed-shape family really is a curve

For a fixed \(\rho=l^2/k^3\), allow geometric rescaling to \(k=1\); the resulting \(l\) belongs to the two-value menu \(\pm\sqrt{\rho}\). On each of those two fixed smooth cubic surfaces the hyperplane at infinity is the smooth Fermat cubic and \(K_X+D\sim0\). The elementary log-rigidity proof in [the pure fixed-surface lemma, §1](https://github.com/Su-long-ai/math/blob/818d006017e14a23c86b96e3346eca181d47d0a7/notes/support-pure-log-rigidity-all-rational-head-carriers.md#1-fixed-degree-one-place-curves-on-the-one-fixed-surface) only uses those two geometric properties and thus applies verbatim here: this is the fixed-pair argument of [Chen–Zhu, Lemma 3.4](https://arxiv.org/pdf/1602.02204#page=7), not its pure-cubic twisting corollary. One can use the same finite-degree polynomial incidence space and pull back the nonzero logarithmic two-form. A dominant evaluation would restrict to a surface over a parameter curve and have a nonzero logarithmic top form on the total surface. Its line bundle restricts to \(\mathcal O(-1)\) on the \(\mathbb P^1\) fibres. This is impossible. Hence there are only finitely many degree-nine one-place image curves on each fixed smooth pair.

Every one of these geometric images has exactly one shape normalization as above, independent of the raw common homothety and the initial normalized affine parameter. Consequently every geometric fibre of \(Y\to \mathbb A^1_\rho\) is finite. The dimension theorem now gives \(\dim Y\le1\) on the stated locus. Bounds on the number of components and degrees follow from the ordinary fixed-degree coefficient system; no computation of a general affine Groebner basis is needed for this reduction. An irreducible component of positive dimension must dominate \(\rho\); it cannot be an extra family over a fixed normalized level.

In the actual index-two reduction the special equations already paid are [\(\eta=-12d\)](https://github.com/Su-long-ai/math/blob/d12112afbb0dda588bc616da08e7fb7bf8e1c72e/notes/support-nonpure-degree-nine-r6-index2-singular-pivot.md), [\(\eta=0\)](https://github.com/Su-long-ai/math/blob/ce862c3ef052f7b024be38adced45d0fd6d49199/notes/support-nonpure-degree-nine-r6-index2-zero-eta.md), and [\(C_0=0\)](https://github.com/Su-long-ai/math/blob/2d05863c66db53cc15a9ded6de2cf08ea98310e1/notes/support-nonpure-degree-nine-r6-index2-zero-C0.md). This note does not add a result for either surviving generic index-two shapes or any generic index-one shape.

## 3. A precise arithmetic successor

A zero-dimensional component or a fixed geometric genus \(\ge2\) component of \(Y\) has a finite absolute rational shape palette (Faltings on the latter's fixed smooth projective normalization; add the finitely many singular or conjugate-intersection points). It has the old \(M^{o(1)}n^4\) price: each observed \(\rho\) leaves at most two physical \(\ell\)'s for the original fixed cubic. This implication needs no height assumptions. For a genus-one component of \(Y\), polynomial-height normalized charts give \(M^{o(1)}\) possible shapes by the fixed curve's Mordell–Weil lattice and height comparison, also enough for \(M^{o(1)}n^4\). Already supplied polynomial-height parameterizations stay polynomial-height under the displayed rational changes. When only a geometric carrier is supplied, use the [earlier bounded-degree three-mark rational normalization](https://github.com/Su-long-ai/math/blob/24d698a1e46ace47b620cd99bf3a6ac272262942/notes/support-prime-late-fixed-head-rational-degree-gate.md) only in its actual supported-height scope; do not assume three usable small points in an arbitrary sparse carrier. Passing directly through the genus of the **base** shape curve avoids any uniformity problem about varying \(\kappa\).

If a surviving component has geometric genus zero, the genuine fixed-\(\kappa\) test is instead its double cover
\[
     \lambda^2=k/\kappa,\qquad \ell=l/\lambda^3 .
\]
One must examine this normalized cover, not count poles of \(l\) on the base. For example four odd places of \(k\) imply genus at least one on the connected cover by the double-cover ramification formula, but applications at varying \(\kappa\) still need a uniform height/rank theorem, not a separate fixed-curve Mordell–Weil bound for each twist. If the cover remains rational, two or more distinct geometric poles of its actual \(\ell\)-map are the relevant integral-rational-chart gate. Neither genus nor pole condition for the generic components is currently proved.

**Next exact step.** Find a fixed low-complexity plane projection of each remaining component (or a finite-field certificate sufficient to exclude geometric rationality), without dropping vertical/pole components. The [existing pure sextic shape proof](https://github.com/Su-long-ai/math/blob/9c39c7df1c3328bc83ba28dce121244a856a1b53/notes/singular-sextic-shape-faltings-cut.md) uses a true degree-preserving resultant and simple discriminant branches as a model; its polynomial and genus do not transfer. Evaluate rank/genus only on these exact D9 equations and keep true target carriers distinct from a hypothesis that they capture the original excess.
