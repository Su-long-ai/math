# Exact separated quadratic-and-linear score rows after all four sources

**Proved conditional supplement to the [parallel-section theorem](../checkpoints/original-parallel-sections-and-a-fifth-scale-receiver.md).** Fix an integral cubic \(f\), let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(S(x)=f(x)\), and \(T=T_8(A)\). All counted octets satisfy the original exact score conservation. For each four-root source allow an arbitrary nontrivial separated quadratic-and-linear target row chosen after it:
\[
                \sum_{i=1}^4 (a_i S(y_i)^2+b_i S(y_i))=c .
\]
The accepted integer stock satisfies \(N\ll L(n^5+\sqrt{nT_6T})\), \(L=M^{o(1)}\). For the purely diagonal quadratic case with no linear terms there is the stronger pointwise bound \(Ln\) target quadruples per source, hence \(N\ll Ln^5\). A related averaged-prime determinant lift is below. Neither a small menu nor its captured mass is supplied here, so the unrestricted fifth-power theorem remains **OPEN**.

For other fixed polynomial reads omitting slots, use the stronger full [parallel-section theorem](../checkpoints/original-parallel-sections-and-a-fifth-scale-receiver.md), which permits arbitrary intercepts after the fourth target and both linear and nonlinear pair readings.

## 1. Arbitrary separated quadratic-and-linear rows on actual scores

Allow an exact row
\[
                \sum_{i=1}^4 (a_i S_i^2+b_i S_i)=c,\qquad S_i=S(y_i),       \tag{3}
\]
nontrivial on the full score hyperplane \(\sum S_i=z\). The coefficients can be arbitrary and chosen after the source. Only their restriction to that affine hyperplane is relevant. One may assume rational coefficients of height \(M^{O(1)}\): first subtract \(b_4\) times the exact total, then apply a bounded-size integer-minor normal construction to the seven features
\[
                 (S_1,S_2,S_3,S_1^2,S_2^2,S_3^2,S_4^2).
\]
If the set of passing points spans a proper real affine flat, its integer affine basis admits a nonzero rational row of polynomial height containing that flat. Empty families need no row. There is no universal affine feature identity here: eliminate \(S_4=z-S_1-S_2-S_3\); the mixed quadratic terms determine \(a_4\), then the other terms determine all remaining coefficients.

If there are no nonzero \(a_i\), use the exact affine plane case of the parallel-section theorem. If just \(a_4\) is nonzero after permutation, fix \(y_4=w\), and the remaining three scores obey a linear row with fixed total. If their three linear weights are all the same, the square gives at most two possible fourth scores, then at most \(Ln\) targets. If they have two equal weights but not all equal, subtract that common total-weight, solve the exceptional score, and use the binary sum, giving \(Ln\) after summing \(w\). If all three differ, normalize to a fixed direction on the pair \((S(y_2),S(y_3))\) after subtracting a multiple of the known total. The parallel-section theorem permits the right side to include the arbitrary \(S(w)^2\) term after seeing \(w\), and then gives \(L(n^5+\sqrt{nT_6T})\).

If at least two \(a_i\) are nonzero, one can choose a triple, say \(a_1,a_2,a_3\), with
\(D=a_1a_2+a_1a_3+a_2a_3\ne0\).
If one entry of the four is zero, include it and two nonzero ones. If all four are nonzero and every triple determinant were zero, subtracting the first two determinants would give \((a_1+a_2)(a_3-a_4)=0\); the first factor cannot vanish then, and cycling the argument forces all four equal, also impossible. Fix the fourth score \(w\). Eliminate \(S_3=z-w-S_1-S_2\). This leaves a binary quadratic with nonzero determinant and with linear coefficients affine in \(w\). Complete the square in its two variables; the resulting centered right side \(P(w)\) has degree at most two (all heights polynomial). If nonzero, the binary quadratic norm/ideal divisor bound is \(L\), uniformly even for a nonsquare discriminant, bounding generator heights by polynomial size and then counting units. For a split form the same follows from the ordinary product divisor bound.

