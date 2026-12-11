# Escape from late absolute binary-score progressions on the matched native rectangle

This is an upper on the amount an external window can capture, not a source of windows, a compactness conclusion, or an unrestricted eighth-moment upper. It starts with the exact ratio extremizer and the genuine active rectangle of [the native angular source](https://github.com/Su-long-ai/math/blob/43820fda/notes/support-rectangle-active-score-angular-phase.md). We audit the matched weights in [the direct Gram](https://github.com/Su-long-ai/math/blob/43820fda/notes/support-rectangle-direct-angular-gram-and-late-score-rank.md) and give an all-period binary window after a **fixed raw-stock** pruning. No change of the original Fourier sum or a later change of scale for that sum is used.

## 1. Same weights, usual relative gate

Fix the original polynomial \(f\), integer alphabet \(A\), \(n=|A|\), \(T=\int |F_A|^8=n^{5+\delta}\), and the frozen genuine band \(E\), \(T_E\gg T/L\), \(V\le |F_A|<2V\). As usual \(L=M^{o(1)}\) can absorb a fixed number of divisor/logarithmic factors, and inequalities used for a signed deletion have power slack. Put \(G=1_E F_A^4\), \(H=|G|\), \(D=\int H\). For the ordinary prime \(p\asymp P=n^{1+\sigma}\), \(0<\sigma<\delta\), let \(c\ne0\) be the original paired cut, \(p\mid c\). Rows \(x,x'\) in the same actual cell \(i\) have lower binary scores \(\alpha_x,\alpha_{x'}\) congruent mod \(p\); columns \(y,y'\) have lower binary scores \(\beta_y,\beta_{y'}\) on the whole opposite shore. Both shores consist of true gap vertices with two noncentral binary pairs, the upper score being lower score plus \(c\). Write \(s_{xy}=c+\alpha_x+\beta_y\), \(k=\alpha_x-\alpha_{x'}\), and \(a_s=|\widehat G(s)|/r(s)\), with \(r\) the **unmodified** true four-score multiplicity. The rectangle weight is \(\omega_R=a_{s_{xy'}}^2a_{s_{x'y'}}^2\), and the unit phases \(\eta_x,\eta_{x'}\) come from \(\widehat G(s_{xy}),\widehat G(s_{x'y})\). On all retained rectangles the edge activity is at least \(g\), and \(a_s\) lies in \([1/L,L]\).

For completeness the row Gram is in \(L^2(H)\), with inner product linear in its second entry, row character \(e(\alpha_x\theta)\), and column \(G/H\cdot e(-(c+\beta_y)\theta)\). This distinguishes the original complex mixed coefficient \(\widehat G(s_{xy})\) from the signed row coefficient \(\widehat H(k)\). For two fixed physical columns, Cauchy against the first column bounds the row norm squared below by \(g^2/D\) times the squared sum of the second-column row weights. The signed real sum after physical collision removal is thus
\[
 \Re\sum_R\omega_R\overline{\eta_x}\eta_{x'}\,\widehat H(k)
 \gg R_\omega g^2/D,\qquad R_\omega=\sum_R\omega_R,
 \tag{1}
\]
provided \((g/D)^2\gg L(P+n)/Q\), with size dyad \(q_c\asymp Q\) and dense cells \(q_{c,i}\ge Q/(LP)\). On an individual retained cell the physical rectangle count (and its weight within subpower factors) is \(\gg q_{c,i}^2 q_c^2/L\). Opposite-row repetitions cost \(Lq_{c,i}q_c^2\) (the known residue and the \(p\)-injective roster pin the mate). Opposite-column repetitions cost \(Lnq_{c,i}^2q_c\); the same bound covers score coincidences by fixing one actual exact binary score, whose off-center fibre is divisor-small. Each omitted signed summand costs at most \(\omega_R D\).

For a fixed \(k\), choose the first row, pin the second row's exact lower score, then both columns. Noncentral binary divisor bounds on the two pairs pin the second row to at most \(L\) choices on the same \(c\). Thus that cell has fixed-\(k\) matched weight \(\le Lq_{c,i}q_c^2\). Comparing *locally* with the preceding dense-cell lower avoids treating all \(c\)'s as equally massive. After summation,
\[
 W_k:=\sum_{R:k_R=k}\omega_R,\qquad
 \|W\|_\infty\le L R_\omega P/Q.
\]
The same frozen \(H\) has \(\|H\|_2^2=T_E\). At typical \(p\), \(\sum_{p\mid k,\ k\ne0}|\widehat H(k)|^2\le LT_E/P\): truncate at a sufficiently large polynomial height using the band cutoff's polynomial variation, then use true integer divisors and Parseval. With exactly these weights, Cauchy bounds the left of (1) by \(L R_\omega\sqrt{T_E/Q}\). Consequently \(Q g^4\le L D^2T_E\). There is no signed positivity assumption on the individual \(\widehat H(k)\).

## 2. Early modular geometry is not late absolute geometry

For an integer progression \(I=b+q[1,W]\) with \(q\ge1\), conditioning on the first physical row and on the actual cell, the second row's \(\alpha_{x'}\in I\) has at most \(L(1+W/p)\) choices if \(p\nmid q\), but only the bound \(LW\) if \(p\mid q\). For each admitted label this uses the genuine noncentral divisor cap; compare with the same cell's \(q_{c,i}\). The respective fractions of its matched weight are at most
\[
 \min(1,L(P+W)/Q),\qquad \min(1,LPW/Q).
\]
An explicit shift to \(k\) is equivalent once \(\alpha_x\) is fixed. This geometric argument need not exclude any angles. A period selected after seeing the prime can be a multiple of it; one must not use the first bound then.

