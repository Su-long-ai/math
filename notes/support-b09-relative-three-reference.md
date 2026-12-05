# Three true references read two relative principal labels over the native prime

This is about one **literal unreversed** B09 word, not two matchings of a short C4 and not a word and its reversal. The input consists of three genuine reference transitions and two *relative* labels. No absolute phase label of the target, extra prime, or rational-to-native Haar substitution is required. The resulting moment estimate averages over all multiplicative characters of the actual old prime; it does not supply a lower for a chosen character.

Let \(f(Z)=Z^3+\kappa Z,\ Q(Z,W)=Z^2+ZW+W^2+\kappa\). For a directed chord \(b=(U,V)\), write \(j_b=U-V,\ d(b)=f(U)-f(V),\ Q_b=Q(U,V)\) and
\[
 \phi(b;(X,Y))=
 \frac{(j_b Q(X,Y)-(X-Y)Q_b)(f(X)-f(U))}
 {(X-U)Q(Y,V)-(Y-V)Q(X,U)} .
\]
For \(E=(a,b)\) and \(F=(c,e)\) at the same true \(T=d(b)-d(a)=d(e)-d(c)\ne0\), set
\[
 H(E,F)=\frac{\phi(a;b)\phi(c;e)}{\phi(a;c)\phi(b;e)} .
\]
This is the inverse of \(V\) in the [original single-checkerboard rational Haar note](https://github.com/Su-long-ai/math/blob/c12634e8da3e002545579d87ece437c4598173bf/notes/support-single-full-word-rational-haar-fans.md); inversion does not change a holonomy-equals-one condition.

## 1. Three-reference relative receiver

Work first over any field \(K\) of characteristic zero or characteristic greater than three. Take fixed live reference transitions \(E_i=(a_i,b_i)\) for \(0\le i\le2\), where \(a_i=(u_i,v_i)\), \(b_i=(U_i,V_i)\); take any nonzero presets \(\lambda_1,\lambda_2\in K\). Require the three \(f(u_i)\) pairwise distinct, the three \(f(U_i)\) pairwise distinct, and the three \(V_i\) pairwise distinct. The individual scores and the needed source kernels are live. At fixed reference level \(T\in K\), which **may be zero in the field**, consider
\[
 d(e)=d(c)+T,\qquad H(E_i,F)/H(E_0,F)=\lambda_i,\quad i=1,2
 \tag{1}
\]
on the original live domain. Its projection to the two coordinates \(c=(x,y)\) has dimension at most one and bounded degree. In particular, outside a bounded list of \(x\)'s, there are at most a bounded number of \(y\)'s over the algebraic closure. All bounds are uniform in the numbers of actual roots and in coefficient heights or characteristic.

To prove this, put \(e=(X,Y)\), \(I=d(e)=f(x)-f(y)+T\), \(k=X-Y\). After cancelling the **same candidate kernel** from the two ratios, the equations read
\[
             \frac{\phi(b_i;e)}{\phi(b_0;e)}
               =\frac{\phi(a_i;b_i)}{\lambda_i\,\phi(a_0;b_0)}
                 \frac{\phi(a_0;c)}{\phi(a_i;c)}
                \qquad(i=1,2).
 \tag{2}
\]
Suppose a live component dominates the \((x,y)\) plane. Over the field with \(x\) transcendental, take a place over \(y=\infty\), with the pole order of \(y\) normalized to 1. This is a finite curve cover in \(y\): for fixed \(c\) and nonzero candidate score, a relative quotient between two distinct lower sources is nonconstant by the [fixed-score relative theorem](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md). One can thus use ordinary algebraic valuations without a characteristic-zero Puiseux theorem.

At this place the right sides of (2) have nonzero residues
\[
                 g_i(x)=c_i\,Q(x,u_0)/Q(x,u_i),\qquad c_i\in K^\times .
 \tag{3}
\]
Indeed the leading upper kernel is \((u_i-v_i)Q(x,u_i)\). Three facts about (3) will be used:
* Both functions and their quotient are nonconstant.
* Their pole sets are disjoint, because the three quadratics are pairwise coprime: if \(u_i\ne u_j\) and their quadratics share a root, subtraction forces that root to be \(-u_i-u_j\); substitution would give \(Q(u_i,u_j)=0\), contrary to \(f(u_i)\ne f(u_j)\). The same applies to the lower \(U_i\).
* The two functions are not Möbius transforms of one another. A transform relating them must preserve their common zero value, so it would force \(Q(x,u_2)\) into the linear span of \(Q(x,u_0),Q(x,u_1)\). The coefficient determinant of those three quadratics is the nonzero Vandermonde in the \(u_i\).

Now list all possible poles of \(X,Y\). The maximum pole order \(r\) is at least 1 by \(I\sim-y^3\). In any chart, if only one lower source hits a special cancellation while the other two have prescribed nonzero leading residues up to the same scale, the ratio of those other two is a fixed constant. This is contrary to (3), including their quotient if the special source is \(b_0\).

**Order exactly 1.** If both leading coordinates \(X/y,Y/y\) are nonzero, they differ because their cubes differ by \(-1\). The determinant \(j_i I/k-kQ_i\) starts with \(j_i I/k\); the switch starts with \(XY(Y-X)\), and the cubic score factor starts with \(X^3\). Thus the lower relative residues are constant \(j_i/j_0\). If just one coordinate is sublinear but still unbounded, expand the switch: for \(X=o(y)\) it starts with \(X Y^2\), and for \(Y=o(y)\) with \(-Y X^2\). Again the lower relative residues are constants.

If \(X\to\beta\) is finite and \(\beta\) is not a source head \(U_i\), the leading switch is \((\beta-U_i)Y^2\); cancelling the same factor from the score leaves the lower residues \(j_i Q(\beta,U_i)\) up to a common scalar. At a zero of one such quadratic the two others are nonzero, so their relative values cannot all be finite nonzero. If \(\beta=U_i\) it affects at most one source; the ratios of the other two are constant as above. In the generic finite-head case any pole of one lower ratio forces a simultaneous pole of the other, because their common denominator \(Q(\beta,U_0)\) has no zeros in common with either numerator. Formally extend a place of the \(x\)-line at a pole of \(g_1\) to \(\overline{K(x)}\). A pole cannot arise at \(\beta=\infty\) because both quadratic ratios have finite nonzero leading limits there. A finite pole forces \(Q(\beta,U_0)=0\) on reduction, hence a pole of \(g_2\), contradicting (3).

If instead \(Y\to\beta\) is finite, for \(\beta\ne V_i\) the switch starts with \(-(\beta-V_i)X^2\). The relative residues are proportional to \((\beta-V_0)/(\beta-V_i)\). At a source tail only one leading coefficient cancels and the two other sources already contradict (3). Otherwise the two ratios are fractional linear in the same \(\beta\), contradicting their non-Möbius relation. This completes \(r=1\).

**Order \(r>1\), primitive.** The leading ratio \(Y/X\) is a cube root \(\rho\ne1\). The switch has common leading term \(XY(Y-X)\), and \(f(X)-f(U_i)\) has common leading term \(X^3\). In the determinant \(j_iI/k-kQ_i\) one term dominates unless \(2r=3\); the result is either constant \(j_i/j_0\) or constant \(Q_i/Q_0\). At \(2r=3\), with \(\zeta=\lim k^2/I\ne0\), the ratios are
\[
                    (j_i-\zeta Q_i)/(j_0-\zeta Q_0).
\]
If some but not all leading coefficients vanish, they cannot have all relative residues nonzero finite. If all vanish, the curvatures \(Q_i/j_i\) coincide, so the determinant factors are exactly proportional and may be cancelled on the live locus. Otherwise the two ratios are fractional linear functions of the same \(\zeta\) (or a constant), again excluded.

**Order \(r>1\), parallel.** Now \(Y/X\to1\), \(k\) has pole order \(3-2r\), and the determinant starts with \(3j_i X^2\). In the literal switch put \(Y=X-k\); its two leading \(X\)-coefficients are exactly
\[
 -(k+2j_i)X^2+
 [k^2+k(3U_i-V_i)+V_i^2-U_i^2]\,X.
 \tag{4}
\]
The constant term is of degree at most two in \(k\). If \(k\to\infty\) or \(k\to0\), the relative residues are fixed constants. If \(k\to\zeta\ne0\), the relative residues are proportional to \((\zeta+2j_0)/(\zeta+2j_i)\), unless some leading constants in the switch vanish. Vanishing for a proper nonempty subset gives unequal orders and is incompatible with (3). All can vanish only when the gaps are a shared \(j\ne0\) and \(\zeta=-2j\). Then the second coefficient in (4) tends to \(-3j(U_i+V_i)\). If \((k+2j)X\) is unbounded the relative residues are again constants; if it tends to \(\eta\), they are proportional to
\[
                 (\eta+3j(U_0+V_0))/(\eta+3j(U_i+V_i)).
\]
All cannot vanish here (equal sums and equal gaps would make the sources equal). A proper subset cannot vanish for the same order reason. The resulting two ratios are nonvarying or Möbius related. This also contradicts (3), and closes the valuation proof.

Elimination of the original cleared equations with their open live conditions (equivalently adjoin an inverse for the product of excluded factors) gives bounded complexity uniformly in \(K\). Thus the non-dominant projected carrier has only boundedly many vertical lines; away from their \(x\)'s each target \(x\) has \(O(1)\) \(y\) values. This inference does not freeze an enclosing carrier or replace the true score level.

## 2. True integer readout and same-native-prime moment

Write \(L=M^{o(1)}\) and let the real source of \(n\) roots have height \(M\) with exact scores as above. In characteristic zero the number of true compatible target rows is \(O(Ln)\). Reveal actual \(x\), choose \(y\) from the bounded algebraic list, then factor the nonzero exact \(f(X)-f(Y)\), at divisor cost. The bounded exceptional actual \(x\)'s are paid by allowing all \(n\) choices of \(y\) and still using the exact score. Do not treat the last arithmetic lift as a bounded algebraic cover.

At an actual marked prime \(p>3\), assume raw residue buckets and cubic-score residue buckets of the physical stock under consideration have cardinality at most \(B_p\). With reference distinctness imposed in that field, (1) retains at most \(O(LnB_p)\) true compatible target rows, on the same integer \(T\). For each actual \(x\) use only \(O(1)\) residue classes of \(y\), each of size at most \(B_p\). For each exceptional \(x\) residue there are at most \(B_p\) actual \(x\)'s; choose any \(y\), then the same exact lower score. In particular \(B_p=1\) on the old injective bank. In a cold small-prime bank, \(B_p\le L(1+n/p)\) suffices; no independent uniform lift is inferred.

Take a fixed genuine \((p,T)\)-roster of scale \(B\) with actual source and target measures \(\mu,\nu\) of maximum atom \(L/B\); allow any static live edge mask. For fixed genuine \(E_0,F_0\) on a live base edge let \(G\) be the bipartite graph of actual rectangles of holonomy one at the same prime:
\[
           H(E,F) H(E_0,F_0)=H(E,F_0) H(E_0,F) \pmod p .
\]
Write \(\rho=\int 1_G\,d\mu\,d\nu\). Draw two actual source rows independently from \(\mu\). Except at probability \(\ll LnB_p/B\), these and \(E_0\) have the required native distinctness: on the exact roster, a fixed raw position costs \(Ln\) rows, by exposing an actual mate and factoring the complementary nonzero score. The same count holds for fixed score residue up to the \(B_p\) bucket. A reference that is not horizontally live with the base has no neighbors in \(G\).

For a good reference pair, any common actual target satisfies (1) with labels \(\lambda_i=H(E_i,F_0)/H(E_0,F_0)\), read from the live base edges. These labels need not be supplied independently; they are fixed in the subsequent count over \(F\). Its \(\nu\)-mass is \(\ll LnB_p/B\) by the receiver. Thus
\[
      \rho^2\le\int\left(\int1_G(E,F)\,d\mu(E)\right)^2d\nu(F)
               \ll LnB_p/B.
\]
Average the same bound for \(\rho\) over the genuine independent \(E_0,F_0\) in the original measures. This gives a power saving on \(B\ge n^{1+\delta}\) for \(B_p=1\), and at small cold primes whenever \(p\gg n^2/B\) by a fixed power.

Equivalently, on that **same native prime** take uniform \(\chi\in\widehat{\mathbb F_p^\times}\), and for any static unit-bounded complex pair decoration \(m\) put
\[
 K_\chi(E,F)=\sqrt{\mu(E)\nu(F)}m(E,F)\chi(H(E,F))
\]
on live edges and zero elsewhere. The fourth Schatten trace and multiplicative orthogonality give
\[
              \mathbb E_\chi\|K_\chi\|_{S_4}^4
                  \ll \min(1,L\sqrt{nB_p/B}).
\]
All target rows and both original measures are unchanged. A fixed additive kernel or mask can be left in \(m\) but the decoration is set before revealing \(\chi\). This is an all-character mean, including the principal character with measure \(1/(p-1)\); it is not an estimate for a prescribed nonprincipal \(\chi\), a comparable signed lower, or the unrestricted scalar proof.

## 3. Complement: two supplied exact absolute labels

If two distinct **true** references each supply an absolute rational label, one can omit the third reference entirely, over \(\mathbb Q\). By the [degree-21 absolute curve theorem](support-b09-exact-curve-trace-packets.md), for fixed \(x\) outside divisor-many heads the two live \(y\)-dominant curves are geometrically integral. A common component would force their \(J-j_b\) equal from the parallel place and their \(J\) equal from the difference of balanced intercepts, so their lower gaps agree. The regular-tail intercept \(-V-J\) then makes \(V\) agree, giving the same actual lower chord \(b\). Their right sides in the one-word equation must then agree as rational functions of \(y\). The normalized \(1/y\) coefficient is
\[
 C_a(x)=2x+2u-v+Q_a/j_a+f'(u)/(x-u).
\]
If the upper heads differ and their derivatives are live these coefficients have distinct poles as functions of \(x\), so they agree at only boundedly many \(x\)'s. If the upper heads agree, the same \(b,T\) and score injection force the upper tails to agree, contradicting distinct references. Bézout at each remaining \(x\) gives \(O(1)\) physical candidates, and divisor-lifting pays exceptions at \(Ln\). The geometric absolute-label argument uses rational Mordell–Weil trace and is not substituted for the characteristic-\(p\) proof of (1).

[A standalone regression](../experiments/support-b09-relative-three-reference.js) checks the switch coefficients, the coprimality/linear independence obstructions in the upper ratios, and exact rank-one counts on a small genuine finite-field bank. Numerical checks are not used as the incidence proof.
