# Power-small finite-field row receivers and a subcritical native comb

**Conditional receiver only; no removal of the upper digits of the true roots and no global eighth-moment claim.** The subcritical prime scale removes the square-root endpoint from the artificial carry-free problem, while the actual native comb still supplies enough different bottom digits. An independent receiver at the critical scale handles any raw set with a small sumset or difference set.

## 1. True subcritical supply with the same real angles

Write \(\mathcal L=n^{o(1)}\). In the critical-height near-six low-fold setting, take \(p\asymp n^\beta\) for fixed \(1/2<\beta<2/3\) and set \(K=n^2/p^3\). The only arithmetic kernel inputs used below are
\[
 \big|(4S-4S)\cap p^3\mathbb Z\big|\ll \mathcal L K,\qquad
 \big|(4S-4S)\cap p^4\mathbb Z\big|\ll\mathcal L .
\]
These are the typical prime-power estimates at their unsaturated and saturated scales, respectively; the statement below can instead take both as explicit assumptions. Also suppose \(T_4\ll\mathcal L n^2\) and \(T_8\ll\mathcal L n^6\).

Fix the **same actual** \(\theta,d\) with \(|F(\theta)|,|F(\theta+d)|\ge n/\mathcal L\), and put \(G(v)=|F(v)|^4|F(v+d)|^4\). For \(b\bmod p\), average \(G(\theta+(b+pj)/p^4)\) over \(j\bmod p^3\), obtaining a nonnegative \(U_b\). The actual central tooth gives \(U_0\gg K n^6/\mathcal L\). Its discrete \(b\)-Fourier transform is supported on at most \(\mathcal L K\) residues by the \(p^3\) kernel, and every coefficient has modulus at most \(\mathbb E_b U_b\) by nonnegativity. Hence \(\mathbb E_b U_b\gg n^6/\mathcal L\). Moreover \(U_b\ll\mathcal L K n^6\) pointwise: the surviving true Fourier coefficients have modulus at most \(\int G\le T_8\).

In the fine \(p^4\) comb the contributions where either sum is \(<n/\mathcal L_1\) total at most \(2(n/\mathcal L_1)^4\mathcal L T_4\), because the other positive fourth power has its true frequency support in \(2S-2S\). Take the subpower \(\mathcal L_1\) sufficiently large relative to the preceding \(\mathcal L\). Then there exist \(\gg p/(\mathcal L K)\) **different** bottom digits with actual lifts \(a_b\bmod p^4\), \(a_b\equiv b\bmod p\), at which both original real sums are high \(n/\mathcal L\). Neither the amplitude threshold nor the real center is changed by any power loss. The count, unlike the amplitude, has the necessary \(K\) penalty. No near-full digit density is asserted here.

## 2. A carry-free row transfer would suffice, with power slack

For \(T\subset\mathbb F_p\), \(m=|T|\), and a fixed complex weight \(w\) of modulus at most 1, consider \(\sum_{u\in T}w(u)e_p(P_b(u))\). Take at most one polynomial per distinct \(b\); assume their degrees are uniformly bounded independently of \(p\), and every pairwise difference is nonconstant. In particular \(P_b(u)=b\,u^3+c_bu^2+a_bu\) qualifies for completely adaptive lower coefficients. For \(B\) high indices at threshold \(\alpha m\), completion on all \(u\bmod p\), Weil, and the Gram row-sum estimate give
\[
 \alpha^2 m^2 |B|\le m\,[p+C\sqrt p\,|B|].
\]
Thus if \(\alpha^2m>2C\sqrt p\), then \(|B|\ll p/(\alpha^2m)\). The same conclusion holds for a multiplicity in the leading-coefficient labels bounded by a constant after splitting the fixed number of categories; below all labels are distinct.

