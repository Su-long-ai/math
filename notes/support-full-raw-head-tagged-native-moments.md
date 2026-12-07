# Ambient native surface high moments for actual head-tagged alternate tests

**Unrestricted scalar theorem OPEN.** On the full-raw alternative, the same polynomial mode family used in [the moving-curve moment theorem](https://github.com/Su-long-ai/math/blob/85f6674bfffe5a3961fdc7dd223fe8c5661dbfda/notes/support-native-curve-holonomy-and-tagged-polynomial-moments.md) reaches its natural \(p\)-scale, with genuinely unconditioned source gauges. The mode is an explicit *new* polynomial in two actual target heads and the two old genuine observations. This is **not** a claim about the single original linear/additive–Mellin phase, an arbitrary artificial random edge label, or an excess above the correct natural scale.

## 1. Literal two-coordinate source decoder at a fixed true target

Use the same genuine old complete chart \(X_p=C_a\times C_b\), \(C_g:f(x)-f(y)=g\), \(f(x)=x^3+\kappa x\), \(a,b=a-C,abC\ne0\). Keep
\[
E=(x,y;X,Y),\quad F=(u,v;U,V),\quad j=x-y,\ r=X-Y,\ k=u-v,\ s=U-V .
\]
The alternate literal \(H=H'_E(F)\) is (1) of the [whole-raw Gram note](https://github.com/Su-long-ai/math/blob/fd9353da1f56376ac39fb269b38b005b8df93d61/notes/support-full-alternate-raw-gram-square-root.md); the original *scalar integer* in this native chart is, by the [exact pooled formula](https://github.com/Su-long-ai/math/blob/eca5b278cde2adc5b846a1dcdb332e66af715156/notes/original-unconditioned-pooled-surface-phase.md),
\[
          \mathcal A(E,F)=Cks(k-s)(j-r)(jk-rs) .
\]
This uses the original target unary factor, not a bare reduced Jacobi word. For a fixed \(F\) with \(q=u-U\ne0\) and \(ks(k-s)\ne0\), the map of the full source surface
\[
                E\longmapsto \big(H(E,F),\mathcal A(E,F)\big)              \tag{1}
\]
is dominant. Indeed consider the source divisor \(x-X=q\). There is a geometric component with an infinity branch \(x\to\infty,\ y\sim\omega x,\ Y=X+O(X^{-2}),\ X=x-q\), where \(\omega^3=1,\omega\ne1\). This branch follows by the two separate monic cubic equations over the Laurent field: the normalized leading roots are distinct, so the desired expansions lift in characteristic greater than three. At a generic finite point of this component the divisor \(x-X-q=0\) is smooth with multiplicity one, since the monic projections to \(x,X\) are étale off finitely many \(x,X\) on the component. The \(H\) term with numerator \(x-u\) has a genuine simple pole there: its scalar multiplier is
\(f(x)-f(x-q)+f(U)-f(u)\), nonzero quadratic in \(x\), and the other denominator is not identically zero because \(y-Y\sim(\omega-1)x\) on the chosen branch. On this same divisor \(j\sim(1-\omega)x,\ r=O(X^{-2})\), so \(\mathcal A\) is nonconstant, with pole order two at that branch. If a polynomial relation in \(H,\mathcal A\) existed, take its top nonzero coefficient in \(H\). Its evaluation on the divisor is nonzero by nonconstancy of \(\mathcal A\), so this highest power has a unique greatest pole order. Contradiction.

By dominance on a fixed bounded-degree source surface, only boundedly many geometric values of (1) have a positive-dimensional fibre in the affine live chart. In fact such values cannot contain a curve, since their inverse image would then be two-dimensional and dense, contradicting dominance. Uniform bounded complexity and the bounded degrees of (1), by eliminating the polynomial graph on its principal chart, give bounded degree for these fibres and bounded cardinality for all zero-dimensional ones. Delete the positive-dimensional fibre locus **as an actual local pair mask**. For each fixed \(F\) this deletes \(O(p)\) source residue states, since it is a bounded-degree union of curves on a surface. The exceptional target gate \(q=0\) has \(O(p)\) target states on the full product: fixing \(u=U\) leaves at most nine choices of mates. The other gates are the old unary/live gates. For every remaining \(F\), prescribing the two actual values in (1) now reads \(E\) in \(O(1)\) possibilities. No counting of allowable integer labels, or claim about automatic fibre selection in an already chosen different positive stock, follows from this decoder.

## 2. Square-root ambient moments from the true labelled cycle

For a moderate integer \(l\ge2,\ 2l<p\), use one uniformly sampled polynomial in the **four real residues**
\[
                 Z_E(F)=\big(u,U,H(E,F),\mathcal A(E,F)\big)
\]
of total degree at most \(2l-1\) over \(\mathbb F_p\). Set \(N_\Pi(E,F)=e_p(\Pi(Z_E(F)))\) on the retained chart and zero elsewhere. Its Schatten bound is
\[
        \mathbb E_\Pi\|N_\Pi\|_{S_{2l}}^{2l}
                  \le (C_0l)^l p^{2l+2},\qquad
        \|\,\|N_\Pi\|_{\rm op}\,\|_{L^{2l}}
                  \le C_0\sqrt l\, p^{1+1/l}.                            \tag{2}
\]
Reuse exact finite-point interpolation on the multiset of joint labels in a \(2l\)-cycle. Orthogonality of all polynomial coefficients tests equality of multisets with no invented independence between edges. For a forward-to-reverse matching permutation \(\pi\), the \(i\)-th comparison compares target \(F_i\) to \(F_{\pi(i)}\) and source \(E_i\) to \(E_{\theta(i)}\), with \(\theta=\sigma\pi\) and \(\sigma\) the cyclic shift. The actual head pair \((u,U)\) on each target is constant along one \(\pi\)-cycle, hence there are at most \(p^{2c(\pi)}9^l\) target assignments (their other two coordinates solve two monic cubics). For fixed targets, propagate the two *measured* equalities \((H,\mathcal A)\) along a \(\theta\)-cycle: starting from one completely known \(E\), read the next \(E\) through the bounded physical source decoder (1) at its already known actual target. Thus at most \(C^l p^{2c(\theta)}\) source assignments. The graph with one edge per index between its \(\pi\)-cycle and its \(\theta\)-cycle is connected because \(\theta\pi^{-1}\) is transitive. Consequently \(c(\pi)+c(\theta)\le l+1\). Sum at most \(l!\) pairings to obtain (2). Both physical row multiplicities and repetitions are included. Other previously allowed unary cuts and fixed genuine edge deletions are also harmless for this exact Haar walk estimate (they discard nonnegative walk count). A cut depending on the sampled coefficients is not included.

There is no target-aware source gauge: the same polynomial coefficients are evaluated for every pair and are chosen once over the whole sample. As before, crossed-unary source or target phase rotations preserve the complete norm even when they are chosen by looking at those global coefficients.

## 3. Actual full-raw fold has the same natural lower and upper

Run only on the full-raw side of [the genuine whole-population refit](https://github.com/Su-long-ai/math/blob/b2871b67430f9301b93fc36982ae810568840611/notes/support-whole-raw-surface-native-fold.md), where the initial real nonnegative weights, masses \(m_C\), and \(T=\sum_Cm_C^2\) are as there. The complete raw cap at the growing common \(Q=\prod p\) is \(B^km_C/Q^3\), and after equalizing actual \(G\bmod Q\) the mass is \(\gg T/(k^{O(1)}Q)\). All primes divide the same actual old nonzero lag; the mode test uses no new prime names.

The additional §1 local pair mask costs \(o(T/(k^{O(1)}Q))\). For fixed actual \(F,C\) and a fixed terminal prime \(p\), the number of possible source residues in its true score box having the rejected property is at most \(C^kQ^2/p\), by its \(O(p)\) bad states instead of \(O(p^2)\); weight by the genuine \(B^km_C/Q^3\) cap. Sum against the same opposite weights and across primes. The exceptional target unary gate is symmetric in budget. This is a local factorizable (per-prime) mask; exact repeated-root or zero-lag exceptions continue to use their separate old \(Ln^5\) receipts.

Pick \(l=\lfloor\log P\rfloor\), with each \(p\asymp P\), one independent common coefficient vector per actual \(p\mid Q\). Tensor (2), then use Minkowski in Haar \(L^{2l}\) before the usual sum over exact \(C\) and old co-bin, with the **same** cap and actual outer weights. This gives \(L^{2l}\) signed upper \(TQ^{-2+o(1)}+Ln^5\), even for arbitrary crossed-unary gauges. The local part of the power is \(B^k/Q^3\) times \((C_0\sqrt l)^kQ^{1+1/l}\); no unknown pair labels are supplied to an input vector.

For each fixed actual source, a true target cap remains \(\le B^km_C/Q^3\) times an absolute-to-the-\(k\) constant per joint label (by the two exposed target heads and their monic mates). Support size is at most \(C^kQ^2\). Thus for normalized target measure \(\nu_E=\mu_E/m_C\), under source law \(w(E)m_C/T\), exact polynomial orthogonality and Cauchy yield
\[
  \mathbb E_E\|\widehat\nu_E\|_2^2\gg Q^{-4-o(1)},\qquad
  \mathbb E_E\|\widehat\nu_E\|_4^4\ll Q^{-8+o(1)} .
\]
The second assertion is the bounded unordered-pair count, now \(O(p^4)\) at each prime (physical support \(O(p^2)\)); the two orderings can vary by prime, and the actual law need not be a product. Interpolating gives a common global mode and a **source-only** gauge of size \(TQ^{-2-o(1)}\) on the same actual \(W\) stock. As on curves, inactive coefficient axes have negligible probability when \(l\asymp\log P\); modes that could be made rank one by genuine global unary gauges would have size \(W\), which by (2)–(3)'s folded upper sits in an exponentially small Haar upper tail. Both exclusions can be made before taking the lower. This is one actual intrinsic-dimensional norm/lower pair but not a contradiction, since it matches the natural scale even without an eighth-moment excess. The polynomial modes here cannot be identified with the old prescribed linear–Mellin modes.