An intermediate case is allowed: let the stride \(q=q(\alpha_x)\) be selected from the exact first score before \(p,c\) (the offset can come later). If the progression meets the actual score range in at most one term, simply treat it as a singleton. Otherwise \(q\ll_f (1+M)^3\). Up to the divisor loss, each of the at most \(n^2\) possible labels \(\alpha_x\) names only subpower many exceptional primes by \(p\mid q(\alpha_x)\). At a named prime, for that score first choose its lower pair (at most \(L\)), then the upper pair in the same residue (at most \(n\) by \(p\)-injectivity). This fixes \(c\). The second row in that cell has at most \(Ln\) choices, and the two columns at most \(LQ^2\) weighted possibilities. The total across these exceptional labels in the prime bank is \(\le L n^4 Q^2\). For a dyad with active edge stock \(\gg T/(LP)\), the number of contributing \(c\)'s is \(\le LT/(PQ^2)\). The dense-cell \(K_{2,2}\) lower, summed by Hölder over the cells of total area at most \(\sum_c q_c^2\ll LT/P\), gives \(R_{p,Q}\gg TQ^2/(LP^2)\): indeed \(\sum_{c,i}(q_{c,i}q_c)^{2/3}\le p^{1/3}\sum_c q_c^{4/3}\), and the preceding bound on the number of \(c\)'s gives this denominator. Pigeonhole a common dyad on a subpower fraction of the typical primes (or apply the bank comparison after dividing the two counts by their local \(Q^2\)). Hence the exceptional weighted fraction is at most \(L Pn^4/T\) at typical members of that bank. Deleting these exceptional terms from (1) requires this fraction to be small compared with \((g/D)^2\); this follows from the natural-size gate \(Q\asymp T/(Ln^4)\) with power slack, not automatically from the weaker gate when a larger dyad is supplied. If periods vary with the marked \(c\), this divisor summation is not valid as stated.

## 3. Pay the all-period dilation **before** marking the real angular graph

Choose fixed \(0<\kappa_1<\kappa_2<\min(\delta,\sigma)\). Let \(m_0=n^{1-\kappa_1}\) and \(D_0=n^{1-\kappa_2}\). In the pure or shifted-pure case, work in the fixed injective integral raw coordinate \(z=3Ax+B\) for \(f(x)=Ax^3+Bx^2+Cx+E_0\), \(B^2-3AC=0\); \(27A^2f(x)=z^3+\text{constant}\). Positive integer APs in the original score transform to integer APs with the same number of terms. For pure cubes one can simply use \(z=x\). Exclude any zero \(z\) from the usable stock. For every positive integer \(d\) which divides at least one true nonzero \(z\), let \(A_d=\{x\in A:z\ne0,\ d\mid z\}\), \(m_d=|A_d|\). One raw divisor summation gives \(\sum_d m_d\le Ln\).

* For \(m_d\le m_0\), forbid any of the four **designated binary pairs** in an original octet to lie in \(A_d^2\). The union of these bad exact scalar-equal octets has cardinality at most
\[
 L\sum_{m_d\le m_0} \int |F_{A_d}|^2 |F_A|^6
 \le L T\sum_{m_d\le m_0}(m_d/n)^{5/4}
 \ll LTn^{-\kappa_1/4}.
\]
The first bound is by orthogonality and the triangle inequality, irrespective of which two slots were prescribed. The second is Hölder and the frozen exact ratio inequality \(T_8(B)\le T(|B|/n)^5\) for every actual \(B\subset A\).
* There are at most \(Ln/m_0\) rich \(d\)'s. For each, remove any actual raw \(x\) with \(0<|z|/d<D_0\), at most \(O(D_0)\) integer possibilities. Together with \(z=0\) this discards a raw set of size at most \(L n^{1+\kappa_1-\kappa_2}\). Octets with one such prescribed bad slot are \(\ll T(|B|/n)^{5/8}\) by the same Hölder argument, and there are only eight slots.
* For a nonpure cubic there is no common scale: directly exclude individual \(|x|<D_0\) by the same one-slot bound.

