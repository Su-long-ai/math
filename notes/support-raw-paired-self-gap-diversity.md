# The true raw-paired polynomial self: low-gap masks and a weighted quotient receiver

**The unrestricted eighth moment and the arbitrary-input modular self bound remain open.** This is an independent continuation of [the original paired evaluation reduction](../checkpoints/original-paired-evaluations-and-negative-quartic-difference-discriminant.md). For a fixed integral cubic \(f\), actual distinct roots \(A\subset[-M,M]\) with \(n=|A|\), write \(T=\int|F_A|^8\), \(F_r(\theta)=\sum_{x\in A:x\equiv r\pmod p} e(f(x)\theta)\), and
\[
 Z_p^{\rm fix}=\int\Big(\sum_{r\bmod p}|F_r(\theta)|^2\Big)^4\,d\theta.
\]
It counts one **fixed pairing** of the two four-root shores, with raw matched congruences. The full polynomial self of the original word satisfies \(Z_p^{\rm fix}\le Z_p\le24Z_p^{\rm fix}\), not equality: it is the union of the 24 pairings. More precisely a word counted by \(Z_p\), whose common residue multiplicities are \(k_r\), occurs in exactly \(\prod_r k_r!\) pairings. Thus its multiplicity-weighted sum equals \(24Z_p^{\rm fix}\), also in the presence of repeated classes or raw roots. All power prices below transfer unchanged to \(Z_p\).

## A frozen raw-gap mask pays genuinely arbitrary placements and allows outliers

Let \(E\) be **any predetermined** set of ordered root pairs with different scores, and let \(m_h\) be the number of marked pairs \(x-y=h\). For fixed \(h\ne0\), \(f(y+h)-f(y)\) is an exact quadratic in \(y\) with leading coefficient \(3a_3h\ne0\). For a fixed sum of two such quadratic values, complete the two squares; its number of actual ordered representations is \(O_{f,\epsilon}(M^\epsilon)\) by the Gaussian norm divisor bound (the zero square norm has at most one pair). Hence the true Fourier sum of the \(m_h\) marked chords has \(L^4\)-norm at most \(M^{o(1)}\sqrt{m_h}\). This step neither fills the raw intervals nor randomizes their placements.

Use \(A\times A\setminus E\) for the unmarked pairs and let \(R_{\rm out}(p)\) count their pairs with nonzero score difference and genuine \(p\mid x-y\). The ordinary binary cubic division bound puts at most \(M^{o(1)}\) chord occurrences at any one nonzero score difference. Young's inequality therefore bounds the fourth moment of the omitted part by \(M^{o(1)}R_{\rm out}(p)^3\). Exact zero contributes at most \(3n\) true pairs. Minkowski proves the fixed-modulus bound
\[
 (Z_p^{\rm fix})^{1/4}
 \ll M^{o(1)}\left(n+
        \sum_{\substack{h\ne0\\p\mid h}}\sqrt{m_h}
        +R_{\rm out}(p)^{3/4}\right).
\]
The omitted coefficients need not be symmetric; here their \(L^4\)-norm is the usual absolute norm. \(Z_p^{\rm fix}\) itself comes from the original real positive sum of residue squares.

