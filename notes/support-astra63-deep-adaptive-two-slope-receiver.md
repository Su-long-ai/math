# Two full slope directions improve the deep source-adaptive receiver

**Proved conditional receiver, not a supply; the scalar exponent-five problem stays OPEN.** Keep the actual score equation, raw alphabet \(A\subset[1,M]\), fixed integral cubic \(f\), \(n=|A|\), \(T=T_8(A)\), and \(L=M^{o(1)}\). At each true four-root source, a row is chosen on its four true target scores modulo a common modulus \(q\). The normalized row must be genuinely active at each designated prime factor; see applicability below. With score-class cap \(n\rho\) at those primes, put
\[
 I_q=\frac1q\sum_{v\bmod q}\int_{\mathbb T}|F(\theta)|^4|F(\theta+v/q)|^4d\theta,
 \qquad K=\max(1,I_q/n^4).
\]
For one row per source the accepted original integer octets satisfy
\[
 N\ll L\left(n^6\sqrt{\rho}+n^{14/3}(KT)^{1/6}\right).                         \tag{1}
\]
For \(J\) rows per source multiply the right hand side by \(J\). If \(K=n^{o(1)}\), \(M\) is polynomial in \(n\), \(\rho\le n^{-1+o(1)}\), the unconditional receiver exponent is \(17/3\) (using \(T\le Ln^6\)). If the tests catch \(T/n^{o(1)}\), then \(T\le n^{28/5+o(1)}\). This is a slightly stronger but stricter-modulus counterpart of the [one-direction adaptive receiver](../checkpoints/original-four-source-adaptive-linear-row.md).

For \(q=p^h\) it suffices that the effective normalized depth remains at least this common \(h\): subtract one coefficient times the exact target sum, then divide the entire row by its maximal common \(p\)-power, including the RHS when divisible. A large *declared* depth whose coefficient differences all share a high \(p\)-power does not suffice. For \(q=p\ell\), distinct primes, require the effective row not to be constant on target total modulo **either** factor when reduced there. The row and right side are still allowed to depend without restriction on the source, and even on the chosen modulus. The method also works with more prime-power factors under analogous simultaneous normalization and meaningful-depth hypotheses.

## 1. Exact normalization and two different three-root paths

A fixed true two-score sum has at most \(L\) ordered positive-raw representations, and a fixed nonzero true two-score difference also has at most \(L\); see the [binary factor proof](../checkpoints/original-four-source-adaptive-linear-row.md#1-binary-multiplicities-and-a-one-prime-reduction). In each residue ring modulo a designated prime, if two coefficients coincide, subtract that value times the known target total to erase two slots. The form is still active at that prime. Choose one of the other two slots freely, determine a score class for the pivot in at most \(n\rho\) ways, then pay the erased binary sum. Those sources contribute at most \(Ln^6\rho\), even if the choice of applicable prime or repeated pair is made separately for each source.

For all remaining sources all four coefficients differ from one another modulo every designated prime. Thus their pairwise differences are all units modulo \(q\). Normalize the full row modulo \(q\) to \((0,1,\alpha,\beta)\), with \(\alpha,\beta\notin\{0,1\}\) and \(\alpha-\beta\) a unit. As in the one-direction argument, for each true total \(z\) choose the best row and offset among those assigned to its sources. This replaces post-source adaptivity by post-total adaptivity without decreasing the upper bound. Let \(r_4(z)\) be the exact four-score count, \(g_z\) the count passing that row, and \(\mu_z=r_4(z)/n^4\). We have \(\sum_z\mu_z\le1\), \(\max\mu_z\ll L/n^2\). For a subfamily \(\mathcal D\) of these totals set \(u=n^{-2}\sum_{z\in\mathcal D}\mu_z g_z\); accepted stock is \(n^6u\).

For clarity, take the true triple \((y_1,y_2,y_3)\) as a path's common letters, and weight each completion according to its true total by \(\mu_z\). The sum over triples is \(n^2u\), so Cauchy gives squared total at least \(n u^2\). Two completions with \(z\ne z'\) have fourth letters whose score difference is exactly \(z-z'\ne0\), giving at most \(L\) choices. The three common letters then have a fixed exact score sum. Subtracting their two normalized modular checks, if \(\alpha_z\ne \alpha_{z'}\bmod q\), fixes the third score modulo **at least one** designated prime: reduce at a factor at which the coefficient difference is nonzero, removing its \(p\)-valuation first if necessary. This costs \(n\rho\) choices plus an exact binary divisor factor. Equal slopes have the unconditional triple bound \(Ln\). The diagonal costs at most \(3\sum_z r_4(z)\mu_z^2\ll L\). Thus
\[
 u^2\ll L\left(\rho+\sum_\alpha\left(\sum_{\substack{z\in\mathcal D\\\alpha_z=\alpha}}\mu_z\right)^2\right). \tag{2}
\]
The same proof on the shared triple \((y_1,y_2,y_4)\) gives the same inequality with the **full \(\beta\)** classes instead. No permutation of the source records, exact conservation, or target score variables is required.

## 2. The joint row on the two heavy margins

Take a threshold \(0<\eta\le1\). The totals with insufficient mass in their \(\alpha\)-class cost \(Ln^6\sqrt{\rho+\eta}\) by (2). The same bound applies separately to the totals in light \(\beta\)-classes. The remaining totals belong to at most \(\eta^{-2}\) full ordered \((\alpha,\beta)\) pairs.

