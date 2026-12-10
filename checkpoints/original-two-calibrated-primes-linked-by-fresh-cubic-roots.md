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

## Stronger short interface: one fresh chord, with all eighteen actual roots private

On the cross-prime **mean proof above**, unlike on the unshifted single-prime proof, one may take \(k=1\). Then \(Q(u)\) counts a *single* fresh nonzero chord \(u=f(x)-f(y)\), with \(x,y\) in a separate colour. The fresh colour polynomial is \(|F_1|^2-n_1\ge c|F|^2-Ln\) on the whole circle. The same original-band Jensen lower is \(v^2S_0 V^2/L\); \(V^2\gg n\) pays the colour error. Typical true same-prime \(N_{2,p}\le L(n+n^2/P)\ll V^2\) makes the equal-prime part negligible for **every** fixed \(\delta>0\). The \(\pm\) equal-name cull and balancing error are no larger than the corresponding earlier prices. Thus at each power excess two different old primes can carry genuinely calibrated nonprincipal phases on two proper old octets with
\[
                    t'-t=f(x)-f(y)
\]
for *one additional true chord*. It gives a positive signed sum on **18 mutually distinct roots**, with both prime names visible in the tested exact phase. The half-ticket/mean-vs-original-self qualifications above still apply. It is not a conclusion that a prescribed single-prime shifted coefficient alone exceeds the full original self.

There is a direct arithmetic restriction on the old spectrum itself. For **any** finite set \(U\) of arbitrary integer labels, the matrix on \(U\) with entries \(r(t-t')=\#\{x,y:f(x)-f(y)=t-t'\}\) has diagonal \(O(n)\), and absolute off-diagonal entries at most \(L\) by the genuine cubic binary divisor bound. Taking \(B_U=\sum_{t\in U}\overline{c_t}e(t\theta)\), Jensen on \(\Omega\) and the row-sum upper on \(\int |F|^2 |B_U|^2\) give
\[
           \boxed{\quad \mu\sum_{t\in U}|c_t|^2\le L(n+|U|)/V^2.\quad}  \tag{3}
\]
This does not assume that \(U\) is an interval, is chosen before the band, or has any common arithmetic form. If every original prime is allowed an arbitrary menu of \(J\) predicted exact integer lag names, the union has size \(O(PJ)\), and each nonzero actual lag has only \(L\) native marks. Hence its fraction of the original scalar-scale absolute octet stock is at most \(L(n+PJ)/V^2\). In particular
\[
       |H|\gg V^2/L,\quad h_p\gg V^2/(PL),\quad
       r\ll L\sqrt T/V,\quad s\ll L V^3/\sqrt T .
\]
Here \(h_p\) uses the original comparable prime-shell sizes, not an assertion about atypical primes outside the bank. The number \(V^2/P\) is a fixed power of \(n\) at every fixed \(\beta<\delta\) since \(V^4\gg n^{3+\delta}/L\) and \(\delta\le1+o(1)\). The arbitrary-menu upper can be stronger on sparse prime forecasts than more specialized structured bounds; the latter can win when a stratum permits many names or \(P\) is very large. Recall the unconditional trivial \(\mu\sum_U|c_t|^2\le\mu|U|\) too. The new lower \(|H|\gg V^2/L\) is most informative where \(V^2>\mu^{-1}\), i.e. \(T>V^6\) by a power.

