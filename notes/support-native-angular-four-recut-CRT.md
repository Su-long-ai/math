# Genuine native CRT characters on the angular four-recut compound

This is a pointwise upper for prescribed **actual native characters** on an exact arithmetic extension of the four-recut phase. It uses the same true roots, same real level, same old composite divisor, and same given weights; it is not Haar over rational primes. On the full old unit chart it agrees with the usual ordinary four-recut compound. At a bad old prime it uses the angular component of each actual nonzero rational word, **not** the unchanged ordinary phase where that phase was undefined/removed. No original positive-to-signed lower is supplied.

## 1. Actual measure and fixed old observables

Use the native [four-recut identity](original-four-native-recuts-and-denominator.md) and [exact unary gauge](support-exact-four-recut-thue-ratios.md#1-the-observed-ratios-are-those-of-four-complete-literal-words). All rows have the same exact \(t\ne0\) and all roots lie in the strict injective positive tail of \(f(u)=u^3+\kappa u\), at height \(M^{O(1)}\). Let \(R>1\) be an actual squarefree subproduct of the old divisor \(D\mid t\), with good primes \(p>3\). For each \(p\mid R\) **prescribe** any character \(\chi_p\) with \(\eta_p=\chi_p^2\) nonprincipal, for example a primitive character. The angular evaluation of an actual nonzero rational \(z\) is
\[
 \chi_p^{\rm ac}(z)=\chi_p\!\left(p^{-v_p(z)}z\bmod p\right).
\]
This is a homomorphism on \(\mathbb Q^\times\), including negative valuations and nonunit numerators/denominators. It agrees with the old ordinary evaluation on rational \(p\)-units. There is no Haar expectation here.

For \(E=(x,y,u,v),\,F=(X,Y,U,V)\) write \(d_0=f(X)-f(x),\,d_3=f(V)-f(v)\). The product of the angular evaluations of the four actual literal old rational words, with simultaneous reversal then transposition as in the identity, and with the exact whole-row unary gauges removed, is
\[
 A(E,F)=\prod_{p\mid R}\eta_p^{\rm ac}(d_0/d_3).                  \tag{1}
\]
We only remove unary factors by bona fide diagonal unit-norm gauge changes. We do not turn a dead rational face such as \(0/0\) into a live one. In a fixed exact old dyad, real cross-root/score repeats or zero horizontal face factors are zero-extended and charged in §3.

Assume the original true root dictionary at \(R\) has at most \(L(1+n/R)\) original roots per score residue (it suffices to impose this only at admitted roots). This is exactly one of the genuine [cold buckets at every subproduct](support-growing-small-prime-native-product.md#2-honest-root-masks-uniformly-over-every-subproduct). Write \(L=M^{o(1)}\). On fixed \(t\) the feature \(E\mapsto(f(x),f(v))\bmod R\) then has multiplicity
\[
                m_R\ll L(1+n/R)^2.                             \tag{2}
\]
Indeed the two positive roots are picked from their actual cold score buckets; their actual integer scores and \(t\) prescribe the nonzero exact opposite binary sum, with divisor-many possibilities. The same applies if using the other sign-pair and the quotient of the first/fourth orientations instead of the product. This argument does not rely on lucky injectivity at an individual \(p\).

## 2. Joint finite-character upper, exact valuation strata

**Claim.** On the same genuine padded source/target rows and fixed old \(t,R\), the counting-measure operator for (1), including the natural *rational* holes in §3, satisfies
\[
          \|A\|_{\rm op}\ll L\bigl[R(1+n/R)^2+n\bigr].           \tag{3}
\]
For each of the two literal nonzero score differences \(d_i\), stratify the signed matrix by its entire valuation part supported on \(R\):
\[
           \ell_i=\prod_{p\mid R} p^{v_p(d_i)},\qquad i=0,3.
\]
Only polynomial-height integers with prime support dividing a fixed polynomial-height nonzero integer \(t\) occur. There are \(L\) such integers at this height: for each fixed \(\varepsilon>0\), Rankin bounds their number up to \(M^C\) by \(M^{C\varepsilon}\prod_{p\mid t}(1-p^{-\varepsilon})^{-1}=M^{C\varepsilon+o(1)}\). For the last estimate use \(\omega(t)=O(\log M/\log\log M)\), or order the primes and bound the sum of \(p^{-\varepsilon}\) by the corresponding initial-integer sum. This works regardless of high valuations or number of tiny prime factors. It is not a count of candidate old prime vectors in the unrestricted scalar sum.

For fixed \((\ell_0,\ell_3)\), partition both shores by the two actual residues of their positive scores modulo \((\ell_0,\ell_3)\). Each surviving pair must lie in the **same** matched residue block. In a block write the first score \(a_i=c_i+\ell_i a_i'\) and the second \(b_i=c_i+\ell_i b_i'\) using the same canonical integer \(c_i\). For every \(p\mid R\), the criterion for the valuation stratum at this coordinate is exactly \(b_i'-a_i'\ne0\bmod p\), and the angular evaluation is
\[
   \eta_p^{\rm ac}(b_i-a_i)
       =\eta_p(\ell_i/p^{v_p(\ell_i)})\,\eta_p(b_i'-a_i').
\]
The first factor is a fixed unit in this block (indeed in the whole stratum). Extend the second by zero at a zero digit. Thus the full block, before real feature compression, is precisely a unit scalar times the two independent CRT score-coordinate convolutions on \((\mathbb Z/R)^2\): one by \(\prod_{p\mid R}\eta_p\), the other by its inverse. At each prime the additive Fourier multipliers of a nonprincipal multiplicative character extended by zero are zero at frequency zero and have modulus \(\sqrt p\) otherwise. Consequently the composite two-coordinate operator norm is **\(R\)**, by CRT and the tensor product. This is a tensor of the two original positive score coordinates, not independent copies of either physical record.

If the two reduced feature coordinates of two physical rows coincide modulo \(R\) *in the same block*, their ordinary scores coincide modulo \(\ell_i R\), hence modulo \(R\). Therefore (2) bounds the feature multiplicity of this block even though no raw root was required to be \(p\)-isolated. Pullback costs a factor at most \(m_R\) (the product of two square-root multiplicities). The blocks are disjoint on both shores, so their direct-sum norm is their maximum, not a sum over their residues. Sum over the two subpower valuation inventories. This proves (3) on all live cross-score differences with the ordinary CRT estimate valid even when some actual \(d_i\)'s are divisible by old primes. It is crucial to stratify by the exact valuations: using the unordered fact \(p\mid d_i\) or dropping the next-unit masking would not give the convolution.

For original row weights \(s_E,w_F\ge0\), let \(B=\sum s_E,\ C=\sum w_F,\ s_*=\max s_E,\ w_*=\max w_F\). Multiplying the block operator by the two square-root weight diagonals gives the following normalized correlation against any bounded rank-\(J\) test on the **actual** rows:
\[
 \frac{1}{BC}\left|\sum_{E,F}s_E w_F\,A(E,F)\,Z(E,F)\right|
 \ \ll\ L\sqrt J\,[R(1+n/R)^2+n]\sqrt{\frac{s_*w_*}{BC}}.        \tag{4}
\]
All deterministic whole-row calibrations can be included. This follows by the trace-norm estimate for the weighted test. On comparable binned rosters \(U\ge n^{1+\delta}\), taking \(R=D=n^{1+\gamma+o(1)}\), \(0<\gamma<\delta\), gives a power upper even at one prescribed old product of characters. More generally the estimate benefits whenever \(n^2/U\ll R\ll U\) with power margins, including subproducts with \(R<n\) whose cold buckets are not assumed isolated. No signed lower on the same rank test follows.

## 3. Keep the real holes and the genuine marks honest

An actual rational crossing \(U,N,D\) zero, or any exact repeated root across the two rows, costs \(Ln\) partners for each fixed genuine source and conversely. For \(U\) or a repeated slot, a root score (hence its raw root) is fixed on the strict injective tail. For \(N\), fix one true root of the tested target chord; its polynomial in the other has nonzero leading coefficient the source raw gap. For \(D\), on the private slots the leading coefficient in the second root is the difference of the first target and source roots, nonzero. Read the other directed chord through the prescribed nonzero **exact** complement at \(t\), for the appropriate actual orientation. These \(Ln\) holes cost that amount by the row/column sum bound, with no pointwise claim for arbitrary pair masks. This justifies the added term in (3), including for any fixed finite set of the actual orientation charts.

Within-row exact vertical deaths can be paid on the genuine original positive source before invoking (3). For any one of these charts, at most \(O(n^3)\) complete rows globally have exact \(U,N,D\) failure after excluding within-row repeats: choose three true roots and the last has bounded choices by the same leading coefficients (the exact vertical \(U\) is nonzero on private raw slots). The paired count with a true exact equal \(t\ne0\) is then \(Ln^5\), since any whole level has \(\ll Ln^2\) rows by choosing one actual chord and paying its exact complementary difference. Genuine old divisor product labels for a fixed real \(t\) cost at most \(2^{\omega(t)}=M^{o(1)}\). Thus the still-hard genuine nonzero-\(t\) dyads are not discarded by these real holes. This is only a ledger for exact rational nonzero words. If one inserts all the **local \(p\)-unit edge cuts** in the already existing ordinary B09 chart, (3) does not automatically bound that new edge mask: for small factors these are not the \(Ln\) rational holes. Nor does a fixed nonseparable additive phase produce a free entrywise multiplication in (3).

For comparison, trying to replace the [fixed quartic **rational** Haar sign upper](support-exact-four-recut-thue-ratios.md#7-fixed-quartic-rational-haar-on-the-same-literal-four-recut-compound) by joint quartic Haar over all the actual old primes has a simple obstruction on a static positive mask of normalized mass \(\rho\). Write \(k=\omega(R)\). On \(J=(d_0/d_3)^2\) each local quartic character produces at most one sign bit. For each genuine \(E,E'\) the weighted Haar Gram expansion is a sum of squares of the target masses in at most \(2^k\) *relative sign-vector* bins, hence \(\ge2^{-k}\) times the square of the original live target mass. Summing and testing the entirely unphased operator with the two positive constant vectors gives normalized fourth \(\ge 2^{-k}\rho^4\). As \(R\mid t\), \(2^k=M^{o(1)}\); no power-small full Haar moment of this kind can hold on a subpower-density positive mask. This involves the full Haar including principal modes and only positive static weights, not a lower at one prescribed nonprincipal old character, and does not obstruct a large combined additive alphabet. The pointwise prescribed result (3) is a different comparison.

[Exact regression](../experiments/support-native-angular-four-recut-CRT.js) uses real \(f=x^3,t=11339,R=17\cdot29=493\). It compares the literal four rational checkerboards and their true gauges after angular evaluation, against independent two-score valuation-block digits from the actual roots. It includes original eight-private records with \(17\mid d_0\), \(29\mid d_3\), unambiguous full CRT score features and nonzero exact faces, so its test goes beyond simply reusing the ordinary unit chart. It also numerically checks every local Paley Fourier multiplier; these checks do not claim the asymptotic positive source. The main unrestricted scalar estimate remains open.
