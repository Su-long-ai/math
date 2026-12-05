# Width one in a physical gap, and changing genuine bilinear pair forecasts at every level

This gives a new exact row-cap and a genuinely **pairwise** application. On every nonzero exact level, a supplied surface of any fixed total degree that is linear in one of the two *ordinary raw gaps* has only \(M^{o(1)}n\) true rows. The coordinate is not the moving curvature and “linear” refers to the physical gap in the raw \((j,k,G)\) variables.

One can therefore pay arbitrary changing bilinear predictions in width-one features of both complete physical rows, on the original eighth-moment measure at almost all primes of any fixed polynomial-scale bank. The coefficients may depend on the exact level as well as on the prime. In particular one controls **all value bins together** for a changing nonconstant rational output, and one can also pay a short list of genuine relative horizontal forecasts. This does not supply any such forecast on the arbitrary scalar excess.

## 1. All fixed-degree exact polynomials of width one in a physical gap

Use a true row \((x,y;u,v)\) on the actual level \(t\ne0\), and \(f(s)=s^3+\kappa s\), \(j=x-y,\ k=u-v,\ G=f(x)-f(y),\ I=G-t=f(u)-f(v)\). The gates are \(j k G I\ne0\), with the original roots in \(A\subset[1,M]\) (fixed normalization is harmless). For a known nonzero score, an actual binary chord costs \(L=M^{o(1)}\): its nonzero gap divides that score, and the score/gap is a quadratic in the ordinary sum. This exact readout, not a finite-field algebraic-degree assertion, is used below.

**Claim.** For every nonzero supplied
\[
                      k R(j,G)+S(j,G)=0                      \tag{1}
\]
of fixed degree and polynomial coefficient height, the number of true rows is \(O(Ln)\). This includes every polynomial linear in one physical gap, with all other exponents subject only to the degree bound. The other gap is obtained by interchanging the two actual chords and sending \(t\) to \(-t\).

First, any exact nonzero polynomial \(C(j,G)=0\) in just the first chord data already costs \(O(Ln)\). Fix the actual upper head \(x\), put \(G_x(J)=f(x)-f(x-J)\), and substitute \(C(J,G_x(J))\). This is not identically zero in \((x,J)\): for \(J\ne0\), \(G_x(J)\) is a genuine quadratic in the free head. Thus only a bounded menu of actual \(x\)'s can make it the zero polynomial in \(J\). Generic \(x\) has boundedly many \(J\), and the opposite chord is read from its exact nonzero score. For the bounded exceptional \(x\)'s choose the upper mate among the \(n\) actual values. This also pays the cases \(R\equiv0\), \(S\equiv0\), or \(R(j,G)=0\) on a hit of (1).

For the rest define rational functions in formal \((J,G)\)
\[
             K=-S(J,G)/R(J,G),\qquad Y=(G-t)/K .
\]
Their true evaluations are the raw gap \(k\) and the **integral** lower curvature \(I/k=u^2+uv+v^2+\kappa\). Substitute \(G=G_X(J)\) over \(\mathbb Q(X)(J)\). If either reduced rational function has a nonconstant denominator in \(J\), write it using coprime numerator and denominator over \(\mathbb Q(X)\), clearing coefficient denominators by a common polynomial in \(X\). The resulting degree bounds and polynomial heights follow from fixed-size polynomial gcd/subresultant linear systems; no arithmetic of a splitting field is used. Exclude the bounded roots of the coefficient denominator, leading coefficient and nonzero resultant in \(X\). For every other actual \(x\), the specialized denominator is nonconstant and its value at a true \(j\) divides the specialized numerator, because the corresponding \(K\) or \(Y\) is integral. It is also nonzero there: the specialized cross-multiplication identity and nonzero resultant exclude a simultaneous zero. The integer resultant then gives \(L\) choices of the denominator value and boundedly many \(j\)'s for each. Exceptional heads are paid by choosing the actual upper mate and then an exact opposite score, as above.

