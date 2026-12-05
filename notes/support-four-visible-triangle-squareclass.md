# Four raw visible roots pay arbitrary squareclass forecasts on the hidden triangle

Original positive scalar counting, not a new prime-law assertion. Fix any four actual visible positions of the eight-root equality. Of the four other positions choose three (the hidden triangle); leave the fourth honestly unknown. Every nonempty parity word on the twelve literal raw/cubic pair ports of that triangle has a power-small mass when its exact signed squareclass is forecast in a short menu from the four visible integers. The extra unseen root is used in a genuine weighted Gram. The arbitrary **five**-visible forecast may know that root and is not covered for a word spanning several missing pairs. The main unrestricted scalar bound remains open.

## 1. Global populations of hidden-triple classes

Work on the original one-sign injective tail for \(f(x)=x^3+\kappa x\). Let \(L=M^{o(1)}\), with fixed powers of \(M\) allowed in all finite-degree arithmetic. A hidden triple \(X=(x,y,z)\in A^3\) has physical signed subtotal \(s=\epsilon_1 f(x)+\epsilon_2 f(y)+\epsilon_3 f(z)\). Denote by \(m_s(d)\) the number of actual internally distinct triples at \(s\) for which the given nonzero word \(W\) has signed squareclass \(d\). Put \(N_d=\sum_s m_s(d)\).