If \(P\) is not identically zero, there are at most two exceptional \(w\) values. At zero right side the binary solutions form two rational lines, or a single rational point if nonsplit, and each line with \(w\) fixed costs \(O(n)\) by selecting one coordinate on it. Together with all nonzero fibres this gives \(Ln\) targets per source. If \(P\equiv0\), completing the square used two affine-linear transformations in \((S_1,S_2,w)\), so the original test on the true-total hyperplane is contained in a union of two rational affine planes, or a line in the nonsplit case. Apply the parallel-section theorem to those at most two exact plane rows. This handles the full separated case. It does not assert that every quadratic with cross terms admits a nondegenerate binary slice among the four choices of fixed raw slot; that can fail.

## 2. The purely quadratic row also has a per-source bound

Here all \(b_i=0\). Only the case of at least two nonzero weights and an identically zero centered RHS from §1 requires further thought. In the notation of that argument the centered right side is
\[
             P(w)=c-a_4 w^2-\frac{a_1a_2a_3}{D}(z-w)^2 .
\]
The case \(z=0\) consists of only \(O_f(1)\) possible positive-raw records: the fixed cubic is bounded on one side of its positive-raw range and eventually grows without bound in the other direction, so each of four scores in a zero sum remains bounded in terms of \(f\). If \(P\equiv0\) at a nonzero \(z\), its linear coefficient forces \(a_1a_2a_3=0\), and the other coefficients then force \(a_4=c=0\). Only the two nonzero weights of the chosen nonsingular block remain. Thus the original row is \(a_i S_i^2+a_j S_j^2=0\). It gives at most two choices of \(S_i\) for each \(S_j\) and then an exact binary sum on the two remaining slots. This is \(Ln\) per source. The case of one nonzero weight already has the pointwise bound. The non-identically-zero centered RHS was priced in §1.

## 3. The genuine determinant lift works in these feature spaces too

Let \(W(y)\in\mathbb Z^d\) be the seven reduced features of §1 or, for the purely quadratic case, the four squared features. Fix which feature family is allowed before the prime (a subpower list can be split). Suppose at each source a nonzero affine row on these features is chosen **modulo a native \(p\asymp n\)**, in any way depending on source and \(p\). A subpower share of \(T\) accepted on average over a positive-fraction prime bank entails \(T\le n^{5+o(1)}\) at polynomial height.

Indeed maximize per exact total \(z\) and let \(m_z=r_4(z)\) and \(g_{z,p}\) be the accepted target counts. The weighted mean of \(g_{z,p}/m_z\), with \(z\)-weights \(m_z^2/T\), is at least \(n^{-o(1)}\); Jensen preserves this at its \((d+1)\)-st power. Any \(d+1\) accepted feature vectors have zero affine determinant modulo \(p\). A nonzero true integer determinant of these fixed features has polynomial height and is divisible by only \(O(1)\) primes in the dyad; this error averages to \(n^{-1+o(1)}\) in the normalized moment. Finally let \(G_z\) be the maximum number of targets in a **true** affine feature hyperplane. In any dependent ordered \((d+1)\)-tuple, the first dependent point lies in the affine span of its predecessors; that span has dimension at most \(d-1\) and is contained in a true rational hyperplane. Thus there are at most \(d\,G_z m_z^d\) dependent tuples, repetitions included. It follows that \(\sum_z m_z G_z\ge T/n^{o(1)}\). The extracted rows are within §1 or §2, and the claimed bound then pays them. This is a determinant lift of a supplied test, not an argument that the original Vieta pair or eighth-moment excess supplies that test.

## 4. A different row whose direction may be chosen even after a fifth root