Now put the true roots into their \(p\) raw residue rows, retain only a set injective modulo \(p^2\), and write \(m_r\) for the retained row sizes. The critical-grid estimate in the project permits a power-small deletion for \(p>n^{1/2+\epsilon}\); this section only requires that this has been done and that deletion cannot swallow a true \(n/\mathcal L\) value. On a raw row \(x=r+pt\), the residues \(u=t\bmod p\) are then distinct. **Suppose** the actual contribution in every one of the true witnesses of §1 can be reduced, up to an irrelevant row scalar and total \(o(n/\mathcal L)\) residual, to the above carry-free weighted polynomial form. Use \(\alpha=n^{-o(1)}\) slightly smaller than the global high threshold divided by \(n\). At each high \(b\), the sum of the \(m_r\) over the high rows is \(\gg n/\mathcal L\) by the triangle inequality. The rows with \(\alpha^2m_r\le 2C\sqrt p\) have total population \(O(p^{3/2}/\alpha^2)=o(n/\mathcal L)\). For the others the total population counted across all high \(b\)'s is
\[
 \sum_{\text{large }r}m_r\,|B_r|\ll p^2/\alpha^2 .
\]
This contradicts the lower \(np/(\mathcal L K)=p^2(p^2/n)/\mathcal L\), since \(p^2/n\) is a fixed power. This transfer permits arbitrary row-wise \(b\)-independent weights, including a fixed true-time mask; there is no need to exclude them by hypothesis.

More generally suppose each row witness is a sum of \(J\) such allowed terms with coefficients of modulus at most one and fixed per-piece weights, with arbitrary lower polynomial coefficients as before. Pigeonhole at \(\alpha/J\) gives small-row price \(O(p^{3/2}J^2/\alpha^2)\), and after counting high pairs on the large rows \(O(p^2J^3/\alpha^2)\). At \(\beta=10/17\) both estimates tolerate \(J\le n^{1/17-\epsilon}\) with fixed \(\epsilon>0\). If the coefficient \(\ell^1\) norm across the \(J\) pieces is uniformly \(\mathcal L\) rather than \(J\), the first price has no \(J\) and the second has only \(J\), up to subpower factors. Fourier expansions that only alter the arbitrary lower polynomial coefficients can be absorbed by choosing their best term separately for each \(b\); this does not cost a larger \(J\).

The actual expansion is not yet of this form. In particular, for \(f(r+pt)=f(r)+pL_rt+p^2B_rt^2+p^3a t^3\), \(t=u+pv+p^2w\), the first digit \(b\) contributes in the top phase both the desired \(b a u^3\) and \(b(2B_ruv+L_rw)\). There is also a \(b\)-dependent \(p^2\) phase and an adaptive coefficient on \(v\). Bare formal nonvanishing of \(a\) does not exclude cancellation when the digits \(v,w\) are functions of \(u\): for example \(v=-a u^3/(2B_ru+\lambda)\) cancels the displayed cubic after adding \(b\lambda v\) at the field level. This is a top-phase obstruction only, not a counterexample to the full physical transfer.

## 3. Critical field receiver for dense actual sum or difference rows

Let \(T\subset \mathbb F_p\), \(m=|T|=p^{1/2-o(1)}\); put
\[
 Z_b=m^{-1}\sum_{u\in T}e_p(a_bu+c_bu^2+bu^3).
\]
Let \(r_-(d)\) and \(r_+(s)\) be the actual two-root counts with \(u-v=d\) and \(u+v=s\), respectively. Fix \(\eta>0\) small and declare a row dense at \(p^{1/3+\eta}\) actual pairs. Except for \(O(p^{1-\gamma}\alpha^{-O_\eta(1)})\) values of \(b\) (some fixed \(\gamma=\gamma(\eta)>0\)), a high \(|Z_b|\ge\alpha\) guarantees at least \(\alpha^2/2\) of the **actual** ordered-pair probability mass is on pairs in simultaneously non-dense difference and sum rows. The exceptional diagonal \(d=0\) has mass \(1/m\), which is negligible for \(\alpha=p^{-o(1)}\).

