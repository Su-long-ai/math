# The naked quadratic resultant is a Paley operator after deleting the two internal diagonals

**Proved with no common-score hypothesis.** For an odd prime \(p\), form the real matrix \(B_{(x,u),(a,b)}=\chi_p((x-a)(x-b)(u-a)(u-b))\) on unordered distinct binary root pairs in \(\mathbf F_p\), with \(\chi_p(0)=0\). Its operator norm is at most \(p\); on the fully ordered-pair space the bound is \(2p\) by duplication. This is the uncorrected multiplicative sign on both varying score planes, not a conditional one-target-score or a large-\(N>p^{3/2}\) estimate. A pair internal repeat on either shore really has to be excluded: the proof identifies and removes the large row/column modes it would introduce.

Use the [bare additive spectral normal form](support-true-raw-resultant-additive-spectral-normal-form.md). In centre/gap variables \(s=(x+u)/2,v=((x-u)/2)^2\), and analogously \(t,w\), the polynomial is \(R=d^4-2d^2(v+w)+(v-w)^2,\ d=s-t\). It suffices to bound the matrix on **all** \(v,w\in\mathbf F_p^\times\); restricting to the physically occurring nonzero squares is a contraction. Shared roots *across* shores have zero sign and need no separate repair. Put \(G=\sum_x\psi(x^2)\); use \(\chi(R)=G^{-1}\sum_{\zeta\ne0}\chi(\zeta)\psi(\zeta R)\). The internal Gaussian \(G_\zeta=\chi(\zeta)G\) cancels the prefactor exactly. In a center frequency \(\xi\) and normalized gap frequency \(\eta\to\nu\) the entry before compression is
\[
 M_\xi(\nu,\eta)=
 \sum_{\substack{\zeta\ne0,d\\\eta-\nu=4\zeta d^2}}
  \psi\!\left(-{\eta\nu\over4\zeta}+\xi d\right).
\]
When \(\eta,\nu,\eta-\nu\) are nonzero, eliminate \(\zeta\). The remaining sum over \(d\ne0\) is a complete quadratic sum with its zero term subtracted:
\[
 G\chi(\eta)\chi(\nu)\chi(\nu-\eta)
   \psi\!\left({\xi^2\over4}(1/\nu-1/\eta)\right)-1 .
\]
The first term extends by zero to row/column zero or the diagonal. This extended matrix \(P_\xi\) has norm at most \(p\): up to the scalar \(G\), it is the compression of the Paley convolution \(\chi(\nu-\eta)\) with unit row/column gauges. That convolution has norm \(\sqrt p\), by the quadratic Gauss sum at nonzero frequencies and zero at the trivial one.

The boundary terms matter. At \(\eta=\nu\ne0\), \(d=0\) and summing over \(\zeta\ne0\) gives \(-1\). At exactly one zero frequency the entry is \(\sum_{d\ne0}\psi(\xi d)\); at \(\eta=\nu=0\) it is \(p-1\). With \({\bf1}\) the all-ones vector and \(e_0\) the origin in gap-frequency space, these identities say exactly
\[
 M_\xi=P_\xi-{\bf1}{\bf1}^*+
 \begin{cases}
 p e_0e_0^*,&\xi\ne0,\\
 p(e_0{\bf1}^*+{\bf1}e_0^*-e_0e_0^*),&\xi=0 .
 \end{cases}
\]
Passing to \(v,w\ne0\) physically is orthogonal projection to the orthogonal complement of \({\bf1}\) in gap-Fourier space. All terms involving \({\bf1}\) therefore vanish **exactly**, not merely on average. The two surviving blocks \(P_\xi\) and \(\pm p e_0e_0^*\) have orthogonal supports on both sides, so their sum has norm at most \(p\), and the final projection cannot enlarge it. This proves the stated bound, including the exceptional central frequency.

In the old \(p,t\) corpus with true raw \(p\)-injection, distinct roots, and a nonzero complementary exact-score divisor bound, folding the actual weights as in the additive note gives
\[
 \|\big(\sqrt{b_i b_j}\,\chi_p(R_{ij})\big)\|_{\rm op}
 \le p\sqrt{B_S B_T},\qquad
 \|\,\cdot\,\|_{S_4}^4\le p^2 B_S B_T W_S W_T.
\]
The \(B\)'s are the largest *actual unordered pair* weight sums, absorbing any ordered physical copies. Thus the literal signed four-corner product has a power gain on every applicable thick original Cartesian cell. A fixed shared root of a source restricts target to \(O(nD)\) true vertices, so in that thickness even the zero set is power-small and both nonzero signs are balanced under the positive pad. As before this does not imply an upper against an arbitrary entrywise old \(H,Q\) multiplier or a nonprincipal signed lower on the canonically assigned second-prime sparse graph. The full scalar theorem remains open.

[Exact regression](../experiments/check_support_raw_resultant_paley_compression.js) checks all 15,795 normalized gap Fourier entries (including every zero-frequency degeneration for the sampled fields) by exact equality in the cyclotomic quotient and 57,396 actual unordered-pair-of-pairs. The elementary calculation also explains why a Gram estimate on the *untrimmed* space can lose a half power.
