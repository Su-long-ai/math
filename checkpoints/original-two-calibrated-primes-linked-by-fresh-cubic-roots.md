# From calibrated winners to a distinct-prime, integer, fully physical cubic bridge

**Unrestricted eighth moment OPEN.** This combines the actual two-effective-digit calibration with the new exact [fresh-root bridge](original-same-prime-lag-names-linked-by-fresh-cubic-roots.md). At every fixed power excess, two *different original native primes*, each contributing a genuine nonprincipal one- or two-active-digit character on its exact old lag, support a positive signed connecting sum on **twenty distinct actual roots**. There are two original proper five-signed octets, with lag names \(t,t'\), and four fresh roots giving exactly \(t'-t=d_1+d_2\). These are linked integer data, not two copies of a disconnected positive marginal. A corresponding **twenty-four-root cross-prime** version with four genuine fresh chords holds when \(V^8\gg n^8/P\) by a power (in particular if \(\delta>1/3\) and \(P\) is chosen close enough below \(n^{1+\delta}\)). This last threshold concerns this stronger distinct-prime, phase-tested eight-root bridge, not the preceding same-prime unshifted theorem.

Use the common true signed shell at typical original primes with \(h_p\asymp_L h\), \(\mu s^2h\asymp_L1/P\), true \(r\gg n^{1+\delta}/L\), \(h\le Lm^4/(PTz^2)\), \(z=s/\tau^2\ge1/L\). Use the same common raw partition as in the fresh-root theorem, so the signed old weight \(\lambda_{p,t}\) after its colour-0 restriction has the sign of \(c_t\) and magnitude \(\asymp_L\lambda_0=\tau^4s r^2\). There is no new root alphabet. Pick \(P=n^{1+\beta}\) for some \(0<\beta<\delta\); \(p^2\gg h\) by a fixed power for all these choices.

### Work with the actual *mean* of a certified winning set before discarding equal primes

For each prime and each active residue \(b=t/p^e\bmod p^2\) count how many of its distinct true exact labels land there. Split the actual labels by dyadic size \(g\le g_b<2g\) before any mode is inspected. Since the \(\lambda_{p,t}c_t\) are **positive** and comparable, one retained dyad carries \(\gg h/L\) labels. Fix its \(g\) across a \(P/L\) bank. The number of occupied residues is at most \(Lh/g\), with at most \(2g\) exact labels in each; reversing preserves the dyad. The calibration in this note is for the measured positive marginal \(\lambda_{p,t}c_t\) on the same physical octets. It is not asserted to use the identical maximizing numerators as the separate earlier cyclic trace.

Apply whole-group Parseval on \(\mathbb Z/p^2\) to
\[
  R_p(a)=\sum_t\lambda_{p,t} c_t\, e(a t/p^{e+2}) .
\]
After removing \(a=0\) (as \(p^2\gg h\)), and splitting by sign, magnitude \(v\) relative to \(R_p(0)\), and exact character order, there are \(P/L\) primes with a common sign and depth, and winning sets \(E_p\) of density \(\gamma_p\gg g/(L h v^2)\), \(|R_p(a)|\ge vR_p(0)\). Here \(v\gg \sqrt{g/h}/L\) and \(v\le1\). Reality follows from symmetry. With independently sampled \(a_p\) uniform in the actual winning sets, write
\[
 B_p^a(\theta)=\sum_t \lambda_{p,t} e(a t/p^{e+2})e(t\theta),\quad
 \bar B_p={\mathbb E}_{a\in E_p}B_p^a,\quad
 S_0=\sum_{p,t}\lambda_{p,t}^2,\quad \bar B=\sum_p\bar B_p .
\]
Denote \(\phi_p(b)=|E_p|^{-1}\sum_{a\in E_p}e(ab/p^2)\). Parseval gives \(\sum_b|\phi_p(b)|^2=\gamma_p^{-1}\). On the same raw occupancy dyad,
\[
 \sum_p\|\bar B_p\|_2^2
    \le L\lambda_0^2 \sum_p g/\gamma_p\le L v^2 S_0,\qquad
 \|\bar B\|_2^2\le L v^2 S_0.                                         \tag{1}
\]
For the second bound, a physical nonzero exact lag has only \(L\) bank prime names. By contrast, the *raw* \(\sum_p\|B_p^a\|_2^2\) is \(S_0\), not \(v^2S_0\). It is the conditional means in (1) that allow the following arithmetic cross-prime calculation; interchanging these two normalizations loses the small-excess result.

