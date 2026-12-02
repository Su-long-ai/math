# Shifted true score rows and a payable replay of native coefficients

This adds several precise interfaces to the [four-root divisor deck](support-four-root-adaptive-chord-divisor.md) and [two-colour weighted trace](support-weighted-two-colour-trace.md). It does **not** bound the ordinary different-row two-colour trace without an independent forecast or sparsity assumption.

Use the same affine-height source, with original positive eighth \(T\ge n^{5+\delta}\), polynomial height, and primitive integral cubic \(P\). Let \(r(v)\) be the number of actual ordered chords of nonzero score \(v=P(x)-P(y)\), so \(D=\max_v r(v)=n^{o(1)}\). Keep the support injective in the real scores \(P(x)\). All the true row and residue frequencies below are in primitive integer units.

## 1. Arbitrary nonzero residue, with the correct within-modulus budget

For a pair \((m,g)\) define
\[
 U_{m,g}(\alpha)=\sum_{v\ne0,\ v\equiv g(m)}r(v)e(\alpha v),
       \qquad W_{m,g}=\sum_{v\ne0,\ v\equiv g(m)}r(v).
\]
Unlike \(U_{m,0}\), this is generally not real. Its absolute square does have nonnegative coefficients supported on multiples of \(m\). The genuine shifted row obeys the affine-height bound
\[
       \|U_{m,g}\|_4^4
          \ll n^{o(1)}\,T n^{-2}
                       \min(M,m^{1/3})^{-\epsilon} W_{m,g}.      \tag{1}
\]
For proof group actual roots into \(P(x)\equiv i\pmod m\). Each row lies in a subpower number of raw progressions of pitch at least \(m^{1/3}\), by the primitive polynomial root lemma in [the affine-height reduction](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes). Its actual eighth norm therefore has the usual \(\min(M,m^{1/3})^{-\epsilon/8}\) relative gain and the population power \(5/8\). The shifted condition is a bipartite degree-one matching of residue rows \(i\) and \(i+g\). If those matched populations are \(u_i,v_i\), use Hölder on their product and then Minkowski over the row pairs. Since \((\sum_i(u_iv_i)^{5/8})^4\le(\sum_i\sqrt{u_iv_i})^3 \sum_i u_iv_i\le n^3\sum_i u_i v_i\), this gives (1) for \(g\ne0\). For \(g=0\), omit inactive rows and subtract the zero frequency: such a row has at least two actual roots, and its \(R^2\) is at most \(2R(R-1)\). Its subtracted diagonal norm is no larger than its original quadratic-row norm by the coefficientwise positive even-moment comparison. This proves the \(g=0\) case as well. For an arbitrary mask of chords inside a row, (1) holds with the **whole row's** \(W_{m,g}\).

For nonnegative weights \(\lambda_{m,g}\) on any chosen collection of these true rows, write
\[
 V_m=\sum_g\lambda_{m,g}|U_{m,g}|^2,\qquad V=\sum_m V_m,\qquad
 A_m=\sum_g\lambda_{m,g},\quad L_m=\sum_g\lambda_{m,g}W_{m,g},\quad
 B_m=\sum_g\lambda_{m,g} W_{m,g}^2 .
\]
The zero frequency of \(V\) is at most \(D\sum_m L_m\). At every nonzero frequency \(t\), the modulus labels divide the same true \(t\), hence have divisor overlap \(n^{o(1)}\). At **one fixed modulus**, however, no such overlap bound applies to \(g\). The legitimate estimates are
\[
 \begin{split}
 \|V-\widehat V(0)\|_2^2
  &\ll n^{o(1)}\sum_m \|V_m\|_2^2,\\
 \|V_m\|_2^2
  &\le A_m\sum_g\lambda_{m,g}\|U_{m,g}\|_4^4,\\
 \|V_m\|_2^2
  &\le D L_m B_m.                                            
 \end{split}                                                    \tag{2}
\]
The second line is weighted Cauchy. The third line follows because the largest nonnegative Fourier coefficient of \(V_m\) is at most \(D L_m\), while the sum of all its coefficients equals \(B_m\).