To see this, expand \(|Z_b|^2\). On \(d\ne0\) fixed, the map \(e=u^2-v^2=d(u+v)\) is injective, and
\[
             4d(u^3-v^3)=d^4+3e^2.
\]
The normalized row signal has a freely tuned linear coefficient of \(e\) and quadratic coefficient \(3b/(4d)\). Summing in \(b\) the \(2j\)-th power of its absolute value after maximizing the linear coefficient is dominated by the full two-dimensional Fourier moment. The [plane translate moment estimate](support-astra63-sharp-translates-and-native-swap.md), or [Lewko v2, §6.3](https://arxiv.org/html/2609.27023v2), gives for a row of \(R\) pairs
\[
         \sum_b \max_{\text{linear}}|\text{normalized row}|^{2j}
         \ll_j p^2 R^{-3+2^{2-j}}+p/R .
\]
Masks of modulus at most one only decrease its complete even moment by Fourier expansion; normalization remains by \(R\) on the original row. For \(R\ge p^{1/3+\eta}\), take \(j=j(\eta)\) fixed so the right side is \(O_\eta(p^{1-\gamma})\). Sum the dense-row contributions with their actual probability weights by Jensen and use Markov at threshold \(\alpha^2/8\).

On \(s=u+v\) fixed, with \(d=u-v\), the linear and quadratic differences combine into a single tuned coefficient of \(d\), and
\[
             4(u^3-v^3)=d^3+3s^2d.
\]
The same estimate for the nonlinear plane curve \((d,d^3)\) applies. To partition the actual ordered-pair stock, put all dense difference pairs into the first receiver, followed by dense sum pairs with these already removed: this only introduces the allowed deterministic mask. The triangle inequality on the remaining actual signal proves the stated simultaneous thin condition. In particular \(|T\pm T|\le p^{2/3-\epsilon}\) for either sign contradicts a graph of \(p^{1-o(1)}\) high \(b\)'s with \(\alpha=p^{-o(1)}\), by bounding the thin mass by \(p^{1/3+\eta}|T\pm T|/m^2\) for \(\eta<\epsilon\).

Another precise sufficient target at \(m=p^{1/2-o(1)}\) is conditional cubic mixing. Let \((U,V,W)\) be the three power sums of \(j\) independent uniform actual roots in \(T\). For every \(b\), conditional Cauchy gives \(|Z_b|^{2j}\le \mathbb E_{U,V}|\mathbb E[e_p(bW)\mid U,V]|^2\). Consequently
\[
    \sum_b |Z_b|^{2j}
    \le p\,\mathbb E_{U,V}\sum_w\Pr(W=w\mid U,V)^2 .
\]
A fixed power saving for the conditional average on the right would suffice, even without a uniform \(p^{-2-\epsilon}\) joint collision probability. This conditional average is not bounded here for arbitrary thin raw rows.


## 4. Dense joint bottom-digit stock at one real displacement

Fix \(h\ge2\) typical **distinct** primes \(p_i\asymp n^{2/3}\). The first prime may be fixed. Its true \(p_1^4\) kernel contains at most \(\mathcal L\) nonzero integer differences, and each such difference of polynomial height has \(O(1)\) other prime divisors of this size. Thus, having chosen \(p_1\), all but \(\mathcal L\) second primes satisfy
\[
       (4S-4S)\cap D\mathbb Z=\{0\},
       \qquad D=\prod_{i=1}^h p_i^4 .
\]
For these prime choices the fine product comb, centered at **any** real \(\theta\), is exactly \(H(d)\), with the same true \(d\). The needed lower inequality holds automatically at \(\theta=d=0\) even without excluding nonzero kernel values: all actual coefficients are then nonnegative.

Parametrize the comb by \(\theta+\sum_i a_i/p_i^4\) using CRT. For each bottom tuple \(b_i=a_i\bmod p_i\), average over all free upper digits. This is a translate of the comb for \(\prod_i p_i^3\), whose frequency kernel is a subset of the original typical \(p_1^3\) kernel. Each conditional average is therefore \(O(\mathcal L n^6)\). The fine-comb average with one low factor is \(O(\mathcal L n^6/\mathcal L_1^4)\) as in §1, or use that \(T_4\) is exactly its fine-comb average when the kernel is zero. Consequently, whenever \(H(d)\ge n^6/\mathcal L\), at least \(\prod_i p_i/\mathcal L\) actual bottom tuples admit lifted witnesses at which both real factors are high.

This is joint graph density across the bottom coordinates, not merely separately supplied projection sizes or a chosen cube. The upper digits may depend on the **entire** tuple. The argument neither gives independent upper menus nor a common large rectangular set of actual numerators. Choosing only one upper lift per bottom tuple at this stage would lose the size needed for a direct low-growth conclusion. The next section avoids that loss.


## 5. Retain all lifts: genuine low-growth product graphs and common axis banks

Continue in the exact mixed-kernel setting of §4, and put \(D_i=p_i^4\), \(P=\prod_i p_i\). Rather than choosing one lift for each bottom tuple, retain the **whole** high set
\[
 E=\{a\bmod D:\ |F(\theta+a/D)|,\ |F(\theta+d+a/D)|\ge n/\mathcal L\}.
\]
The positive exact fine comb gives \(|E|\gg D/(\mathcal L n^2)\) since each retained height is at most \(n^8\). Exact fourth-power averaging likewise gives \(|E|\ll\mathcal L D/n^2\). The [actual pair-score Gram proof](../checkpoints/original-depth-four-high-graph-and-true-lag-cubes.md) applies without change at \(D\): form
\(K_{a,s}=r(s)^{1/2}e_D(as)\)
with the actual ordered pair-score count modulo \(D\), and dephase the fixed center in the input vector. As there,
\[
 \sum_{a,a'\in E}|F((a-a')/D)|^4\gg |E|^2 n^4/\mathcal L .
\]
The unshifted high difference set has size at most \(\mathcal L D/n^2\) by exact fourth-power averaging, now **comparable to the whole input high set's cardinality**. Energy, BSG, and Plünnecke yield one \(E'\subset E\) with
\[
 |E'|\gg D/(\mathcal L n^2),\qquad |kE'-\ell E'|\ll_{k,\ell}\mathcal L D/n^2
\]
for every fixed \(k,\ell\). Every member still has both genuine original high peaks.