Fix such a pair. If \(r(z,b)\) counts exact target totals \(z\) together with the full extra residue \(b\), then
\[
 \sum_z\max_b r(z,b)^2
 \le \sum_{z,b}r(z,b)^2
 =\mathbb E_{\theta\in\mathbb T,\,v\bmod q}
     \big|F(\theta)F(\theta+v/q)F(\theta+\alpha v/q)F(\theta+\beta v/q)\big|^2
 \le I_q .                                                               \tag{3}
\]
The last inequality is Cauchy on the two pairs. In each pair, changing the continuous angle by its first slope and multiplying \(v\) by the unit difference gives exactly the same two-factor fourth integral \(I_q\). This costs no number of possible offsets \(b\) even when the best \(b\) changes at every total.

Cauchy on \(\sum_z r_4(z)g_z\) for a fixed pair gives \(\sqrt{I_q T_{\alpha,\beta}}\). Over at most \(\eta^{-2}\) pairs it gives \(\eta^{-1}\sqrt{I_qT}\le n^2\sqrt{KT}/\eta\). With \(\eta=(KT/n^8)^{1/3}\), the two nontrivial terms balance to \(n^{14/3}(KT)^{1/6}\); if \(\eta>1\), (1) follows from the trivial \(N\le T\le Ln^6\). This proves (1). Normalizing the surviving alphabet by an upper \(n\) if some roots have been pruned is harmless throughout: only \(\sum\mu_z\le1\) is used, the moment can only decrease, and \(\rho\) is then an upper cap divided by that same \(n\).

## 3. Two verified ways of bounding the pair integral

Write \(C_4(D)=\#\{S(x_1)+S(x_2)-S(x_3)-S(x_4)=D\}\). Orthogonality gives \(I_q=\sum_{q|D}C_4(D)^2\). We have \(\max_D C_4(D)\le Ln^2\): fixing one positive and one negative slot leaves a binary difference, including at most \(O_f(n^2)\) in the zero branch. Also \(\sum_{q|D}C_4(D)\ll Ln^2(1+M^3/q)\), since after fixing one shore, the other pair sum has \(O_f(1+M^3/q)\) possible true integer values, each with divisor multiplicity. Thus
\[
 K\ll L(1+M^3/q).
\]
In particular \(q\) beyond the entire nonzero support gives \(I_q=T_4^2\). If \(K\le n^{\kappa+o(1)}\) for some \(\kappa\ge0\), subpower capture and \(\rho=n^{-1+o(1)}\) give \(T\le n^{(28+\kappa)/5+o(1)}\) (or the independent \(11/2\) branch from \(\rho\)); this improves \(17/3\) if \(\kappa<1/3\).

Alternatively keep a native \(p\asymp n\) and use \(q=p\ell\) with \(\ell\) in a prime bank of size parameter \(U\asymp\max(M,n^2)\). Since each nonzero actual \(D\) has size \(O_f(M^3)\), it is divisible by at most \(O_f(1)\) distinct such primes \(\ell\). Therefore
\[
 \mathbb E_\ell(I_{p\ell}-T_4^2)
       \ll_f T\log(3U)/U\le Ln^4
\]
at polynomial height, uniformly in \(p\). The score-class sizes at \(\ell\) are \(O_f(1)\) because \(\ell\gg M\) and the leading coefficient is nonzero there. One can choose a \(q\) with \(K=n^{o(1)}\) if subpower capture is supplied **on average over this prime bank**, even with completely \(q\)-dependent rows active on both factors. Markov discards an \(n^{-\epsilon+o(1)}\) fraction of complementary primes for each fixed \(\epsilon>0\). Across an averaged native \(p\)-bank, the existing weighted raw-class pruning also deletes only \(n^{-\epsilon+o(1)}\) of original stock at heavy classes. The bound on \(I_q\) for the unpruned alphabet continues to upper-bound the pruned one by its nonnegative counting expansion. This is not a construction of the needed second-factor row or of subpower capture.

**What is not proved.** The native fourth digit \(q=p^4\) alone need not make \(I_q=T_4^2\), and one cannot infer a second active factor by adding a dummy prime to the modulus. Nor do two independently high marginal direction masses by themselves supply a nonlinear Vieta decoder, an exact integer lift, or the unrestricted exponent-five theorem.

**Subsequent comparison.** The stronger exact-plane argument in the main line avoids the need for any pointwise bound on a nonpure three-score line. Averaging active residue rows over a sufficiently large prime bank can use a four-target determinant to extract exact rational planes, and then pay fifth scale. In particular, when active rows are supplied on the averaged complementary \(\ell\)-bank in §3, one should use that stronger lift, not describe \(28/5\) as the best conditional bound. The result above retains its separate meaning for one fixed deep modulus with arbitrary rows and no such averaging, unless the modulus is so large that every bounded-height affine determinant vanishes automatically. In the latter case the same exact-plane receiver again applies.

[GitHub Actions finite check](https://github.com/Su-long-ai/math/actions/runs/48997114720/job/150704842548) expanded both actual weighted path books at \(q=7^4,\ 7\cdot337,\ 7\cdot13\), with three fixed cubic polynomials (two nonpure). It checked the joint mixed-row second moments and counted nonzero paths where full slopes differ but coincide at the native prime: respectively \(12{,}680\) and \(16{,}808\), \(24{,}568\) and \(17{,}504\), \(40{,}192\) and \(34{,}584\) in the two books. These are weighted counts with exact integer score equality, not simulations or proof of row supply. The smaller CRT fixture also retained a genuine nonzero-alias contribution \(I_q-T_4^2=40\), distinguishing it from the two deeper fixtures.