Thus one gets a power-small \(\|V\|_2^2\) relative to \(T\) on either of these **genuinely specified** row families:
* All \(m\ge n^\gamma\) for a fixed \(\gamma>0\), with \(A_m\le n^{o(1)}\) and \(\sum_m L_m\le n^{2+o(1)}\), by (1)–(2).
* Arbitrarily many residues per modulus, when every selected row has \(W_{m,g}\le n^{1+\tau}\) with \(\tau<\delta\), and \(\sum_m L_m\le n^{2+o(1)}\), by the third line of (2).

For example take a fixed nonzero primitive polynomial \(\Phi(v)\) of bounded degree \(d\) and polynomial height and test \(m\mid \Phi(v)\) before any records are selected. Assume \(d\ge1\); a unit constant supplies none of these labels. At each \(m\), use its coarse root cover \(Q(m)=\prod_{\ell^e\parallel m}\ell^{\lceil e/d\rceil}\) and at most \(d^{\omega(m)}\) residues modulo that **coarse** pitch. Ignore the bounded set of exact zero scores of \(\Phi\); in any fixed original slot each costs \(n^{4+o(1)}\) by the binary exact fibre bound and two freely chosen chord scores. On all other true chord scores \(v\) any such coarse membership implies \(Q(m)\mid\Phi(v)\) and \(m\mid Q(m)^d\). Thus the actual chord belongs to subpower-many selected coarse rows globally, and for each coarse pitch there are subpower-many original \(m\) labels as well. Counting the coarse shift enlarges the originally marked count with positive coefficients, and the first test applies with pitch scale \(n^{\gamma/d}\). One does not assume there were subpower-many *full-modulus* residues on an arbitrary ramified polynomial shell.

Any one of these two square-function budgets may be fed into the same actual adaptive-menu test: the other \(k\le4\) actual roots choose at most \(n^{o(1)}\) listed rows before the tested chord and remaining roots are exposed. With \(H=\sum_{m,g}|F_{m,g}|^2\) the genuine menu-square function, pointwise and integrated Cauchy put \(\sqrt H\,|S|^{4-k}\) and \(\sqrt V\,|S|^2\) into the two factors as in the four-root theorem. The first squared integral is \(\le n^{o(1)}T\) by coefficient positivity at an even exponent, and the second is \(\le \|V\|_2T^{1/2}\). In the weighted statement give the tested chord the factor \(\lambda_{m,g}^{1/2}\) in its amplitude (or transfer the reciprocal factor to the menu side if separately justified). This is a conditional general-deck result: an arbitrary native row family using every residue at every prime has not established the displayed global weighted membership hypothesis.

## 2. Actual repeated native coefficients and forecasts from the other true block

For an actual prime bank \(p\asymp P\ge n^{1+\mu}\), use the light whole-input condition \(W_{p,0}\le n\), possible for all but \(o(1)\) of that bank by divisor averaging. By Cauchy on root-residue populations, there are then at most \(2n\) actual ordered chords in *any* residue \(g\bmod p\). For actual native coefficients write
\[
       C_g(t)=\widehat{|U_{p,g}|^2}(t)
         =\sum_{a\equiv g(p)}r(a)r(a-t),\qquad t\equiv0\bmod p .
\]
The nonzero-frequency replay bound on this exact original measure is
\[
                         \sum_{p,t\ne0,g}|C_g(t)|^2
                                   \le n^{5+o(1)}.            \tag{3}
\]
Indeed expose the two real chords \(c,d\) of the opposite four-root block, at cost at most \(n^4\). Their common exact \(t=c-d\ne0\) attaches only \(O(1)\) primes from the named bank. For a replay in the same row the desired \(g\) is now \(c\bmod p\). A real chord \(a\) in that row costs at most \(2n\), and the other score \(b=a-t\) has divisor-many real lifts. This argument counts exact nonzero \(t\), not the zero coefficient of the original walks.

The same direct argument allows **any adaptively prescribed \(J\) possible \(g\)'s** for each already exposed actual \((c,d,p)\), and gives \(J n^{5+o(1)}\). For the actual two-colour trace the independent switched label \(q\) attaches only \(O(1)\) ways to the other exact nonzero axis \(a-c\), so no additional prime factor is lost. Keeping all four denominator floors, the bound for this sector of the trace **before the outside \(n^{-4}\)** is at most
\[
                             J(PQ)^2 n^{-3+o(1)} ,
\]
with the same bound for a signed sector whose original weights have absolute values bounded by the specified reciprocal row weights. In particular \(J\le n^{\delta-\xi}\) with fixed slack saves against the retained excessive mass, including bounded-degree predicted equations in \(g\) with coefficient data arbitrarily depending on the exposed opposite block, **provided the specialized equation is not zero**. This is not an argument that an arbitrary paired phase or zero-sum lift supplies such specialization.

