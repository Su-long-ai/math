# Genuine quartet sums on finitely many translated copies of the original cubic alphabet

**New physical distinction.** The earlier [five true readings and fixed scalar interpolants](original-early-colorful-native-signed-sixteen-root-rectangles.md#four-nearly-uniform-readings-of-the-same-true-gap-not-just-support-size) gave nearly uniform four-coordinate *formal* combinations, not new cubic scores. At the critical height \(M=n^{2+o(1)}\) the positive native rectangle source now yields such near-uniformity for four **literal quartet sums of the same fixed cubic**, using one fixed enlarged alphabet \(A^+\) of at most \(9n\) roots in a height-\(O(M)\) interval. Only translations are needed (no raw dilation). Nothing is assumed about sparsity or structure beyond that same positive source.

More precisely use the preceding genuine \(p,\theta\), first-lower head, fifteen named raw bins, and their unchanged probability law \(\mu\) on complete private physical rectangles. Write \(w_i\) for their four lower binary scores (\(u,v,y,z\)); the upper binary pairs have the same individual gap \(c\) and true raw roots \(a_i,b_i\), so \(f(a_i)+f(b_i)=w_i+c\). There are eight fixed **integer** translations \(s_i,t_i\), all multiples of the original \(p\), of size \(O(M)\), such that at almost every fresh bank prime \(q\asymp Q_f=n^{1+b}\) these four true quartets
\[
        w_i+f(a_i+s_i)+f(b_i+t_i)\pmod q,\qquad 1\le i\le4,        \tag{1}
\]
are jointly within a power-small total variation distance of uniform on \(\mathbb F_q^4\). The output uses \(A^+=A\cup\bigcup_i(A+s_i)\cup\bigcup_i(A+t_i)\); the eight image intervals may be made disjoint from each other and from \(A\), so these are sixteen distinct true raw entries on the one enlarged alphabet. At the old prime these very integer readings reduce to \(2w_i\), since \(p\mid c\). The law, head and real phase are the original ones transported on the records; (1) does **not** assert that four new sums are equal or that \(F_{A^+}\) has the original phase. Nor does it claim the translated roots belong to the starting \(A\).

The exponent margins can always be chosen in the near-full branch for every fixed excess, and in the all-dominant-amplitudes branch \(\delta>2/3\) of the preceding note. For an explicit safe choice, write \(\lambda\ge n^{-\ell}/L\) for its genuine positive-angle threshold, \(d_0=\min(1,\delta-\ell)>0\). Take \(\sigma=b=a=\eta=d_0/1000\) for the old-prime exponent \(P=n^{1+\sigma}\), new exponent \(b\), fifteen-bin exponent \(a\), and subprobability trim exponent \(\eta\), respectively, with a slight reduction if required by the old proper gate. The argument below states the losses, allowing many other choices.

## 1. A sparse law on five measured residues, but no residual atom as large as \(q^{-4}\)

Use the row-tree and the column upper/lower bounds of [the five-coordinate proof](original-early-colorful-native-signed-sixteen-root-rectangles.md#5-the-old-residue-tree-decodes-the-whole-physical-row-at-the-same-fresh-prime). Its clipping \(H=n^\eta\) gives, at each fresh \(q\), a subprobability on physical records with mass \(m_q\) and
\[
 \mathbf E_q(1-m_q)\ll L(n/Q_f+1/H),\qquad
 \sup_{c,w_1,\ldots,w_4\bmod q}\ \mu_q^{\rm sub}(c,w_1,\ldots,w_4)
   \le A_*=H^2/(S Q_f^2),
 \qquad S=\lambda T/(L nP^2t^7).
\]
Thus \(Q_f^4 A_*\le n^{-\delta+\ell+2\sigma+7a+2b+2\eta+o(1)}\). The subprobability is on the actual old records: a cell in the five score coordinates may have multiple physical lifts. All collision bounds below either apply pointwise to any two lifts, or explicitly count the exceptional **physical** pairs before reduction/clipping. A marginal one-lower-score residue of the clipped measure has mass at most \(q^4 A_*\).

## 2. The nondegenerate physical collision is an affine conic, not a formal linear hash

Write \(f(X)=A_0X^3+B_0X^2+C_0X+E_0\), \(A_0\ne0\), and \(\kappa=C_0-B_0^2/(3A_0)\). Ignore finitely many bad fresh characteristics. In one coordinate take two actual records and write \(\Delta w=w-w'\), \(h_1=a-a'\), \(h_2=b-b'\). After translating the two shift variables separately by their respective midpoints and by \(B_0/(3A_0)\), collision of their two outputs becomes
\[
      3A_0 h_1\,X^2+3A_0 h_2\,Y^2=-\Psi/4,\qquad
      \Psi=4\Delta w+A_0(h_1^3+h_2^3)+4\kappa(h_1+h_2).           \tag{2}
\]
This follows by differencing the *original* cubic at the same shift. If \(h_1 h_2\Psi\ne0\bmod q\), this conic has \(q+O(1)\) points, and its complete additive Fourier coefficient at any nonzero dual vector is \(O(\sqrt q)\). Indeed introduce its additive-character multiplier, evaluate two quadratic Gauss sums, and get one Kloosterman sum with nonzero parameter from \(\Psi\); if the other parameter vanishes the sum is bounded. See [Weil, On Some Exponential Sums (1948)](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/), also the explicit [Kloosterman bound, Theorem 5](https://www.math.toronto.edu/swastik/courses/rutgers/finitefields-F13/polycharsum.pdf#page=5). This is a fixed-degree finite-field estimate; it does not assume a distribution of the sparse original roots.

Choose the two shifts independently from progressions of \(N=\lfloor M/(20p)\rfloor\) multiples of \(p\), with arbitrary shifts by multiples of \(p\) to position their image intervals. At critical height \(N=n^{1-\sigma+o(1)}<q\). Completion over the two genuine intervals (each Fourier \(\ell^1\) norm \(\ll q\log q\) in the unnormalized convention) gives collision probability
\[
 \frac1q\left(1+O\!\left(q^{-1}+q^{3/2}\log^2 q/N^2\right)\right)  \tag{3}
\]
in the nondegenerate case. In any remaining case where the bivariate polynomial is not identically zero, the elementary grid-root bound is at most \(2/N\); this is a coarse **upper**, not (3). For \(\Delta c\ne0\bmod q\) the collision polynomial is nonzero in every coordinate: if both raw differences vanish, the upper scores agree, so \(\Delta w=-\Delta c\ne0\). If \(\Delta c=0\bmod q\) it is nonzero on each coordinate having \(\Delta w\ne0\), by setting both shifts to zero, which yields \(2\Delta w\).

## 3. Exceptional conics are rare in the true weighted population

Take two independent records from the fixed, **unclipped** original law for the integer-exception estimates. In a row coordinate, a specified exact upper raw entry of the second record, in addition to its fixed first lower head, leaves at most \(Ln^2\) row words (the old residue and exact score caps in [§2](original-early-colorful-native-signed-sixteen-root-rectangles.md#2-actual-native-row-and-column-counts)). This pays \(h_1=0\) or \(h_2=0\). To pay the exact \(\Psi=0\) with \(\Delta w\ne0\), fix the first record. Once the second lower score \(w'\) is fixed, its upper raw differences satisfy
\[
        (A_0h_1^3+4\kappa h_1)+(A_0h_2^3+4\kappa h_2)
                        = -4(w-w')\ne0 .
\]
After clearing fixed denominators the usual signed-sum factorization of an odd cubic gives at most \(L\) genuine choices for \((h_1,h_2)\). If this is the first row, choose the mate of its pinned lower head (\(\le n\)); the now-known upper pair fixes \(c'\). In the second row of that same row word, its lower pair is in the known old residue (\(\le n\) choices), and its upper score is exact. If instead this is the second row, choose its lower pair (\(\le n^2\)), get the divisor-many upper pairs, then use the first lower head and the known old residue to recover its mate, and its upper score is exact. Both ways cost \(Ln^2\) genuine row words, each with at most \(LQ^2\) completed-column weight.

For a column, condition on the entire second physical row, so \(c'\) is known. A specified upper raw entry costs \(Ln\) possibilities for this column. For \(\Psi=0\), substitute \(w'=f(a')+f(b')-c'\) in (2). Once \(a'\) is chosen, this is a cubic in \(b'\) with leading coefficient \(-5A_0\ne0\) over the integers. Thus there are \(O(n)\) upper pairs, and then at most \(L\) lower pairs by the noncentral exact score. The other column has at most \(O(Q)\) choices. Recall that the prescribed eight bins still have positive total weight \(\ge\lambda Q^2/(Lt^8)\) for each true retained row. All weights per record are bounded by \(L\).

Using the true complete weight \(\ge\lambda TQ^2/(LnP^2t^{15})\) from the parent note, the exceptional exact-equality costs just proved are
\[
    L\big(n^{-\delta+2\sigma+\ell+15a}
            + n^{-\delta+\ell+8a}\big).                            \tag{4}
\]
A nonzero integer \(h_i\) or cleared \(\Psi\) can vanish at only \(L\) bank primes, so costs a further \(L/Q_f\) in the average; these comparisons use the fixed unclipped law, and hence remain uppers after clipping. If a lower difference vanishes modulo \(q\), use the clipped marginal \(q^4A_*\) directly. Combining the finitely many coordinate exceptions, the mean exceptional record-pair submass with \(\Delta c\ne0\bmod q\) is bounded by (4) plus \(L/Q_f+O(Q_f^4A_*)\). The step controlling exact \(\Psi\) is important: a generic-complete-conic estimate alone would have left a non-negligible physical degeneracy.

## 4. Joint near-uniformity and fixed actual translates

Sample the eight shifts independently, and compare two physical records on the clipped measure at \(q\). On the nonexceptional part with \(\Delta c\ne0\), (3) in four coordinates upper bounds the collision probability by
\(q^{-4}(1+O(q^{-1}+q^{3/2}\log^2q/N^2))\).
On its exceptional part use \((2/N)^4\). For \(\Delta c=0\), divide pairs according to the \(d\) lower coordinates at which they differ. Holding the first five-residue cell fixed, the second lies in at most \(O(q^d)\) such cells, with mass at most \(O(q^d A_*)\); multiply by \((2/N)^d\) and sum \(d=0,\ldots,4\). The result is \(O(A_*(1+q/N)^4)\), inclusive of distinct raw lifts in the same five-cell. Thus the expected hashed squared collision minus \(m_q^2/q^4\), multiplied by \(q^4\) and averaged over the bank, is bounded by the sum of:
* \(O(q^{-1}+q^{3/2}\log^2 q/N^2)\), at \(q\asymp Q_f\);
* the exceptional proportion (4) plus \(L/Q_f+O(Q_f^4 A_*)\), times \(O((Q_f/N)^4)\);
* \(O(Q_f^4 A_*(1+Q_f/N)^4)\).

For the small fixed parameters above, each is power-small: \(q^{3/2}/N^2=n^{-1/2+3b/2+2\sigma+o(1)}\) and \((Q_f/N)^4=n^{4(b+\sigma)+o(1)}\), both with ample slack in (4) and in \(Q_f^4A_*\) where needed. Cauchy on \(q^4\) cells and Jensen therefore give power-small mean total variation to \(m_q\) times uniform. Restoring the deleted mass costs at most \(1-m_q\). Fubini gives one choice of eight fixed integer translates, before the fresh prime is read, whose average total variation over that bank is power small; a density-one set of fresh primes has the same conclusion with smaller fixed exponent.

The new alphabet is a disjoint union of finitely many translates at **comparable height and cardinality**, not an arbitrary new polynomial or a separately regenerated model. Each \(s_i,t_i\) can range over a length-\(N\) interval of \(p\)-multiples in a separate band of size \(O(M)\), and (3) is uniform in those positions. The fixed choice may depend on the old configuration; averaging over any predeclared weighted population of old configurations with the *same* old \(p\) is also possible. This result does not force the maps to be the identity or the images to lie inside the original alphabet. The unrestricted upper would still need a bound that transfers back to that original \(A\), or an independently justified price for the remaining native population.


## 5. Near-full branch: an unweighted \(1+o(1)\)-size enlargement can also keep the original real angle and numerator phases

There is no need to let the eight new copies drown the original high signal. In the near-full regime \(V/n,\lambda,g/D\ge 1/L\), take
\[
      \tau=\frac{V}{C n}\min(1/\log(2n),\lambda g/(D\log(2n)))
\]
with sufficiently large absolute \(C\). Independently keep each raw label in each of the eight prospective translated copies with probability \(\tau\), keeping **all original roots**. Choose the separated shift bands above, so the eight marked roles correspond to disjoint new physical labels. This is a proof by random selection of a single final **unweighted** alphabet \(A^\sharp\); it is not an average-input assumption. Its size is \(n+O(\tau n)=(1+o(1))n\), still at height \(O(M)\).

Keep only those original positive rectangles for which all eight transformed upper raw entries survive their respective marks. There are eight distinct role marks per record, of joint probability \(\tau^8\). The normalized law on the remaining records still satisfies the near-uniform conclusion (1) for a density-one set of fresh primes, for one fixed choice of marks and one fixed set of shifts. The surviving original positive weight is \((1+o(1))\tau^8\) of the positive configuration, i.e. a subpower fraction. Every quartet in (1) now occurs with ordinary unit root weights in \(A^\sharp\).

Here is why thinning does not spoil an already tiny four-coordinate collision scale. Multiply each surviving record's weight by \(\tau^{-8}\), initially without renormalization. After the old \(q\)-dependent five-score trimming, this random submeasure has expectation the previous submeasure and expected mass \(m_q\). In a pair of records with no equal upper root at corresponding roles the two survival indicators are independent, so their mean weighted product is unchanged. A pair sharing \(j\ge1\) role marks gets the extra factor \(\tau^{-j}\le\tau^{-8}=n^{o(1)}\). On \(\Delta c\ne0\bmod q\) every such pair is already in §3's **true integer** \(h_i=0\) exception (one of the two translated raw roots in a coordinate is identical), whose paid collision error has a fixed power margin. On \(\Delta c=0\bmod q\), the whole small five-cell error of §4 can also be multiplied by \(\tau^{-8}\). Consequently the same power-small bound for mean squared distance to the **deterministic** subprobability \(m_q/q^4\) follows: the linear term has the correct expectation \(m_q\), so a random total mass does not introduce an uncontrolled bias. The expected amount restored from the clipped complement is \(1-m_q\). Mean total variation to uniform on returning to the untrimmed reweighted law is therefore power-small. This also controls its total mass's deviation from one, allowing renormalization after selecting one set of marks and shifts. Binomial tails give at most \(O(\tau n)\) added roots simultaneously with this favorable choice. The old prime does not change.

At every point of the original band \(E\), the new unweighted sum obeys \(|F_{A^\sharp}-F_A|\le O(\tau n)\). Thus the original fixed \(\theta\) is still a true high angle for \(F_{A^\sharp}\), with relative complex error \(O(\tau n/V)\). Moreover, on exactly the same physical band,
\[
 \sup_s |\widehat{1_E F_{A^\sharp}^4}(s)-\widehat{1_E F_A^4}(s)|
       \ll (\tau n/V)\,D=o(\lambda g).
\]
All originally retained first-column Fourier coefficients have magnitude at least \(g\), so their unit phases change by \(o(\lambda)\). The original real angular sign margin \(z_R\ge\lambda/2\) therefore stays positive at that same \(\theta\) even under these **new actual Fourier numerators at the old true edge scores**. Since \(A^\sharp\) contains \(A\), its original scalar eighth count is at least \(T\) by positivity of the literal equalities. This simultaneously keeps an actual fixed-power-excess alphabet, actual positive angular numerators, and the four new genuine near-uniform quartet readings.

Two limitations matter: we have not equated the new four-score representation denominators \(r_{A^\sharp}(s)\) to \(r_A(s)\). The transported positive law is the restricted original one, not an assertion that a freshly rerun normalized Gram on \(A^\sharp\) chooses precisely it. The new quartet scores themselves do not satisfy the earlier scalar equalities just because the source rectangles did. For arbitrary input the \(n^5\) upper is still open.


### In the strongest excess range the old normalized weights can actually be recomputed

A separate simple uniform estimate removes one of the preceding caveats in a stated range. In the near-full regime assume \(\delta>8/9\). Choose a fixed \(\rho\) with
\[
                 1-\delta<\rho<\delta/8
\]
and take \(\tau=n^{-\rho}\), choosing the other small positive exponents much smaller than both strict margins. The proof of §5 remains valid: any record pair's inflation from the marks is at most \(n^{8\rho}\); it only hits true corresponding-root overlaps, already included in the fixed-power exceptional budget, or the small equal-\(c\bmod q\) term. Before that extra factor, these two relevant error margins can be made \(n^{-\delta+o_\mathrm{slack}(1)}\) in the near-full regime. In the first class it is the **true raw-overlap** bound of §3 that is multiplied, not generic good or nonphysical exceptional-conic pairs; in the equal-\(c\) class the entire \(Q_f^4 A_*(1+Q_f/N)^4\) bound can be multiplied. Thus the inequalities remain strict. The surviving genuine positive record weight is of order \(n^{-8\rho}\) of the old configuration in this stronger thinning (not a subpower fraction unless \(\rho=o(1)\)).

For every integer \(s\) and every size-\(O(n)\) alphabet in height \(O(M)\), the number of triples of fixed-cubic scores summing to \(s\) is at most \(Ln\): enumerate one root and use the noncentral binary divisor bound, with only \(O_f(1)\) possible first roots at the one exceptional binary center and \(O(n)\) pairs there. Consequently the number of new quadruples at *any* score after adding \(O(\tau n)\) roots is at most \(L\tau n^2\). On all old retained active scores \(r_A(s)\ge n^{1+\delta}/L\), so
\[
        r_{A^\sharp}(s)/r_A(s)=1+O(n^{\,1-\delta-\rho+o(1)}).
\]
The numerator estimate in §5 has a fixed power margin here as well. Thus recomputing \(a_s=|\widehat{1_E F^4}(s)|/r(s)\) with the actual unweighted \(A^\sharp\), on the *same old edge scores* and same band, changes each retained normalized weight and hence the normalized four-edge weighting by only a power-small relative error. The joint new quartet readout remains near uniform after that reweighting. This is a simultaneous uniform score-denominator comparison, not a generic stability assumption about all data-dependent source selections.

For clarity, one may also apply this to all dominant amplitudes sufficiently near the maximal exponent, e.g. \(\delta>28/29\). Put \(b_V=\max(0,1-\log_n V)\), allowing subpower slack. One may use \(\ell=8b_V+o(1)\), \(g/D\gg n^{-4b_V}/L\), and \(b_V\le(1-\delta)/4+o(1)\). Choose
\[
       \max(1-\delta,13b_V)<\rho<(\delta-\ell)/8 ,
\]
which is possible by the displayed sufficient threshold. The first two lower conditions give both the denominator comparison and the \(o(\lambda g)\) numerator perturbation; the upper condition pays the only inflated collision terms in the same proof. Even in this range, the lifted roots were translated by multiples of \(p\). The extended alphabet generally repeats some of its original score residues modulo \(p\); the original native calculation uses the original injective roster, a true **subroster** of \(A^\sharp\). The newly produced quartets are genuine on \(A^\sharp\), but need not satisfy the source equality, nor need all old and lifted roots coexist in one \(p\)-injective roster.