Let \(\mathscr D\) be this predeclared union of bad original octets (or its intersection with a designated true edge stock), with \(|\mathscr D|\le LT n^{-\eta}\) for a fixed \(\eta>0\). On the original nonzero \(c\) marks, typical primes therefore have at most \(LT n^{-\eta}/P\) members of \(\mathscr D\). This uses only the polynomial height and the divisor bound for the actual nonzero \(c\); it cannot be applied to \(c=0\), which the source already separates. In the same unchanged \(G,r\), the weighted squared edge sum on this native mark is at most \(LT_E/P\), as in the source. Cauchy charges at most \(L n^{-\eta/2}\sqrt{T T_E}/P=o(T_E/P)\) to the **actual Fourier-active** edge supply. Thus we rebuild the density/Gram on the pruned physical row and column rosters, with the same \(F_A,E,G,H,a_s\), band scale and absolute active thresholds. This step is before Cauchy on rectangles. Applying an unweighted removal fraction to an already signed Gram instead would not prove this. Without the exact ratio inequality (or a substitute yielding truly power-small mixed occupancies for these specific raw divisor subsets), \(\sum m_d\le Ln\) alone only saves count of roots. An a priori full moment bound on arbitrary subsets at another exponent does not bound these off-diagonal octet losses relative to the frozen \(T\).

Take now **any** absolute integer \(W\)-term period-\(q\) progression after the native marks. For a surviving pure binary pair use the local common dilation from the [all-period integer binary chart](https://github.com/Su-long-ai/math/blob/539d8cdb/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md):
\[
 d=\prod_{p^h\parallel q}p^{\min(v_p(z_1),v_p(z_2),\lceil h/3\rceil)}.
\]
This particular \(d\), and every alternative that could be selected by a different window, divides both true raw coordinates. A surviving pair cannot have this \(d\) poor, and cannot have either \(|z_i|/d<D_0\) for rich \(d\). After intersecting the score progression with \(d^3\mathbb Z\) and dividing, the reduced interval has at most \(W\) terms. Each dyadic reduced shell \(D_*\ge D_0/2\) in the chart contributes \(\ll L(n+W/D_*)\), uniformly in the reduced period including at singular prime powers. Sum the subpower many charts/dyads (in a single-label degenerate window use the ordinary binary divisor estimate including \(O(n)\) at the central value). In the nonpure case the derivative chart has the same estimate directly with \(D_*\) the raw shell. Thus the **surviving physical pair occurrence** bound is
\[
                   B(W) \ll L(n+W/D_0), \tag{2}
\]
for every late period, including one containing the actual marked \(p\). No information about the period, or CRT orientation of either member at its prime factors, was assumed at the raw pruning. For \(J\) progressions of total length \(W\) use \(B=L(Jn+W/D_0)\).

## 4. Apply the true absolute window to the same signed physical rectangles

Once a literal \(c\) is fixed, knowing a lower binary pair pins the upper score; off center that costs at most \(L\) genuine copies (including both orientations). Thus (2) bounds each selected column's physical choices by \(LB\). In a dense cell, fixing the two true rows first leaves \(\ll q_c^2\) ways to choose the columns; restricting one column to such a menu replaces one factor by \(LB\). If both column menus are allowed to depend on the read rows but are fixed before either column (no circular selection), replace both. Relative to the real dense rectangle weight in that cell, these facts give
\[
 \frac{\text{captured weight}}{R_\omega}\ll
 L\min(1,B/Q)^j,\qquad j=1,2,
\]
with \(j=2\) for simultaneous confinement of the two columns. The absolute value of the removed signed sum is at most \(D\) times its captured weight. This allows the same lower bound (1) on the complementary records if \(\ L(B/Q)^j\ll(g/D)^2\) with power slack. In particular, in the verified natural Gram regimes, the proper gate suffices if \(B\ll P/L\) for one column or \(B\ll \sqrt{PQ}/L\) for simultaneous two-column confinement (enlarge the unspecified subpower factors as needed). Since \(\kappa_2<\sigma\), a single arbitrary \(n^2\)-term late actual AP on a column is removable even when its period is chosen after the two true rows and the native prime. An AP imposed on a true edge score \(c+\alpha_x+\beta_y\) is a translated absolute column window after those reads. If an edge-separable restriction is specified before future rows or columns and enough active edges remain, one can instead rerun the positive Gram; the relative signed estimate above is what allows an arbitrary **pair-conditioned** capture mask without claiming positivity for that mask.

The local finite [integer regression](../experiments/support-native-rectangle-absolute-late-ap.py) separately tests fixed and prime-adaptive strides, true common-dilation pruning including composite prime-power periods, and the signed weight accounting on the same ordered physical rectangles. These tests do not supply asymptotic ratio extremizers, window concentration, or a global contradiction.
