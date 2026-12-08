# The nontrivial cubic mixed-gap guard lifts to a true raw curve of degree at least 21

**Unrestricted scalar eighth moment remains open.** This sharpens the *supplied exact curve* result of the [mixed native factor](https://github.com/Su-long-ai/math/blob/d64f8be76951b89d91a71e2d058c4906b16cb8d0/notes/support-bihead-mixed-gap-guard-curves.md) and its [rational-pullback companion](https://github.com/Su-long-ai/math/blob/57fdd39e0fed0823f4a33acbef546a7d6105fd60/notes/support-bihead-mixed-gap-cubic-pullback.md). It is not a supply of bounded ratio degree, a transfer of a fresh mark into the old additive or Mellin phase, or a global \(Ln^5\) bound.

Use the same source-side genuine fixed head and mixed label
\[
 G=G_a(j)=f(a)-f(a-j),\qquad \rho=r/j,\qquad f(X)-f(Y)=G-C,\qquad r=X-Y.
\]
Here \(C\ne0\), \(j,r,G,G-C\ne0\), and actual raw coordinates have absolute height \(O(M)\). The target side has \(\rho=k/s\); use the reciprocal equation there so it has the same form. Take a supplied common geometrically integral curve \(P(G,\rho)=\sum_{i=0}^{e}A_i(G)\rho^i\), of fixed bounded degree, with coefficients in \(\mathbf Q\). At fixed degree a non-geometrically-integral rational irreducible factor has only boundedly many rational points (they lie on the intersection of distinct geometric components). The previous corner and monomial lemmas already handle the cases where one of the four corners is absent or either boundary polynomial is a monomial. For ratio degree three the remaining case has
\[
 G(G-C)\mid A_0,A_3,\qquad A_1(0)A_2(0)A_1(C)A_2(C)\ne0.       \tag{1}
\]

## 1. The apparent extra geometric splitting case descends

Let \(e=3\). If \(P(G_a(j),\rho)\) factors even over \(\overline{\mathbf Q}(j)\), it has a linear root. Because \([\overline{\mathbf Q}(j):\overline{\mathbf Q}(G)]=3\), this root identifies the field of the normalization of the curve with the physical mate field over \(\overline{\mathbf Q}(G)\). The arithmetic issue is whether the root descends to \(\mathbf Q(j)\).

For a nonpure cubic, the depressed linear coefficient is nonzero. The two simple finite critical points have different critical values, so the geometric group of the cubic map is \(S_3\): it is transitive by degree, contains a transposition from a simple finite critical point, and contains a 3-cycle at infinity. Thus the fixed geometric mate field of degree three is not normal; two distinct rational-function roots of \(P\) inside that field would put all three there, which is impossible. The one root is invariant under every automorphism of the constants, and descends to \(\mathbf Q(j)\). The rational section price from the previous note applies.

For a pure cubic after rational depression, write \(f(x)=A(x-\gamma)^3+\lambda\). The geometric cubic cover of the normalized \(P\)-curve has exactly two totally ramified branch values \(G_0=A(a-\gamma)^3\) and \(\infty\), and the unique points over them are individually rational by Galois invariance. Its normalization is a rational curve over \(\mathbf Q\) (genus zero with a rational point). Choose a rational coordinate \(z\) with those two points at \(0,\infty\). Necessarily \(G=G_0+c z^3\), \(c\in\mathbf Q^\times\). At any genuine nonsingular rational labelled point with actual \(u-\gamma=a-j-\gamma\ne0\), both \(z\) and \(u-\gamma\) are rational and
\[
                  c z^3=-A(u-\gamma)^3 .
\]
Thus \(c/(-A)\) is a rational cube, and this geometric cover is the physical mate cover over \(\mathbf Q\) itself. The remaining physical points are at a bounded number of singularities or the one exceptional upper score, each with true divisor completion. There is no unmatched cubic twist with many physical integer rows. We can therefore assume absolute irreducibility of the gap pullback, not merely irreducibility over \(\mathbf Q(j)\), in the remaining ratio-degree-three case.

## 2. The physical third variable doubles the gap degree and adds poles

For \(e=3\), set \(d_G=\max_i\deg A_i\). In the geometrically integral case the true raw gap plane curve has equation
\[
              j^{-1}\bigl(j^3 P(G_a(j),r/j)\bigr)=0.
\]
The removed power of \(j\) is exact: the \(r^2\) coefficient before division has one factor \(j\), with \(A_2(0)\ne0\); the \(r^3\) coefficient has at least one, with \(j\mid G_a(j)\). There are no additional vertical factors, since the \(A_i\) have no common zero and substitution at \(j\ne0\) preserves that fact. The resulting primitive polynomial is geometrically irreducible by the assumed irreducibility over \(\overline{\mathbf Q}(j)\). Its total degree is \(D=3d_G+2\) (each nonzero term of \(r\)-degree \(i\) has total degree \(3\deg A_i+2\)), in particular \(D\ge8\).

Assume the fixed head is outside the bounded exceptional set where \(G_a(j)=0\) has a multiple root, i.e. \(f'(a)=0\) or the complementary quadratic \(G_a(j)/j\) has zero discriminant. This is a fixed finite set: in leading-coefficient notation its quadratic discriminant is \((3Aa+B)^2-4A f'(a)\), a nonzero quadratic in \(a\). Deletion on an actual thick head bank uses the original bound \(Ln\) physical rows per fixed head and the \(U/n\) power margin, before any conditional stripe argument. No assertion is made that a fixed critical head itself has the claimed degree.

Put \(N=X+Y\), with \(f(x)=Ax^3+Bx^2+Dx+E\), \(A\ne0\). The true lower arm is the quadratic cover
\[
  3A\left(N+\frac{2B}{3A}\right)^2
                  = \frac{4(G-C)}r-A r^2-4D+\frac{4B^2}{3A}.       \tag{2}
\]
At the branch \(\rho=0,G=0\), \(A_1(0)\ne0\) makes \(\rho\) have exact zero order \(h=\operatorname{ord}_0 A_0\ge1\), by the implicit power series equation. Each of the three simple roots of \(G_a(j)\) yields a distinct place of the gap normalization over this branch. At the two nonzero \(j\)-roots, \(r=j\rho\) has order \(h\); at \(j=0\) it has order \(h+1\). The first term of (2) has exactly that pole order since \(C\ne0\); every other term is regular there. One of these orders is odd regardless of \(h\). Therefore (2) is nonsquare even geometrically, proving the actual raw curve is geometrically integral of degree two over the gap curve.

On its normalization the degree of the projective raw embedding is the sum of the maximal pole orders of its affine coordinate functions, including \(1\); this is the divisor of a generic affine linear form, since only finitely many leading cancellations have to be avoided. The coordinates \(j,r\) are affine linear raw functions, and their contribution pulls back to degree \(2D\). At the three places just considered they have no poles; the new raw roots \(X,Y\) have poles arising from (2). An even pole of order \(m\) on the gap curve gives two geometric lift points with pole order \(m/2\) for \(N\), an odd pole gives one with pole order \(m\); in either case the increment is \(m\). The three places add \(3h+1\). The distinct nonzero finite boundary root \(\rho=-A_1(0)/A_2(0)\), again over \(j=0\), is simple, gives \(v(r)=1\) and contributes one further pole. Hence the true raw degree is at least
\[
                       2D+3h+2\ \ge\ 21.                        \tag{3}
\]
This is stronger than a degree assertion in an auxiliary score plane; (2) uses the third true raw root, with no arbitrary cover factor. At the target use \(R^3P(G,1/R)\) and repeat literally.

The degree argument has a useful wider scope: if any fixed \(e\ge3\) has absolutely irreducible gap pullback, \(A_0(0)=A_e(0)=0\), \(A_1(0)A_{e-1}(0)\ne0\), then the same proof gives \(D=3d_G+e-1\), the same odd pole, and raw degree at least \(2D+3h+e-1\). Indeed the nonzero finite boundary polynomial roots have total multiplicity \(e-2\), so above \(j=0\) their total additional \(r\)-zero order is \(e-2\), whether or not those roots are simple. The descent in §1 is claimed only for \(e=3\).

## 3. Actual count and a degree-21 check

Apply [Castryck–Cluckers–Dittmann–Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109#page=4) to the affine curve in the original three integer raw variables at fixed real head. Its uniform integral point estimate is \(O(D_{\rm raw}^3(\log M+D_{\rm raw})M^{1/D_{\rm raw}})\), so (3) gives \(L M^{1/21}\) genuine rows. The exact coefficients of the fitted curve need not be small. On a sampler with an independent unanchored row and a stripe of size exceeding \(M^{1/21}\) by fixed power, this cuts the whole cubic-ratio class (including the earlier cheap cases) at original absolute weight. At critical \(M\asymp n^2\) the stripe threshold is \(n^{2/21+o(1)}\), not an arbitrary power less than it. The determinant in a general supplied modular board can give higher ratio degree, and a global signed lower beyond self still does not follow.

For the pure cube \(a=1,C=2\) and \(P(G,R)=G(G-2)(R^3+1)+R+2R^2\), the generic gap pullback is geometrically integral: treating \(P\) as quadratic in \(G\) gives an odd discriminant pole at \(R=-1\); its normalization has a simple point over \(G=1\) since \(P(1,R)\) has discriminant \(49\), so \(1-G\) is not a cube in its geometric field. The exact [symbolic regression](../experiments/check_bihead_mixed_guard_raw_degree_21.py) finds gap degree 8 and a raw affine hyperplane section with 21 distinct non-axis points by eliminating \(r\); the only removed resultant factor is \(G_a(j)-2\), the three spurious \(r=0\) intersections introduced when clearing (2). This example and the 3,840 independent finite Laurent-place tests verify the degree accounting, not the existence of many true physical rows on the supplied curve.