Otherwise \(K,Y\in\mathbb Q(X)[J]\), with product \(I_X(J)=f(X)-f(X-J)-t\). This cubic is irreducible over \(\overline{\mathbb Q}(X)\): after replacing \(J\) by \(X-W\), the polynomial \(f(X)-f(W)-t\) is a geometrically irreducible plane cubic. A line factor other than vertical would have \(W=\alpha X+\beta\), whose leading cubic and quadratic coefficients force \(\alpha^3=1,\beta=0\), then whose constant term contradicts \(t\ne0\); a vertical line is impossible. Apply Gauss's lemma in the monic \(W\) variable. Thus at least one of \(K,Y\) is independent of \(J\). Because it came from \(\mathbb Q(J,G)\), it is invariant under \(X\mapsto J-X\), which fixes \(J\) and \(G_X(J)\) for the odd depressed cubic. A function of \(X\) alone satisfying \(A(X)=A(J-X)\) with independent \(J\) is constant. If \(K\) is constant choose one actual lower endpoint and read the upper chord from its known true score. If \(Y\) is constant, the true lower chord lies on the positive definite Eisenstein norm \(u^2+uv+v^2=Y-\kappa\). The right side, if valid, is a nonzero positive integer of polynomial height; the elementary divisor bound in \(\mathbb Z[\omega]\) gives \(L\) lower chords, then the actual upper score is known. This proves the claim.

