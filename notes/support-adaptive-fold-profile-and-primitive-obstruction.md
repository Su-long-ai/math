# Aggregate raw folding profile for adaptive native primes

This is a sufficient simultaneous one- and two-coordinate estimate for the [actual adaptive native folded-marginal test](https://github.com/Su-long-ai/math/blob/d8c428ea778c44a2af86e930588fc105758ab6b8/notes/original-adaptive-old-prime-two-by-two-native-signs.md). It allows a few very large residue classes. There is no assumption that a typical auxiliary prime is the actual old prime, and the estimate does not turn a conditional signed upper into a positive lower. The unrestricted scalar theorem remains OPEN.

Use the one-sign injective cubic chart with root set \(A\), \(|A|=n\), polynomial height, and \(L=M^{o(1)}\). At exact signed four-term cubic subtotal \(t\), let \(\mathcal A_t\) be the complete literal four-root roster, \(A_t=|\mathcal A_t|\), \(T=\sum_t A_t^2\). A bounded actual vertex deletion or nonnegative subweight can only decrease all positive numerator estimates below; this does not change which denominator is allowed when reporting an absolute rather than relative error. Write \(E_j=\int_0^1|\sum_{x\in A}e(\alpha f(x))|^j\,d\alpha\). Use \(E_4\ll Ln^2\), \(E_6\ll L n\sqrt T\), and \(T=E_8\).

Let \(p(t)\) be the actual old prime on each selected integer level. It may satisfy \(p(t)\mid t\); that divisibility is **not needed** for the following sufficient bound. Form a per-true-root profile using only primes actually allowed in the comparison:
\[
 c(x)=\max_{p\ {\rm allowed}}\#\{y\in A:y\equiv x\pmod p\},\qquad
 H=\sum_{x\in A}c(x).
\]
The maximum sits inside the sum; do not substitute \(n\max_x c(x)\) unnecessarily. Let \(\nu_{J,t}(\mathbf x)\) be the actual unnormalized marginal on specified raw positions \(J\) before modular folding, and \(m_{J,t}\) the folded probability from the true initial roster. Empty levels need no normalization.

For any prescribed residue cell \(\mathbf a\bmod p(t)\), its literal raw fibre contains at most \(\prod_{i\in J}c(x_i)\) integer tuples for any one tuple \(\mathbf x\) in it. Cauchy in that very cell gives
\[
  A_t^2\sum_{\mathbf a}m_{J,t}(\mathbf a)^2
      \le \sum_{\mathbf x}\nu_{J,t}(\mathbf x)^2
                  \prod_{i\in J}c(x_i).
 \tag{1}
\]
This is deterministic for the true adaptive choice at \(t\); it does not average over independent candidate primes. For a fixed raw tuple \(\mathbf x\), summing its squared exact marginal over \(t\) just cancels its same **integer** slots on both shores. The remaining signed cubic sums give precisely \(E_{8-2|J|}\) on the complete roster for any sign pattern, and at most this on a predetermined subset. Thus if all selected primes are \(\le P\),
\[
 \sum_t A_t^2 p(t)^{1/2}\|m_{i,t}\|_2^2
       \ll P^{1/2}H E_6,\qquad
 \sum_t A_t^2 p(t)\|m_{ij,t}\|_2^2
       \ll P H^2 E_4 .                       \tag{2}
\]
Folded score residues can likewise be treated with the corresponding actual score-fibre profile; the claimed native test needs the raw marginals, and a degree-three preimage bound controls score overlap in its moment calculation. Formula (1) does not require primewise raw or score injectivity.

In particular with \(P\le n^{1+\mu}\) and \(T\ge n^{5+\delta}\), both quantities divided by \(T\) are power-small if
\[
                    H\le n^{1+\delta/2-\mu/2-\eta}
\]
for fixed \(\eta>0\) (absorb the divisor subpower). The usual true shore trimming by marginal collision then supplies the previous native folded rectangle upper. For example, if almost all raw roots have short fibres at all selected primes and just one prime has an exceptional fibre of size \(C\), then \(H\ll n+C^2\) under these precise assumptions, tolerating that one fibre almost of size \(n^{1/2+(\delta-\mu)/4}\). A uniform maximum-fibre bound would allow only \(n^{(\delta-\mu)/2-o(1)}\). This is a genuine aggregate improvement, but not a proof that original excess supplies the profile.

For the two-coordinate statistic alone there is a separate [genuine \(p\mid t\) incidence estimate in terms of \(D_p\)](https://github.com/Su-long-ai/math/blob/bbd7c01d717e3655ef64be2de689c9a41ad285fc/notes/support-native-adaptive-two-column-moment.md#6-the-native-pmid-t-relation-pays-genuine-two-slot-modular-collisions), potentially stronger on another distribution of heavy primes. That proof pays two physical residue-folds by the actual old partial residue equation and an exact binary complement. It does not extend to the one-coordinate statistic at its square-root threshold.

### A primitive ambient set with maximally bad actual old folding

One cannot deduce power-small collisions merely from the nonzero old divisibility condition and a primitive ambient raw difference lattice. Take \(f(x)=x^3\), any increasing sequence of \(m\)'s with a prime \(p\asymp m\), and
\[
        A_0=p[1,m],\qquad A=A_0\cup\{1\}.
\]
Then \(n=m+1,\ M\asymp n^2\), and \(\gcd(A-A)=1\) because differences include \(p\) and \(p-1\). On the 2-plus/2-minus exact quartet orientation all scalar \(A_0\) subtotals are multiples of \(p^3\). Choose the actual old label \(p(t)=p\) on all selected nonzero \(p^3\)-levels. This is a legitimate divisor of the **exact** level, not of a shifted one.

The \(A_0\) four-sum support has size \(O(m^3)\) after dividing the actual scores by \(p^3\); consequently \(T(A_0)\gg m^5\). Also \(\|F_A-F_{A_0}\|_8=1\) gives \(T(A)=(1+o(1))T(A_0)\) by the triangle inequality. The exact \(t=0\) contribution is at most \(Lm^4\); the repeated-root sector is at most \(Lm^2\sqrt{T(A)}=o(T(A))\). Any private physical octet containing the extra root \(1\) would have nonzero total modulo \(p^3\), so no such octet solves the original scalar equality. Thus almost all scalar mass consists of distinct genuine octets at the selected nonzero old levels, and each folded raw coordinate from their dominant \(A_0\) roster is exactly residue zero. For both \(j=1,2\), the normalized weighted collision is at least \((1-o(1))p^{j/2}\), by keeping just the actual \(A_0\) row pairs in the positive numerator and retaining \(T(A)\) as denominator.

This is not a counterexample to the conjectural fifth-scale bound and does not realize the hypothetical fixed-power excess. It does show why ambient gcd normalization, physical distinctness, and excluding \(t=0\) cannot supply the required de-folding condition without a further argument that genuinely uses excess or the old arithmetic source. If a native sign construction removes the zero residue, it removes the decisive old stock of this example, not a negligible edge mask.

The [finite exact regression](https://github.com/Su-long-ai/math/blob/405e6afe4231d24c359be4f12dd678338badf43b/experiments/support-adaptive-fold-profile.js) checks (1) on actual quartets with \(p(t)\) selected from primes dividing the literal \(t\), then verifies a primitive ambient case \(A=31[1,18]\cup\{1\}\) on 187,776 distinct ordered original octets at nonzero native levels. Both raw folded marginal collision counters retain every one of those octets. This is not a finite extrapolation to the main exponent.


The obstruction need not use a constant old name. For example choose \(K\) primes \(p_i\asymp n\) with \(p_i>2m\), put \(n=Km+1\) and \(A=\{1\}\cup\bigcup_{i=1}^K p_i[1,m]\), where \(K\) can grow as a small fixed power of \(n\). The prime blocks are disjoint and the ambient difference gcd is still one. On the nonzero levels from block \(i\) choose \(p(t)=p_i\). These level families are disjoint: \(|t/p_i^3|\le2m^3<p_j^3\) for \(j\ne i\), so a nonzero such \(t\) cannot be divisible by \(p_j^3\) as well. Each block gives \((1-o(1))T([1,m])\) actual private nonzero scalar octets contributing exact fold one after this assigned raw reduction. Meanwhile Minkowski bounds the full \(T(A)\) by \(O(K^8 T([1,m]))\), because all blocks have identical ordinary unweighted cubic moment under dilation. The two normalized folded statistics are therefore bounded below by a constant times \(n^{j/2}K^{-7}(1-o(1))\). For \(K=n^\xi\), \(0<\xi<1/14\), both still diverge with polynomially many different **actual** old names. This does not claim a fixed-power scalar excess on the construction, or that it survives a unit-mask removal keeping most of the old mass; it rules out removing the adaptive folding problem merely by requiring many different labels or by making the ambient raw difference lattice primitive.