A physical forecast may additionally use one entire old octet and *one* fresh endpoint, not the other old octet. If it predicts a menu of \(J\) values for the other fresh root, any fixed source \((p,t)\) has at most \(L n J\) exits, including the actual opposite-prime mark (nonzero \(t'\) has only \(L\) such divisors). The trivial reverse degree is at most \(Ln^2\). The bound persists for ticket-dependent choices by averaging the normalized positive ticket weights within the source lag, before applying absolute Schur. Its operator price is \(Ln^{3/2}\sqrt{J}\), smaller than \(V^2\) for \(J<n^{\delta-\epsilon}\). Similarly, a menu of \(J\) **opposite prime names** based on a complete source octet but *before* seeing the fresh endpoints has forward degree at most \(LnJ\): for each predicted \(q\), the fresh chord has one prescribed residue mod \(q\), with at most \(Ln\) physical pairs by the typical raw mod-\(q\) energy and Cauchy. Both vetoes take place on the actual mean before the two distinct winners are drawn; the restrictions independent of those sampled numerators lift to the physical sum as before. None is an upper on an unconstrained choice of the missing opposite prime.

[Independent cross-prime Schur and polynomial-gate audit](https://github.com/Su-long-ai/math/blob/9702c47e3c673b78e15e75d6f5e5562de8060a88/notes/support-cross-prime-fresh-bridge-polynomial-veto.md); [both-prime primitive covariance and its exact unresolved upper](https://github.com/Su-long-ai/math/blob/032ce3d821c7c6329a2ee42167ae44a69e7d329d/notes/support-native-distinct-prime-active-covariance.md), [true 20-root two-modulus numerical regression](https://github.com/Su-long-ai/math/actions/runs/48549470511). In the four-fresh-root branch the independently obtained covariance criterion involves a true sum of squared fresh difference multiplicities weighted by the actual cross-prime lag differences. A bound strong enough for all populations of arbitrary high lifts is still missing.

## Verified extensions on the very same original lag/chord graph

* [Three-prime genuinely phased path](https://github.com/Su-long-ai/math/blob/02a3c64212ece0e825e4fe027492abc0f4284d91/notes/support-three-prime-nontelescoping-fresh-path.md) and [any fixed even number of fresh steps](https://github.com/Su-long-ai/math/blob/ec1927f927bd6fbb1830619e61d09d5771a9308d/notes/support-long-rainbow-native-fresh-path.md). The two-step version has three distinct actual primes, three pairwise-private old octets, and two fresh chords, all **28 true raw roots** distinct. Each intermediate nonprincipal phase survives rather than canceling. The interior old ticket has its positive actual conditional weight, normalized by its own signed mean; the two outer tickets retain their signed weights. The fixed-length argument trims the true physical graph to good degree on both sides and chooses one sector at each endpoint so the conditional mean is positive separately on each retained path. With \(2k\) steps there are \(2k+1\) distinct primes and \(20k+8\) distinct actual roots. It uses one certified vector per step, not one vector incorrectly reused at every step.
* [Exclusion of small arcs about prescribed low rationals](https://github.com/Su-long-ai/math/blob/17e270ab09d8e2d11392e7f0cbbbb2e8d2696bc5/notes/support-native-fresh-path-microlocal-arc-veto.md). The congruence on one original prime bounds how many opposite primes can enter a short arc; the independent winning numerator on the other prime pays its *conditional* sampling price. This gives true quantitative separation, stronger than merely observing a nonzero CRT fraction, not a macroscopic equidistribution theorem. [Same immutable GitHub Actions run](https://github.com/Su-long-ai/math/actions/runs/48553227920) exercised 28 roots, 48 roots on five prime names and actual original 18-root arc fixtures.
* The [near-full compactness theorem](https://github.com/Su-long-ai/math/blob/2d0fbe36ecfc66c30ad4937fdd00aa8bf34bfc43/notes/support-native-eighteen-root-horizontal-compactness.md) forces the same 18 scores plus both old lag sides to lie in a bounded number of translates/reflections of a single physical small-doubling set, with a positive conditional-mean population. This is an inverse inference for the actual tested stock, not an assumption that it has low rank. [Real 18-root compactness checks](https://github.com/Su-long-ai/math/actions/runs/48551970123).
* [Actual midpoint and arbitrary non-scalar bilinear forecasts](https://github.com/Su-long-ai/math/blob/dac55116ae1b69c297e4d68e6d22b103224c565b/notes/support-native-true-middle-bilinear-receivers.md). The opposite factor pairs are the true raw gap and the integer cubic score divided by that gap. Arbitrary nonscalar real bilinear rules between these on the two fresh chords, or the stated sparse joint modular transitions at the actual marked middle, have a power-saving upper. This does not prove an arbitrary middle occupies a power-small fraction of the old bank. Likewise the [same-prime double four-root bridge](https://github.com/Su-long-ai/math/blob/831fc37564dac2e76f4a9ed49ba86781ba916691/notes/support-same-native-two-four-root-bridges-and-gram-variation.md) is calibrated against its fresh self, not the full original raw diagonal.
