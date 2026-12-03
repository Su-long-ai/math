# Exact pair-gcd pitches and primitive resultant content for a true ternary displacement

This is an arithmetic refinement of [the physical vector incidence cut](support-true-ternary-noncube-physical-displacement-incidence.md). It supplies a conditional saving on one actual vector displacement, not a claim that the native two score primes of a rooted flower divide its coordinate gaps.

Consider actual positive \(x,x+u\in[1,M]^3\) with \(\sum x_i^3=\sum(x_i+u_i)^3=L\), pure noncube \(L\). Assume distinct multisets, as holds on a root-disjoint star. Write \(u=dv\) with \(d>0\) and \(v\) primitive. For \(i,j,k\) distinct set \(g_i=\gcd(v_j,v_k)\). The positive \(g_i\)'s are pairwise coprime where all \(v_i\ne0\), since \(v\) is primitive. The exact normalized shift equation is
\[
\sum_i v_i[3x_i^2+3d v_i x_i+d^2v_i^2]=0.
\]
Consequently \((v_i,g_i)=1\) gives
\[
3x_i^2+3h_i x_i+h_i^2\equiv0\bmod g_i,\qquad h_i=d v_i.
\]

## Local pitches

For \(p^e\parallel g_i\), put \(a=v_p(d)=v_p(h_i)\). For \(p>3\) complete the square, e.g. \(12(3x^2+3h_i x+h_i^2)=(6x+3h_i)^2+3h_i^2\). If \(e>2a\), roots occupy at most two residue classes modulo \(p^{e-a}\), with \(v_p(6x+3h_i)=a\) and (p)-adic derivative of valuation exactly \(a\); the unit square-root count gives this directly. If \(e\le2a\), there is just the class \(x_i=0\bmod p^{\lceil e/2\rceil}\) (as \(h_i\) has sufficient valuation). At \(p=2\), the equivalent square congruence on \(2x+h_i\) modulo \(2^{e+2}\) gives at most four classes of pitch at least \(2^{e-\min(a,\lfloor e/2\rfloor)}\) after converting \(2x+h_i\) back to \(x\). At \(p=3\), use \(4(3x^2+3h_i x+h_i^2)=3(2x+h_i)^2+h_i^2\). If \(e>2a\), \(a=0\) is immediately impossible and for \(a>0\) the unit equation would require an odd valuation \(2a-1\) of a square. Otherwise the pitch is at least \(3^{\lceil(e-1)/2\rceil}\). Combining gives \(M^\epsilon\) residue classes modulo a pitch
\[
R_i\ \ge\ \frac{g_i}{3\prod_{p\mid g_i}p^{\min(v_p(d),\lfloor v_p(g_i)/2\rfloor)}} .
\]
Each possible true \(x_i\) fixes the other two cubes' sum, whose positive completions cost \(M^\epsilon\) by the factorization through their sum. Thus a single pitch gives
\[
 r(u)\ll_\epsilon M^\epsilon(1+M/R_i).
\]
If \(u\) itself is primitive, then all prime factors of \(g_i\) are \(1\bmod3\): if cubing is invertible modulo \(p\), two of the coordinates being unchanged modulo \(p\) would force the third to be unchanged too, contradicting \((u_i,g_i)=1\). This excludes \(p=2,3\) as well. Hence in that branch \(R_i=g_i\) with nonramified roots throughout.