There is also a useful honest second-moment version for signed arrays: if \(A_{p,t,g}\) is the signed coefficient produced by assigning at most subpower-many rows to each actual opposite four-root block, then \(\sum|A_{p,t,g}|^2\le n^{o(1)}T\) by expanding its exact squares and using positive majorization. It can be paired with (3) without ever pretending distinct \(g\)'s are nonzero-frequency orthogonal. The repeated case \(g=h\) at any true \(t\ne0\) is thus paid with the actual row normalization; the **different** \((g,h)\) broad part is not.

To quantify the gap in a purely analytical alternative, \(\lambda_{p,g}=H_{p,g}^{-1}\) gives \(\sum_g\lambda_{p,g}\ll P^2/n^2\) and \(\sum_{p,g}\lambda_{p,g}W_{p,g}\ll P^2\). Using (1)–(2) on the nonzero parts gives only
\[
 \sum_{p,t\ne0}\left|\sum_g\frac{C_g(t)}{H_{p,g}}\right|^2
     \ll T\, (P/n)^4 P^{-\epsilon/3+o(1)}
\]
at the displayed near-large scale \(P\), whereas the actual native lower is \(P^2 T/n^{4+o(1)}\). Even when \(\mu\) is small enough to get a power saving against naked \(T\), the displayed upper is far too weak on this native normalization.

## 3. The same two-colour reservoir can have unique exact composite cells

In the native-then-switched [supplier](support-native-switched-prime-rectangle.md), fix the original \(p\) and one actual old record with exact nonzero initial values \(a,b\). The whole original score bank has at most \(2n\) true chords in the \(p\)-row of \(a\). Each different exact score \(a'\) in that row attaches only \(O(1)\) \(q\)'s from the disjoint switched bank through \(q\mid a-a'\). Consequently at most \(O(n)\) of those \(q\)'s place two different exact values in the composite \((p,q)\)-cell of \(a\). The same is true for \(b\). For \(Q\ge n^{1+\mu}\) this is a uniform \(o(1)\) loss **for each genuine old record**, so one may impose this eligibility before applying the \(q\)-co-binning Jensen step. The original padded denominators are not recomputed. Since both blocks are selected from eligible old records, all four composite cells in the full excessive reservoir have a unique exact score in the whole original bank. Several physical lifts of that one exact score are allowed and still counted.

In each such cell with row \(g\) and column \(s\) write the actual score as
\[
        v=q[q^{-1}g]_p+p[p^{-1}s]_q+pq\, Z_{g,s},
\]
taking the bracketed representatives between zero and the corresponding modulus minus one. The true rectangular equality is now equivalent to the exact integer mixed difference
\[
                  Z_{g,s}-Z_{g,z}-Z_{h,s}+Z_{h,z}=0 .
\]
The two bounded CRT coefficients cancel **as integers** because their dependence is strictly row-only and column-only. If \(PQ \ll M^{3-\kappa}\) with a power margin, the original affine short-score cut also excludes two different corner carries separated by \(O(M^{3-\kappa}/PQ)\): their actual score separation is at most that multiple of \(PQ\) plus \(O(PQ)\). Thus the remaining true trace has single exact edge frequencies and macroscopic carry differences; the problem is no longer within-cell multiple-frequency aliasing. The unbounded carry array itself can still have many additive rectangles, and no upper on its actual different-row power excess is asserted.

## 4. True cross-row coherence is not optional

The [exact regression](../experiments/support_shifted_native_row_checks.py) uses the known B09/A08 affine matching of true positive cube roots to exhibit 88 distinct native rows with globally score-injective original roots at \(p=10007\) and with the **same nonzero exact** \(t\). Each row can be restricted to its two actual chord scores, giving \(C_g(t)=1\) for every row. Then the sum of the squared individual coefficients is 88, but the coefficient of the sum squared is \(88^2\). This is an arithmetic reality even with globally clean score masks, not a free rectangular matrix. The fixture is only a linear matching with one fixed \(t\), not a power-excess trace obstruction. A separate true two-axis example in the same regression checks composite exact score uniqueness, all signed axis identities, and exact mixed carry cancellation.
