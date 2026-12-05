# All 16 correctly oriented crossing score ports at an actually adaptive prime

This is a conditional **same old prime** theorem, including when \(p=p(t)\mid t\). It neither asks for a fresh typical \(p\) nor removes the condition \(t\equiv0\bmod p\). It concerns the \(4\times4\) individual crossing differences of **signed cubic scores**, not the sixteen raw/score/sum/difference ports on the earlier \(2\times2\) rectangle. In particular one may not replace a literal CP/B09 phase by this word without a separate actual-root identity.

## Statement

At an exact true subtotal \(t\) let \(\mathcal A_t\times\mathcal A_t\) be the genuine two-shore ordered quartet product, or use two actual comparable-weight normalized rosters with the same subtotal and their original orientations. Write
\[
 u_i=\epsilon_i f(x_i),\quad v_j=\epsilon_j' f(y_j),\qquad
 \sum_i u_i=\sum_jv_j=t,
\]
where \(f\) is the fixed cubic, and the scores in every slot are signed as in its own exact equation. Let \(p\) be any prime of polynomial scale in \(n\), \(p>3\) and good for the leading coefficient of \(f\). Assume both original shores, after separate actual deletion of mass at most \(\epsilon_t\), have all six two-raw-slot residue caps \(\ll p^{-b}\) for some fixed \(3/2<b\le2\). Bounds are on original subprobabilities, not renormalized. Then for any nontrivial mode of the sixteen genuine ports \(u_i-v_j\) at that very \(p\),
\[
 \left|\mathbb E_{\mu_t\times\nu_t}
             a(X)b(Y)\prod_{i,j}\chi_{ij}(u_i-v_j)\right|
       \ll_b \epsilon_t+p^{-c_b}
\]
uniformly for arbitrary bounded separate weights \(|a|,|b|\le1\). The characters may have any order; trivial factors can be omitted, nontrivial characters vanish at zero. In a finite quotient of the unit character group this yields product color equidistribution with absolute error for these ports. There is no assumption on \(t\bmod p\) and no average over prime names. The untrimmed pair of masses is still the normalizer. Neither the wrong-oriented sum port nor the raw port is included.

## Deterministic conditional Sidon property at the old prime

Push the two-coordinate caps to signed score residues, losing only an absolute factor for the degree of the cubic. The one-coordinate cap is \(O(p^{1-b})\). A nontrivial linear equation on one or two specified true signed score slots costs \(O(p^{1-b})\), since the raw two-coordinate field equation has \(O(p)\) cells (choose a raw coordinate whose leading coefficient is free, read the other by the cubic). This uses only the **chosen** \(p\). Vanishing signed scores or collisions within each tester cost that same mass, by the one- or two-slot versions. Cross-shore vanishing ports cost \(O(p^{1-b})\) under the actual independent product. These unit holes can be kept zero in the algebraic proof; subtract them on comparison to original measures only afterwards.

Draw \(2k\) true ordered tester quartets at this \(t\), independently in their retained original measure. Their signed-score pool \(B\) is a Sidon set in directed nonzero differences except at probability \(O_k(p^{1-b})\). Indeed expand one formal equality \(v_1-v_2=v_3-v_4\) between two directed pairs in the list of labelled score sites. If there are multiple testers and the relation is not the trivial directed diagonal, there is a tester with a nonzero coefficient vector involving at most two entries: either the nonzero entries occupy the tester pattern \(3+1\) (use the singleton), or each involved tester used at most two terms. Cancellations reduce a relation with more than one tester to a relation on one tester if needed; the surviving vector then has total coefficient sum zero. If there is just one effective tester, its coefficient vector has total sum zero and \(\ell^1\)-norm at most four. It must have a repeated coefficient: the only possible all-distinct vector up to permutation and negation is \((0,1,-1,2)\), of sum \(2\). Subtract the repeated coefficient times the actual signed-score equation \(\sum_jv_j=t\). This leaves a nontrivial one- or two-slot equation, which is paid as above. The only identically zero coefficient vectors are the trivial diagonal or both zero differences. Distinctness of labelled sites is handled by the same one-/two-slot cap. When multiple testers are active, freeze all but the selected one before using its estimate. There are \(O_k(1)\) formal relations, independently of the character table.

The conflict graph in which two testers share a signed score residue has no isolated tester with probability \(O_k(p^{-k(b-1)})\). This follows from a spanning forest with \(\ge k\) edges and the one-slot cap, as in the [true cubic-hyperplane proof](./support-native-same-prime-cubic-hyperplane-four-columns.md). Unlike a bank-typical arithmetic certificate, all these estimates hold for *each particular* \(p,t\) with the caps, even when \(p\) has been selected to divide \(t\).

## Linear score completion

