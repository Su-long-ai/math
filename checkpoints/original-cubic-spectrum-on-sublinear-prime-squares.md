# An unconditional square-modulus upper on the actual cubic spectrum, and a forced shallow lag on sublinear primes

**Main unrestricted scalar eighth moment OPEN.** This is an upper bound, not another positive trace construction. It holds for every fixed nonconstant integral polynomial \(f\), in particular for the original cubic whether pure or nonpure. Unlike the earlier superlinear calibrations it uses a deliberately **sublinear** auxiliary prime bank; results on these primes are not statements about the older superlinear prime itself.

Let \(A\subset[1,M]\), \(n=|A|\), \(M\le n^{C_0}\), \(L=n^{o(1)}\), \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), and let \(\Omega\subset\{|F|\ge V\}\) have measure \(\mu>0\). As throughout, \(c_t=\mu^{-1}\int_\Omega e(t\theta)\,d\theta\). Fix a polynomial-scale prime bank \(p\in[P,2P]\) with \(n^{c}\le P\le n\). The assertions hold for arbitrary subbanks of cardinality \(P/L\) after removing an \(o(1)\) fraction of the full bank (or by trimming relative to the proposed bank). A fixed number of small ramified primes is immaterial. Put \(K=1+M/P^2\).

### A genuine upper over many primes, with all integer lags included

On a bank of typical primes,
\[
  \boxed{\quad
    \mu\sum_{p}\sum_{p^2\mid t}|c_t|^2
       \ \le\ \frac{L}{V^2}
            \big(nP + n^{3/2}K + n^2/P\big).\quad}                    \tag{1}
\]
The \(t\)-sum even includes zero, all higher valuations and lags beyond the polynomial physical range. At \(M\le n^{2+o(1)}\), take \(P=n^{5/6}\); the right side is \(L n^{11/6}/V^2\). Thus a true band with \(V>n^{11/12}\) by a fixed power has a **power-small total fraction of its circle Fourier energy on all these prime squares**, simultaneously, for the original \(\Omega\). More generally one can balance the two leading terms with \(P=(M\sqrt n)^{1/3}\) when in range; the explicit formula (1) avoids assuming a particular raw shell height.

**The short raw-difference graph.** For each bank prime join distinct actual raw integers \(x,y\in A\) when \(p^2\mid x-y\). Each nonzero raw difference has only \(O_{C_0,c}(1)\) bank marks. In the resulting simple graph the number of common neighbours of any two distinct vertices \(x,z\) is at most \(L K^2\). Indeed write \(x-y=k p^2,\ z-y=l q^2\), \(0<|k|,|l|\le K\), with real \(p,q\) (even the same prime is allowed). Fix \(k,l\); the nonzero equation
\[
                        k p^2-l q^2=x-z
\]
has at most \(L\) polynomial-height integer solutions \(p,q\). To see the uniformity even in the changing \(k,l\), write \(kl=d h^2\) with squarefree signed \(d\) and multiply by \(k\), reducing to \(X^2-dY^2=k(x-z)\ne0\). When \(d=1\) factor the difference of squares. Otherwise each \(\alpha=X+Y\sqrt d\) is integral in the quadratic field and \((\alpha)\) divides the fixed rational ideal \((k(x-z))\). There are at most a fixed power of its integer divisor count possible ideals (at most two prime ideals above each rational prime, with ramification degree at most two). Within a principal ideal two generators differ by a unit; in imaginary quadratic fields there are at most six, and in real quadratic fields the generator of the free unit group has archimedean expansion factor at least the golden ratio. Both conjugates here have polynomial height, and norm is a nonzero integer, so only \(O(\log n)\) powers can occur. This gives \(L\) uniformly, including square and nonsquare \(kl\) and either sign of \(k,l\). Summing over the \(O(K^2)\) integer coefficient choices proves the codegree bound.