A displacement with one zero coordinate is already \(M^\epsilon\): the other two components must have opposite sign. If their sum is zero the roots are swapped and that is not used. Otherwise, after centering the exact difference is a binary quadratic norm equation
\[
 3u_i(2x_i+u_i)^2+3u_j(2x_j+u_j)^2=-(u_i^3+u_j^3)\ne0 .
\]
The fixed-degree uniform [binary norm/divisor argument](support-true-ternary-noncube-plane-cuts.md#2-divisor-arguments-with-height-uniformity) counts the two roots (if the homogeneous quadratic splits, use its two linear divisor values), and the exact level gives the last root. This argument is unnecessary when every coordinate is already private.

## Exact primitive content after compressing two coordinates

Assume now \(u\) primitive and all three components nonzero. Geometrically split shift sections have a bounded count, so consider a geometrically integral sextic shift section. Project to the first two coordinates, forgetting \(x_3=z\). As [already checked](support-true-ternary-noncube-physical-displacement-incidence.md#coefficient-sensitive-one-shift-bound) this is birational and the plane image has degree six. Keep any one true root class \(x_1=a_1+g_1 X,\ x_2=a_2+g_2 Y\) from the preceding congruences. The original box becomes an integral \(X,Y\)-box of side lengths \(O(M/g_1),O(M/g_2)\). Let \(E(X,Y)\) be the resultant in \(z\) of the exact cubic score and exact quadratic shift after this substitution. The cubic is monic in \(z\). The resultant cuts this irreducible degree-six curve, with no extra nonconstant factor.

For \(p^e\parallel g_1\), each coefficient of the substituted quadratic is divisible by \(p^e\). Dividing that quadratic by \(p^e\), modulo \(p\) it has the form
\[
\alpha X + q_0(Y,z),\qquad \alpha\ne0.
\]
Indeed the constant in the original first coordinate has already passed the residue condition, the \(X^2\) term gets \(p^{2e}\), and the \(X\) coefficient of the quotient is a unit by the nonramified derivative. The score cubic modulo \(p\) is independent of \(X\) and still monic in \(z\); the resultant of this cubic and \(\alpha X+q_0\), as a polynomial in \(X\), therefore has unit leading coefficient \(\alpha^3\) at \(X^3\). (Use the product over the three geometric roots, with multiplicity.) Thus the content of the original \(E\) has **exact** \(p\)-valuation \(3e\), even when every top homogeneous term other than the suppressed ones resonates. Interchange \(X,Y\) for \(p\mid g_2\). At all other primes the top-form argument from the preceding note shows a total content factor bounded absolutely: the leading form, before the harmless factor \(3^3\) from the integral quadratic, is
\[
u_3^3(g_1^3X^3+g_2^3Y^3)^2+
 (u_1g_1^2X^2+u_2g_2^2Y^2)^3 ,
\]
and the two scales are units there. In particular the coefficient of \(X^3Y^3\) after clearing primitive content has absolute size \(\gg |u_3|^3\), since its numerator is \(2\cdot 3^3 u_3^3 g_1^3g_2^3\).

Apply [CCDN, Corollary 4.2.4](https://msp.org/ant/2020/14-8/ant-v14-n8-p09-s.pdf) to this primitive sextic of top height \(\gg |u_3|^3\); its coefficient logs are \(O(\log(2M))\). There are only \(M^\epsilon\) residue-class pairs, and the third positive root is unique. Uniformly,
\[
\boxed{\ r(u)\ll_\epsilon M^\epsilon\!\left(1+
  (M/\min(g_1,g_2))^{1/6}|u_3|^{-1/12}\right).\ }
\]
It is valid after any permutation of roles for the geometric estimate, without changing the supplied arithmetic labels. Since \(g_1g_2\mid u_3\), if two pair-gcds are \(M^{1/2-o(1)}\), then the whole displacement is \(M^{o(1)}\), regardless of genus or quadratic/cubic leading resonance. No native link forcing such pair-gcds is included here.

For orientation on imprimitive extensions, at \(p>3\) in the nondeep case \(e>2a\) the same exact content argument holds with pitch \(p^{e-a}\) and the quotient derivative still a unit. If \(e=2a'\le2a\), pitch \(p^{a'}\) gives a unit \(X^2\) term of the divided quadratic, hence again exact content \(p^{3e}\). For \(e\) odd and \(e\le2a\) the pure \(X^6\) top coefficient bounds excess content by at most \(p^3\) after \(p^{3e}\) is removed. These local statements do not replace the primitive global formula: branch losses from ramification and from \(2,3\) must be tracked separately.

## Genuine two-sided resonance regression

Use the disjoint triples \((117,210,94)\) and \((13,175,185)\) at noncube level \(L=11\,693\,197\), with primitive shift \((-104,-35,91)\) and pair-gcds \(g_1=7,\ g_2=13\). Both quotient cube sums vanish modulo the respective prime, so the disappearance of these prime factors cannot be attributed to nonresonant leading forms. The [exact experiment](../experiments/ternary_shift_pair_gcd_content.py) checks that the resultant content is \(3^3(7\cdot13)^3\), with exactly the claimed native pitch exponents.

This example is a genuinely smooth genus-four section, not a singular specialization. In centered midpoint coordinates \(Z_i=x_i+u_i/2\), the affine quadratic is \(3\sum u_i Z_i^2+\frac14\sum u_i^3=0\), and the score is \(\sum Z_i^3+\frac34\sum u_i^2 Z_i=L\). At a singular intersection the ratios \(Z_i/u_i\) solve one quadratic with product of roots \(1/4\), so they are \(t/2\) and \(1/(2t)\) with \(t\ne0\). Group the cube coefficient sums as \(A,B\). After possibly inverting \(t\), \(A\) is one of the three singleton coefficients, or the total if all ratios agree. The two equations become \(3At^4+(A+B)t^2+3B=0\) and \(A(t^6+3t^4)+B(1+3t^2)-8Lt^3=0\). The regression excludes their common nonzero roots in all groups. At infinity gradient dependence would require a nonempty subset of displacement cubes to sum to zero, impossible for these coefficients. Smoothness plus connectedness of the projective complete intersection gives geometric integrality, and adjunction gives genus four. This is one bona fide fixture; it does not demonstrate a growing high-multiplicity counterexample.