The exact result differs from the [single homogeneous bidegree sector](https://github.com/Su-long-ai/math/blob/main/notes/original-every-quadric-gap-gap-score-surface.md#3-the-remaining-quadratic-surfaces-are-all-true-two-chord-curves): it is a width assertion in **one original gap**, not a bound in curvature coordinates. All quadrics are already handled in [the exact two-skew-boundary theorem](https://github.com/Su-long-ai/math/blob/main/notes/original-every-quadric-gap-gap-score-surface.md). One can even add \(JKG\) to the complete affine quadratic vector: if both skew restrictions vanish, the quadratic part is linear in \(K\), hence the claim applies; if a skew restriction is nonzero, use the same prior arbitrary-degree boundary lemma. There is no corresponding proof here for a general polynomial of width at least two in both physical gaps.

## 2. From one exact cap to an original pair-tensor cap

Let \(A_t\) denote any retained roster of complete true four-root rows at exact \(t\); \(U_t=|A_t|\). The total \(\sum_tU_t\le n^4\) and \(\sum_tU_t^2\le T=E_8(A)\) are the original unweighted positive normalization. A prescribed subset of its true edges only decreases the upper count. The bounded zero-score and \(t=0\) cuts may be treated separately by the binary receiver, as usual. Below every prime-attached comparison is at the **same exact level**.

Choose a fixed list \(Z\) of formal monomials of bounded degree in \((J,K,G)\) whose nonzero linear combinations of polynomial coefficient height all have the exact \(Ln\) row-cap. For example use all width-one monomials from §1, or all quadrics with \(JKG\) appended. The two shores can use different such lists \(Z,W\). Every nonzero matrix \(B\) over \(\mathbb Q\) of polynomial height satisfies
\[
  \#\{(E,F)\in A_t^2: Z(E)^{\mathsf T}B W(F)=0\}
                         \ll L n U_t.                            \tag{2}
\]
For each \(E\) outside the exact radical vector condition \(Z(E)^{\mathsf T}B=0\), this is one exact nonzero polynomial in \(F\) of the type just paid. The radical \(E\)'s themselves satisfy a nonzero exact polynomial from one nonzero column of \(B\), so they too cost \(Ln\) possible \(E\)'s, even with every \(F\) allowed. This checks the case of coefficients that cancel after the full actual source has been fixed, without pricing another arbitrary private root.

The feature vector may consist of the whole ordered tensor \(Z(E)\otimes W(F)\), or a prescribed \(b\)-dimensional space of independently chosen bilinear forms in it. In the second case a fixed \(t\)-dependent basis of polynomial height is allowed (clear its coefficient denominators first), and every nonzero combination still satisfies (2). Use actual pair feature vectors of height \(M^{O_b(1)}\). There is no formal upper bound for a *different* matrix for every individual \((E,F)\). The chosen actual matrix, or small menu of matrices, may vary with \((t,q)\) and depend on the whole original positive stock.

## 3. Changing relative predictions, with no per-bin name cost

Let \(\mathcal Q\) be any bank of \(\mathcal P\) primes at fixed polynomial scale \(Q\ge n^\nu\), \(\nu>0\), \(M\le n^C\). For each \((t,q)\) allow \(J_0\) nonzero modular linear predictions in the \(b\) pair-features; assign covered real pairs to one of their valid comparisons. Put \(e_{t,q,s}\) for the disjoint assigned masses. Fix \(t\), let \(H_t=C_2 L n U_t\) be the cap from (2), and use the same greedy determinant principle as in [the older changing *row* forecasts](https://github.com/Su-long-ai/math/blob/main/notes/original-changing-modular-forecasts.md), **now on whole original pairs**:
\[
             \sum_{q,s}(e_{t,q,s}-H_t)_+^b
                        \ll L U_t^{2b}.                          \tag{3}
\]
Indeed, choosing the next actual complete pair outside the rational span of the previous independent feature vectors excludes at most \(H_t\) pairs: a polynomial-height rational normal exists by coordinate minors, and (2) applies to that normal. The resulting determinant is a nonzero rational polynomial-height number, with numerator naming \(O_b(1)\) bank primes. At any one \(q\) its tuple is counted at most once, by disjoint assignment. Both source and target remain the original actual rows throughout. There is no claim of independent randomness of their prime labels.

Hölder in \(q,s\), followed by the true \(t\)-sum, yields
\[
 \mathbb E_{q\in\mathcal Q}\sum_{t,s}e_{t,q,s}
     \ll L\left[J_0 n^5+
        \left(\frac{J_0^{b-1}}{\mathcal P}\right)^{1/b}T\right]. \tag{4}
\]
It is an upper bound on the worst choices of all formulas simultaneously: choose the maximizing formula/menu at each \((t,q)\) before applying (3). Thus at a typical single prime in a polynomial-size bank there is a power-saving against a genuinely supplied \(Tn^{-o(1)}\) population when \(J_0\) has small enough fixed-power size. This can be selected before the literal independent offsets in the [one-named-prime supplier](https://github.com/Su-long-ai/math/blob/3573847c4d42bc160b6d749c1d55bf85362d43cb/notes/original-one-prime-dual-order-all-five-roots.md), without moving the original level or changing the pair measures. It is not applied to a prime selected adversarially after atypical phase pruning.

Here are useful instances.

* **All bins together.** For any \((t,q)\)-adaptive nonconstant rational output \(P(Z)/Q(Z)\) with numerator and denominator from the allowed row-polynomial span, its same-output collision weight at \(t,q\) is a single prediction on \(Z(E)\wedge Z(F)\), after retaining the actual nonzero denominators. A constant output (proportional numerator and denominator) is excluded. The entire \(\sum_a r_{t,q}(a)^2\) over all field values is controlled by (4) with \(J_0=1\), **not** by charging one formula for every bin value. A polynomial-valued map is the simpler difference-feature case. The two shores may choose different maps.
* **Arbitrary relation between those label bins.** A two-sided bounded-degree algebraic relation in the two proposed genuinely nonconstant unary values can be used if its nonvertical, nonhorizontal part has bounded fibre degree in each direction. At fixed \(t,q\) apply its Schur bound to the two actual label histograms (Cauchy on the endpoints). Sum over \(t\), then apply (4) to each side's full collision moment. A vertical or horizontal component names one of a bounded number of label values on its constrained side; use the same-side collision square bound there and the unfiltered \(T\) moment on the other side. A relation involving a constant label is paid only if it actually restricts a nonconstant side.
* **A genuine relative horizontal word.** On its actual denominator-live original chart put \(H=N_H/D_H\) where
\[
 N_H=(G-G')(jk-j'k'),\qquad D_H=(j-j')(k-k').
\]
For any forecast \(h=h_{t,q}\), the identity \(N_H-hD_H=0\bmod q\) is a two-feature instance (\(b=2\)): both \(N_H,D_H\) are bilinear on the width-one list \((1,J,K,G,JK,JKG)\), and every nonzero combination satisfies (2). This pays \(J_0\) prescribed \(H\)-values per true \(t,q\) for a typical one-prime full-exponent input, while allowing the values to vary entirely with \(t,q\). The earlier near-uniform \(T/q\) per-value supplier is much smaller than (4); this is **not** a contradiction to it, nor can a near-uniform response be replaced by a short list carrying most of the original stock.

These arguments only cover *supplied* bilinear equations with one coefficient selection per true level and prime (or the stated menus), or actual rational output relations separately described. They do not pay a different predictor for each entire pair, nor count all high-degree exact surfaces. No old-conductor signed upper or unrestricted scalar closure is asserted.

[Verified regression](https://github.com/Su-long-ai/math/blob/c5a27ad82e7b04f94dd890ac986f1617057c0c11/experiments/check_support_width_one_relative_forecasts.js): for \(f(x)=x^3+x\) at exact level \(14740\), it checks both rational denominator charts and the constant true-gap/norm charts, the literal \(H\) tensor and modulus \(47\), and four actual eight-distinct-root pairs on the *nonseparable* modular mask \(j(E)j(F)=42\bmod47\). Their \(4\times4\) pair-feature determinant is the nonzero integer \(-32994\), divisible by 47. This is finite arithmetic evidence for the distinction between a modular forecast and an exact pair constraint, not a new asymptotic supply.