The common sign of the certified winners gives
\[
  \mu|\mu^{-1}\!\int_\Omega\bar B|^2
    \gg \mu(v\lambda_0s hP)^2/L\gg v^2 S_0/L .
\]
For \(k=2,4\) let \(Q(u)\) count the signed integer bridge difference from \(k\) new colours, one difference of two *distinct* roots from each colour. By the genuine colour-field comparison in the linked note,
\[
    \sum_{p,q,t,t'}\lambda_{p,t}\lambda_{q,t'}
       \phi_p(t/p^e)\overline{\phi_q(t'/q^e)}
          Q(t'-t)
       \ \gg\ v^2 S_0 V^{2k}/L .                                     \tag{2}
\]
Indeed the integral is at least \(c_k\int |F|^{2k}|\bar B|^2-L n^k\|\bar B\|_2^2\); use original-band Jensen and (1). The common valuation may be fixed by the original shell pigeonholing; powers in the two phases refer to each native prime separately.

### Price the same prime, then lift back to unaveraged original modes

Every \(\bar B_p\) has frequencies divisible by \(p\), so its squared modulus is periodic under shifts by \(1/p\). Put \(N_{2k,p}=\#\{(\mathbf x,\mathbf y)\in A^{2k}:\sum f(x_i)-\sum f(y_i)\equiv0\bmod p\}\). For typical bank primes \(N_{2k,p}\le L(T_{2k}+n^{2k}/P)\) by the exact-zero term and ordinary divisor counting on the nonzero polynomial-height differences. The atypical primes can be removed before all selections. The Fourier coefficients of the fresh bridge kernel are nonnegative actual counts bounded coefficientwise by those of the full \(2k\)-root measure. Thus the absolute value of its orbit average is at most \(N_{2k,p}\), even though the kernel itself need not be pointwise positive. The same-prime part of (2) consequently costs at most
\[
             L v^2S_0 (T_{2k}+n^{2k}/P).
\]
For \(k=2\) this is power-small relative to (2) at every fixed excess: \(V^4\gg n^{3+\delta}/L,\ n^4/P=n^{3-\beta}\), \(T_4\le Ln^2\). For \(k=4\), \(T_8\asymp_L\mu V^8\ll V^8\) by a power and the additional \(n^8/P\ll V^8\) is exactly the explicit condition stated above. An original support needing no extra bound on \(V\) suffices if \(2\delta+\beta>1\). Also remove \(t=t'\) and \(t=-t'\): each name occurs at only \(L\) primes, \(Q(\pm2t),Q(0)\le T_{2k}\), so by (1) these two absolute prices are at most \(L v^2S_0 T_{2k}\).

**Now** on the remaining distinct-prime terms, independence of the two winning mode samples gives exactly the product of means in (2). Hence some *single genuine vector* of nonzero native numerators across the bank gives a positive real signed cross-prime sum with the same lower. No independent replacement is made for two appearances of the same prime; those were already removed on the mean calculation. After dividing an imprimitive numerator by \(p\) when necessary, these are strong actual characters of order \(p\) or \(p^2\) at the effective local quotient. Nonzero \(t/p^e\) and \(t'/q^e\) are units, so for \(p\ne q\) their exact combined phase has both primes in its denominator and cannot be a gauge-zero rational.

As before, fix each two marked lag names and balance the actual compatible colour-0 original octet pairs to one half of their unrestricted absolute weight, using a fixed lexical prefix. This rule ignores the chosen probes, fifth signs and fresh completions. The two old packets become completely disjoint. Because a lag has at most \(L\) bank prime names, \(\sum_u Q(u)\le n^{2k}\), and the per-pair error is at most one old ticket product, total rounding error is at most \(L S_0 n^{2k}/r^4\). It is \(o(v^2S_0 V^{2k}/L)\) for \(k\le4\): \(v^{-2}\le Lh\le Lm^4/(PT)\), \(V^4\gg n^{3+\delta}/L\), and \(r\gg n^{1+\delta}/L\). This yields the claimed physical positive signed population.

The unaveraged *fresh self for every pair of mode occurrences* is not bounded by replacing \(S_0\) by \(v^2S_0\). What is proved is a positive correctly normalized signed sum with distinct primes, distinct old names up to sign, and private old/fresh roots on the original integer equality. There is no claim of a specified nonzero angular distance, or that every numerator choice has the property, or that the unrestricted eighth moment has been bounded by \(n^5\).