For words with at least two edges, we claim \(N_d\ll Ln^2\) for **every** signed class \(d\). If the word uses only one unordered pair, the [all-fifteen class analysis](https://github.com/Su-long-ai/math/blob/8fca77c1bcebfe5f15b4a925cde4d92a4b4ff146/notes/support-all-fifteen-internal-pair-squareclasses.md) already gives the needed stronger summed profile for that pair; for the two single raw degree-one words it need not give this individual \(N_d\) bound. The one-pair case of the final four-visible conclusion instead follows directly from the stronger five-visible theorem there. In the rest of this note the word uses **at least two** different unordered pairs.

Choose a middle vertex \(z\) incident to two nonempty edge words. Fix the other two genuine raw roots \(x,y\). Reduce each incident edge word modulo squares in the four-generator basis \(R_\pm,Q_\pm\) of the classification. The polynomial \(P_{x,y}(z)\) consisting of the two reduced incident words has degree between 2 and 12 and is squarefree outside bounded exceptional anchors. For detail:
* Raw roots in the two blocks lie in \(\{\pm x,\pm y\}\), with distinct absolute anchors since the physical roots are distinct on the one-sign tail.
* An incident quadratic is \(z^2+bz+b^2+\kappa\) with \(b\in\{\pm x,\pm y\}\). Its two roots fail to be simple only when \(-3b^2-4\kappa=0\). The distinction between same-anchor raw/quadratic factors is the gate in the preceding classification.
* If quadratics with different \(b,c\) share a root, it is \(z=-(b+c)\), and \(b^2+bc+c^2+\kappa=0\). If a raw root \(a\) of one block is a root of the other block's quadratic, \(a^2+ab+b^2+\kappa=0\). Both quadratic forms are positive definite before the fixed constant term; only finitely many bounded anchors can occur. Allowing \(O_\kappa(n)\) exceptional \((x,y)\)'s costs at most \(O_\kappa(n^2)\) triples per class.

The third edge if present is a nonzero fixed multiplier \(C_{x,y}\). Thus the actual class condition amounts to
\[
                        u^2=d\,C_{x,y} P_{x,y}(z)
\]
after exact removal of square factors, with polynomial heights and the obvious choice of nonzero representatives. Degree 2 uses a binary quadratic norm of fixed nonzero value. For degree at least 3 use [Evertse–Silverman, Theorem 1(b)](https://ir.cwi.nl/pub/1788/1788D.pdf), which bounds the number of such integral \(z\) in terms of the degree of a field containing three distinct roots, the size of the relevant set \(S\) of places, and the 2-rank of its ideal class group. Take \(S\) over the rational primes dividing the nonzero discriminant and the twist (including 2 and infinity), so the discriminant is an \(S\)-unit. The two quadratic discriminants are \(-3x^2-4\kappa\), \(-3y^2-4\kappa\); the polynomial splits over their multiquadratic compositum \(K\) of degree at most four.

The required variable-field 2-rank bound is uniform. The maximal everywhere-finitely-unramified elementary-2 extension of \(K\) is finite and Galois over \(\mathbb Q\), because \(K/\mathbb Q\) is Galois and the Hilbert class field quotient is characteristic. Its full Galois group is a 2-group, ramified only over the rational primes of \(\operatorname{disc}(K)\), apart from the harmless infinite condition. The minimal generator number is the dimension of its elementary-2 quotient, at most \(1+\omega(\operatorname{disc}(K))\) by the possible squareclasses of its quadratic subfields. Schreier's bound on the subgroup of index \([K:\mathbb Q]\le4\) gives \(\operatorname{rk}_2\operatorname{Cl}(K)\ll1+\omega(\operatorname{disc}(K))\). Nothing about varying odd class torsion is used. All relevant discriminants have polynomial height, so Evertse–Silverman gives \(M^{o(1)}\) possible \(z\)'s for fixed anchors and class. Sum the two actual anchor choices to prove \(N_d\ll Ln^2\). Also \(\sum_d N_d\le n^3\) since every nonzero literal word has one signed class.

## 2. Four-visible forecast and the honest unknown fourth root

Write the original signed known-four score as \(-t\). The complementary true quartet has signed score \(t=s+\epsilon f(v)\), where \(v\) is the fourth unseen root, not an auxiliary reference. Let \(Q_d(t)\) be its original histogram for internal triangle class \(d\). Allowing \(v\) to equal another physical root only increases an upper count; or retain true internal distinctness throughout. If two such quartets at the same \(t,d\) have the same \(v\), their triangles have exactly the same \(s,d\). If \(v\ne v'\), take the two actual triangle records first: they prescribe the exact nonzero score difference of \(v,v'\); the true binary divisor estimate bounds those lifts by \(L\). Therefore
\[
             \sum_t Q_d(t)^2
                 \ll n\sum_s m_s(d)^2+L N_d^2 .
\tag{1}
\]
In particular no class label or exact subtotal for the unknown triangle is enumerated in the unequal-\(v\) term. An internally distinct true triple at fixed \(s\) costs at most \(Ln\), by exposing one actual root and then its exact nonzero binary complement. Hence \(\sum_s m_s(d)^2\le Ln N_d\). Together with \(N_d\le Ln^2\) and \(\sum_dN_d\le n^3\), (1) gives
\[
                              \sum_{t,d}Q_d(t)^2\ll Ln^5 .
\tag{2}
\]

Let \(A_t\) be the genuine known-four count at exact \(-t\). At each actual known quartet allow an arbitrary known-only menu of \(J\) signed classes, which may depend on its exact subtotal. The total accepted original mass is
\[
  \ll \sqrt J \sum_t A_t\Big(\sum_d Q_d(t)^2\Big)^{1/2}
  \ll L\sqrt J\,n^{5/2}\sqrt{T},\qquad T=E_8(A).
\tag{3}
\]
Here \(\sum_t A_t^2\le T\) for any fixed signed four-root configuration; the Gram variables are the original two physically appropriate shores. At \(T\ge n^{5+\delta}\) and any \(J\le n^{\delta-\eta}\), (3) is power-small. Any actual positive submask reduces the numerator and does not renormalize it. In particular if an ostensibly five-visible menu has a union of only \(J\) classes over all choices of the fifth root at fixed early quartet, it is paid by (3). One cannot infer that union bound for arbitrary genuine fifth-root-dependent forecasts.

## 3. A remaining second-order distinction

There is a direct paired cancellation whenever two genuine missing triples at the same \(s\) have the same exact signed raw sum \(h=u_1+u_2=u'_1+u'_2\) in two corresponding slots. The signed roots have distinct absolute values so \(h\ne0\). For different third roots \(z,z'\), the identity
\[
       f(u_1)+f(u_2)=f(h)-3h\,u_1u_2
\]
makes \(h\) a divisor, up to a fixed factor, of the true nonzero cubic difference \(f(z)-f(z')\). Once \(z,z'\), then \(h\), are fixed, the difference of \(u_1u_2\)'s is fixed. The two pair gaps satisfy an integer difference of squares by \((u_1-u_2)^2=h^2-4u_1u_2\); they and all four roots lift at divisor cost. Thus all such distinct-third-root pairs cost \(Ln^2\) already irrespective of the triangle word. If the third roots agree, the pair is determined up to permutation by \(h,s\), a trivial physical diagonal. This does not control the main class collisions where the corresponding pair sums genuinely differ. In particular (2) is a four-visible statement and cannot be inverted to the five-visible Gram bound \(\sum_{s,d}m_s(d)^2\ll Ln^3\).

[Exact regression](https://github.com/Su-long-ai/math/blob/bf15d73b179b491d8bc5d69d1be5a6df5f28f740/experiments/support-four-visible-triangle-squareclass.js) checks 4050 multi-edge parity words, 675 two-anchor polynomial checks, and true Gram ledgers for raw path, full raw triangle and mixed triangle words in pure cubes and \(\kappa=5\). It includes the actual private missing quartet \((4,5;6,8)\) and visible quartet \((15,12;9,17)\) at exact \(t=-539\), where the raw path has class \(2\). No numerical check asserts the asymptotic density.
## 4. Structured dependence on the fifth-visible subtotal

There is a separate genuinely five-visible family that can be paid. Allow a nonzero rational function \(P(s)\) of fixed degree with polynomial-height coefficients, applied to the exact missing subtotal \(s\). Replace \(P\) by numerator times denominator for squareclasses and require both to be nonzero at the actual \(s\). For any fixed such polynomial, the modified word \(\widetilde W(X)=W(X)P(s(X))\) still has whole-corpus class populations \(N_d\ll Ln^2\).

To prove this, fix the two original outer roots \(x,y\) of §1. The native middle polynomial \(G(z)\) has at least two simple roots over the same degree-at-most-four multiquadratic field \(K\). Except for \(O_D(n)\) pairs, none of these native roots is a root of \(P(\epsilon_3 f(z)+\epsilon_1 f(x)+\epsilon_2 f(y))\): for a native root \(\alpha\) depending on \(x\), fix \(x,\alpha\) and this condition is a nonzero polynomial equation of degree at most \(3D\) in \(y\); do the reverse for a root from the other anchor. This also shows why allowing the coefficients to be chosen from the middle root or the outer pair would change the proof. The exceptional pairs cost \(O_D(n^2)\) per class as before.

Let \(H(z)\) be the product middle polynomial after this modification. It need not split over \(K\), and the roots coming from \(P\circ f\) need not be simple. Use two distinct surviving native simple roots \(\alpha,\beta\in K\) only. Outside primes dividing the twist, denominators, the relevant discriminant of \(K\), or the nonzero algebraic norms of \(H'(\alpha),H'(\beta)\), any prime ideal dividing \(z-\alpha\) divides no other factor of \(H(z)\); similarly for \(\beta\). Thus their individual valuations are even outside this \(S\)-set on every actual squareclass solution. The two relevant root differences and all bad quantities have polynomial height. The same multiquadratic 2-rank bound gives \(L\) possibilities for each \(K\)-squareclass. For each occurring class choose an actual integral representative \(d_1=z_0-\alpha\), \(d_2=z'_0-\beta\), at polynomial height. Writing \(z-\alpha=d_1 u^2,\ z-\beta=d_2 v^2\), put \(U=d_1u,\ V=d_2v\), both integral since their squares are integral. Then
\[
                  d_2 U^2-d_1 V^2=d_1d_2(\beta-\alpha)\ne0 .
\]
This is a bounded-degree quadratic norm (or split factorization) of fixed nonzero value; ideal divisors and bounded-height units give \(L\) choices. In particular after adding the scalar polynomial we did **not** apply a 2-rank estimate to its new cubic splitting field. Summing the actual outer anchors proves the asserted \(N_d\) bound for the modified word.

Consequently:
* An arbitrary four-visible signed class forecast multiplied by \([P(s)]\) is paid by (3), with \(\widetilde W\) as the internal word. If \(P\) comes from a fixed global list of size \(B\) and each four-visible menu uses at most \(J\) pairs of forecasts/polynomials, the same Cauchy proof on the joint label \((P,d)\) costs \(L\sqrt{JB}\,n^{5/2}\sqrt T\).
* Independently, a five-visible menu of at most \(J\) values \([P(s)]\), with the fixed-degree functions' coefficients read from any **three or fewer** original visible roots, costs \(LJ n^5\) over all genuine records. Fix those \(r\le3\) roots and one polynomial: the preceding argument leaves \(Ln^2\) true hidden triples of the modified class \(1\), summed over all \(s\). At each such \(s\) the remaining \(5-r\) original visible roots have at most \(Ln^{3-r}\) completions by exposing all but a real nonzero binary complement. Sum the \(n^r\) prefixes. The entire known-five dependence through \(s\) is retained, not turned into a false per-level four-visible claim.

The unrestricted function of the fifth root still need not be a bounded-degree function of \(s\) from this menu. The [extended regression](https://github.com/Su-long-ai/math/blob/683fa439a1f28b5133ffa3501eff3e4aa6f66258/experiments/support-four-visible-triangle-squareclass.js) checks both a true raw path multiplied by \((s-89)(s+3)\) and a true mixed triangle multiplied by \(s+32\), including the exact composition collision gate on actual outer anchors and both original weighted Gram ledgers.