After seeing the four source roots and the actual fourth target \(w\), the other three target scores have known total \(\sigma=z-S(w)\). Define their two symmetric features
\[
               X=\sum_{i=1}^3 S_i^2,\qquad Y=\sum_{i=1}^3 S_i^3 .
\]
**Any active exact line \(aX+bY=c\)** preserves at most \(L\) ordered true triples, uniformly in \(\sigma\), even when the direction as well as the offset is chosen after \(w\). Consequently these exact tests cost \(Ln^5\). The averaged modular analogue below also permits the direction to change after \(w\), unlike an arbitrary pair reading in the parallel-section argument.

If \(b=0\), exact total plus exact squares gives a positive definite binary quadratic form after eliminating one score, at divisor cost. If \(b\ne0\), depress the cubic \(bS^3+aS^2\): shift each **score** by \(a/(3b)\) and clear fixed denominators, obtaining a prescribed sum of three cubes and a prescribed sum of their score inputs \(U_i\). Then
\[
             (\sum_i U_i)^3-\sum_i U_i^3
                     = 3(U_1+U_2)(U_1+U_3)(U_2+U_3).
\]
The product is known. A nonzero product is at divisor cost and determines each of the three shifted scores after its signed factorization. A zero product gives one fixed unshifted two-score sum (the shift may depend on the row), paid by the true binary divisor bound, and then the remaining score is fixed. Each score has bounded actual raw multiplicity. For arbitrary real coefficients use polynomial-height integer minors from at most two distinct integer feature points on the line, or a fixed-coordinate row if there is only one feature point. Thus the bound is uniform in the declared row heights.

For a prime bank \(p\asymp n\) at polynomial height, suppose the active line \(aX+bY=c\bmod p\) may change arbitrarily after \(p\), the source, and \(w\). Let \(\eta=\mathbb E_p N_p/T\). Then
\[
                       \eta^3\ll L n^5/T+O_{f,C}(\log(3n)/n).                 \tag{4}
\]
As before a fixed positive fraction of the bank works; on a bank of \(K\) distinct such primes replace the last term by \(O_{f,C}(1/K)\). For a subpower of tests per source and \(w\), take the largest surviving single test before using (4). In particular subpower averaged true capture implies \(T\le n^{5+o(1)}\).

Indeed let \(m_z=r_4(z)\) and \(m_w=r_3(z-S(w))\) for the selected source total \(z\). Sample a source with weight \(m_z/T\), then its actual fourth target with weight \(m_w/m_z\). This samples the correct true normalization independently of the prime. Conditional capture \(g/m_w\), where \(g\) is the number of passing triples, averages to \(\eta\). Jensen cubed counts three independent passers in a genuine fixed-\((z,w)\) fibre. Their integer feature determinant vanishes modulo \(p\). Any nonzero determinant has polynomial height and only \(O(1)\) divisors in the native prime bank, even though the line choices vary. The number of ordered triples of truly collinear feature vectors in the whole fibre is at most \(O(L m_w^2)\): two distinct points determine an exact line; coincident first points have at most \(L\) real records in their feature fibre, since even one active line through them has the proved bound. Thus the exact normalized loss inside each nonempty fibre is \(O(L/m_w)\). Its averaging weight is \(m_w/T\) for each actual pair of source and fourth root. There are at most \(n^5\) such pairs, giving (4). No Vieta or original excess assumption is used to create such a direction.

[Repository finite regression](https://github.com/Su-long-ai/math/actions/runs/48998701933/job/150709965125) checked the full completed-square identity on 1,152 true nonpure Markoff four-root slices, the identically-zero centered-RHS split into two exact planes, and 8-by-8 reduced-feature determinants on the same exact score level. Among mod-adaptively retained examples it certified 187 zero and 674 nonzero actual determinants, all zero only after reduction at their selected prime as appropriate. It separately checked 60 exact symmetric feature/centering identities on twelve true Mahler triples, where 516 selected modular collinear triple tests had nonzero ordinary determinant. All are finite checks of arithmetic and coordinate conventions, not tests of asymptotic supply.
