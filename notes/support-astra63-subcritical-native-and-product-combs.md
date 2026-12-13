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


## 6. Mixed cylinders and arbitrary smooth factors after saturation

The preceding axis argument is a cyclic-subgroup argument. Let \(H_0\subset H\subset \mathbb Z/D\) be two subgroups of orders \(C\mid H_{\rm ord}\), and identify every element of \(H\) with an actual rational shift of denominator dividing \(H_{\rm ord}\). Suppose the true physical fold kernel at \(H_{\rm ord}\) has size \(\ll\mathcal L\), and the coarse kernel at \(C\) has size \(\ll\mathcal L K_C\), \(K_C=\max(1,n^2/C)\). The fine fourth-power cap gives
\(\max_u |E\cap(u+H)|\ll \mathcal L H_{\rm ord}/n^2\).
The original positive eighth comb similarly gives
\(\max_u |E\cap(u+H_0)|\ll \mathcal L C K_C/n^2\).
There is no need to assume local kernel **absence**; exactness is required at the **global** grid \(D\) only. The low-growth argument yields
\[
 |(E'-E')\cap H|\ll \mathcal L H_{\rm ord}/n^2:
\]
the quotient projection \(E'\to G/H\) has \(\gg D/(\mathcal L H_{\rm ord})\) elements by the first fiber cap; add \((E'-E')\cap H\) to one representative of each such class and use \(2E'-E'\).

Consequently for any subpower-dense \(E''\subset E'\), at least \(H_{\rm ord}/(\mathcal L C K_C)\) distinct \(H/H_0\) classes contain actual shifts with \(\gg |E'|/\mathcal L\) witness pairs in \(E''\). Indeed use Cauchy on the \(G/H\) projection for the lower \(|E'|H_{\rm ord}/(\mathcal L n^2)\) on total pairs, the \(O(\mathcal L H_{\rm ord}/n^2)\) lag cap to retain popular lags, and the \(H_0\) fiber cap for the number of pairs at a fixed class. Repeated or overlapping subgroup choices work on successive intersections, not just disjoint prime axes.

Here is a valid simultaneous way to arrange all needed kernels for finitely many mixed divisors involving fixed powers of primes of prescribed power-sized scales. Write \(B_j=jS-jS\), and suppose a fixed divisor \(D_0\) satisfies
\[
       |B_j\cap D_0\mathbb Z|\ll_j\mathcal L\max(1,n^2/D_0)
\]
for the needed fixed \(j\). Take \(|B_1|\asymp n^{2+o(1)}\) (or \(2S\) as seed). If \(n^2/D_0\) is subpower, the kernels are already subpower and any added divisibility preserves this. Otherwise choose a largest actual \(D_0\)-fiber of the seed; it has size \(\asymp_{\mathcal L}n^2/D_0\). Subtract one of its points and divide by \(D_0\) to obtain \(C'\). All fixed folds of \(C'\) have size \(\ll\mathcal L |C'|\) by the already verified \(D_0\) kernels. The [typical prime-power projection theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) applies to \(C'\); for a typical next prime \(q\) at the designated power-sized scale,
\[
 |C'\bmod q^a|\gg \min(n^2/D_0,q^a)/\mathcal L .
\]
Take one true representative per \(q^a\) class. Adding these representatives to \((B_j\cap D_0q^a\mathbb Z)/D_0\) is injective and lies in a slightly larger \(D_0\) kernel (e.g. \(B_{j+2}\) after starting with \(B_1\)). This yields the upper \(\mathcal L\max(1,n^2/(D_0 q^a))\). Choose each fresh prime typical for all finitely many earlier prefixes/exponents used; all maxima and normalized fibers used to select it are fixed **before** this prime. This argument is not an independence claim about the two kernels. A typical already saturated fine kernel has only \(\mathcal L\) nonzero entries; one further protective distinct prime on any fixed power-sized scale, avoiding their divisors, makes the global fine kernel zero.

**Arbitrary small factors after saturation.** Once a coarse \(C\ge n^{2-o(1)}\) is controlled, take \(H_{\rm ord}=C Q\), with \(Q\le n^{O(1)}\) an arbitrary integer, including high powers of fixed small primes or a smooth product. No prime-power projection theorem is applied to its small factors. Both true kernels are subpower by divisibility. The mixed cylinder retains \(Q/\mathcal L\) classes in \(H/H_0\cong\mathbb Z/Q\). Classes \(b\) with \(\gcd(b,Q)>n^\epsilon\) number at most \(Q \tau(Q)n^{-\epsilon}\); hence for fixed \(\epsilon>0\) one can keep \(Q/\mathcal L\) classes with effective quotient denominator \(\ge Q/n^\epsilon\). For example at \(C=p^3\asymp n^2\), \(p\asymp n^{2/3}\), take \(Q=2^{\lfloor\gamma\log_2 n\rfloor}\) for a genuine deep dyadic coordinate while the other coordinate remains at \(p^3\). To keep the same-scale coordinate shallower, use \(C=p^2q^a\asymp n^{2+o(1)}\) with a smaller typical \(q\) and \(a\log q\sim (2/3)\log n\), then append an arbitrary smooth \(Q\) or a further power of \(q\). Alternatively, choosing \(C=p^{h-r}Q_0\asymp n^{2+o(1)}\) and \(H_{\rm ord}=p^hQ_0\), with \(p\nmid Q_0\), makes the first \(r\) low \(p\)-digits in the **mixed** lag graph jointly populous, at least \(p^r/\mathcal L\). This is not the removal of the residual \(Q_0\)-phase on the original roots. These assertions do not guarantee a prescribed residue at a fixed small prime.

## 7. Genuine single-slot retuning, with no interpolation loss

The true common witness stock also supplies a different original signed test than \(H(d+\eta)\). Suppose \(\eta\) is a popular actual shift from one of the mixed cylinders (or a prescribed generator retained in a finite common cube). The shared witnesses make \(F(v),F(v+d),F(v+d+\eta)\) simultaneously high. Thus
\[
  I(\eta)=\int |F(v)|^4|F(v+d)|^2|F(v+d+\eta)|^2\,dv
     \gg n^6/\mathcal L.
\]
This follows from the exact global fine comb: the support is still \(4S-4S\), the product is nonnegative, and the common origins number \(\gg D/(\mathcal L n^2)\). There is no averaging or Cauchy loss in \(\eta\).

At any old modulus \(p_0\), replace the unshifted head \(|F(v)|^4\) by
\[
    \sum_{t\bmod p_0} \left|\sum_{f(x_1)+f(x_2)\equiv t\ (p_0)}
                         e(v(f(x_1)+f(x_2)))\right|^2
      \ \ge\ |F(v)|^4/p_0 .
\]
After expanding, each record is a **true integer equal-score octet**, retaining the same old matching head \(t\) and the same physical \(d\). The only new factor is \(e(\eta[f(P_4)-f(Q_4)])\). Its source part can of course be left on the source; its genuine target part is an actual one-slot phase. The real signed aggregate is \(\gg n^6/(\mathcal L p_0)\), not a single Fourier coefficient supplied at this value divided by a square-root in the modulus. The same argument allows a finite list of independent shifts on the original slots when all relevant vertices have shared high origins. If such a shift occurs on the marked head, form its two-root product with the \(t\)-condition **after installing the two phase factors**; the same pointwise Cauchy remains exact. No artificial target literals have been introduced.

This is not the bilinear two-block swap \(\Delta\). A natural RMS upper for the actual single-slot test is only critical. For instance \(p_0\asymp n\) typical, a nonzero integer chord lag \(\delta=f(P_4)-f(Q_4)\) has at most \(\mathcal L\) genuine ordered realizations; after fixing one, the remaining true equal-score (shifted by \(\delta\)) three-per-shore marked cells have squared-norm overlap at most \(W_6\ll\mathcal L n^3\). The latter uses that at an exact true three-score equality and matched marked binary head, the remaining actual single score pair matches modulo \(p_0\) and has \(O(\mathcal L n)\) choices; after choosing it, one binary pair fixes the other binary score, whose true multiplicity is subpower. Cauchy with a true score translation handles a specified \(\delta\). Summing actual absolute coefficient sizes costs at most \(W_8\ll\mathcal L n^5\). Hence the nonzero-lag coefficient \(\ell^2\) total is at most \(\mathcal L n^8\), and so is its mean square on any fine actual modulus with a subpower true alias cap (each class has at most subpower different integer lag labels by the fold kernel). The diagonal is at most \(O(n W_6)=O(\mathcal L n^4)\). Thus the RMS bound permits high true marked single-slot numerators at density \(\mathcal L/n^2\), which is precisely the supply scale. The paired swap polynomial is not created by this upper bound or by the retuning alone.


## 8. Two-sided affine selection and the clean conditional quadratic receiver

If every \((a_1,a_2)\) in a genuine bank \(\mathcal B\subset G_1\times G_2\) has a positive signed true aggregate \(\gg W/\mathcal L\) in the same original book, its high property can be recruited **before** choosing retunes separately at each word. Let \(\phi_1(P)\in G_1\) and \(\phi_2(Q)\in G_2\) be any fixed source-only and target-only maps. Choose \(\mu_1,\mu_2\) uniformly and independently in their groups. At a word \(P,Q\) choose
\[
         a_1=\phi_1(P)+\mu_1,\qquad a_2=\phi_2(Q)+\mu_2.
\]
Give weight zero if the pair is outside \(\mathcal B\). Each fixed true word sees the two uniform independent labels, so the expected signed aggregate is the sum of the original global signed aggregates over the bank, divided by \(|G_1||G_2|\). Some intercepts therefore retain a real part \(\gg W|\mathcal B|/(\mathcal L|G_1||G_2|)\). Intercepts can be chosen after any absolute deletions verified separately for each global choice. This argument does not assert that individual rows have a sign or a positive lower bound. If one has a genuine fixed-coordinate bank with upper digit profiles, the maps deliver precisely those profiles, not independent upper digits.

Here is the relevance of genuinely fixing **two** p-digits per slot. Suppose there is a **pure** \(p^3\) bank on two independent retunes, with jointly dense label pairs \((a_1,a_2)\bmod p^2\); the top \(p^2\)-digit of each numerator may be arbitrary. Mark both retuned slots by same raw \(p\)-residue on their respective shores, using positive Cauchy for each genuine factor. For their two bases \(r_j\bmod p\), write \(L_j=f'(r_j)\), \(B_j=3a r_j+b\) for \(f(t)=a t^3+b t^2+ct+e\), and use ordinary normalized lifts \(u_j,v_j\) on source and target. Assume \(L_j,B_j\) are units. The top \(p^2\) numerator digit is irrelevant because each true within-slot score gap is divisible by \(p\). Choose a source lift \(u=u_2\) and a target lift \(v=v_1\) and set
\[
 a_1=\lambda_1u+\mu_1 \pmod{p^2},\qquad
 a_2=\lambda_2v+\mu_2 \pmod{p^2},
 \qquad \lambda_1 L_1=\lambda_2L_2\pmod{p^2}
\]
with unit \(\lambda_j\); the slopes can be prescribed after fixing the two raw bases, and the intercepts are the globally averaged labels as above. In the cross part of the true phase, the mixed terms from \(e_{p^2}(L_2 a_2 u-L_1a_1 v)\) cancel exactly. Terms with \(\mu_j\) are one-shore weights, as are the same-shore components of the original two score gaps. The only remaining kernel is
\[
                  e_p\big(\lambda_2 B_2\,v u^2
                             -\lambda_1 B_1\,u v^2\big).
\]
Thus this conditional upper is a genuine parabola–parabola bilinear form with arbitrary separated weights. An arbitrary indicator of a joint high pair cut would invalidate this cancellation receiver. The genuine common-witness Gram weight below avoids such a joint cutoff.

If the upper-digit lift term \(c(b)\) is arbitrary rather than prescribed, the mixed phase can instead contain arbitrary lower terms \(u C_2(v)-v C_1(u)\), which can cancel the displayed two quadratics. If the bank is mixed \(p^3Q\), the actual extra \(Q\)-character remains and can likewise not be discarded. In fact pure \(p^3\) has only \(O(\mathcal Lp^3/n^2)\) simultaneous high numerators under the fine kernel cap; this is much less than \(p^2/\mathcal L\) at the relevant prime scales. The point of the calculation is to isolate exact obstacles, not to propose the impossible pure dense bank as a conclusion.


**Separable common-witness weighting solves the joint-mask issue.** Use a single bank indexed by \(\Omega\): for each present low label \(a\), choose an *individually* popular actual lag \(\eta_a\); set its indicator to zero on absent labels. With \(E'\) the fixed whole high-origin stock, put
\[
 J(a,b)=\mathbb E_{x\in E'}1_{E'}(x+\eta_a)1_{E'}(x+\eta_b).
\]
The raw two-retune integral is positive for *every* \(a,b\) and, by the exact fine comb, at least its unretuned scale divided by the two mark costs and a subpower factor, times \(J(a,b)\). The common-origin set is precisely the intersection measured by \(J\); no assumption of a Cartesian bank of popular pairs is made. Weight each global test by \(J(a,b)\) before averaging the two independent intercepts. This retains a real positive lower involving \(\mathbb E_{a,b}J(a,b)^2\). If a fraction \(\rho\) of labels are present with \(1/\mathcal L\) single-lag overlap, then
\(\mathbb E_{a,b}J(a,b)^2\ge(\rho/\mathcal L)^4\) by Jensen twice (the two retunes use the same bank). After choosing the intercepts, the new weight on the actual word is
\[
 J(a_1(P),a_2(Q))=
 \mathbb E_{x\in E'}1_{E'}(x+\eta_{a_1(P)})1_{E'}(x+\eta_{a_2(Q)}).
\]
For every fixed \(x\) the two factors are genuinely separated between the two true shores, so any upper for arbitrary bounded separated weights applies and one can then average in \(x\). If the available label density is only a fixed negative power rather than subpower, the displayed \(\rho^4\) cost must be paid.

There is an exact alternative that **cancels** an extra coprime \(Q\)-phase but does not yet supply the required \(p\)-phase. Take \(Q\) prime and use the actual \(Q\)-numerator \(s\) itself as the label, writing the chosen physical lag modulo 1 as
\(\eta_s=a(s)/p^3+s/Q\).
Both needed witnesses use the identical \(E'\). Assign the retune labels by
\[
      s_1(P)=\kappa f(P_2)+\mu,\qquad
      s_2(Q_{\rm word})=\kappa f(Q_1)+\nu\pmod Q .
\]
The cross \(Q\)-phase is
\(\big(s_2 f(P_2)-s_1 f(Q_1)\big)/Q=(\nu f(P_2)-\mu f(Q_1))/Q\) modulo 1, so it factors into separated weights. The actual \(p^3\) numerator profile \(a(s)\) is now uncontrolled, rather than independently prescribed on the low \(p\)-digits. With raw marks as above and \(\kappa,\mu,\nu\) uniform, the fourth matrix correlation in the remaining cross kernel can be written exactly in terms of tilted-bank Fourier laws: for two true score chord differences \(\delta=f(P_2)-f(P'_2)\), \(\epsilon=f(Q_1)-f(Q'_1)\), both divisible by \(p\) and units modulo \(Q\), its expectation is
\[
 \sum_{\lambda\bmod Q}\Pi_\delta(\lambda)\Pi_\epsilon(\lambda),
 \quad
 \Pi_\delta(\lambda)=
 \left|\mathbb E_{s\bmod Q}1_{\mathrm{bank}}(s)
 e\!\left(a(s)\delta/p^3-\lambda s\delta/Q\right)\right|^2 .
\]
Indeed for each of the two variable pairs, the intercept average is the shift autocorrelation of the associated function of \(s\); the shift is \(\kappa\delta\) or \(\kappa\epsilon\). Fourier expansion and the \(\kappa\) average impose \(z\epsilon=z'\delta\), which parametrizes as \(z=\lambda\delta,z'=\lambda\epsilon\). Target-dependent high-digit weights are not claimed here. Pure Parseval is not enough to bound the slope concentration: one of the tilted directions is the actual supplied high frequency bank and can be concentrated.

## 9. Several arbitrary auxiliary factors: quadratic cross-labels remove all off-axis slopes except true divisors

This is an exact moment identity, not a replacement for a large-ledger
estimate. Let \(Q=\prod q_i\) be any squarefree auxiliary product
coprime to the fixed \(p\)-part. On the actual selected lag bank choose
one \(\eta_s=a(s)/p^h+s/Q\) per present label \(s\bmod Q\), with
arbitrary numerator profile, and write the label mask as \(m(s)\).
For an actual integer score \(d\), use
\[
   w_d(s)=m(s)e(d\eta_s),\qquad
   \widehat w_d(j)=\mathbb E_s w_d(s)e_Q(-js).
\]
For each shore let \(x,y\) denote the actual integer score of the slot
retuned on the *opposite* shore. Take \(\kappa,\lambda,\mu,\nu\) independent
uniform modulo \(Q\), and set
\[
  s_x=\kappa x^2+\lambda x+\mu,\qquad
  s_y=\kappa y^2+\lambda y+\nu.
\]
The two-lag genuine positive lower and its separable common-witness
mask in §8 still work: at each fixed original word the independent
intercepts still sample two independent uniform labels. No claim is
made that the upper profile \(a(s)\) becomes algebraic.

Define
\[
 K(x,y)=m(s_x)m(s_y)\,e(x\eta_{s_y}-y\eta_{s_x}).
\]
For \(x,x',y,y'\), put \(\delta=x-x'\), \(\epsilon=y-y'\) and
\(D_0=(y+y')-(x+x')\), all **true integers**. Then
\[
\begin{split}
 &\mathbb E\, K(x,y)\overline{K(x',y)}
                  \overline{K(x,y')}K(x',y')\\
 &\quad=\sum_{\substack{j,k\bmod Q:\\
             \epsilon j=\delta k,\, \epsilon j D_0=0\bmod Q}}
           |\widehat w_\delta(j)|^2
           |\widehat w_\epsilon(k)|^2 .                         \tag{19}
\end{split}
\]
Indeed after averaging the intercepts this is the product of two
autocorrelations at shifts
\(\epsilon[\kappa(y+y')+\lambda]\) and
\(\delta[\kappa(x+x')+\lambda]\), with the second autocorrelation
conjugated. Their Fourier coefficients are the displayed nonnegative
squares. Averaging \(\lambda\), then \(\kappa\), gives the two
congruences. Thus the result is nonnegative even for a completely
arbitrary actual \(p\)-numerator profile.

In particular **both Fourier indices must be zero on each factor**
\(q_i\nmid\delta\epsilon D_0\). At a factor where \(\delta,\epsilon\)
are units and only \(D_0\) vanishes there, the old common-slope
correlation survives. If exactly one of the two differences is
zero, one of the indices is forced to be zero and the other is
free; if both vanish there is no condition. For nonzero actual
\(\delta,\epsilon,D_0\), the surviving auxiliary product always
divides \(|\delta\epsilon D_0|\). This is a true divisor restriction,
not a claim that the three differences are independent.

For example if \(Q\) is a product of a fixed number of same-scale
factors and small fixed auxiliary primes, the higher-dimensional
slope-residual budget depends only on divisors of those **three**
actual integer values. Formally if \(G\) is the product of good
factors and \(B=Q/G\), then (19) is bounded by
\[
 \prod_{d\in\{\delta,\epsilon\}}
   \mathbb E_{s_B}\left|\mathbb E_{s_G}m(s)e(d\eta_s)\right|^2,
\]
by discarding the remaining Fourier constraints and applying
Parseval in the bad coordinates. In particular, if all factors are
good, (19) is exactly the product of the **two zero-label-frequency
coefficients** in absolute square. These coefficients are the actual
univariate high-bank chord correlations, not arbitrary slope
concentrations as in the affine version. They can genuinely be
large; the [complete high bottom bank counterexample](support-astra63-critical-mixed-carry-obstruction.md)
shows why free labels or raw injectivity alone do not price them.
Controlling this scalar center on the same real near-six weighting,
or paying the exact integer degeneracies with a saving, remains
an additional problem. The regression tests good and bad factors,
nonunit differences, and unconstrained \(a(s)\) on actual CRT grids.

## 10. Independently chosen true lag components, including growing numbers of steps

There is a stronger useful averaging form of §6. Write the common high set
as \(E'\subset\mathbb Z/D\), with \(|E'|\ge D/(Ln^2)\) and
\(|2E'-E'|\le L|E'|\), and let \(H_1,\ldots,H_k\) be any subgroups for
which the uniform fibre bound of §6 holds, with the same \(L\).
Its hypotheses may use arbitrarily many typical saturated prime powers
with a common subpower loss: there is no need for \(D\) itself to have
polynomial height, since the fine exact comb has no nonzero integer
alias once \(D\) exceeds the physical score diameter.

Set \(B_i=(E'-E')\cap H_i\). Adding representatives of the \(H_i\) cosets
meeting \(E'\) into \(2E'-E'\), exactly as in §6, gives
\[
                           |B_i|\le L^2|H_i|/n^2 .
\]
The \(B_i\)'s are fixed **before** any earlier lag choices.
For every \(U\subset E'\), Cauchy in the \(D/|H_i|\) cosets gives
\[
        \mathbb E_{h_i\in B_i}|U\cap(U-h_i)|
          \ge |U|^2 /(L^3 |E'|).
\]
Thus with independent uniform \(h_i\in B_i\), repeated Jensen gives a
genuine \(k\)-cube at shared origins in expectation, with surviving
average at least \(|E'|/L^{3(2^k-1)}\). This is an average on the
**product** of the fixed lag banks, not an assertion of a Cartesian
rectangle of good choices.

For two final retunes no intermediate cube is required. There is then
only an exponential loss in \(k\), not in \(2^k\). Peel \(E'\) as follows:
while a nonempty fibre of some \(H_i\) contains fewer than
\[
                       t_i=|E'|\,|H_i|/(4kD)
\]
current elements, delete that entire current fibre. A fixed coset for a
given \(i\) is charged at most once; over all axes the loss is at most
\(|E'|/4\). In the surviving \(E''\), for **every** \(x\in E''\) and every
\(i\) the probability that an independent uniform \(h_i\in B_i\) moves
\(x\) back into \(E''\) is at least \(t_i/|B_i|\ge1/(4k L^3)\).
This uses actual differences in the coset, not a bound inferred from
individual digits. It remains valid for a prescribed order, reused
axes, and any length recorded in the peeling threshold.

For two independent lag paths use the same initial \(x\in E''\).
The average fraction of common origins for which both paths stay high
is at least \((C k L^3)^{-2k}\) (up to absolute adjustment of \(C\)).
Each true lag summed along one path therefore gives one final
retuning at the **same original** \(d\) and common actual origin.
The two-path witness weight is
\[
    \mathbb E_{x\in E''}
          1_{\{\text{path of first shore from }x\text{ stays in }E''\}}
          1_{\{\text{path of second shore from }x\text{ stays in }E''\}}.
\]
In particular it is separated between the shores for fixed \(x\), as
needed to use the weighted version of §8. On the product of independent
label assignments, the actual total retuning phase is the **sum** of
the single-axis phases. Tests such as (19) can consequently be applied
axis by axis before reintroducing the separated witness mask. In the
fully nondegenerate Gram piece the remaining univariate chord
coefficients really are a product across the axes. Peeling also allows
\(k=k(n)\) with \(k\log(kL)=o(\log n)\) while keeping loss subpower,
provided the stated uniform cap on all axes is verified.

The estimate is a supplier of actual paths, not of a bound for the
remaining scalar chord coefficients. The modular bank counterexample
and the central coefficient in (19) are not suppressed merely by
tensoring true high endpoints.

## 11. A true separable chord graph forced by arbitrary mixed top digits

**Proved near-sixth supply**, rather than a conditional test on a presumed
affine chord chart. It concerns one common real angle and actual cubic
differences, and does not by itself control the unrestricted scalar moment.

Fix \(0<\varepsilon<1/2\), \(M=n^{2+o(1)}\), and the genuine near-sixth
low-fold model. Select typical \(p\asymp n^{1-\varepsilon}\) and a
conditionally typical distinct prime \(q\asymp n^2/p^2\). Put
\(D_0=p^4q\), \(C=p^2q\) and \(N=pq\asymp n^2/p\).
Use the mixed kernels of §6; the needed fixed-fold true difference
kernels at \(C\) and \(D_0\) have subpower size. This is true for \(C\)
by first taking a typical \(p^2\) kernel of the actual size
\(n^{2+o(1)}/p^2\) as in §6, then selecting \(q\) on those actual
fixed fibres. For \(D_0\) even typical \(p^4\) alone suffices.
Any extra protective prime needed for common origins is a **global**
grid refinement preserving this \(p^4q\) axis.

Apply the mixed-popularity statement to the saturated subgroup of order
\(C\) inside the subgroup of order \(D_0\). We obtain \(p^2/\mathcal L\)
pairs of real lag labels \((b,c)\bmod p\), each with one chosen physical
lag
\[
      \eta_{b,c}=\frac{b+pc+p^2 d_{b,c}+p^3 e_{b,c}}{p^4}
                         +\frac{s_{b,c}}q\pmod1
\]
and at least \(|E'|/\mathcal L\) genuine origins on the same stock.
All three upper labels may be arbitrary. Uniformly choose an intercept
\(\mu\bmod p\) and an actual common origin \(\vartheta\) in \(E'\).
For each fixed \(b\), averaging \(c=b^2+\mu\bmod p\) hits each of
the \(p\) labels equally. It follows that some one pair
\((\mu,\vartheta)\) has \(\ge p/\mathcal L\) values of \(b\) with
\[
               |F(\vartheta+\eta_{b,b^2+\mu})|\ge n/\mathcal L .
                                                               \tag{24}
\]
No Cartesian selection of the upper digits, or one true \(q\)-numerator
colour for all chosen labels, is needed.

Remove the raw \(p^2\) repeated lifts and the \(O_f(1)\) raw
\(p\)-residue classes where \(p\mid f'(x)\). The
[all-grid estimates](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md)
give a power-small fraction removed: for the derivative classes use
\(\sum_r n_r^2\le n^{2+o(1)}/p+n\), and for repeated \(p^2\) classes
use \(n^{3/2+o(1)}/p\). Thus the same \(\vartheta\) and the same genuinely
high labels survive (24). By Cauchy, the same-raw-\(p\) square at these
angles is at least \(|F|^2/p\); the zero score gap costs \(O_f(n)\),
which is power-smaller than \(N/\mathcal L\).

For each nonzero marked true chord \(\delta=f(x)-f(y)=p t\), let
\(u=t\bmod p,\ v=\delta\bmod q\). Use
\(t=u+pz+p^2z'\pmod{p^3}\), with digits in \([0,p-1]\).
Each cell \((u,v)\) contains at most \(\mathcal L\) actual chords:
differences of its integer score labels are in the \(p^2q\) kernel,
and each nonzero exact score difference has subpower many true
ordered realizations. All its original weights, including the
one fixed \(\vartheta\), remain on the true labels.

For each \(b\) let \(W_b(u,v)\) sum the marked chord phases in its
cell, omitting \(e_p(d_bu)e_q(s_bv)\) and with all upper lag digits
understood to be those of (24). The \(p^3\) numerator digit is killed
by the raw mark. The use of the **integer** \(b^2+\mu\) in place of
its representative modulo \(p\) merely changes the arbitrary \(d_b\).
The full nonzero marked signal at (24) is
\[
      V_b=\sum_{u,v}e_p(d_bu)e_q(s_bv)W_b(u,v)\gg N/\mathcal L .
\]
Ordinary two successive Cauchy inequalities give
\[
 |V_b|^4\le N^2
 \sum_{u,u',v,v'}W_b(u,v)\overline{W_b(u,v')}
                 \overline{W_b(u',v)}W_b(u',v').                   \tag{25}
\]
The box sum on the right is nonnegative for every \(b\), whether
(24) holds or not. It is defined for all \(b\) without referring to
a high-label mask, since \(W_b\) no longer depends on the arbitrary
upper digits. A rectangular word of four original integer chords
has exactly \(\Delta u=\Delta v=0\) in these alternating coordinates.
Its entire remaining \(b\)-phase in (25) is
\[
         e_{p^2}(b\Delta z)\,
           e_p\big((b^2+\mu)\Delta z+b\Delta z'\big).                \tag{26}
\]
For \(p\nmid\Delta z\), expand the first factor on standard \(b\)
representatives in characters modulo \(p\); its Fourier \(\ell^1\)
norm is \(O(\log p)\), from the geometric-progression formula.
The second factor then has genuine nonzero quadratic coefficient,
so the complete average is \(O(p^{-1/2}\log p)\). For
\(p\mid\Delta z\), it is an exact linear average: zero except when
\(\Delta z/p+\Delta z'\equiv0\pmod p\). The latter is precisely
\(\Delta\delta\equiv0\pmod{p^4}\), and \(\Delta v=0\) already
gives \(q\mid\Delta\delta\). This proves a **deep true-rectangle**
rather than a menu for the arbitrary upper digits.

The average lower bound in (25) is \(N^2/\mathcal L\) for the box
sum itself. There are at most \(N^2\mathcal L\) possible rectangular
words before phase cancellation (subpower changing), so the nonzero
quadratic averages are power-smaller. Degenerate boxes \(u=u'\) or
\(v=v'\) are also power-smaller. Hence at least \(N^2/\mathcal L\)
genuine nondegenerate rectangular words have
\(\Delta\delta\in K=(4S-4S)\cap p^4q\mathbb Z\).
The possible errors are **actual integers** in a subpower list, not
residues or discarded carries.

Average over the at most \(N\mathcal L\) original marked chord
choices for the first corner. Fix one actual anchor
\((u_0,v_0,\delta_{00})\) with many rectangular completions;
then fix the true error \(k\in K\) and the ordinals of the two
other anchored-side chord labels in their respective physical
cells (each at most \(\mathcal L\)). On at least \(N/\mathcal L\)
different closing cells this produces
\[
     \boxed{\quad
     \delta_{u,v}=A_u+B_v\ \text{as actual integers},\qquad
     A_u=\delta_{u,v_0}+k,\quad
     B_v=\delta_{u_0,v}-\delta_{00}.
     \quad}                                                       \tag{27}
\]
For a given closing cell its score is now uniquely prescribed,
and multiplicity of the actual raw pair costs only a subpower.
The row anchors satisfy the common \(v_0\) residue, while
\(B_v\in p^2\mathbb Z\), and all \(B_v\bmod q\) are distinct.
Thus there are subpower-dense numbers of rows and columns in the
full \(p\times q\) product. The normalized \(B_v/p^2\) have
polynomial height \(O_f(M^3/p^2)\); no short real-width hypothesis
has been inserted. Each edge still represents two true raw roots
with the same \(p\)-residue and different \(p^2\)-residues. The
common raw residue need **not** be determined by either of the
axes in (27).

The new supply is this actual additive product on many marked
chords, not an inference of an additive product on the roots.
Merely counting normalized \(B_v\) values gives \(\asymp_\mathcal L q\),
exactly the available \(p^2\)-kernel size, and is not a contradiction.
A proof that (27) forces an additional raw relation, a narrower
actual physical support, or a power larger fixed fold remains open.

### One separable chart retains a strong signed wave on many of the same labels

This strengthening is useful when applying later separated analytic
operators to (27). It avoids inferring sign from the rectangle count.
Fix the original high labels \(\Omega\) in (24), with their actual
\(\eta_b\) and one common \(\vartheta\). All estimates (25)--(26)
hold for any fixed deletion of chord entries, with weights simply
set to zero on deleted records. If the residual chords have
\(\sum_{b\in\Omega}|V_b^{\rm rem}|\ge pN/\mathcal L\), Hölder gives
the same box-average lower bound as in (25), so they contain a true
chart (27) with at least \(N/\mathcal L\) records. Delete that chart
and repeat until the residual summed signal is below one half of
the initial lower bound. There are only a subpower number of
steps because the initial stock has at most \(\mathcal L N\)
true chords and all fixed-power thresholds in the box proof are
subpower. By the triangle inequality, some one chart removed
has \(\sum_{b\in\Omega}|V_b^{\rm chart}|\gg pN/\mathcal L\).
Each test is \(O(\mathcal L N)\), so this chart is individually
large at \(\gg p/\mathcal L\) original labels.

On the chosen chart write the fixed entry coefficient as
\(M_{uv}\), zero on inactive cells and including any multiplicity,
with \(|M_{uv}|\le\mathcal L\). The factor \(e(\vartheta\delta)\)
can be kept in the two phase vectors using (27). Thus, on these
genuine labels, the chart signal is
\[
        \sum_{u,v}M_{uv}e((\vartheta+\eta_b)A_u)
                          e((\vartheta+\eta_b)B_v).
\]
Keep only singular values of the \(p\)-by-\(q\) matrix \(M\)
above \(\sqrt{pq}/\mathcal L\), choosing the threshold below
the fixed retained signal bound after the two phase vectors are
normalized. The removed operator has norm at most that threshold,
and \(\|M\|_{\rm HS}\le\mathcal L\sqrt{pq}\) shows a subpower
number of retained singular pairs. By the triangle inequality,
some one singular pair has both correlations \(\gg1/\mathcal L\)
with the unit phase vectors on \(\gg p/\mathcal L\) original
labels. If \(x\) is its unit \(p\)-vector, deleting the entries
with \(|x_u|>R/\sqrt p\) loses at most
\(p^{-1/2}\sum_{|x_u|>R/\sqrt p}|x_u|\le1/R\) in such a correlation.
Take \(R\) a sufficiently large subpower and likewise for the
\(q\)-vector. Rescaling the resulting deterministic one-axis vectors
gives \(|a_u|,|b_v|\le1\) and **simultaneously**
\[
 \left|\sum_u a_u e((\vartheta+\eta_b)A_u)\right|\gg p/\mathcal L,
 \qquad
 \left|\sum_v b_v e((\vartheta+\eta_b)B_v)\right|\gg q/\mathcal L              \tag{28}
\]
on those labels. This does not replace the actual joint edge mask by
a product in any original count; (28) is a separate consequence
of a genuinely large original chart wave. Since all \(A_u\) have
the same residue modulo \(q\), the extra \(q\)-phase on the first
wave is a common scalar. Since \(B_v\in p^2\mathbb Z\), both
arbitrary upper \(p\)-digits disappear in the second wave. The
remaining arbitrary \(q\)-digit of that second wave still cannot
be discarded.

### Pure deep prime powers: no external phase, and exact zero rectangle defect

There is a clean pure version at the critical \(p\asymp n^{2/3}\).
Take a **fixed** integer \(h\ge5\), the actual axis of order \(p^h\),
and its saturated coarse subgroup of order \(p^3\). The actual mixed
cylinder argument above then supplies \(p^{h-3}/\mathcal L\) joint
lower digit labels, with the entire \(p\)-adic numerator lying on
the original axis. One may take a protective extra prime for the
global fine grid, but it does not occur in these retunes. Write
\(r=h-3\) and choose the lower digits by Fubini along
\[
       c_j(b)=b^{j+1}+\mu_j\bmod p,\quad 0\le j<r,\quad
       \mu_0=0 .
\]
Average the independent intercepts \(\mu_1,\ldots,\mu_{r-1}\) and
the same real origin. There are \(\gg p/\mathcal L\) genuine high
\(b\)'s for some choice. This uses \(r\) fixed and makes no assertion
that powers of the integer representatives have no carries.

Mark true raw \(p\)-chords exactly as above. Group now by the first
two **\(p\)-digits of \(t=\delta/p\)**, say \(t=u+p v+p^2z\).
The true \(p^3\) kernel bounds the number of actual chords per cell
by a subpower. The \(p\)-axis count of potential cells is \(p^2\),
which is \(\asymp n^2/p\). The final numerator digit is killed
by the raw mark. For the two remaining arbitrary upper digits
\(d,e\), their full phase is
\[
       e_{p^2}(d u)e_p(e u)\,e_p(d v) .
\]
Thus it is genuinely separated in \(u\) and \(v\), so (25) removes
it without any external \(q\) tag. For a true rectangle
\(\Delta u=\Delta v=0\) as integers; the remaining phase is exactly
\[
          \prod_{0\le j<r}
                e_{p^{r-j}}\big(c_j(b)\Delta z\big).               \tag{29}
\]
If \(p^r\nmid\Delta z\), let \(k=r-v_p(\Delta z)\ge1\). Terms with
\(j\ge k\) are trivial. The term with \(j=k-1\) is an actual
nontrivial degree \(k\) polynomial character mod \(p\) (for \(p>r\)).
Each earlier digit has a Fourier expansion on its standard digit
group with norm \(O(\log p)\), as in (26), and all its Fourier
characters have polynomial degrees \(<k\) as functions of \(b\).
Completion and Weil therefore give \(O_h(p^{-1/2}(\log p)^{h})\)
for \(k\ge2\), and exact zero for \(k=1\). If \(p^r\mid\Delta z\)
all factors are one. The integer condition is precisely
\(p^h\mid\Delta\delta\).

This supplies \(p^4/\mathcal L\) true chord rectangles at the fine
prime power, and anchoring one actual corner gives (27) on
\(p^2/\mathcal L\) edges in an actual \(p\times p\) chart. There is
**no \(q\) phase at all**, and now
\[
             A_u/p\equiv u+pv_0\pmod{p^2},\qquad
             B_v/p^2\equiv v-v_0\pmod p .
\]
If \(h\) is any fixed integer large enough that \(p^h>\operatorname{diam}
(4S-4S)\) and bounds all possible absolute alternating chord sums
(e.g. \(h=10\) at \(M=n^{2+o(1)}\)), the genuine rectangle defect
is **exactly zero**, not a selected subpower list. This refinement
does not assert the integer coordinates \(z\) of the genuine chords
have no carry; their carry was killed by (29), after the tiling in
their actual first two digits.

In this exact-zero version the greedy extraction in the preceding
paragraph can be made independent of all intercepts, top digits
and the true angle. Indeed the contribution of every surviving
rectangle to the complete box average is \(1\) times its fixed
nonnegative multiplicity, since its signed **integer** score
difference is zero. The absolute off-diagonal bound is uniform.
Remove charts based only on whether the residual stock still has
more than \(p^4/\mathcal L\) exact rectangles, taking a sufficiently
small subpower threshold that the final residual averaged absolute
wave is below half the lower bound furnished by the good labels.
For fixed chart order and physical records, the matrices used in the
SVD are then fixed; a change in the common angle only changes the
phase vectors. They can be reused across genuine intercept tests.
Choosing (28) supplies two **pure** simultaneous strong waves, with
\[
      F_A:\ \eta_b\ \hbox{at true integer } A_u,\qquad
      F_B:\ p^2\eta_b\ \hbox{at true integer } B_v/p^2 .
\]
No inference of an upper for either wave or of an original octet
receiving a nonzero useful phase has been made.

### Arbitrarily many fixed orthogonal \(p\)-adic axes

The exact rectangle assertion also admits a version with no polynomial
completion at all. Fix integers \(a\ge3\), \(1\le j<a/2\), and a
typical \(p\asymp n^{2/a}\). Put \(C=p^a\), take a fixed \(h>a\)
large enough that \(p^h\) exceeds all actual alternating four-chord
differences in absolute value, and set \(r=h-a\), \(\nu=a-j\),
\(N=p^\nu\asymp n^2/p^j\). The true \(p^a\) kernel is subpower
and the full \(p^h\) comb is exact. The mixed-cylinder lower gives
\(p^r/\mathcal L\) genuine lower numerators \(b\bmod p^r\), with
one chosen physical lag \((b+p^r d_b)/p^h\) each, and a common
origin \(\vartheta\) for this many high retunes by averaging the
popularity witnesses.

Use raw \(p^j\)-marks, with original Cauchy lower
\(|F|^2/p^j\), and remove the diagonal. If desired also remove
raw \(p^{j+1}\) repeated pairs: when \(p^{j+1}\le n\) the true
all-grid upper is \(n^{2+o(1)}/p^{j+1}\), otherwise it is
\(n^{3/2+o(1)}/\sqrt{p^{j+1}}\). Both are power-smaller than
\(N/\mathcal L\) for \(j<a/2\). The derivative-zero classes modulo
\(p\) can be removed as before. Write \(t=\delta/p^j\) and
let \(\mathbf u=(u_0,\ldots,u_{\nu-1})\in\mathbb F_p^\nu\) be
the actual lower \(\nu\) digits of \(t\). Each true address
has subpower many marked chords by the \(p^a\) kernel and the
exact single-chord divisor bound.

For **any partition** of the digit positions into \(I,J\), the
arbitrary top phase \(e_{p^\nu}(d_b t)\) is separated between the
two true address blocks \(\mathbf u_I,\mathbf u_J\). The box
inequality (25) over these two product axes removes it, leaving
\(e_{p^r}(b\,\Delta t/p^\nu)\), where \(\Delta t\) is divisible
by \(p^\nu\) because the alternating sum of each address digit
vanishes exactly. The box sum is nonnegative for every \(b\)
after removing the top phase. Averaging over **all lower
numerators** \(b\bmod p^r\) now gives exact orthogonality:
\[
      p^{-r}\sum_{b\bmod p^r} e_{p^r}(b\,\Delta t/p^\nu)
      =1_{p^h\mid\Delta\delta}=1_{\Delta\delta=0}.
\]
Thus no Weil square-root is needed for existence of the chart.
The preceding higher-degree retune form remains available if
one specifically wants high signed waves on its polynomial
labels. The exact full average proves, for each fixed partition,
an actual two-block additive chart on \(N/\mathcal L\) records,
and the greedy argument keeps a chart with a large signed wave
on \(p^r/\mathcal L\) of the same original numerators.

Apply this successively to the fixed partitions
\(I=\{i\}\) for \(0\le i<\nu\), restricting to the previous
retained true chart each time and keeping its signed lower. At
the end there is a common dense address graph \(E_0\) and on it
\(\delta=A_i(u_i)+B_i(\mathbf u_{-i})\) for every \(i\), with
actual integer-valued functions. Here \(A_i(u_i)\) came from a
fixed complementary anchor, so its first \(\nu\) normalized
digits are constant except for \(u_i\). Set
\[
                   R(\mathbf u)=\delta-\sum_i A_i(u_i).
\]
It is constant on each component of the graph on \(E_0\) in
which one may move by changing only one digit. This graph need
not have one giant component automatically, but all sufficiently
small components have small total mass. For components \(E_\alpha\)
the coordinate-deleted projections \(\pi_{-i}E_\alpha\) are disjoint
for each \(i\). By Loomis--Whitney and Hölder (or by counting
finite boxes directly),
\[
         \sum_\alpha |E_\alpha|^{(\nu-1)/\nu}
               \le p^{\nu-1}.
\]
For \(\nu=1\) the fibre assertion is immediate. For \(\nu\ge2\)
the components with \(|E_\alpha|<N/\mathcal L^\nu\) therefore
contain at most \(N/\mathcal L\) addresses. Choose the threshold
with the appropriate multiplicity and signal losses, discard
these small components, and select one of the subpower number
of remaining components with a strong signed wave on many of
the original \(b\)'s. This gives on one genuinely dense subset
of the full \(p^\nu\)-product
\[
                \boxed{\quad \delta=\text{constant}+
                                  \sum_{i=0}^{\nu-1} A_i(u_i)
                                \quad\text{as true integers}. \quad}
\]
For its \(i\)-th axis, differences are divisible by \(p^{j+i}\)
and are distinct at the next digit. The number of axes is any
fixed permitted \(\nu\), not just two. This conclusion concerns
chord scores; different addresses may use entirely different
actual raw \(p^j\)-rows. It does not force a product of raw
roots, a convex chart of the same volume, or a global saving.


## 12. Joint literal retunes, independent in the low digit blocks at one prime

This is a **near-sixth low-fold** statement. Under the critical
low-fold hypothesis, let a chosen coarse integer \(C_0\asymp n^2\)
carry a factor \(p\), with \(n^\epsilon\le p\le n^{1-\epsilon}\).
Fix \(r\ge1\), \(P=p^r\), and a fine modulus \(D=P C_0\).
Assume the genuine coarse score kernels at \(C_0\) have at most
\(\mathcal L\) distinct integer readings in each of the finitely
many fixed folds being used. For example use typical pure \(p^a\)
at \(p^a\asymp n^2\), or the mixed prime-power/independent-prime
construction of §§4 and 11. The fine kernels obey the same bounds
because \(C_0\mid D\). In the mixed case \(C_0=p^a Q\) with
\((p,Q)=1\), multiplication by \(Q^{-1}\) identifies the input
low numerator with the actual \(p^r\) block in the pure \(p\)
component; its units are unchanged. No \(Q\)-numerator is frozen.

Let \(\theta,\mathcal F\) be a fixed actual angle and a fixed finite
list of real slots for which every \(|F(\theta+d)|\ge n/\mathcal L\)
for \(d\in\mathcal F\). The list of slots may contain \(0,d\)
at the prescribed real displacement \(d\).
The exact coarse-comb argument gives \(P/\mathcal L\) true
simultaneously high fine teeth with distinct labels modulo \(P\).
For clarity, put \(G=\prod_{d\in\mathcal F}|F(\cdot+d)|^2\),
padding the list to fixed length \(t\ge4\) if necessary. The
coarse-bin sequence has at most \(\mathcal L\) genuine modes,
is bounded by \(\mathcal L n^{2t-2}\), and has central value
at least \(n^{2t-2}/\mathcal L\). Parseval, then Cauchy and the
cap, give mean \(\ge n^{2t-2}/\mathcal L\). Deleting low teeth
costs any desired further subpower ratio by bounding the product
with one factor omitted by the positive fine comb and the
ordinary \(T_{2t-2}\le\mathcal L n^{2t-4}\) upper. Choose one
actual high tooth per remaining low label.

The exact true-score Gram and BSG argument in [the depth-four
high graph, §§1–2](../checkpoints/original-depth-four-high-graph-and-true-lag-cubes.md)
uses only that \(D/n^2\asymp P\), not that \(P=p\). In detail, the
pair-score weighted matrix \(K\) of that argument gives many
differences with \(|F(\eta)|\ge n/\mathcal L\) from those teeth.
The complete fine fourth mean bounds their ambient number by
\(\mathcal L D/n^2\asymp\mathcal L P\), including all physical
lifts. The Cauchy energy and BSG then leave a set \(E\) in the
actual fine grid, still injective modulo \(P\), with
\[
        |E|\ge P/\mathcal L,\qquad |kE-lE|\le \mathcal L P
                                                \quad(k,l\text{ fixed}).
\]

For any fixed \(m\) retunes, let
\[
      R(a_1,\ldots,a_m)
        =\#\{u\in E:u+a_i\in E\ (1\le i\le m)\}
\]
with exact coordinates modulo \(D\). Its sum is \(|E|^{m+1}\)
and its support has cardinality at most \(|E-E|^m\le(\mathcal L P)^m\).
Discard values \(R<P/\mathcal L'\), taking the new subpower loss
large enough; this deletes a small proportion. For any prescribed
tuple \((a_1,\ldots,a_m)\bmod P\), the total number of true words
in all its full residue lifts is at most \(|E|\), by injectivity
of each \(u+a_i\) given \(u\) and the corresponding low label.
It follows that \(\ge P^m/\mathcal L\) different low tuples have an
exact full retune tuple with \(\ge P/\mathcal L\) common original
anchors. The same lower remains after excluding zero or equal
low digits at any fixed prime divisor of \(P\) of polynomial size:
these take \(O(P^m/p)\) low tuples and hence only
\(O(P^{m+1}/p)\) true words. Choose **one full tuple per low tuple**.
Its higher digits may depend on the entire low tuple.

For these selected full retunes \(\eta_i=a_i/D\), all the shifted
slots \(d+\eta_i\), along with the old slots \(d\in\mathcal F\),
are jointly high at the respective \(P/\mathcal L\) literal
angles \(\theta+u/D\). For any fixed product of \(t\ge4\) squared
\(F\)-moduli taken from these slots, the positive fine-mean upper
\(\mathcal L\) times its ordinary real integral follows from the
same genuine kernel: each coefficient is bounded by the
positive integral. The selected true teeth supply the lower
\[
                          \int\prod_{\text{slots}}
                              |F(v+d_{\rm slot})|^2\,dv
                            \ge n^{2t-2}/\mathcal L .
\]
It is one simultaneous integral, not a conclusion pieced together
from several individual two-angle integrals.

### Two physical marks with the original shift slots left intact

For \(m=r=2\), suppose in addition the true nonzero raw \(p\)-chord
count is \(\ll\mathcal L n^2/p\), as in the critical all-grid
bound. With \(U_p(v)=\sum_{s\bmod p}|\sum_{x\equiv s(p)}
e(vf(x))|^2\), pointwise Cauchy gives \(U_p\ge|F|^2/p\).
Use the positive real integral
\[
 \int U_p(v+d+\eta_1)U_p(v+\eta_2)\,
                  |F(v+d)|^2|F(v)|^2\,dv
                        \gg n^6/(\mathcal L p^2).
\]
Indeed the same fine mean sees all four actual slots at each
common anchor. To remove the two same-root diagonals, write
\(V_p=U_p-n\). At arbitrary shifts the integral of one \(U_p\)
against the two unmarked squared \(F\)'s is
\(\ll\mathcal L (n^4/p+n^3)\): for a nonzero marked chord fix its
score and use the binary difference multiplicity cap \(O(\mathcal
L n^2)\) for the four remaining terms (sum the bounded true binary
chord representations and account for a single or double zero);
the \(n\) diagonal marked roots cost at most \(nT_4\).
Consequently replacing both \(U_p\)'s by \(V_p\)'s loses at most
\(O(\mathcal L(n^5/p+n^4))=o(n^6/(\mathcal L p^2))\).
An equality of two distinct physical roots with exceptional equal
score can also be removed by restricting to the injective eventual
range of the fixed cubic; the omitted bounded root set is
unimportant in the critical extraction. One may alternatively
assume this injectivity at the outset.

The final signed integral is on actual original octets with
\(\sum f(P_i)=\sum f(Q_i)\) exactly and with the two nonzero raw
marks \(P_i\equiv Q_i\bmod p\) in slots \(i=1,2\).
Its phase is precisely
\[
    e\!\left(d\,[f(P_1)+f(P_3)-f(Q_1)-f(Q_3)]
        +\eta_1[f(P_1)-f(Q_1)]
        +\eta_2[f(P_2)-f(Q_2)]\right).
\]
In particular the original shift still reads slots \(1,3\), and
the raw marks imply the original binary-score mark modulo \(p\)
in \(1,2\). Retunes do not enter the equality defining the ledger.

A source-adaptive choice of the four low digits does not cause
a \(p^4\) loss. For each actual source quartet choose arbitrary
four functions of that quartet, with values in \(\mathbb F_p\),
and add four common independent uniform intercepts. Evaluate the
retuned signed expression row by row, omitting rows whose selected
low tuple is outside the bank. For every source the chosen low
tuple is uniform. Interchanging averages yields exactly \(p^{-4}\)
times the sum of the complete signed integrals over the retained
low tuples, hence \(\gg n^6/(\mathcal L p^2)\). At least one
intercept vector attains this lower on the **same** physical
stock. No rowwise sign or product structure of the bank was used.

For \(1/2<\log_n p<2/3\) a convenient mixed scale is
\(C_0=p^3Q\asymp n^2\), \(D=p^5Q\). The two additional retunes have
a joint dense bank of four low \(p\)-digits, but generally retain
both higher \(p\)-digits and the \(Q\)-numerator. This is not
the same as two full banks at denominator \(p^3\): in the
near-sixth model, the bound on the true \(p^3\)-kernel and the
positive full-grid mean allow only \(\mathcal L\max(1,p^3/n^2)\)
such high two-angle lags at that denominator, far fewer than \(p^2\).
A receiving estimate must accept the actual full frequencies.


## 13. Cross the true raw matches, keeping the two literal slot retunes

In the preceding near-sixth model there is also a joint positive
supply where the actual raw marks are **crossed** relative to the
two retune slots. Take \(p\le n^{1-\epsilon}\) with its critical
same-\(p\) chord cap, as above. Let \(B\) be a one-retune bank
of size \(P/\mathcal L\), injective modulo \(P\), from §12:
for each actual \(h\in B\), the true common anchors at \(0,d,h/D\)
give, with \(Z(v)=|F(v+d)F(v)|^2\),
\[
               \int Z(v)|F(v+h/D)|^4\,dv\ge n^6/\mathcal L.
\]
All root sums here are on the same fixed alphabet. One may
first trim its raw \(p\)-rows of load exceeding
\(n p^{-1+\sigma}\), for a sufficiently small fixed
\(0<\sigma<1/2\). The same-\(p\) raw cap pays only
\(\mathcal L n/p^\sigma\) deleted roots, so the starting
\(n/\mathcal L\) highs at \(0,d\) are retained; build \(B\)
on that trimmed alphabet. Its actual score kernels are
subsets of the original kernels.

Let \(d_0\) be a \(D\)-grid value equal to \(d\) if \(d\) is
already on that grid. For a general specified real \(d\), take
the nearest such \(d_0\), and choose the fixed depth \(r\)
large enough that \(D\gg M^3 n^c\) for some fixed \(c>0\).
The point of \(d_0\) is only to keep the new retunes exactly on
the fine grid; the original real \(d\) is never changed in the
signed equation. For independently chosen \(h_1,h_2\in B\)
set
\[
              \eta_1=h_1/D-d_0,\qquad \eta_2=h_2/D.
\]
When \(d=0\), or any exact chosen fine-grid \(d\), no additional
depth or phase approximation is needed.

Write \(F_s\) for the sum in raw class \(s\bmod p\), use the
standard Hermitian pairing on its \(p\)-vector of values, and set
\[
 J(\eta_1,\eta_2)=\int Z(v)
     \left|\sum_s F_s(v+d+\eta_1)\overline{F_s(v+\eta_2)}\right|^2\,dv .
\]
For \(v_h=(F_s(v+h/D))_s\) and \(A_v=\mathbb E_{h\in B}v_hv_h^*\),
independence gives
\[
 \mathbb E_{h_1,h_2}|\langle v_{h_1},v_{h_2}\rangle|^2
       =\operatorname{tr}(A_v^2)
       \ge p^{-2}\big(\mathbb E_{h\in B}|F(v+h/D)|^2\big)^2.
\]
The inequality tests against the normalized all-ones vector.
Undoing \(d-d_0\) in this inequality is valid at the level of
this lower bound: each raw row changes by at most
\(O_f(M^3|d-d_0|m_s)\) with \(m_s\) its load. Thus the original
\(J\), before any modification, differs from the displayed
comparison by \(O_f(\mathcal L M^3|d-d_0|n^6/p^2)\), by
\(\sum m_s^2\ll\mathcal L n^2/p\) and \(\int Z\le T_4\).
The high anchors and \(|F|^2\le n^2\) give
\(\int Z\,\mathbb E_h|F(v+h/D)|^2\ge n^4/\mathcal L\).
A second Cauchy with \(\int Z\le\mathcal L n^2\) proves
\[
                 \mathbb E_{h_1,h_2}J(\eta_1,\eta_2)
                                \gg n^6/(\mathcal L p^2).          \tag{*}
\]

Expand the original \(J\), not its comparison with \(d_0\).
One obtains genuine original octets, equal four-positive
integer totals, with the two mark conditions
\[
              P_1\equiv Q_2,\qquad P_2\equiv Q_1 \pmod p,
\]
and with the original phase
\(e(d[f(P_1)+f(P_3)-f(Q_1)-f(Q_3)])\). The two additional
phases read the literal \(P_1-Q_1\) and \(P_2-Q_2\) score
differences, **not** the two crossed raw matches. The old
binary-score mark in \(1,2\) is again unchanged.
Each \(J\) is bounded by \(\mathcal L n^6/p^2\) even in
absolute stock: use the total actual same-\(p\) chord count
on each crossed pair and the \(\mathcal L n^2\) cap for a
fixed complementary true four-root difference. This also
shows that crossed same-root terms cost \(\mathcal L n^5/p\)
in absolute weight. Crossed marks whose raw classes \(s,t\)
satisfy \(f(s)=f(t)\bmod p\) may be removed too. For each \(s\)
there are at most three such \(t\), and the same load cap gives
\(\sum_{s,t:f(s)=f(t)}m_s^2m_t^2
\ll\mathcal L n^4/p^{3-2\sigma}\); multiply by the same
complementary cap. Both deletions are power-small relative
to (*) and leave nonzero crossed chords with distinct base
score residues. There is no additional cell normalization
hidden in this lower.

It follows from (*) and the common upper that a
\(1/\mathcal L\) fraction of the \(|B|^2\) actual pairs
have a signed lower \(\gg n^6/(\mathcal L p^2)\) on this
trimmed crossed ledger. They give that many different joint
low labels because \(B\) is injective modulo \(P\) and the
first label is translated by the fixed integer \(Dd_0\).
Choose this or any nonempty subbank of its good full pairs.
As noted by sparse_lifting, one can choose for each actual
source **any permutation of that very subbank**. The average
over one uniform shared pair index of the resulting adaptive
sharp numerator remains exactly the subbank's average
original numerator: apply the permutation separately after
fixing each true source. Hence some seed retains the same
lower, with no extra bank-density loss. This permits selecting
a receiver-compatible subbank if it can actually be found.
The arbitrary higher numerator digits are still part of the
true phases, and this is not an upper bound on the mixed
crossed operator.


If upper labels must separate by **individual** source roots, there
is a stronger permutation convention. Use the whole independent
\(B\times B\) in (*), with two independent seeds. For each actual
\(P_2\) choose a permutation of the first physical bank and for
each actual \(P_1\) choose a permutation of the second bank
(the first bank includes its fixed \(-d_0\) translate).
Average the signed trimmed octet numerator with
\(\eta_1=\eta(P_2)\), \(\eta_2=\zeta(P_1)\) over both seeds.
For each true source it is exactly the unadapted \(B\times B\)
average, hence retains (*); it does not require each original
pair to be positive after trimming. The two maps' upper numerator
profiles now depend separately on one literal root each. At a
fixed physical angle \(v\), summing the crossed targets first
puts their row sums into separate univariate weights in the
source variables. The remaining crossed source kernel in any
fixed two raw classes is
\[
                 e\big(\eta(y) f(x)+\zeta(x) f(y)\big).
\]
One must not discard this true crossed factor as an arbitrary
source weight when trying to use its cancellation. The reduction
alone proves no power-saving bound on that kernel.

## 14. A prescribed-modulus near-unit gap on each physical raw row

The following preimage lemma is independent of the near-sixth
model. Let \(1\le d_1\le M\) be a fixed integer, and let \(\mu\)
be any probability on the real circle. Assume the pushed-forward
probability \((d_1^3)_*\mu\) has squared density norm at most \(A_0\).
In the discrete case assume that \(\mu\) is on a translate of
a \(D\)-grid, \(d_1^3\mid D\) and \(D>2\operatorname{diam}(f([-M,M]))\)
with \(D\) large enough to cover the bounded height case. Use the
normalized squared density
\((D/d_1^3)\sum_j \mu'_j{}^2\) of the actual pushed-forward
probability \(\mu'\), including any aliased weights. In the
continuous case ordinary squared density is meant.

For every \(\xi>0\) there is a fixed \(u_{\xi,f}>0\) such that for
every integer shift \(R\) and every fixed raw class \(b\bmod d_1\),
\[
 \#\{x\in[-M,M]\cap\mathbb Z:\ x\equiv b\bmod d_1,\
                  |\widehat\mu(R+f(x))|\ge1-u_{\xi,f}\}
                          \ \ll_{f,\xi}\ A_0 M^\xi .                \tag{10}
\]
There is **no additional factor \(d_1\)**. The proof chooses a
chart for each actual queried row, so the bound is uniform over
\(R\), \(b\), and the admissible measure without a union loss.

Indeed call the displayed root set \(S\), align the phases of
the \(R+f(x)\) coefficients, and condition on a set of \(\mu\)-mass
at least \(1/2\) where the real part of the aligned sum is at
least \((1-2u)|S|\). Recenter at one angle from that set. Just as
in the [physical Fourier gap §1](../checkpoints/original-level-physical-fourier-gap.md#1-uniform-near-unit-preimages-in-every-translated-cubic-row),
the resulting probability \(\mu_0\) is supported on actual angles
where \(|F_S|\ge(1-8u)|S|\). Its cubically pushed-forward squared
density is at most \(4A_0\) by domination; recentering is only a
translation of that probability.

Carry out the actual two-root [sampled convex chart](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#2-sampling-the-original-high-set)
with \(\mu_0\). Explicitly set \(H_0=\max(2,\operatorname{diam}
f([-M,M]))\). At \(J=O(\log(3H_0)/\log(1/u))\) independent
samples \(\theta_i\) the convex-lattice readings are
\[
   \mathcal P=\{t\in[-H_0,H_0]\cap\mathbb Z:
           J^{-1}\sum_{i=1}^J\|t\theta_i\|^2\le C_1u\},
\]
for a large fixed constant \(C_1\). With probability close to
one they capture at least half the true ordered score differences
of \(S\), by the near-unit mean and Markov. For the cardinality
estimate, **test only** the true values \(t=d_1^3 j\).
For bounded \(k\le c/\sqrt u\), Parseval applied to
\((d_1^3)_*\mu_0\) bounds the number of such \(j\) with
\(|\widehat\mu_0(kd_1^3j)|>\sqrt u\) by \(O_u(A_0)\).
On the grid, within \(|j|\le H_0/d_1^3\) each residue
\(kj\bmod(D/d_1^3)\) has multiplicity \(O(k+1)\), so the same
bound holds. For every other candidate the Fejér arc estimate
and independent-sample tail in that proof exclude it from
\(\mathcal P\) simultaneously with positive probability of
success: the inclusion probability is at most
\((C_2u^{1/4})^J\) and there are \(O(H_0)\) candidates.
Consequently the chart may be chosen with
\[
                       |\mathcal P\cap d_1^3\mathbb Z|\ll_u A_0 .
\]
There is no need to furnish a cardinality bound on its other
readings. One actual anchor from \(S\) then places at least
\(|S|/2\) scores in a translate of this convex chart. All these
roots have the same raw residue. Apply the proof of the
[Hermite one-modulus theorem](../checkpoints/original-cubic-occupancy-hermite-physical-kernel.md)
with its modulus set equal to \(d_1\): its final determinant is
already on just **this** raw class, so the summation over
\(d_1\) classes in that theorem is omitted. The hash costs the
true \(O_u(A_0)\) kernel just counted; the chart rank is
\(O(\log M/\log(1/u))\). Choosing \(u\) sufficiently small in terms
of \(\xi,f\) makes the entropy-size rank overhead at most
\(M^\xi\). This proves (10), after adjusting constants for
bounded \(M\).

In particular take the actual high bank \(\mu_B\) with one
fine tooth per distinct low label in §§12–13, with
\(C_0=p^3 Q\asymp n^2\). Since \(D/p^3=p^rQ\) is a multiple
of \(p^r\), the cubically pushed-forward bank is still injective.
It pays \(A_0\le\mathcal L Q\), not \(n^2\). For
\(p=n^\beta,\ 1/2<\beta\le2/3\), write \(m\asymp n/p\).
For any \(x\) in any given raw row, the near-unit entries with
\(R=-f(x)\) in that row are therefore at most
\(Q n^{\xi+o(1)}=o(m)\) at sufficiently small fixed \(\xi\).
Across all rows the exceptional pair count is
\(\ll nQ n^{\xi+o(1)}=o(n^2/p)\), with a fixed saving.
One useful exact consequence for \(k\ge1\) is
\[
  \sum_s\sum_{x,y\equiv s(p)}
       |\widehat\mu_B(f(x)-f(y))|^{2k}
       \ll nQ n^{\xi+o(1)}
                     +(1-u)^{2k}\sum_s |A_s|^2 .
\]
This controls the high Schur powers of the **same true bank**
Gram, turning the constant gap into a power when \(k\) is a
sufficient multiple of \(\log n\). It does not show that a
single crossed adaptive retune has this power gap. In
particular replacing one retune by a sum of this many
independent ones needs a separate actual high-overlap theorem,
which is not supplied by fixed-order low doubling.


## 15. Near-unit real cubic estimates survive arbitrary lower retuning

There is a **vector** variant of §14 which does not treat
source-dependent linear or quadratic real phases as an adversarial
short-length progression. Let \(X\subset[-M,M]\cap\mathbb Z\)
consist of actual roots in one congruence class modulo an
integer \(1\le d_1\le M\). Let \(\omega\) be a probability law
of real triples \((\gamma,\beta,\alpha)\) modulo one, allowing
the first two coordinates to be arbitrary functions of the
third. Assume that the marginal \((d_1^3)_*\alpha\) has squared
density at most \(A_0\). In a discrete version use a translated
\(\alpha\)-grid of size \(N\) divisible by \(d_1^3\) with
\(N>2\operatorname{diam}f([-M,M])\) and normalized pushed-forward
grid density, exactly as in §14.

For fixed \(f\) of degree three and every \(\xi>0\), there is a
fixed \(u=u(f,\xi)>0\) such that
\[
 \left|\sum_{x\in X} e(\alpha f(x)+\beta x^2+\gamma x)\right|
                         \ge(1-u)|X|
      \quad\text{for }\omega\text{-almost every triple}
      \qquad\Longrightarrow\qquad
                   |X|\ll_{f,\xi} A_0 M^\xi.                       \tag{11}
\]
A fixed positive lower bound on the good probability suffices
by conditioning and the corresponding constant density loss.
The two retunes must be common across roots **at each point**,
but no other restriction on them or on their joint distribution
is needed.

For the proof replace the actual score difference in the sampled
chart of §14 by the vector difference of
\(\Phi(x)=(x,x^2,f(x))\). For \(m=|X|\) the true pair law on
\(\Phi(x)-\Phi(y)\) has mean squared circle distance at most
\(O(u)\) against \(\omega\), since the mean cosine is the square
of the normalized physical sum. Independently sample
\(J=O(\log M/\log(1/u))\) actual triples \(\vartheta_i\) and
keep vector readings \(z\) of the correct physical height for
which \(J^{-1}\sum_i\|\vartheta_i\cdot z\|^2\le C u\).
As before some sample captures at least half the true pairs.
These are precisely the integer readings of a convex address
body in rank at most \(J+3\): the lattice is the graph of the
linear readings with all integer lift coordinates, and the
body bounds the three physical ranges and the norm of the
nearest-lift readings.

Only the readings of the form \(z=(0,0,d_1^3 j)\) in this
body need counting. They see **only** the actual cubic marginal.
For \(1\le k\le K(u)\) Parseval after \(d_1^3\) push-forward
bounds the number of \(j\) with
\(|\widehat\omega(kz)|>\sqrt u\) by \(O_u(A_0)\); in the grid
version include the bounded alias multiplicity from the
specified true height. For the others the Fejér arc bound and
independent sampling exclude all of them at once with positive
probability, exactly as in §14. Hence a single actual anchor
places at least \(m/2\) roots in a translate of one sampled chart
whose pure cubic kernel has \(O_u(A_0)\) distinct integer readings.

Here is the required extension of the Hermite address argument.
The three linear integer readings on the address lattice
\(\Gamma\) are now \(\pi_1,\pi_2,\pi_3\), and the relevant
lattice is
\[
 \Lambda=\{z\in\Gamma:\pi_1(z)=\pi_2(z)=0,\
                                    d_1^3\mid\pi_3(z)\}.
\]
Use the same fixed-dilation ellipsoid cover and one hash
coordinate as in [the Hermite argument, §§2–3](../checkpoints/original-cubic-occupancy-hermite-physical-kernel.md).
In the short-vector bound the differences inside each little
cell have their first two readings exactly zero and third
reading a multiple of \(d_1^3\); hence the number of readings
is the pure cubic kernel just counted. The multiplicity
bound and the vertical choice use the kernel of **all three**
readings. The random character is on \(\Lambda/Q\Lambda\)
in its own rank, can still be extended to \(\Gamma\) by
real linear extension from its span, and kills none of the
nonzero short vectors; no full rank of \(\Lambda\) in
\(\operatorname{span}\Gamma\) was needed. The resulting lifted
lattice \(\Lambda'\) has the same absolute minimum bound
and is full rank in its rational subspace
\(\{\pi_1'=\pi_2'=0\}\) of the lifted ambient span.
Only this subspace is used in short-dual sampling.

In the retained single residue class write \(x=x_0+d_1 h\),
and subtract the address of \(x_0\) from the chosen lifted
addresses. Their vector readings are
\[
              F_2(h)+(0,0,a d_1^3 h^3),\qquad
                    a=\operatorname{lc}(f),\quad \deg F_2\le2
\]
componentwise. There is a real linear map \(w\) with
\(Y(h)=g_h-w F_2(h)\in\Lambda'\) at every actual root.
Indeed the lattice of eligible quotient readings is
\(\pi'(\Gamma')+\mathbb Z(0,0,d_1^3)\). For a lattice basis
choose actual lifts in \(\Gamma'\) modulo the last generator,
and extend linearly on its real span. This uses a genuine joint
lattice section, not three assumed independently surjective
coordinates. Every actual \(F_2(h)\) belongs to this lattice.
One also sees from the third reading that \(h^3\) is in the real
span of the coordinates of \(Y(h)\) and lower powers of \(h\).

The short-dual Hermite polynomial powers now have integral
coordinates on \(Y(h)\) in the subspace of \(\Lambda'\).
Extend the duals orthogonally to evaluate them on \(g_h\),
without increasing their norms. In the greedy integer
determinant each correction \(wF_2(h)\) has degree at most two,
and the cubic relation above eliminates the high raw monomials
as before. This gives the same entropy-size rank overhead,
on this one raw class only. If the dual space has zero
dimension the cubic relation already permits at most three
roots. Select \(u\) small enough to put \(J+4\) under the needed
constant times \(\log M\); the cost is \(M^\xi\) times the
pure cubic kernel bound, proving (11).

For example with \(d_1=1\), a continuous set of cubic
coefficients where some arbitrary linear and quadratic
retunes attain the fixed near-unit level has measure
\(\ll_{f,\xi} M^\xi/|X|\). This follows by taking its normalized
marginal and an approximately maximizing measurable selection,
shrinking the near-unit window by a fixed factor if necessary.
In a true raw \(p\)-row one can also use the real phase
\(\alpha=p^3\theta\) after Taylor normalization, since no
condition is imposed on the induced lower retunes. The grid
height condition is essential: a pure \(\mathbb F_p\) cubic
coefficient on roots represented by \(0,\ldots,p-1\)
does **not** meet it, since aliased cubic readings of height
\(p^3\) cannot be counted with no loss. Nor is (11) an estimate
for amplitude \(m/n^{o(1)}\); a fixed near-unit window was used.
