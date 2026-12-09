# Signed ordinary Fourier reading on the complete true native lag

**The unrestricted cubic eighth moment remains open.** A measured scalar coefficient on the **entire integer lag** of a proper native octet, using the same original dominant circle band. This is neither the [original double-angle autocorrelation](../checkpoints/original-eighth-weighted-sparse-minor-above-self.md), which generates an actual scalar angular difference without a native-prime assignment, nor the [signed chord-label/native three-recut theorem](../checkpoints/original-three-spectral-chords-one-native-prime.md), which reads separate chord labels but did not in itself read their common full difference. No literal finite-field \(H',I\), nonprincipal character or geometric completion is used by the measurement here.

## 1. An ordinary signed whole-lag lower at each typical physical prime, on a high band

Let the original fixed integral cubic be \(f\), on the usual strictly monotone positive-score tail; \(A\) is the original palette of \(n\) roots of height \(M\le n^{C_0}\), \(L=n^{o(1)}\), and
\[
 F(\theta)=\sum_{a\in A}e(f(a)\theta),\quad T=T_8\ge n^{5+\delta},\quad T_j=\int |F|^j.
\]
Let \(\Omega=\{V\le|F|<2V\}\) be one even dominant band, of measure \(\mu\), with \(T_B=\int_\Omega |F|^8\asymp \mu V^8\gg T/L\). Put \(c_j=\mu^{-1}\int_\Omega e(-j\theta)\,d\theta\); real, even, potentially signed, and \(|c_j|\le1\). By the exact binary divisor bound \(T_4\ll Ln^2\), so \(T_6\le\sqrt{TT_4}\) and \(T\ll Ln^6\).

Take sufficiently small \(b,g>0\), \(V\ge n^{1-g}\), a common ordinary auxiliary prime \(\ell\asymp n^b\), and a native bank \(p\in[P,2P]\), \(P=n^{1+\beta}\), satisfying
\[
 4b+4g<\beta,\qquad \beta+2b+4g<\delta
\]
with strict power margins. Choose \(\ell\) for which the number \(N_\ell\) of genuine directed distinct-root chords with \(\ell\mid a-y\) is at most \(Ln^2/\ell\). This is possible for \(1-o(1)\) of auxiliary primes after enlarging \(L\): a true nonzero raw difference has \(O(1)\) prime divisors in the bank. In particular \(\ell\) may be intersected with any earlier density-one auxiliary-prime choice. This clause does not identify the populations of two different native suppliers.

Let \(r_\ell(d)\) count those true chords of exact score \(d=f(a)-f(y)\), so \(r_\ell(0)=0\) and \(r_\ell(d)\le L\). Write
\[
 B_\ell=\sum_{j\bmod\ell}\left|\sum_{a\equiv j\,(\ell)}e(f(a)\theta)\right|^2=n+\sum_d r_\ell(d)e(d\theta),\qquad
 Q_\ell=(B_\ell-n)*({\bf1}_\Omega/\mu).
\]
Pointwise \(B_\ell\ge|F|^2/\ell\) by Cauchy across input residue classes. Therefore, on this actual band,
\[
 S_\ell:=\sum_d r_\ell(d)c_d^2\gg V^4/(L\ell n^2),\qquad \mu^{-1}\int_\Omega Q_\ell=S_\ell .
\]
Indeed the first-band mean of \(B_\ell-n\) is at least \(V^2/\ell-n\); apply weighted Cauchy with \(N_\ell\). Under the stated exponents \(V^2/\ell\gg n\).

Use actual four-root rows \(E\) made of two such chords, upper score \(G(E)\), lower score \(G(E)-C\), and exact level \(C\); initially allow internal coincidences between the two chords. Define their exact level vector
\[
 s_C=\sum_{E:\,C(E)=C} c_{G(E)}
     =\sum_d r_\ell(d)r_\ell(d-C)c_d .
\]
Parseval and Jensen on the original band give
\[
 \sum_C|s_C|^2=\int |Q_\ell|^2|B_\ell-n|^2
 \ge \mu\,(V^2/\ell-n)^2 S_\ell^2
 \gg X:=T_B V^4/(L\ell^4 n^4).
\]
The positive-band restriction preserves the lower even if \(Q_\ell\) takes either sign. Neither its Fourier coefficients nor \(c_j\) were obtained from a finite-field phase.

We now make the vector physical before positive Cauchy. Deleting rows with an internal duplicate root has squared-vector cost \(Ln^4\): an opposite-sign slot coincidence gives at most \(n r_{\rm full}(C)\) rows, with squared norm \(\le n^2 T_4\); a same-sign coincidence gives at most \(Ln\) rows per \(C\) by one true head and the nonzero signed binary sum (the one-sign tail excludes zero), and at most \(n^3\) over all \(C\). There are finitely many slot choices. The zero level also costs at most \(L N_\ell^2\) in squared vector norm, because its count is \(\sum_d r_\ell(d)^2\le LN_\ell\). Both are \(o(X)\). From now on all rows have four distinct true names and \(C\ne0\).

For each native \(p\), delete any row containing a true raw root or true score that has a nontrivial alias modulo \(p\) anywhere in the original palette. Each given row is affected at only \(O(n)\) primes, since true nonzero differences have bounded polynomial height. If \(s_{C,p}\) are the newly retained vectors, Cauchy at each \(C\) in counting removed rows gives
\[
 \sum_p\sum_C|s_{C,p}-s_C^{\rm proper}|^2\ll n T.
\]
This is a bound on the genuine full row ledger: a bad row at level \(C\) is charged by the original \(m_C\), and \(\sum_Cm_C^2=T\). There are \(J\asymp P/\log P\) primes, and \(nT=o(JX)\) since \(\beta>4b+4g\). Thus at \(1-o(1)\) of native primes the surviving vector still has squared norm \(\gg X\).

At such \(p\), group the surviving rows in actual bins \((C,G(E)\bmod p)\). For each bin, \(\int_{\Omega}|\sum_{E\in{\rm bin}}e(G(E)\theta)|^2/\mu\) is exactly the sum of \(c_t\) over its ordered physical pairs, \(t=G(E)-G(E')\). Jensen inside each bin and Cauchy over the at most \(p\) bins at a level give the whole signed total \(\gg X/p\). There are two final absolute errors:
* \(t=0\) contributes \(\le LN_\ell^2\), since given \(C,G\) both nonzero true chord scores are fixed.
* For fixed \(E\), prescribing one of its actual roots in any target slot reads that chord's mate modulo \(p\) from \(C,G\bmod p\), by score isolation. This determines its exact score, and the other true chord is then a divisor fibre. Thus at most \(L\) targets \(E'\) meet a physical source root, and their total absolute contribution is \(\le LN_\ell^2\). This uses actual residue isolation, not independent formal roots.

Both errors are \(o(X/p)\) by \(\beta+2b+4g<\delta\). Independently, the total of **all** repeated-root nonzero-\(t\) original octets across the whole native bank, even before its score-isolation and congruent-input screens, is \(\ll L nT_6\): freeze a specified repeated physical root in \(n\) ways, and the original same-level exact equation is a prescribed sum of six signed cubic scores. The corresponding Fourier coefficient in absolute value is \(\le\int|F|^6\), whether the repeated slot cancels or doubles. Each nonzero \(t\) has \(O(1)\) native prime names. Comparing with \(JX/P\) leaves a ratio at most \(L\ell^4 n^6/(\sqrt T V^4)\ll n^{4b+4g-1/2-\delta/2+o(1)}=o(1)\), since \(4b+4g<\beta<\delta\le1\). This same-cut \(T_6\) budget is compatible with the stronger local bound; do not multiply it by the number of primes.

Consequently, at almost every genuine native \(p\),
\[
 \sum_{\substack{\text{proper actual octets}\\
                  C\ne0,\ t\ne0,\ p\ell\mid t\\
                  \text{each of the four raw chords is }\ell\text{-congruent}}}
      c_t\ \gg\ \frac{T_B V^4}{L p\ell^4 n^4}
 \ \gg L N_\ell^2\,n^{\epsilon}
\]
for some fixed margin \(\epsilon>0\), restricted to the actual isolated ledger above. The last comparison absorbs recurring subpower factors in the two budgets. The prime \(\ell\) really divides the same \(t\), because both upper scores are differences along true congruent input pairs. The sum being positive need not say each \(c_t\) is positive; one can of course retain its positive substock. The construction does not assert any nonzero \(H'\) or \(I\) sign, geometric monodromy condition, nor that data-adaptive edge erasures without a budget preserve this lower.

## 2. A separate weighted \(c_t\) criterion on the actual signed three-recut bank

Use the existing [physical signed triangles and their two-reference stars](../checkpoints/original-three-spectral-chords-one-native-prime.md) on the same band \(\Omega\). Freeze an actual reference pair \(C_1,C_2\) with private reference roots, and choose the real signed upper-score dyad \(d\) with \(|c_d|\asymp\tau_U\) and common sign. A star consists of actual directed chords of exact scores \(d,d-C_1,d-C_2\). Keep its original individual root masks and fix physical representatives before forming pairs. Set \(a_d=|c_d|\ge0\). For any native bin \(D\) (same \(d\bmod pQ_0\), and same old fixed unary tags), the precise inequality is
\[
 \int_\Omega\left|\sum_{d\in D}a_d e(d\theta)\right|^2\frac{d\theta}{\mu}
  =\sum_{d,d'\in D}a_d a_{d'} c_{d-d'}
  \ge \left(\sum_{d\in D}|c_d|^2\right)^2 .
\]
No sign of a completed \(H'\) or \(I\) is used. By Cauchy over at most \(O(pQ_0)\) bins with the fixed finite reciprocal tags, the lower summed in this two-reference history is \(\gg R_{12}^2/(pQ_0)\), with \(R_{12}=\sum_d |c_d|^2\asymp \tau_U^2 m_{12}\) on its surviving stars.

Exact equality \(d=d'\) and shared physical target names cost \(LR_{12}\): fixing one raw endpoint in a role of a co-bin star reads its exact mate by native isolation, which reads its exact \(d'\) and all chord labels. Thus its overlap degree is \(O(L)\). Each star was already proper and disjoint from the immutable references. Multiplying its actual dyadic weights, or using \(2a_da_{d'}\le a_d^2+a_{d'}^2\), gives the claimed absolute budget. If \(\tau_U^2(z/w)\Lambda\gg P Q_0\) by a power margin in the earlier thick two-reference substock, choose those same thresholds with slack in that construction. Its alias cleanup and the above absolute costs then leave a true weighted \(c_t\) lower beyond self on the **same** native-\(p\) three recuts, with the same eight measured true chord labels and the newly measured signed entire lag. This is an extra threshold, not a consequence of \(\Lambda>n\) alone. Finite-field sign information can only be supplied separately.

For a single recut, an alternative sufficient high-spectrum condition follows from the signed triangle count \({\cal N}\gg \mu S^3/(L\tau_U\tau_W\tau_Z)\). Keeping references \(C\) with degree a constant fraction of \({\cal N}/w\) gives \(R_C\gg\mu S^2\tau_U\tau_W/(L\tau_Z)\). Reorienting the same true triangle can put the smallest coefficient in \(Z\), so this threshold is available when \(\mu S^2\max_i\tau_i\gg P Q_0\) with margin. For each fixed such reference the internal raw overlaps cost \(Ln\) stars (a shared head leaves a fixed nonzero unit binary sum or difference), negligible since the retained degree already exceeds \(P\) by a power. The usual \(O(n)\)-bad-prime-per-star bound charged against its whole reference square pays score-alias deletion on typical primes. Then apply the same fixed-bin identity to the same old coefficient dyad. None of these upper-band criteria proves an unrestricted global count.

## 3. An all-band signed native octet supplier through the true four-root lag classes

The high-band exponents of §1 can be dropped for a **specified balanced octet substock**. It keeps the unweighted two-chord signed scale, rather than dominating the full untrimmed eight-root diagonal. Use any dominant \(\Omega\), the same typical auxiliary choice \(N_\ell\le Ln^2/\ell\), and
\[
 \beta+b<\delta,\qquad \lambda+2b<\tfrac14+\tfrac{\delta}{4}
\]
with fixed positive slack, where \(\lambda>0\) is chosen sufficiently small. The following power margins can be accommodated simultaneously since \(b,\lambda\) can be arbitrarily small fixed constants.

### Unweighted four-root input on one spectral dyad

For actual true chords, the positive contraction
\[
 \sum_d r_\ell(d)|c_d|\ge\left|\sum_d r_\ell(d)c_d\right|
 \ge V^2/\ell-n
\]
comes from the same pointwise residue inequality. Here \(V^4\gg T_B/T_4\gg T/(Ln^2)\). Select one common sign-and-magnitude dyad of actual nonzero \(c_d\)'s carrying at least \(V^2/(L\ell)\) in unweighted chord contraction (there are only logarithmically many relevant scales and signs). **Do not attenuate each chord by \(|c_d|\)** in this step. All chords in the chosen dyad carry weight one; their same-sign contraction is \(\sum|c_d|\). Original \(p\)-input and score isolation then costs only \(O(n/J)\) of this contraction on average, because each true chord loses \(O(n)\) prime names. At density-one native primes the contraction still has this size.

Bin its surviving actual chord occurrences by \(d\bmod p\) and apply the same Jensen/Cauchy square. Its signed sum for ordered pairs, with whole lag \(t=d-d'\), is \(\gg V^4/(L p\ell^2)\). The exact score-tie self term is at most \(LN_\ell\), and physical shared-endpoint contacts are at most \(O(N_\ell)\) by \(p\)-isolation and same-bin mate recovery. They are power-smaller by \(\beta+b<\delta\). Thus the same signed lower holds on four **distinct** target roots with \(t\ne0\), \(p\ell\mid t\), and both true chord readings in the same original dyad.

### Prune thin and root-hub native lag classes without using the sign of the lag

Write \(m_{p,t}\) for the number of these four-root ordered physical tuples at the actual nonzero lag \(t\). Each \(t\) has \(O(1)\) native prime names, and the total number of possible distinct lags is at most \(N_\ell^2\). Using \(\sum_t c_t^2=1/\mu\), the pooled absolute contribution of classes with \(m_{p,t}<H\) is at most
\[
 \sum_{\substack{p,t\\0<m_{p,t}<H}} m_{p,t}|c_t|
 \ll L H N_\ell/\sqrt\mu .
\]
Choose \(H=\left\lfloor n^{-\eta}\sqrt{T_B}/(\ell n^2)\right\rfloor\) with small fixed \(\eta>0\); this grows as a power. The error is \(o(V^4/(L\ell^2))\).

Call a nonempty \((p,t)\) a **root-hub class** if one actual raw root is present in at least \(n^{-\lambda}m_{p,t}\) of its four-root tuples. In a dyad \(K\le m_{p,t}<2K\), a fixed choice of that root and one of its four slot positions leaves a genuine three-signed-cubic exact sum with at least \(n^{-\lambda}K/4\) realizations. The original triple representation function for that sign pattern has squared sum exactly \(T_6\) (its transform is a product of three copies of \(F,\overline F\)). Thus there are \(\ll L n^{1+2\lambda}T_6/K^2\) such \((p,t)\) in that dyad, multiplying by the \(n\) possible actual roots, the fixed slot count, and \(O(1)\) actual \(p\)-names per nonzero \(t\). A second Cauchy with the same ordinary-band Parseval bound gives, across all these hub dyads,
\[
 \sum_{\mathrm{hub}(p,t)} m_{p,t}|c_t|
 \ll L n^\lambda\sqrt{n T_6/\mu}
 \ll (V^4/\ell^2)\ L n^\lambda \ell^2 n/T^{1/4}
 =o(V^4/(L\ell^2)).
\]
This is a true signed-measure error estimate; the root hub was not selected by a favorable sign of \(c_t\). The pooled input scale is \(J V^4/(L P\ell^2)\gg V^4/(L\ell^2)\) after absorbing the prime logarithm. By Markov both deletions leave the claimed signed scale at density-one individual native primes. The unweighted survivor sum is still \(\gg V^4/(L p\ell^2)\), and every retained class has \(m=m_{p,t}\ge H\) with maximum raw root frequency \(<mn^{-\lambda}\).

### Balanced disjoint refolding at each exact named \((p,t)\)

Make two copies of the same actual roster of \(m\) tuples. Pair an upper tuple \(U\) with a lower tuple \(W\) of this roster only if their roots are mutually disjoint and their first chord scores differ. This last constraint excludes the true \(C=0\) degeneration. With the common ordered lag \(t\), the two rows built by pairing corresponding upper and lower chords have the same exact \(C\), and the new record is a genuine original eight-root octet at the **same** \(p\ell\mid t\). All four of its true chord readings remain in the same original signed dyad. For each side at most \(4mn^{-\lambda}+L\) mates are forbidden: a shared raw name is a root-degree veto; an identical first chord score fixes both true chord scores and costs only \(L\). This argument is local to the exact prime and lag, not a matching of independently drawn atoms.

There is a balanced deterministic choice of \(D=\lfloor n^\rho\rfloor\) matches per tuple, where \(\rho>0\) is sufficiently small and \(D\ll n^\lambda,\ LD=o(H)\). Iterate perfect bipartite matchings. For a new match also forbid every raw name previously used as a lower partner of the same upper tuple, and each previously used lower first-chord score. Per upper tuple these additional vetoes cost at most \(4Dmn^{-\lambda}+LD\). The same bound holds per column: for each earlier matching, the lower tuples containing one of its four named roots, or having its same first score, had distinct upper owners by bijectivity. Thus on both sides the allowable degree stays \(>m/2\), which implies Hall's condition. Choose, for example, a deterministic lexicographic perfect matching in each round. The \(D\) partners per upper tuple are mutually physically private, have distinct resulting exact levels \(C\), and every lower tuple is used exactly \(D\) times. An individual fixed anchor can also avoid an externally supplied small root list directly by the same degree bound, without asserting arbitrary lists preserve every column of a simultaneous matching.

The resulting selected original octets have unit weight, and their signed whole-lag sum is **exactly \(D\) times** the signed surviving four-root sum, even at negative \(c_t\), because the upper marginal is constant in every true \((p,t)\) history. In particular at density-one native primes the selected signed octet sum is \(\gg D V^4/(L p\ell^2)\), with the same underlying two-chord above-self comparison multiplied by \(D\). No selection of partner or pruning criterion sees the sign of the full lag reading \(c_t\). This transport does not give dominance over the diagonal of the *untrimmed* eight-root ledger, and it is not an \(H'\) or \(I\) claim. It replaces the extra amplitude threshold only for this balanced selected population.

## 4. Actual live \(H',I\) readings after one of three physical re-presentations

This optional refinement keeps the full-band balanced substock of §3 and the old four original chord readings. It supplies a live \(H'\) and canonical \(I\) on **one genuine re-presentation of the same eight physical raw names**, not necessarily on the old four spectral chords. No assertion relates the sign of \(c_t\) to a finite-field phase.

For a four-root \(t\)-tuple written \((x,y,z,w)\), its exact score lag is \(f(x)-f(y)-f(z)+f(w)\). Use three possible cuts of the two chord positions:
\[
 ((x,y),(z,w)),\qquad ((x,z),(y,w)),\qquad ((x,-w),(y,-z)).
\]
All retain exactly this \(t\) for a depressed odd cubic. The last is the signed **sum-cut** of those same raw names, with positive sums versus positive sums, not new palette roots. Each corresponding pair of upper/lower cuts remains an actual signed original equality at the very same \(p,t\). The auxiliary \(\ell\) still divides \(t\), but the new individual chords are not claimed to have the original input congruence or the old measured Fourier coefficients. At input, require signed raw and signed score isolation modulo \(p\); the usual \(O(n)\) actual spoiled prime names per true chord still holds by the genuine sums and differences of names or scores, and is paid against the positive contraction.

### A finite joint product fibre on the true lag roster

Write the three gap products as
\[
 P=(x-y)(z-w),\quad Q=(x-z)(y-w),\quad S=(x+w)(y+z)
\]
in \(\mathbb F_p\). For \(f=x^3+\kappa x\) (divide a fixed nonzero leading coefficient modulo \(p\) if needed), set
\[
 A=x+w,\ B=y+z,\ r=x-w,\ s=y-z,\ K=A-B,\ D=A+B,\ R=P+Q,\ H=Q-P.
\]
Then \(AB=S\), \(rs=H\), \(r^2+s^2=K^2+2R\), and \(D^2=K^2+4S\). The true condition \(p\mid t\) gives
\[
 K(5K^2+6S+6R+8\kappa)+3D(r^2-s^2)=0 .
\]
After squaring, \(u=K^2\) is a root of
\[
 u(5u+6S+6R+8\kappa)^2-9(u+4S)\big((u+2R)^2-4H^2\big)=0 .
\]
Its leading coefficient is \(16\), so an odd prime leaves at most three candidates for \(u\), without any assumptions on denominators or genericity. For each \(u\), \(K,D\) have at most two roots each, \(r^2,s^2\) are read in either order from their sum/product, and \(r,s\) have at most two signs each. Thus a fixed \((P,Q,S)\) names \(O(1)\) residue tuples, and signed raw isolation reads at most \(O(1)\) actual tuples. Consequently each tuple can forbid all other tuples with identical **all three** products for only a bounded price.

### Prune the other chart-unit failures, keeping the same signed lower

For each cut use the fixed unary row flags of the [verified sixteen-chart lemma aa770a7](https://github.com/Su-long-ai/math/blob/aa770a7634aa9d321a60c58e0c004fa6393f1d1c/notes/support-original-superlinear-unshifted-centered-mode.md), and the fixed canonical-\(I\) unary flags: \(C\), both nonzero chord scores and directed gaps, the gap sums/differences in the row, and the required cubic score-midpoint square difference. These are nonzero fixed polynomials in a free signed four-root row, and must be units at the actual prime. Among proper refolded true octets, each such failure costs \(Ln^5\) **pooled over native primes** before any signed weights:
* Exact zero forces at most \(O(n^3)\) actual signed four-root rows by the elementary fixed-degree zero-set bound on a Cartesian grid. Each row has at most \(Ln^2\) possible targets at its true same level (choose one entire nonzero chord, read the other by the divisor bound). The genuine nonzero \(t\) has \(O(1)\) native prime names. The fixed row polynomial is evaluated on independent free row coordinates for this upper, not on a substituted lag family.
* A nonzero true row flag is divisible at only \(O(1)\) native primes. At each such prime the exact \(C,U\bmod p\) target fibre is at most \(Ln\), by choosing the first target upper root, reading its signed score-isolated mate, and using the exact lower binary divisor fibre. There are at most \(O(n^4)\) actual source rows. The same count applies to flag failures on the target row by interchanging the roles.

After the unary gates, the sixteen-chart lemma discards only \(O(1)\) failed targets per true complete source and prime, for each of the three cuts, regardless of the original support of \(c_t\). Its pooled additional count is \(Ln^4 J\). The lemma's \(H'\) and \(\mathcal A'\) liveness does not require the extra \(jk-rs\) canonical-\(I\) gate. Denote the union of these flagged proper edges over the three cuts by a set of size \(\mathcal B\le L n^{5+\beta}\). The signed recuts are invertible reorganizations of the same physical tuple pair, so the counts do not introduce additional copies or confuse different primes.

A dense true lag roster can avoid these flags without knowing the sign of \(c_t\). In a cardinality dyad \(m\asymp K\), discard any lag class with more than \(m^2n^{-2u}\) flagged directed edges, where \(u>2b\). Their count is \(\ll L n^{2u}\mathcal B/K^2\). Cauchy with the same distinct-native-prime and Parseval bounds gives lost signed mass at most
\[
 L n^u\sqrt{\mathcal B/\mu}
 \ll V^4 n^{u+(\beta-\delta)/2+o(1)}
 =o(V^4/(L\ell^2))
\]
when \(\beta+2u+4b<\delta\), strictly. In the other classes delete from the roster every vertex with flagged incoming or outgoing degree exceeding \(mn^{-u}\). Each class loses \(O(mn^{-u})\) vertices. Across all native classes their lost signed mass is \(\ll L n^{-u}\sqrt{T/\mu}\), by Cauchy, since \(\sum_{p,t\ne0}m_{p,t}^2\le LT\). The latter identity bound is on actual eight-root tuples (contacts allowed in this upper) with true nonzero lag and \(O(1)\) native primes per lag. It is \(o(V^4/(L\ell^2))\) because \(u>2b\). The remaining roster sizes are still \((1-o(1))m\); all raw-degree and minimum-cardinality budgets of §3 continue up to constants. One may choose \(\lambda>0\) and \(b,u,\beta>0\) small enough for all these margins.

Add each remaining flagged edge, and each bounded joint-product collision edge, to the initial forbidden graph in the Hall construction. The new static forbidden degrees are \(O(mn^{-u})+O(1)\) on **both** sides. Thus the same balanced/private matching argument works. For each selected edge, some cut has unequal gap products (otherwise it would be a removed joint-product collision). In that cut, written with directed gaps \(j,r\) in the first row and \(k,s\) in the second, the canonical identity
\[
 I=C(j-r)ks(k-s)(jk-rs)
\]
is a unit: the first four factors were explicitly gated and the last by the unequal cut product. At least one of the sixteen actual reflections makes \(H'\) live there, and those reflections preserve the directed gaps, true \(C,t\), and identity-\(I\) liveness. Each octet retains its same-band full-lag numerical reading and unit weight. This only says an admissible live presentation exists on each octet; it need not be the original spectral cut, nor one globally common orientation at every native prime. The Hall signed total is unchanged by registering its chosen live presentation.

## Verification boundary

The finite regression measures the actual original sum on a symmetric discrete circle, selects one of its true amplitude bands and reads the exact integer frequencies from that single band. It checks the convolution contraction, native bin squares, exact diagonal and contact budgets, and a proper true octet with nonzero \(p\ell\)-marked lag. A separate true three-recut fixture checks the weighted square and the balanced Hall refolding at the full same-exact-lag roster; a finite calibration cannot demonstrate a power-excess hypothesis or an asymptotic native lower.