Double-counting paths of length two and Cauchy now give at most \(L(n+K n^{3/2})\) marked nonloop edges. Equivalently, if \(a_{p,r}=\#\{x\in A:x\equiv r\bmod p^2\}\), then
\[
                \sum_p\sum_{r\bmod p^2}a_{p,r}^2
                 \le L(nP+K n^{3/2}).                                 \tag{2}
\]
This is a physical-integer estimate. It does not assume that any subset is random or well distributed modulo \(p^2\).

**Transfer from raw roots to actual polynomial scores.** Temporarily delete at each prime the roots with \(p\mid f'(x)\). For every residue \(b\bmod p^2\), its remaining score fibre \(f(x)\equiv b\bmod p^2\) involves at most \(\deg f\) raw residue classes mod \(p^2\), by the elementary simple-root lift from mod \(p\). Square the size of each such fibre by Cauchy and sum over score residues: it costs at most \((\deg f)\sum_r a_{p,r}^2\), including all cross-branch off-diagonal pairs. This argument does **not** assume the cubic is a permutation. Write \(b_p\) for the number of deleted roots. Each noncritical-over-the-integers \(x\) belongs to only \(O(1)\) such primes by polynomial height. The \(O_f(1)\) exact roots of \(f'\) add only \(O(P)\) incidences across the whole bank. Thus on a typical bank \(b_p\le L(1+n/P)\) and \(\sum_p b_p^2\le L(P+n^2/P)\). The elementary inequality \((a+b)^2\le2(a^2+b^2)\) restores all these roots with their original weights in the full score-energy bound. In particular, with \(N_{p^2}=\#\{x,y\in A:p^2\mid f(x)-f(y)\}\),
\[
                \sum_p N_{p^2}\le L(nP+ n^{3/2}K+n^2/P).               \tag{3}
\]
The typical deletion concerns prime names only; the final \(F,\Omega,c_t\) in (1) use every original root. No separate inert-prime assumption is required.

For any integer \(q\), let \(E_q h(\theta)=q^{-1}\sum_{j\bmod q} h(\theta+j/q)\). This is exactly the Fourier projection to \(q\mid t\). Pointwise \(E_q{\bf1}_\Omega(\theta)\le E_q|F|^2(\theta)/V^2\le N_q/V^2\) by raw two-root orthogonality. Hence
\[
   \mu\sum_{q\mid t}|c_t|^2
      =\mu^{-1}\int_\Omega E_q{\bf1}_\Omega(\theta)\,d\theta
      \le N_q/V^2 .
\]
Summing (3) proves (1). The prime-wise bound is on \(p^2\mid t\) of the original Fourier readouts; (2) alone would only count raw-root coincidences and would not establish the claim for the physically different four-root lags.

### Application to the actual five-signed eighth ledger

Suppose \(T\asymp_L\mu V^8\ge n^{5+\delta}\) on a dominant even band, and use the [static positive chord dyad and signed first Gram](original-all-amplitude-private-native-lag-returns.md) with \(m,\tau,\ Q=\mu(m\tau)^4\asymp_L T\). For each prime use the true weighted exact-lag count \(\alpha_t=\sum_d w(d)w(d-t)\); the static version is enough. Nonzero polynomial-height lags have at most \(L\) bank primes, \(\sum_t\alpha_t^2\le L\tau^4 T\), and \(m\tau^2\gg P\) still holds on this sublinear bank. For each \(p\) the original *signed* first Gram on its congruence classes, less the exact zero term, is \(\gg m^2\tau^4/P\). Before any sign selection, dyadic nonprincipal test, or replacement of weights, the absolute deep term across the bank is bounded by
\[
 \begin{split}
  \sum_p\sum_{t\ne0,\ p^2\mid t}\alpha_t |c_t|
    &\le (L\tau^4T)^{1/2}
      \left[\frac{L(nP+n^{3/2}K+n^2/P)}{\mu V^2}\right]^{1/2}\\
    &\le L\,m^2\tau^4\,
               \frac{\sqrt{nP+n^{3/2}K+n^2/P}}{V}.                     \tag{4}
 \end{split}
\]
Thus whenever \(V^2\gg nP+n^{3/2}K+n^2/P\) by a fixed power, **all \(v_p(t)\ge2\)** cost a power-small fraction of the signed first net for all but a negligible fraction of the bank. The [actual signed shell extraction](original-all-amplitude-positive-native-shell-and-four-prime-circuits.md) (multiplicity, \(|c_t|\), \(|t|\); common finite ranges) now takes place wholly on **exact \(v_p(t)=1\)** with the same \(T/(PL)\) lower after restoring the original proper octet weights via Abel and magnitude dyads. The static prime-averaged first/second count bounds used there require only bounded divisor multiplicity and \(m\tau^2\gg P\), not \(P>n\). The fixed-lag raw-contact and proper zero subsum cost is \(Ln\) per fixed proper opposite quartet, smaller than \(\alpha_t/\tau^2\gg n^{1+\delta-o(1)}\). If also insisting on the mod-\(p\) unit level \(C\), typical raw-score mod-\(p\) collision energy is \(\le L(n+n^2/P)\) by the ordinary divisor average; Cauchy bounds the count of chords in any prescribed score residue by the same figure. Consequently the \(p\nmid C\) cost is paid if \(n+n^2/P\ll T/m^2\) by a power, in particular for \(P=n^{1-\beta}\) with \(\beta<\delta\). Otherwise this conclusion does **not** promise mod-\(p\) unit \(C\); no such caveat is needed for (1)–(4).

At \(M\le n^{2+o(1)}\) and \(P=n^{5/6}\), the criterion is \(V>n^{11/12}\) by a fixed power. Since the original true binary bound gives \(\mu V^4\le Ln^2\), any dominant \(T>n^{17/3}\) by a power automatically meets this amplitude test and the \(C\)-unit slack. In particular the shallow-only conclusion is then independent of any extra amplitude hypothesis at this critical raw height. The prime here is sublinear; nothing proves that every older superlinear bank has shallow original lags at all amplitudes. Lower-amplitude and genuinely first-power excess remain possible; this does not yield the unrestricted \(n^5\) upper.