For four active source columns, complete the source in **score** coordinates on the linear hyperplane \(\sum_i s_i=t\) in \(\mathbb F_p^4\). This is permitted by pushing the actual projected measure forward; no assertion is made that each completed score has a physical root. This completion is the crucial difference from the raw mixed-mode proof: **there is no cubic direct image and no critical-value Fourier constituent**. Each single-column input from the \(2k\)-tester moment is
\[
 R_i(s)=\prod_{\ell,j}\chi_{ij}(s-v_{\ell,j})^{\,\sigma_\ell},
 \qquad\sigma_\ell=1\ (1\le\ell\le k),\quad -1\ (k<\ell\le2k),
\]
where \(-1\) means conjugation of the character, still zero at a genuine pole. If one tester is isolated, each active \(R_i\) is nontrivial, so its additive Fourier sums are \(O_k(\sqrt p)\) uniformly. If \(B\) is Sidon, each column is a rank-one Kummer polynomial in \(s\) on a subset \(B_i\subset B\), with at least \(2k>4\) singular sites. Apply [FKM, *A study in sums of products*, Prop. 3.9](https://arxiv.org/pdf/1405.2293) to each. The wild spectra of the additive Fourier sheaves are the sets \(B_i\); a projective dual connection would give \(B_i=c-B_j\), impossible for reflected subsets of size \(>2\) of a Sidon set. Thus projective Goursat partitions their connected deck groups only into same-orientation diagonal blocks of copies of \(\mathrm{SL}_r\). Each block has multiplicity \(\le4<r\); the center precludes invariants even after the scalar twist \(\psi(-at)\), which is trivial on the derived group. In particular this argument works at \(t\equiv0\). The precise wild/tame and connected normalizer argument is given in [the same-prime companion proof](./support-native-same-prime-cubic-hyperplane-four-columns.md#3-complete-four-column-sum-including-the-actual-resonance).

Fourier inversion of the *linear* score equation, followed by Deligne's bound for the one-parameter Fourier tensor, gives a complete raw-count normalization \(\ll p^{3/2}\) on a good tuple. The same one-variable Weil bounds give \(\ll p^2\) on a bad Sidon tuple with an isolated tester (including literal holes: changing boundedly many one-variable values before Fourier only costs \(p^{3/2}\)). If no tester is isolated, use the trivial \(p^3\). Restoring the actual four-coordinate source cell cap, at most its two-score marginal cap \(O(p^{-b})\), gives the true normalized mode's \(2k\)-th power
\[
 \ll_k p^{3/2-b}+p^{3-2b}+p^{3-b-k(b-1)} .
\]
This saves a power for \(b>3/2\) and \(k\ge4\). For one to three active columns, complete directly on the projected independent score variables; the \(h=1\) cap \(p^{1-b}\) and \(h=2,3\) cap \(p^{-b}\) give a saving against the \(p^{h/2}\) isolated bound. The same forest pays the trivial \(p^h\) term. At no point is a joint original weight replaced by the product of its coordinate marginals.

## First actual old-prime aggregate price and its limitation

Write \(T=\sum_t A_t^2\) for the verified physical stock energy and choose one old \(p(t)\mid t\) at each level in a bank \(p(t)\asymp P\). If \(D_p=\sum_a|A\cap(a+p\mathbb Z)|^2\), the [old-prime two-coordinate count, Eq. (6)](https://github.com/Su-long-ai/math/blob/bbd7c01d717e3655ef64be2de689c9a41ad285fc/notes/support-native-adaptive-two-column-moment.md#6-the-native-pmid-t-relation-pays-genuine-two-slot-modular-collisions) shows that the total normalized true deletion mass needed for this theorem is at most
\[
 \ll \frac{L P^b}{T}
   \left(n^4+\sum_{p\asymp P}(D_p-n)D_p^2\right).
\]
Indeed each pair's heavy cells cost \(p(t)^b\) times its *actual* collision probability, and the six pair choices across two shores only change an absolute factor. Expose both exact roots for the exact part, use the genuine divisor \(p(t)\) of a nonzero raw difference and the true native opposite binary-score equation for the nonexact part. One may always replace this displayed upper by the actual folded collision summed only over the used old levels.

For instance \(D_p\le n^{1+\rho+o(1)}\), \(P=n^\nu\), and \(T\ge n^{5+\delta}\) yield a power-small loss when \(b\nu+2\rho<1+\delta\). At root scale \(P\asymp n\) and well-folded \(D_p=n^{1+o(1)}\), this requires \(\delta>1/2\) to choose \(b>3/2\). This is not the previous \(b>1+\omega\) two-column threshold. At critical \(P\asymp n^2\) this aggregate bound is insufficient, even if \(D_p=O(n)\). For a full sublinear bank with typical \(D_p\asymp n^2/P\), this estimate still needs \(\delta>1-(2-b)\nu\); a sparsely used bank or an independently improved actual collision ledger is a different assumption. Thus the receiver is literally compatible with the previously selected adaptive \(p\mid t\), but it does not itself produce a thick old-prime stock with adequate caps for arbitrary tiny excess.

[Regression](../experiments/check_support_native_adaptive_score_hyperplane.py) checks two genuine pure/nonpure exact \(p\mid t\) rosters with all 32 roots private and 992 signed score differences each, and confirms that the same-tester full sum resonance does not disappear at the very selected old prime. The calculation is not a substitute for the Fourier monodromy argument.
