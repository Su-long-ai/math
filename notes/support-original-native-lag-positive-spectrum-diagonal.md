# A same-prime whole-lag compression test above the original four-spectral diagonal

**Unrestricted cubic eighth moment OPEN.** This test keeps the four original chord coefficients **as weights**, and measures the actual fifth coefficient \(c_t\) for the exact integer lag at its genuine prime. It gives a direct net-lower test from the actual fourth energy of one positive dyad, and a separate exact-weight refolding test from the measured lag spectrum. There is no theorem forcing that spectrum to meet the compression criterion, and no asserted finite-field character bias.

This is different from the [four-spectral-leg supplier](../checkpoints/original-four-signed-chords-in-one-physical-colour.md) (no whole-lag coefficient) and the [balanced unit-weight whole-lag choice](https://github.com/Su-long-ai/math/blob/441143c72ca9453bb973d68bc33a59dfd71efa03/notes/support-original-band-native-whole-lag.md) (its unconditional scale does not dominate the complete four-chord diagonal). The refolding below preserves the exact four-chord weight and can beat that genuine full reference on a broader measured branch than \(\mu S_D^2\tau^2\gg P\).

## 1. Actual band, positive dyad, and native weighted four-root population

Use the original even dominant band \(\Omega=\{V\le |F|<2V\}\), of mass \(\mu>0\), from a fixed integral cubic on the usual score-injective positive tail \(A\), \(n=|A|\), \(M\le n^{O(1)}\). Write \(T=T_8\ge n^{5+\delta}\), \(T_B=\int_\Omega|F|^8\asymp \mu V^8\gg T/L\), \(c_d=\widehat{{\bf1}_\Omega/\mu}(d)\in[-1,1]\), and \(r(d)\) for the actual directed chord multiplicity. Here \(L=n^{o(1)}\); every subpower comparison below is used with a fixed positive power margin.

Choose one **positive** physical difference dyad
\[
 D=\{d\ne0:\tau\le c_d<2\tau\}\cap\operatorname{supp} r,\quad
 N_D=\sum_{d\in D}r(d),\quad S_D=\sum_{d\in D}r(d)c_d^2.
\]
It can be chosen with \(S_D/\tau\gg V^2/L\): the total positive measured chord contraction is at least the signed contraction \(\mu^{-1}\int_\Omega |F|^2-n\gg V^2\); a positive dyadic band carries a logarithmic share. Coefficients below \(n^{-30}\) are negligible. Then \(S_D\asymp\tau^2N_D\), and
\[
 S_D\gg V^4/(Ln^2)\gg T_B/(Ln^4)\gg n^{1+\delta}/L .
\]
A separately supplied \(D\) can be used if it satisfies the same size hypotheses; positivity alone does not supply them.

Take genuine primes \(p\in[P,2P]\) with \(P=n^{1+\beta}\), \(0<\beta<\delta\) with slack. At each such prime keep the original signed raw and signed score-isolated roots. A true chord loses \(O(n)\) prime names, so the lost positive contraction in \(S_D\) is \(o(S_D)\) at density-one primes. For each actual chord residue bin define \(Z(\theta)=\sum_{\text{chords in bin}}c_d e(d\theta)\). Then
\[
 \sum_{\rm bins}\int_\Omega |Z|^2\,\frac{d\theta}{\mu}
 \ge S_{D,p}^2/p .
\]
The expansion is the actual signed sum with weight \(w_U c_t\) for an ordered two-chord tuple \(U\), \(w_U=c_d c_{d'}\in[\tau^2,4\tau^2]\), \(t=d-d'\). The exact \(t=0\) diagonal and root contacts cost \(LS_D\): exact score ties are divisor fibres, and a specified shared endpoint of its co-bin mate reads that mate's other endpoint modulo \(p\) by score isolation. Thus at density-one \(p\) the true four-distinct-root, nonzero-true-\(t\) weighted signed sum is \(\gg S_D^2/p\). The benchmark in this preliminary four-root step is not the final reference.

The following deletions are permissible **before** the selection below:
* Each nonzero true \(t\) has \(O(1)\) native prime names. Hence the total number of true ordered pairs of chords across all primes after excluding \(t=0\) is \(LN_D^2\). The pooled loss from \(|c_t|<a_0=\tau^2 n^{-\epsilon_0}\), with any sufficiently small fixed \(\epsilon_0>0\), is at most \(L a_0\tau^2 N_D^2=o(S_D^2/L)\).
* Use the [true lag-class thin/hub and graph pruning](https://github.com/Su-long-ai/math/blob/441143c72ca9453bb973d68bc33a59dfd71efa03/notes/support-original-band-native-whole-lag.md#3-an-all-band-signed-native-octet-supplier-through-the-true-four-root-lag-classes), with \(\ell=1\). Its losses are absolute unweighted signed-measure losses \(o(V^4/L)\). Here each source weight is at most \(4\tau^2\), so these losses are \(o(S_D^2/L)\) since \(S_D/\tau\gg V^2/L\). In particular actual rosters at the same \((p,t)\) can be assumed large (\(m_{p,t}\gg n^{\epsilon_1}\)) and without raw-root hubs. Thus between two copies of the roster there is a proper compatibility graph whose degrees are \((1-o(1))m_{p,t}\) on **both** shores. A pair is allowed only if the two tuples use eight distinct original roots and the true refolded level \(C\ne0\). Optional fixed-degree unary and genuine chart masks can be included by the cited \(\S4\) density peeling, with \(\beta+2u<\delta\) and small \(u>0\). Those optional masks can supply a live signed physical re-presentation, not necessarily the old measured chord cut.

After these deletions, absorbed over actual primes, each remaining density-one prime still has \(\gg S_D^2/p\) of raw signed weight \(w_U c_t\).

## 1a. The simpler direct whole-board improvement: keep the actual ancestor energy

Before using sparse-lag refolding, compute the true positive spectrum polynomial and its actual fourth energy
\[
 A_D(\theta)=\sum_{d\in D}r(d)c_d e(d\theta),\quad
 x_C=\sum_{E:C} c_Uc_R,\quad E_D=\int |A_D|^4=\sum_C x_C^2.
\]
This can improve over the crude lower \(\mu S_D^4\) for a reselected part of a dyad. On a full first-mass layer as chosen in §1, however, \(S_D\asymp_L\tau V^2\), and coefficientwise majorization gives \(E_D\le(2\tau)^4T\). Hence \(E_D\asymp_L \mu S_D^4\) there: merely substituting the actual ancestor is **not** a uniform power improvement on that full layer. For any reselected stock the physical gate comparison below must be paid with its own actual \(E_D\). In a native physical \((C,U\bmod p)\) bin use the original row weight \(b(E)=c_Uc_R\) and \(Z=\sum_E b(E)e(U\theta)\). The same original band gives \(\mathbb E_\Omega Z=\sum_E b(E)c_U\ge\tau\sum_E b(E)\). Jensen and native bin Cauchy therefore give ordinary signed whole-lag mass at least \(\tau^2 E_D/p\) on the untrimmed ledger. This expansion is precisely the original four-spectrum weighted sum of \(c_t\), including its old \(t=0\) term.

For physical screens, preserve the ancestor itself: a true bad row \(E\) is charged at most \(x_{C(E)}b(E)\) in combined squared-vector loss at each bad prime. Signed raw/score aliases spoil \(O(n)\) primes per row, so the pooled squared loss is \(O(n)E_D\), not \(n\) times a different unconditioned energy used against a smaller lower. Nonzero actual unary flag values have \(O(1)\) bad native primes per row. At the exact degenerate nonzero \(C\) row flags (e.g. equal signed gap magnitudes or square-midpoint equality), the usual fixed-row estimates \(\ll Ln\) at each level give squared-vector loss \(\ll Ln S_D^2\); the zero level costs \(L S_D^2\). The excited scale here satisfies \(E_D\ge \mu S_D^4\gg LnS_D^2\) because \(D\) was chosen on the dominant band. After prime isolation, the originally weighted \(t=0\), cross-root contacts, proper subsums of the four directed **chord** scores, and bounded entire-chart failures cost \(LS_D^2\) per prime. True reciprocal-unit requirements, if desired, are imposed by a fixed two-colour unary split **before** Cauchy, not by discarding half a potentially signed sum. Consequently the direct condition
\[
                      \tau^2 E_D\gg L P S_D^2
\]
gives a genuine *net signed* lower on the full resulting eligible physical ledger, exceeding its untrimmed positive-dyad diagonal from §3. No later filtering by the sign of \(c_t\) is needed.

Two useful stronger-than-the-crude-ancestor tests follow. Write \(K_D=|D-D|/N_D\) (up to the divisor multiplicity). Since \(\sum_Cx_C=(\sum r(d)c_d)^2\), ordinary Cauchy gives \(E_D\gg \tau^4 N_D^3/K_D\). Thus \(S_D/K_D\gg P\) suffices, which is the preferred direct **small doubling** test. Also
\[
 S_D^2\le \mathbb E_\Omega |A_D|^2=\sum_C x_C c_C,\qquad
 E_D\ge \frac{S_D^4}{1+\sum_{0\ne t\in D-D}c_t^2}
\]
by a second Cauchy. So the direct board also succeeds if
\(S_D^2\tau^2\gg P(1+\sum_{0\ne t\in D-D}c_t^2)\).
These are actual unshifted-circle identities. They do not force small doubling or spectral compression on every measured dyad.

## 2. Exact four-spectral weighted refolding, with no selection by lag sign inside one roster

At a particular such \(p\), put
\[
 \mathcal L_p = \sum_{0\ne t \in D-D,\ p\mid t,\ |c_t|\ge a_0}|c_t|.
\]
It may be replaced by the corresponding sum only over actual surviving rosters. Dyad the genuine roster sizes \(m_{p,t}\). One size dyad \(K\le m_{p,t}<2K\) carries signed top mass \(\gg S_D^2/(Lp)\); because \(w_U\le4\tau^2\), its \(K\) obeys
\[
 K\gg S_D^2/(Lp\tau^2\mathcal L_p).
\]
The existence of this dyad follows by summing the actual signed masses over a logarithmic number of size dyads. One may prepare all candidate size dyads before inspecting their signed totals.

For each lag in that size dyad use the same \(d_*=\lfloor K/16\rfloor\). There is a **fractional** choice of actual compatible edges \(0\le h(U,W)\le1\) which fixes the exact weighted margins at both sides:
\[
 \sum_W h(U,W)w_W=d_*\tau^2,\qquad
 \sum_U h(U,W)w_U=d_*\tau^2 .
\]
To verify, put \(\lambda_U=w_U/\tau^2\in[1,4]\) and place capacity \(\lambda_U\lambda_W\) on each allowed edge, with demand \(d_*\lambda_U\) at each row and the same at each column. The two shores are copies of one fixed actual roster; their total \(\lambda\)-mass \(\Lambda\) is identical. A max-flow cut with subsets \(A_0,B_0\) of the two shores asks for
\[
 d_*(\lambda(A_0)+\lambda(B_0)-\Lambda)
 \le \sum_{(U,W)\in A_0\times B_0\ {\rm allowed}}\lambda_U\lambda_W .
\]
It is automatic if the left is nonpositive. Otherwise one shore subset, say \(A_0\), has \(\lambda(A_0)\ge\Lambda/2\ge m/2\). Every vertex in \(B_0\) has allowed \(\lambda\)-mass at least \(m/4\) in \(A_0\), by the static \(o(m)\) degree loss and \(\lambda\le4\). The right side is at least \((m/4)\lambda(B_0)\), enough since \(d_*\le m/16\). The other direction is symmetric. This proves the exact margin for real coefficients as well as rational ones. This argument uses no integer replication of roots, no independent completion, and no knowledge of the sign of \(c_t\) to choose the flow in a fixed roster.

Upon pairing two true tuples \(U=(d,d')\), \(W=(D_1,D_1')\) at the same true lag \(t\), the row pair is an actual original octet with \(C=d-D_1=d'-D_1'\) and true \(p\mid t\). Its four separate measured chord coefficients have product \(w_Uw_W\). Consequently the signed original contribution in the size dyad is exactly
\[
 \sum_{\text{allowed }(U,W)}h(U,W)\,w_Uw_W c_t
 =d_*\tau^2\sum_U w_U c_t
 \gg S_D^4/(L p^2\mathcal L_p).
\]
All four actual chord coefficients and the whole-lag coefficient are those from the originally fixed \(\Omega\). No averaging of independent finite characters appears.

There is also an actual **integer substock** with the same lower whenever the displayed RHS dominates the original diagonal by a power. Keep each allowed edge independently with probability \(h\). Its expectation is the exact sum above. Its variance is at most \(L\tau^8 d_*N_D^2\): the \(|c_t|\) are at most one, and \(\sum_W h(U,W)\le d_*\); all surviving upper tuples number at most \(N_D^2\). At a fixed exact \(t\), \(m_{p,t}\le LN_D\) by the exact nonzero score mate divisor fibre, so \(d_*\le LN_D\). Thus the variance divided by \((\tau^4 N_D^2)^2\) is \(O(L/N_D)=o(1)\). Chebyshev makes the rounding error \(o(\tau^4 N_D^2)\) with high probability. The retained octets have unit selection and carry their original exact four-coefficient weighting, not rounded observation weights. Different ordered allowed pairs give different ordered physical octets.

## 3. Comparison with the complete original diagonal and measurable sufficient tests

On the **untrimmed** positive dyad ledger at a fixed \(p\), the actual \(t=0\) four-spectral contribution, before any screens, is exactly
\[
 \mathcal D_D
 =\sum_{C,d} r(d)^2r(d-C)^2 c_d^2c_{d-C}^2
 =\left(\sum_{d\in D}r(d)^2c_d^2\right)^2
 \asymp_L S_D^2 ,
\]
with the first sum running over \(d,d-C\in D\). It includes physical contacts and is an upper benchmark for a screened ledger's diagonal. The nonzero-\(t\) selected signed sum is strictly above this complete reference if
\[
 p^2\mathcal L_p\ll S_D^2/L
\]
with a fixed power margin. The subset's signed lower does not assert that omitted nonzero-\(t\) octets all have nonnegative contribution, and hence is not a claim of the same lower for the total untouched signed sum.

For a data-level certificate set \(D_*= \{t\in(D-D)\setminus\{0\}: |c_t|\ge a_0\}\), \(G_*=\sum_{t\in D_*}c_t^2\) and \(B_*=\sum_{t\in D_*}|c_t|\). Prime divisor accounting gives at density-one \(p\)
\[
 \mathcal L_p\ll LB_*/P
 \le \frac{L}{P}\min\!\left( \sqrt{|D_*|G_*},\,G_*/a_0\right).
\]
In particular it suffices that \(P B_*\ll S_D^2/L\). This is an **actual lag-spectrum \(\ell^1\)** criterion. The size and energy estimates on \(B_*\) alone need not improve the direct ancestor tests in §1a. A sufficient geometric condition for the flow proof is
\[
 |D-D|\ll \mu S_D^4/(L P^2).
\]
Indeed \(B_*\le\sqrt{|D-D|/\mu}\). Writing \(|D-D|\asymp K_D N_D\) up to divisor multiplicity, this is
\[
 \tau\sqrt{S_D H_D/K_D}\gg P,\qquad H_D=\mu S_D^2.
\]
Under spectral saturation this becomes \(\tau H_D/\sqrt{K_D}\gg P\), but for small doubling the direct energy test in §1a is preferable whenever the old \(\tau^2 H_D\) threshold itself fails. The extra use of the flow criterion is a **small actual \(B_*\)** not adequately reflected by doubling or the \(\ell^2\) test, for example when the relevant lag coefficients are sparse but sharper than \(\tau^2\). No claim is made that such a branch covers the observed spectrum. If comparison is required against the diagonal on the entire spectrum rather than on \(D\), replace \(S_D^2\) in the benchmark by \(S_{\rm all}^2=(\sum_{d\ne0}r(d)c_d^2)^2\). On a fourth-saturated band the dominant-contraction dyad above already has \(S_D\gg S_{\rm all}/L\) by Parseval; this is not assumed on all bands.

## 4. A complementary level-local projection

Independently of lag-spectrum compression, at fixed true \(C\) and actual native bin use \(Z=\sum_E b(E)e(U(E)\theta)\), \(b(E)=c_Uc_R\) and \(R=U-C\). The two functions \(1+e(C\theta)\) and \(1-e(C\theta)\) are orthogonal in \(L^2({\bf1}_\Omega/\mu)\) because the true band is even. Their squared norms are \(2(1+c_C)\) and \(2(1-c_C)\) respectively; for nonzero \(C\) each is positive. Their exact two projections give
\[
 \sum_{\rm bins}\|Z\|^2
 \ \ge\ \frac1p\left[
 \frac{|\sum_E b(E)(c_U+c_R)|^2}{2(1+c_C)}
 +\frac{|\sum_E b(E)(c_U-c_R)|^2}{2(1-c_C)}
 \right].
\]
This can remove the extra \(\tau^2\) suppression at real levels with \(1+c_C\asymp\tau^2\) and positive \(c_U,c_R\). The second channel similarly uses \(|c_U-c_R|\asymp\tau\) if all such differences have the same direction and \(1-c_C\asymp\tau^2\). This is only a weighted-level criterion: it does not show that enough of the ordinary ancestral energy lies at either type of level.

The regression exercises an actual common native lag/refold graph, the full original weighted diagonal identity, exact nonuniform capacitated cuts, the signed preservation of both margins, and both level-local projections. Finite evidence tests these identities rather than showing a power-excess instance.