If the mask has at most \(D\) distinct nonzero raw gap labels and excludes at most \(R_0\) nonzero-score chord occurrences, divisor averaging over actual \(p\asymp P\) gives for typical \(p\)
\[
 \sum_{p\mid h}\sqrt{m_h}\ll M^{o(1)}n\sqrt D/P,\qquad
 R_{\rm out}(p)\ll M^{o(1)}R_0/P.
\]
Indeed each fixed nonzero raw gap occurs in only subpower-many primes and \(\sum_h\sqrt{m_h}\le n\sqrt D\). The small exceptional proportion and the prime-bank logarithm are absorbed by the subpower factor. Consequently,
\[
 p^2 Z_p\ll M^{o(1)}
       \left(n^4P^2 + n^4D^2/P^2 + R_0^3/P\right).
\]
In the polynomial-height regime, for \(T=n^{5+\delta}\), \(0<\delta\le1\) fixed, choose \(P=n^{(1+\delta)/2-\epsilon_0}\) with sufficiently small fixed slack. If \(D\le n^{1+\eta}\) with \(\eta<\delta\), and \(R_0\le n^{2-\kappa}\) with \(\kappa>(1-3\delta)/6\), then \(p^2Z_p=o(T)\) by a fixed power on typical actual primes. This covers the whole input of low raw difference complexity and the stronger case where the low-gap core omits a power-small stock. For example keep all chords internal to a low-gap core and allow \(O(n^{1-\kappa})\) completely arbitrary misplaced raw roots. The raw difference set of the original union can then have order \(n^{2-\kappa}\). This is a conditional input class, not a claim that heredity or the cubic equation automatically gives its mask.

## A genuine diagnostic: high gap diversity escapes the mask

For a base prime \(N\), the actual integers
\[
 A_N=\{2N x+(x^2\bmod N): 0\le x<N\}
 \subset [0,2N^2]
\]
have pairwise different nonzero **ordered** raw differences. Equality of two differences forces equality of the differences of their first digits, since the difference of remainders is strictly between \(-2N\) and \(2N\). Modulo \(N\), the factorization of the square difference then also forces equality of the two underlying digit sums. For \(N\) odd this identifies the ordered pair. For every prime \(p=o(N)\), residue Cauchy gives at least \(N^2/p-N\) nonzero raw-matched chords; for the pure cube they are all nonzero-score chords and their square-root raw-gap sum is exactly this chord **count**, rather than a smaller norm. This is a genuine polynomial-height obstruction to an all-input low-gap-diagnostic shortcut. It does not show high cubic excess or refute an all-input modular self bound.

There are also true **proper** non-diagonal words using four distinct classes. For pure cubes, take common center \(10^5\) and plus offsets \(\pm50,\pm100\), minus offsets \(\pm76,\pm82\). Their two squared-radius sums agree. Pair offsets \(50,-50,100,-100\) with \(-76,76,-82,82\) modulo \(7\). The original cubic equality, eight distinct roots, all-four-distinct raw classes, and no vanishing proper signed subword hold in the actual integer test. Thus deleting repeated roots or vanishing partial sums does not itself make polynomial self a true diagonal.

## A conditioned fixed-rank quotient receiver without balanced raw classes

This is a new receiver for the score support of the very same matched chords. Fix the primary prime \(p\), let \(m_r=|A_r|\) and \(Q=\sum_r m_r^2\), and mark \(R\) actual nonzero-score \(p\)-matched chords whose normalized scores \((f(x)-f(y))/p\) lie in a given rank-\(d\) integer GAP of coefficient volume \(V=\prod_i H_i\). The graph mask and the GAP may depend on \(p\); freeze both before the auxiliary bank. Properness of this GAP is unnecessary. Then
\[
 R\ll_{f,d} M^{o(1)}\sqrt Q
           \left(\sqrt n+n^{1/(2(d+1))} V^{d/(2(d+1))}\right).
\]
In particular, when \(p<n^{1-\epsilon}\) is typical, \(Q\asymp_{M^{o(1)}}n^2/p\); for \(V\le Q M^{o(1)}\) the RHS saves a fixed power from \(Q\) at any fixed rank \(d\). No bound on the maximum residue multiplicity is invoked.

**Proof.** Choose one coordinate representation for every marked endpoint \(y\) at its actual anchor \(x\). Take auxiliary primes \(\ell\asymp J\), excluding \(p\) and the finitely many primes where \(f\) loses all nonconstant coefficients. At a fixed anchor bin by all chosen coordinates modulo \(\ell\), and subpartition by the actual \(y\bmod\ell\). Each coordinate bin has at most three raw subbins because it supplies a single cubic score residue modulo \(\ell\). Put \(F=\prod_i \min(H_i,2J)\). If the raw residue of \(x\) is \(r\), weight every ordered pair of endpoints in the same bin by \(1/m_r\).