The number of members of \(E\) in any prescribed bottom tuple is at most \(\mathcal L(D/P)/n^2\), by the coarse cap in §4 and the retained height lower bound. Thus \(E'\) still projects onto \(\gg P/\mathcal L\) actual joint bottom tuples. Its popular actual differences \(\Delta\bmod D\), those with \(\gg D/(\mathcal L n^2)\) witness pairs, bear \(\gg |E'|^2/\mathcal L\) pairs and project to \(\gg P/\mathcal L\) bottom tuples too: each fixed bottom difference permits at most \(|E'|\mathcal L(D/P)/n^2\) actual pairs. One can require all bottom coordinates nonzero, because imposing any one zero coordinate costs \(O(|E'|^2\mathcal L/p_i)\) pairs before the popularity cut, using the same coarse-fiber bound summed over the other coordinates. At the witness origins \(a'/D+\theta\), the actual shifts \(d'=\Delta/D,d+d'\) have products of high peaks. Interchange \(a,a'\) for \(d-d'\). **Exact mixed fine averaging** then gives \(H(d'),H(d+d'),H(d-d')\gg n^6/\mathcal L\). No artificial modular score replaces the original real displacement.

There are also common **pure-axis** popular banks, with many shared witnesses for a fixed-size cube. In the \(i\)-th CRT axis let \(A_i=(E'-E')\cap G_i\), where \(G_i\cong\mathbb Z/D_i\mathbb Z\) varies just this full coordinate (a physical shift with denominator \(p_i^4\)). Fixing all other full coordinates gives at most \(\mathcal L D_i/n^2\) high numerators by the single \(p_i^4\) fourth-power comb; fixing additionally the \(i\)-th bottom digit leaves at most \(\mathcal L p_i^3/n^2=O(\mathcal L)\) high numerators by the genuine \(p_i^3\) coarse eighth comb. In particular, the projection of \(E'\) on all other coordinates has size \(\gg (D/D_i)/\mathcal L\). Adding \(A_i\) to one distinct representative per such projection is injective as a product and is contained in \(2E'-E'\). Hence \(|A_i|\ll \mathcal L D_i/n^2\); the same upper price for any fixed-fold axis sumset follows by adding one representative per projection to the corresponding larger sumset.

For **any** set \(E''\subset E'\) of size \(\gg |E'|/\mathcal L\), the number of ordered pairs differing only in axis \(i\) is at least \(|E''|^2/(D/D_i)\gg |E'|(D_i/n^2)/\mathcal L\) by Cauchy. A fixed bottom digit of the difference allows at most \(O(\mathcal L |E'|)\) pairs by the finer cap just described. Zero bottom digit can be discarded with a power margin. Since all actual axis differences lie in the same \(A_i\), the popular axis differences, each with \(\gg |E'|/\mathcal L\) pairs after choosing the subpower threshold, include \(\gg p_i/\mathcal L\) different nonzero bottom digits. Choose one and replace \(E''\) by its intersection with its translate. Repeat at any prescribed finite sequence of axes (repetition permitted, avoiding finitely many already generated coincident subset sums). The final intersection has \(\gg D/(\mathcal L n^2)\) **common genuine origins** at all cube vertices with the original \(d\) kept. This argument is a true bank of compatible choices conditional on the earlier choices, not a claim that all axis menus simultaneously form a large Cartesian product of valid lag tuples. It supplies no source-early secant address.
