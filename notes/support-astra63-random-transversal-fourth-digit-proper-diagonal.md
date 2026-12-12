# Independent genuine one-digit lifts have a four-digit modular diagonal scale at critical height

**Proved (random-model contrast).** Let \(p\equiv2\bmod3\) be prime, \(q=p^4\), and independently for every nonzero raw residue \(r\bmod p\) choose one uniform actual root from \([1,p^2]\cap(r+p\mathbb Z)\). Let \(A\) be that true physical transversal. Then with probability tending to one
\[
 D_8^{\rm proper}(p^4)=(1+o(1))p^4,\qquad
 T_8^{\rm proper}(A)\ll_\epsilon p^{2+\epsilon}.
\]
Here proper means eight mutually distinct **raw** roots. In this chosen \(A\) it is equivalent to all the raw classes being distinct, but in the full ambient box those are different properties, and the proof removes the latter, larger problem before sampling. This is a model contrast to the [curated modular fifth-scale proper endpoint](support-astra63-fourth-digit-fifth-scale-physical-aliases.md) and the [strict critical-height super-fifth composite aliases](support-astra63-critical-composite-modular-alias-depth-700-over-191.md). It is not an upper bound for arbitrary digit graphs.

## 1. Ambient mean values and truly disjoint raw classes

Let \(X=[1,p^2]\cap\mathbb Z\cap\mathbb Z_p^\times\), \(N_0=|X|=p(p-1)\), and \(S(\theta)=\sum_{x\in X}e(\theta x^3)\) on the dual cyclic group of order \(q\), with normalized Haar averaging. Orthogonality gives \(\mathbb E_\theta |S|^2=N_0\), since cubing on the unit group modulo \(q\) is a bijection and the physical range is shorter than \(q\).

If the angle has primitive conductor \(p^j\) with \(2\le j\le4\), the classical cubic Weyl inequality with \(P=p^2\) and denominator \(p^j\) gives \(\left|\sum_{1\le x\le p^2}e(\theta x^3)\right|\ll p^{3/2+o(1)}\); deleting the \(p\) multiples of \(p\) costs at most \(p\). At conductor \(p\), inert cubing gives \(S=-p\) exactly. Consequently
\[
   \mathbb E_\theta |S|^8=N_0^8/p^4+O(p^{11+o(1)})
\]
from the zero angle and the nonzero bound \(\sup_{\theta\ne0}|S|^6\,\mathbb E|S|^2\). More generally for \(2\le k\le8\),
\[
   \mu_k:=\mathbb E_\theta |S|^k
       \ll p^{2k-4}+p^{(3/2)(k-2)+2+o(1)} ,
\]
with the conductor-\(p\) contribution bounded by the second term. Standard Weyl applies with a rational exactly of the stated conductor, not merely a distant approximating fraction.

For a prescribed pair of original slots having the same raw residue modulo \(p\), the exact modular Fourier expansion has an additional pair kernel \(\sum_r S_r(\theta)\overline{S_r(\theta)}\) or \(\sum_r S_r(\theta)^2\), where \(S_r\) is the sum on the actual raw residue fibre. Its absolute value is at most \(K(\theta)=\sum_r |S_r(\theta)|^2\). The other six factors cost \(|S|^6\). Orthogonality yields \(\mathbb E K=N_0\), and \(K(0)=(p-1)p^2\). The zero-angle contribution to this pair count is \(O(p^{11})\), and the nonzero contribution is \(O(p^{11+o(1)})\) by the same uniform bound. Remove the 28 possible pairs. Thus the full ambient count \(B\) of ordered eighth-moment congruences with eight different raw residues is \(p^{12}(1+o(1))\).

## 2. Selection expectation, variance, and genuine equality

Each of those \(B\) ambient octets is retained with probability \(p^{-8}\), giving expectation \((1+o(1))p^4\). To bound variance, any two indicator events on disjoint raw residue sets are independent. If their raw residues meet but assigned actual roots disagree in some common residue, joint inclusion is impossible and their covariance is nonpositive. The positive overlap cases with \(j\ge1\) shared residues share exactly the same \(j\) actual roots in those places. Given the first octet and a choice of common slots, the second one has at most \(R_{8-j}\) completions. For \(k\ge2\) such a prescribed \(k\)-slot signed score has at most \(\mu_k\) completions by character orthogonality and the absolute value bound; for \(k=0,1\) there are at most one. Joint selection probability is \(p^{-16+j}\). For \(k=8-j\) in \(2,\ldots,7\), the bound \(\mu_k\) therefore costs \(O(p^{7+o(1)})\) in total variance (the largest power comes from \(j=1\)); the remaining \(j=7,8\) are smaller. Chebyshev already gives \(o(p^4)\) error with probability tending to one.

Finally, by the ordinary Hua cubic eighth moment the full \([1,p^2]\) box contains \(O(p^{10+o(1)})\) actual integer octets, before selecting the roots. Each true proper octet with distinct raw residues is again included with probability \(p^{-8}\), and all others are impossible in the chosen transversal. The expectation is \(O(p^{2+o(1)})\), and Markov proves the asserted high-probability upper. In particular the random section separates proper aliases from exact equalities at \(p^4\) **on the four-power scale only**; it neither supplies fifth-scale exact separation in the strict critical box nor controls adversarial sections.
