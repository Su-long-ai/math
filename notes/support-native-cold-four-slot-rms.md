# Genuine native cold stock and a four-slot residue collision saving

This is a positive \(p\mid t\) statement on the original exact products, not an application of an independent-prime marginal cap to a divisor selected from a row. The gain comes from imposing the genuine signed **native subtotal equation on the four cell labels before Hölder**.

Let \(A\subset[-CM,CM]\) be the actual injective fixed-cubic stock, \(n=|A|\), \(M\le n^C\), and \(T=E_8(A)\ge n^{5+\delta}\). Assume the hereditary maximizing setup of [the scalar gcd pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md):
\[
 E_8(C)\le K |C|^{5+\kappa_0}\quad(C\subset A),\qquad T=K n^{5+\kappa_0},
\]
with fixed \(\kappa_0>0\). Write \(E=(x,y;u,v)\), \(t=f(x)-f(y)-f(u)+f(v)\). Use a genuinely common bank of primes \(p\asymp P=n^\beta\), with \(\beta>0\) sufficiently small. Pick \(\eta>0\) with \((5+\kappa_0)\eta<\kappa_0/4\). There is a positive actual \(p,t\)-marked stock of size \(\gg T/\log P\), with \(p\mid t\ne0\), on which cold native score cells give the quantitative bounds below.

## 1. Supply the native cold stock directly

For each \(p\), remove from \(A\) an entire score bucket if its original size exceeds \(n P^{-1+\eta}\). Call the surviving physical set \(A_p\). For a fixed true \(x\) and all \(y\ne x\), a coincidence \(f(x)=f(y)\bmod p\) names only \(O_{C,\beta}(1)\) bank primes, by the nonzero polynomial-height integer difference. Thus
\[
 \sum_{p\text{ in bank}} |\{y\in A:f(y)\equiv f(x)\pmod p\}|
                 \ll n+|\mathcal P|.
\]
It follows that each single real root is removed on only an \(O(P^{-\eta+o(1)})\) fraction of the bank. A union over the eight exact original slots of each octuple gives
\(\sum_p E_8(A_p)\ge(1-o(1))|\mathcal P|T\). This is a comparison of the **unprojected** physical energy, not of the marked fibre for each prime.

Set \(S_{A_p}(\theta)=\sum_{x\in A_p}e(f(x)\theta)\), \(F_p=|S_{A_p}|^4\ge0\) and \(B_{t,p}=\widehat F_p(t)\); this is the count of original four-root rows on \(A_p\) at genuine exact \(t\). With \(\Pi_p\) the average of the \(p\) translates by \(a/p\), positivity gives, for each fixed choice of \(A_p\),
\[
 \sum_{p\mid t} B_{t,p}^{\,2}
  =\|\Pi_p F_p\|_2^2
  =\frac1p\sum_a\int F_p(\theta)F_p(\theta+a/p)\,d\theta
  \ge \frac{E_8(A_p)}p .
\]
Thus after summing the bank the true native product mass is \(\gg T/\log P\). Removing \(t=0\) costs \(O(|\mathcal P|Ln^4)\), \(L=M^{o(1)}\), by the true binary difference divisor bound, negligible at the chosen scale. Ordinary shallow levels can also be removed with their original \(B_{t,p}^2\) weights if the parameters leave the required fixed slack (summing over \(p\) costs at most the bank size; alternatively nonzero \(t\) names \(O_{C,\beta}(1)\) primes).

The same generation works for a true binary prescription used on **both** chords, with nonnegative initial actual chord coefficients at most one and unprojected \(\|C\|_4^4\gg T n^{-o(1)}\), where \(C(\theta)\) is its genuine chord-score polynomial. For example combine the cold root mask with the [native raw/score affine screens](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md). Each actual nonzero chord passes cold/units on almost all bank primes, and the prescribed auxiliary screens have constant marginal on those primes. Thin the accepted chords with known marginal ratios so that averaging over the common prime and the auxiliary choices gives \(\mathbb E C_p=c C\) for a fixed \(c>0\). Jensen gives \(\mathbb E\|C_p\|_4^4\ge c^4\|C\|_4^4\). For each prime one may fix an auxiliary realization attaining at least its average before doing the positive projection with \(F_p=|C_p|^2\ge0\). The row coefficients are then the actual products of the two chord weights and stay at most one. This is a regeneration on the same rectangular chord prescription. It is **not** a claim that an already selected arbitrary old product filter, unequal shores, or signed pair weight automatically retains its mass after a cold deletion.

## 2. Native label constraint and weighted cap beyond one dimension

For fixed \(p\), split each true level into four-slot score residue cells \(\mathbf c=(c_1,c_2,c_3,c_4)\). Let \(b_{t,p}(\mathbf c)\) be the actual row mass in that cell. A raw residue cell maps into one of these score cells. In the squared count for two true rows in the same cell, the original signed score equality can be recut into four literal opposite pairs, the \(i\)-th pair lying in \(A_{p,c_i}\). Since \(p\mid t\), the common four **score labels** also satisfy
\[
                         c_1-c_2-c_3+c_4=0\quad\bmod p .
\]
There are at most \(p^3\) such vectors, not \(p^4\). For a fixed vector the paired original actual octuples, summed in the true \(t\) coordinate or with any original weights at most one, are bounded by
\[
    \int\prod_{i=1}^4 |S_{A_{p,c_i}}(\theta)|^2\,d\theta
       \le\prod_{i=1}^4 E_8(A_{p,c_i})^{1/4}
       \le K(nP^{-1+\eta})^{5+\kappa_0}.
\]
The exact equation is used before the modular label count. This gives the explicit collision estimate
\[
    \sum_{p\mid t,\ t\ne0}\sum_{\mathbf c} b_{t,p}(\mathbf c)^2
                  \ll T P^{-2-\kappa_0+(5+\kappa_0)\eta}.              \tag{1}
\]
It also holds for the arbitrary fixed nonnegative chord screen in §1, since those screened row weights only decrease the literal octuple count. Dropping the signed constraint on the cell labels would lose a whole factor \(P\).

Sum (1) over the bank and divide by the actually generated positive native measure. Relative to that measure, the mean of the squared true normalized cell masses \(\sum_{\mathbf c}(b_{t,p}(\mathbf c)/B_{t,p})^2\) is \(O(P^{-1-\kappa_0+(5+\kappa_0)\eta+o(1)})\). Delete cells of original normalized mass greater than \(P^{-1-\kappa_0/2}\) on both shores. The deleted product mass is \(O(P^{-\kappa_0/4+o(1)})\) of the original native reservoir: use the elementary hot-atom inequality and count a pair as deleted if either physical shore is deleted. The remaining true **score and raw** atoms have cap
\[
                                  P^{-1-\kappa_0/2}
\]
in their original, unrenormalized \(B_{t,p}\) masses.

Any supplied bounded-degree raw **curve** over the measured native field has \(O_D(p)\) possible native tuples, even if it is chosen after \(p,t\); consequently it can carry only \(O_D(P^{-\kappa_0/2})\) of that original row mass after trimming. Menus of \(P^{\kappa_0/4}\) such curves fit in the same power budget. The theorem does not give a two- or three-dimensional native atom bound. That missing further saving is needed to apply the original full mixed Gram directly on a typical \(p\mid t\) fibre. Adding unnecessary independent-prime hypotheses to the already measured chart would not supply it.

[Physical finite test](../experiments/check_support_native_cold_four_slot_rms.js) checks the exact positive projection normalization, score-vector native subtotal constraint, and the recut matching of ordered pairs into four cell polynomials on fixed pure/nonpure stocks.
