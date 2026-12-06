# The full fixed-orientation cross-ratio cannot have a small early squareclass menu on thick true defect slices

This uses the same fixed \(U_i\) in [the two-orientation estimate](support-native-two-orientation-cross-ratio-dispersion.md), but **does not select the better of two orientations**. On any late true exact raw-defect slice of size \(\ge n^\lambda\) (arbitrarily small fixed \(\lambda>0\)), the complete fixed-orientation \(U\)'s rational squareclass cannot be predicted from a short menu given the *early quartet, the exact cubic level and the exact late defect*. The normalized bound sums the actual slices at their original weights. The remaining thin-defect sector is not paid.

## 1. Common prime factors of the two literal one-gap pieces

Use one fixed physical orientation with early gaps \(j,k\), late gaps \(J,K\), common true scalar \(t=f(x)-f(y)-f(u)+f(v)\ne0\). The late ordinary defect is \(a=J-K\), and the early one \(a_E=j-k\). The true compensated word is
\[
 U=V_1V_2,\qquad V_1=(j-J)/(k+J),\quad V_2=(k-K)/(j+K).
\]
Only real defined, nonzero words are at issue. If a prime divides one of the two integer factors of \(V_1\) (before cancellation) and one of those of \(V_2\), the four possible pairings force respectively
\[
 a\equiv a_E,\quad a\equiv2j,\quad a\equiv-2k,\quad a\equiv a_E
 \pmod p.
\]
For instance \(p\mid j-J,j+K\) gives \(J=j,\ K=-j\bmod p\). Hence the prime is in
\[
       B_E(a)=(a-a_E)(a-2j)(a+2k). \tag{1}
\]
Given \(a\), at most \(Ln\) true early rows have \(B_E(a)=0\), by the three fixed-degree gap-plane line estimates at the true \(t\). They cost the same relative factor \(Ln/|\mathcal R_t|\) upon summing the original late slices. In particular one must not assume they never occur on individual records.

If \([U]\) equals a nominated early signed squareclass \([d]\), then all odd valuation primes of \(V_1\) are in \(dB_E(a)\): any odd valuation outside the predicted support would have to be matched by an odd valuation of \(V_2\), and (1) then applies. The conclusion is the menu of **all signed squarefree divisors of \(dB_E(a)\)**, not just \(d\) times divisors of \(B_E(a)\). A prime of \(d\) may belong only to the second piece. This is a legitimate \(L\)-entry menu once the early row and \(a,t,d\) are fixed, using an actual polynomial-height representative \(d\) (if no such representative exists the prediction cannot match a real \(U\)). Therefore it suffices to pay the unary literal piece \(V_1\), but with the right source size for the true late \(a\)-slice.

## 2. Strong late one-gap dispersion on exact defect slices

At fixed \(t,a,J\), the actual \(K=J-a\) is fixed. Let the two late raw midpoints in doubled coordinates be \(S=X+Y,\ T_0=U_0+V_0\). The exact cubic equation is
\[
   3J S^2-3K T_0^2
       =4t-J^3+K^3-4\kappa(J-K). \tag{2}
\]
Employ the one-sign injective physical chart and the usual nonzero signed gaps. On the branch where the right side is nonzero, a fixed \((t,a,J)\) has \(L\) actual completions uniformly, by the factorization or binary Pell bound. For clarity, multiply by \(3J\) to write a norm equation with polynomial-height nonzero norm. In the nonsquare case embeddings of the polynomial-height physical solution are polynomial-height in the same \(M\); principal ideals of the fixed norm occur at most divisor-many in the maximal quadratic order, and within a generated ideal any two solutions differ by units. Imaginary units have bounded cardinality and the real unit stride in log embeddings is bounded below by an absolute positive constant, so the box contains \(O(\log M)\) associates. Passing to the maximal order is an upper bound. In the split case use ordinary divisors. This is uniform as \(J,K\) and the field vary.

If the right side of (2) is zero, then \(J S^2=K T_0^2\). Given a genuine upper chord the integer \(J S^2\ne0\) (positive physical roots) is fixed. Then \(K\) divides it, and \(T_0\) follows at bounded cost. Globally there are \(Ln^2\) such late rows across all \(t\), and \(Ln^4\) scalar products with any actual early partners because a fixed \(t\) has at most \(Ln^2\) rows. These are discarded once, not once per defect value or probe.

Thus on any late real fixed-\((t,a)\) subroster **of size \(n^\alpha\)**, rather than \(n^{1+\alpha}\), the true unary \(J\) distribution has collision average
\[
             \ll L/n^\alpha+\log Q/Q
\]
over prime \(p\asymp Q=n^\beta\), with \(\beta\ll\alpha\). The exact collisions use (2), and nonzero actual differences attach \(O(1)\) probes, as in the [original unary lemma's Section 2](support-original-unary-gap-words-and-curve-resultant.md#2-direct-unary-moment-without-two-gap-independence). Markov and removing hot cells yields late native cap \(p^{-1+\eta}\), without asserting any late raw two-slot dispersion. The early shore remains a genuine thick fixed-\(t\) roster, so its two branches \(j,-k\) and their alias condition use the earlier \(Ln\) exact-line estimates. The same unary high moment therefore gives a power saving for \(V_1\) with true early and target subrosters of these **different** sizes, even with arbitrary bounded separate weights.

## 3. Return to the original measure, with no defect-name multiplier

For scalar \(T\ge n^{5+\delta}\), discard light early exact \(t\)'s as usual, and on each retained \(t\) consider the true late slices \(\mathcal R_{t,a}\) of size at least \(n^\lambda\) after the norm-zero deletion. These slices and their ordinary defect labels are actual, and fixed before the pair. For each first probe \(p\asymp Q\), partition true early and late subrosters by their ordered raw residues at \(p\). Choose \(\beta\ll\min(\delta,\lambda)\), so at most \(O(Q^4)\) type labels in each shore create a power-small deletion of original weight on types below the respective thresholds \(n^{1+\delta/4}\) and \(n^{\lambda/2}\). Condition on the first physical type-pair, and apply §2 at the second prime \(\ell\). The first phase is constant on a true type-pair, apart from the early prediction itself, which is a legal early weight. The second-prime exceptional prime fractions are summed with the **actual type-pair sizes**. The standard squared prime average now excludes a power-small early menu for the literal \(V_1\), even when it is supplied from \((E,t,a)\).

For the original \(U\), use precisely the menu in §1 and take the union over the desired earlier short \(U\) menu. The sum over all the genuine late defects is already \(\sum_{t,a}|\mathcal R_t|\ |\mathcal R_{t,a}|\le T\), so no further cardinality factor in \(a\) is incurred. There exists \(c=c(\delta,\lambda,C)>0\) such that, on all these true original thick-defect products, the \(U\)-class forecast event for a menu of \(n^c\) entries costs \(O(Tn^{-c})\). This holds for a **specified orientation** and can restore true outer attachment multiplicity \(M^{o(1)}\).

The permission for the predicting menu to depend on the actual late defect is explicit and does not give a free new selector in a different old signed operator. On thin \(a\)-slices the powers of \(n\) required for the late \(J\) dispersion may be absent; (1) alone gives no early four-root forecast on them. Conversely this note does not force a full \(U\) forecast. It closes only the stated inverse branch, not the original eighth moment.

[Exact checks](../experiments/check_support_cross_ratio_defect_slice_forecast.js) verify all four covariants and the return of the actual repeated-prime support to (1), together with the literal nonpure cubic identity (2).
