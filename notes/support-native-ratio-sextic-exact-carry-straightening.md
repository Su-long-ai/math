# A literal carry straightens the supplied ordinary-sum-ratio sextic

This gives a limited integer bridge for the [modular genus-four quadric sextic](support-native-elliptic-sextic-frontier.md#5-a-modular-quadric-obstruction-and-a-true-exact-ratio-payment). It does not assert that an arbitrary native fan supplies an exact quadric, a bounded-degree curve, or a ratio of its ordinary sums modulo \(p\).

For pure cubes let a fixed real native cell have \(p>3\), \(t\ne0\), \(p\mid t\), and \(C\ne0\bmod p\), as in the [actual two-fan supplier](support-native-two-private-same-carry-matching-fans.md). Use homogeneous coordinates \(S=x+w,\ S'=y+z,\ g=x-w,\ g'=y-z,\ T=1\) for literal records, so their exact difference reads
\[
 S^3+3Sg^2-(S')^3-3S'(g')^2=4tT^3.
\]
Assume the records under consideration additionally have a **supplied** exact projective hyperplane and quadric surface in it, and that the hyperplane modulo \(p\) has the ordinary-sum relation \(S'=a S\) with \(a\ne0,\ a^3\ne1\). All rows must be clean and p-private as in the supplier. This assumption deals with the full physical quadruple, not just an auxiliary congruence on polynomial predictions.

## 1. Carry straightening to one more prime digit than the true \(t\)-valuation

The primitive quadric in the hyperplane must reduce to a scalar multiple of
\[
 Q_a=(a^3-1)S^2+3a(g')^2-3g^2 .
\]
Indeed the private reductions all lie on the smooth geometrically integral degree-six genus-four curve
\[
 Q_a=G_C=0,\qquad G_C=S^3+3Sg^2-4C T^3
\]
of the earlier modular construction. More than twelve distinct reductions make the primitive nonzero reduced quadric vanish on this curve, and its ideal in degree two is the span of \(Q_a\). Here and below the complete intersection is scheme-theoretic: \((Q_a,G_C)\) is a regular sequence, its affine part is generically reduced by the biquadratic separable function field construction, and it has no curve component at infinity missed by that construction. Its arithmetic and geometric genera both equal four.

Write \(e=v_p(t)\ge1\). We show that the **true primitive hyperplane** has the congruence
\[
 S'\equiv a_* S\pmod {p^{e+1}}
\]
as an equation in \((S,S',g,g',T)\), with its \(S'\)-coefficient normalized to one. Thus all three genuine cross coefficients of \(g,g',T\) are divisible by \(p^{e+1}\), not just the values of the equation on the sampled rows. This holds whenever there are more than eighteen distinct private reductions in the supplied surface at the exact \(t,C\). If using a separate carrier-extraction step below, keep its larger constant threshold as well.

At a step \(1\le r\le e\), the true linear equation and true quadric are in the form
\[
 S'=a_r S+p^r\ell,\qquad Q_{a_r}+p^r R=0 ,
\]
over \(\mathbb Z_p\), with \(\ell\) linear and \(R\) quadratic in the four remaining homogeneous coordinates. The base step follows from the primitive reductions just described. The coefficient of \(S'\) can be inverted since it is a \(p\)-unit. Substitute in the true difference, divide by \(p^r\), and reduce to get
\[
 J= S R-3\ell(a_r^2 S^2+(g')^2)-4(t/p^r)T^3 =0\bmod p .
\]
All sign conventions here follow by expanding the exact difference with the chosen positive orientation of \(t\). Since \(J\) is cubic and the clean reductions are distinct, more than eighteen implies \(J\) vanishes identically on the modular sextic. Thus \(J=\mu G_C+Q_a L_1\) for a linear \(L_1\). At the quadric vertex \(S=g=g'=0,T=1\), this forces \(\mu=(t/p^r)/C\bmod p\). Along the two lines \(S=0,Q_a=0\), the \(T^3\) terms now cancel and we obtain \(\ell(g')^2=0\). Therefore the linear \(\ell\) vanishes on both lines, so \(\ell\equiv b S\) modulo \(p\).

Absorb \(b S\) into \(a_{r+1}=a_r+p^r b\); this is the genuine hyperplane upgrade. If \(r<e\), then \(\mu=0\). The same identity gives
\[
 S\left(R-3b(a^2S^2+(g')^2)\right)\equiv0\bmod Q_a .
\]
As \(\gcd(S,Q_a)=1\), the bracket is a scalar multiple of \(Q_a\bmod p\). In the true quadric, replacing \(a_r\) by \(a_{r+1}\) changes \(Q_{a_r}\) by \(3p^r b(a_r^2 S^2+(g')^2)\bmod p^{r+1}\), so a unit rescaling of the whole equation gives \(Q_{a_{r+1}}+p^{r+1}R_+=0\). This closes the induction without requiring any higher score-digit equality for \(C\). At \(r=e\), only the final hyperplane straightening is needed.

The same true hyperplane and quadric at one fixed \(p,t\) cannot carry two such large private fans at \(C\ne C'\). At \(r=e\) the common \(J\) does not vanish identically on the quadric, because at its vertex its value is \(-4t/p^e\ne0\bmod p\). Its section on the quadric has degree six, and cannot contain both different sextic curves. This is a genuine exact-carry exclusion on one **supplied surface**, stronger than the purely modular intersection statement.

## 2. Low-height finish and extraction from an already supplied degree-six curve

If the primitive *integer* hyperplane coefficients on \(g,g',T\) have absolute values below \(p^{e+1}\), they must be zero. Then the literal ratio \(S'/S\) is fixed. This costs only \(M^\epsilon\) in a p-private row, since the common scale of the two sums divides \(4t\) and each fixed \(S\) determines \(g^2\bmod p\) from \(C\), as in the earlier exact-ratio payment. This use of a true height cap cannot be replaced by a bound on the reduced coefficients modulo \(p\).

In the critical case \(M\asymp p^2\), one can avoid a separate low-height hypothesis in this supplied-surface case when \(v_p(t)\ge5\) and \(K\ge M^\nu\) true records are retained. Indeed choose the projection to three raw coordinates which leaves out the largest absolute spatial normal coefficient of the hyperplane; the fourth coordinate then has Lipschitz constant bounded in those three. Partition the three physical intervals into \(O(K)\) boxes with a sufficiently small absolute proportionality constant. One box has at least ten of the actual private rows. By [the affine-plane exclusion](support-native-rational-carrier-and-plane-exclusion.md#2-any-supplied-affine-2-plane-has-at-most-nine-clean-residues), four points there are affinely independent. Their minors give spatial normal coefficients \(O(M^3/K)\) in primitive integral scale (the fixed change from raw coordinates to sums and gaps only changes constants). Thus \(p^{e+1}\gg M^3/K\) first kills the two gap coefficients. The resulting true ordinary sums then lie on one affine line in \(\mathbb Z^2\). Two distinct sums give primitive spatial/constant coefficients \(O(M)\) and \(O(M^2)\) respectively; now \(p^{e+1}\) kills the constant too. This derives exact ratio in that conditional high-valuation branch. It does not assert that the first-prime supplier produces \(v_p(t)\ge5\).

There is also a way to avoid initially supplying the quadric **if** a geometrically integral degree-at-most-six curve already carries many true private records with the same specified modular relation \(S'=a S,\ a^3\ne1\). Use its semistable normalization and finite special degree budget as in the previous note. Beyond boundedly many intersections, the whole modular genus-four sextic must occur as a special image component. It consumes all six degrees and has genus four; separability or inseparability does not cause a problem since the active map onto the degree-six image must have degree one. Thus the generic geometric genus is at least four and the specialization spans a projective three-space. For the generic normalization, the projective line bundle has degree six and at least four sections. By Riemann–Roch and Clifford, its span is exactly three; genus greater than four would force the equality case of Clifford, a multiple of the hyperelliptic pencil, not birational. Hence its genus is four and the line bundle is canonical. The curve is therefore contained in a true quadric in its true span, since there are ten ambient quadrics and \(h^0(2K)=9\). That span reduces to the given ordinary-sum hyperplane, and the proof above applies. One may first descend the curve to \(\mathbb Q\) when enough literal rational points are supplied: distinct Galois-conjugate degree-six curves cannot share more than 36 of them. This conditional derivation does not extract the low-degree curve from the arbitrary carry matching.

Without a supplied quadric or an equivalent polynomial carry input, the formal next digit from the hyperplane alone is merely
\[
 Q_{a_r}(S,g,g')/p^r \equiv
 \frac{3\ell(a^2 S^2+(g')^2)+4(t/p^r)T^3}{S}\pmod p .
\]
On the actual unit row this division is legal; at the excluded \(S=0\) boundary it can have a pole. Therefore it must not be assumed to be a global quadratic restriction automatically. Buying that polynomial carry, or the true carrier that provides it, from the original weighted supply is the remaining issue.

[Regression](../experiments/check_support_native_ratio_carry_straightening.js) checks the exact expanded integer identity at several prime powers, and independently verifies the rank and forced-linear-coefficient prediction on genuine modular sextic points at three inert primes.