Let \(R_r\) be the number of marked outgoing incidences from anchors in class \(r\). Cauchy at the anchor gives \(\sum_{x\in A_r}\deg(x)^2/m_r\ge R_r^2/m_r^2\). Remove equal-score endpoint pairs at a cost \(O(\sum_r R_r/m_r)=O(n)\), since a cubic has degree three and \(R_r\le m_r^2\). Thus the genuine weighted nonzero quotient count per auxiliary prime is at least
\[
 \frac1{3F}\sum_r R_r^2/m_r^2 - O(n)
   \ \ge\ R^2/(3FQ)-O(n).
\]
For each surviving triple \((x,y,z)\), both \(p\) and \(\ell\) divide \(y-z\), and \((f(y)-f(z))/(p\ell)\ne0\) lies in the **common** divided coordinate box of size at most \(D_0=\prod_i(1+2\lfloor (H_i-1)/J\rfloor)\), with \(F D_0\ll_d V\). For any fixed nonzero quotient, [physical quotient division](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) bounds the number of triples \((p\ell,y,z)\) across **all auxiliary primes** by \(M^{o(1)}\). This lemma works for the composite multiplier \(p\ell\): writing \(y-z=p\ell j\), pass to the divisor \(j\) and the positive definite Eisenstein norm. For each such pair of endpoints and auxiliary prime the total of all anchor weights is at most one, because those anchors belong to the single actual primary residue class of the endpoints. This is why even a large raw class must not be counted as a multiplicity loss.

When \(F\ll R^2/(nQ)\), summing the retained lower over the actual prime bank and comparing the upper gives \(R^2J\ll_d M^{o(1)} QV\). Choose \(J\asymp_d(R^2/(nQ))^{1/d}\) with a small constant if that is large; otherwise \(R\ll_d\sqrt{nQ}\). This proves the displayed form. The same proof has a side-profile form with any usable \(J\) satisfying the explicit \(F\) condition. On an injective cubic tail it can take a single true endpoint per score, but that simplification is not needed.

A near-maximal fourth moment of the matched score dictionary only gives a small-doubling subset by BSG, not an actual fixed-rank GAP of comparable coefficient volume. The existing [growth-only dilation obstruction](https://github.com/Su-long-ai/math/blob/9e3fae9011874834a886f737e519edec2ef6d36f/notes/support-native-rank-free-masked-dilation-obstruction.md) separates these hypotheses. In particular an auxiliary-prime divisor bound on the *union of unrelated divided supports* is not the common box used here.

## What residue heredity alone pays

On a ratio-extremal stock with \(T(B)\le T (|B|/n)^\beta\), randomly selecting actual raw residue classes of density \(\lambda\) retains a word using exactly \(j\) classes with probability \(\lambda^j\). At nearly balanced class sizes this comparison alone gives at best the scale \(p^{j-\beta}T\) by selecting a bounded number of classes. Thus \(j\le3\) with \(\beta>5\) pays after multiplying by \(p^2\), while \(j=4\) does not. At the same benchmark a uniform weighted four-uniform class hypergraph attains that scale as a hereditary comparison, but is not a construction of a cubic score stock. The actual arithmetic diagnostics and receivers above are needed to go beyond the class-count argument; they do not account for the remaining all-four-distinct, high-gap, high-rank possibility.

The [Hughes–Wooley original planar restriction proof](https://arxiv.org/abs/1911.12262) treats a true additional moment reading, not four independent congruence labels with unrestricted original cubic conservation. It does not supply that missing upper. The independent script checks exact matching multiplicities, the quadratic foliation and low-gap mask with signed and nonpure scores, the geometric high-gap example, a true proper all-four-distinct modular self word, and the weighted quotient inequality with deliberately unbalanced actual classes.
