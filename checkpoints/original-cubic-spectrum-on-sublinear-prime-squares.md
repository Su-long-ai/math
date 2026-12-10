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

## Return to the original superlinear bank by using the measured fourth power

A different application *does* keep the original superlinear \(p\asymp P=n^{1+\beta}\), \(0<\beta<\delta\). Allow a fixed depth \(b\ge2\), and let \(Z_D\) bound the diameter of all genuine signed nonzero chord scores \(f(x)-f(y)\) (\(Z_D=O_f(M^3)\)). Then
\[
   \boxed{\quad\mu\sum_{p}\sum_{p^b\mid t}|c_t|^2
       \le \frac{L}{V^4}\left[n^2 P+
                   n^3\left(1+Z_D/P^b\right)\right] .\quad}             \tag{5}
\]
The usual original one-sign injective cubic chart is understood; a fixed harmless score multiplicity changes only constants, and \(V^2\gg n\). There are no atypical-prime deletions needed for this upper. In particular at the critical height \(M\le n^{2+o(1)}\) every fixed power excess on the **original superlinear bank** can force the following:
* if \(\delta>1/6\), only \(e=v_p(t)\le4\) are needed;
* if \(\delta>2/5\), only \(e\le3\);
* if \(\delta>3/4\), only \(e\le2\).

Each assertion excludes the deeper branch by a power in the **original signed first-mass budget**, before any modulus-dependent mode optimization. Thus old downstream supplier results meeting their other hypotheses retain their sign, raw population and bank. These critical-shell thresholds are improvements on simply comparing \(p^b\) to the maximum physical lag; they do not imply the remaining shallow modes cannot give an excess.

For the proof, take \(U\) to be the set of nonzero true chord scores \(d\) with actual multiplicity \(r(d)\). There are at most \(n^2\) names, all \(r(d)\le L\): \(f(x)-f(y)=(x-y)Q(x,y)\), so for fixed nonzero \(d\) there are subpower choices of \(x-y\), and a fixed nonzero difference leaves at most two choices of \(y\) for a cubic. The diagonal-free sum
\[
  G(\theta)=\sum_{d\in U}r(d)e(d\theta)=|F(\theta)|^2-r(0)
\]
is \(\gg V^2\) throughout the original \(\Omega\), since \(r(0)=O(n)\). Therefore averaging \(|G|^2\) instead of \(|F|^2\) in the periodization proof bounds \(\mu\sum_{p^b\mid t}|c_t|^2\) by \(L/V^4\) times the number of true pairs \(d,d'\in U\) equal mod \(p^b\). This use of a nonnegative *square* avoids trying to delete a diagonal after multiplying by a signed weight.

The graph proof of (2) applies to any polynomial-height integer score set of size \(D\), diameter \(Z_D\), with shifts \(k p^b\), and gives
\[
                 \sum_{p}\#\{d,d'\in U:p^b\mid d-d'\}
                     \le L[D P+D^{3/2}(1+Z_D/P^b)] .
\]
For completeness, for each nonzero pair of shifts and distinct starting scores the needed uniform bound for \(k p^b-l q^b=z\ne0\) extends beyond the Pell case. Put \(X=kp,\ m_0=k^{b-1}l\). Then \(X^b-m_0q^b=k^{b-1}z\ne0\). For \(b\ge3\) choose an irrational algebraic root \(\alpha\) of \(T^b-m_0\), which exists for nonzero integral \(m_0\); the rational split quadratic was already handled. The monic integer minimal polynomial of \(\alpha\) divides \(T^b-m_0\) in \(\mathbb Z[T]\), so the nonzero integer norm \(N(X-\alpha q)\) divides \(k^{b-1}z\). There are \(n^{o(1)}\) possible ideals \((X-\alpha q)\) dividing \((k^{b-1}z)\) in a field of degree at most \(b\); above each rational prime there are at most \(b\) primes with ramification at most \(b\). For any one such ideal the generators of this particular form, in every conjugate embedding, have absolute value at most a fixed power of \(n\) and at least its reciprocal by nonzero integral norm. Their ratios are units. The logarithmic absolute-value embedding of units of degree at most \(b\) has a uniform fixed separation modulo roots of unity: if every conjugate has size in \([1/2,2]\), its integral minimal polynomial has coefficients bounded in terms of \(b\), leaving finitely many candidates; entries with every conjugate of modulus one are roots of unity (also by bounded polynomials for all powers). Packing in a fixed-dimensional logarithmic box thus leaves \((\log n)^{O_b(1)}\) vectors; the torsion group has bounded size in bounded degree. Finally \(X-\alpha q\) determines \(X,q\) since \(\alpha\) is irrational. This proves the claimed uniform \(L\) bound and hence (5).

Use (5) in exactly the Cauchy step (4), replacing its normalized square-score bound by the right side of (5). If \(n^2P+n^3(1+Z_D/P^b)\ll V^4\) by a power, the actual combined \(v_p(t)\ge b\) signed loss is negligible. For a general allowed height the displayed criterion, not a specialized critical exponent, is the result. At \(M\le n^{2+o(1)}\), \(\mu V^4\le Ln^2\) and \(T\asymp_L\mu V^8\) give \(V^4\gg n^{3+\delta}/L\); choosing \(\beta\) sufficiently close below \(\delta\) yields \((b+1)\delta>6-b\) as a sufficient strict condition, precisely the three cases above. Upper (5) does not require fixing one artificial residue, a low-rank description of the lag vocabulary, choosing a favorable fifth sign, or assuming independence between a frequency and its original prime.

## Arbitrary translated quotient windows, even at unrestricted physical height

The height \(Z_D\) need **not** be paid when pricing a narrow window in the true signed quotient. Fix \(b\ge2\), \(W\ge1\). For each original superlinear prime choose *any* interval \(I_p\) of \(W\) consecutive integer values for \(t/p^b\); it may be selected later from the data, and its center may differ completely between primes. Then uniformly, at arbitrary allowed \(M\),
\[
 \boxed{\qquad
 \mu\sum_{p}\sum_{t:\ t/p^b\in I_p\cap\mathbb Z}|c_t|^2
            \ \ll\ \frac{L}{V^4}
                    [\,n^2P+n^3(1+W)\,].\qquad}                       \tag{6}
\]
Thus every putative fixed power excess forces genuine dispersion of **deep** native lags after removing their modulus: for any allowed \(\beta<\delta\), any \(W\ll n^\delta\) by a fixed power, one arbitrarily placed such window per prime costs a power-small fraction of the original first Gram. The same applies to a fixed or suitably power-bounded menu of windows and separately to every fixed realized depth \(b\ge2\). In particular, one may demand that each retained original lag either has \(e=1\), or has \(|t|/p^e\ge n^{\delta-\epsilon}\) for fixed \(0<\epsilon<\delta\). The arbitrary *center* version is stronger than just this near-zero deletion. These are real integer quotient windows, not arbitrary residue arcs replicated periodically across unrestricted integers. A window selected *separately for every individual term* is not covered.

For clarity the localization proof uses a single positive kernel. At \(q=p^b\), center \(j_p\) and \(H\asymp 1+W\), choose the Fejér kernel \(K_{2H}\) normalized to integral one. Its nonnegative Fourier coefficients are bounded below by a fixed constant on \([-H,H]\). Majorize the spectral sum by the triangularly weighted sum on \(q(j_p+[-2H,2H])\). In the original double \(\Omega\)-integral the center gives a factor \(e(qj_p(\theta-\phi))\); since \(K_{2H}(q(\theta-\phi))\) is nonnegative, its absolute value can simply be bounded by one on this factor. For each fixed \(\phi\), use \({\bf1}_\Omega(\theta)\le |G(\theta)|^2/(cV^4)\) and expand the remaining kernel by Fourier orthogonality. Consequently \(\mu\) times this prime's window sum is at most \(L/V^4\) times the number of pairs \(u,v\in U\) with \(u-v=k p^b,\ |k|\le2H\). The integer graph codegree above is now \(L(1+W)^2\), regardless of the size of \(U\)'s diameter or of any \(j_p\). The diagonal is still \(O(Ln^2P)\). This proves (6). The same proof permits a common nonzero integer extra stride \(a\) and arbitrary centers of the physical progressions: the short shifts become \(a k p^b\); for a fixed distinct pair of starting vertices, either \(a\nmid u-w\) or one divides its exact difference by \(a\) before the same codegree estimate. No assertion for an arbitrary prime-dependent extra stride is implicit.

To delete these windows from the actual first signed Gram, apply the same Cauchy proof as (4) with (6) instead of (1), on nonzero physically realized lags. Finite \(e\) and logarithmically many equivalent representations are absorbed in \(L\). For \(J\) windows per prime, the Fourier energy bound is multiplied by \(J\), hence the *first signed* loss fraction is at most \(L[J(n^2P+n^3(1+W))/V^4]^{1/2}\). The dominant-band inequality \(V^4\gg n^{3+\delta}/L\) gives the asserted power margins. This is a true upper against adaptive names with their physical weights, not a claim that an arbitrary deep shell must fit into these windows.

## A price even for a predicted *nonzero* active digit, and a variable power stride

The centers in (6) can be arbitrary **physical integers** \(B_p\), not necessarily multiples of \(p^b\). The same bound holds with the inner set
\[
            t\in B_p+a h_p^{\,b}p^b[-W,W],
\]
for one common nonzero integer \(a\) and arbitrary nonzero integers \(h_p\), selected independently for each prime from the data. Absolute Fejér majorization discards \(e(B_p(\theta-\phi))\), so this extension has no common residue or lift assumption. For the internal true chord graph the shifts are \(a k(p h_p)^b\). In the common-neighbor proof first divide the difference of the starting chord scores by \(a\) when possible. For each nonzero \(k,l\), the uniform norm equation counts \(O(L)\) *integer* values of \(p h_p,q h_q\), hence still \(O(L)\) assignments of actual prime names: whenever a nonloop edge exists, each product is of polynomial size since its \(b\)-th power divides a nonzero physical chord-score difference. Also a fixed nonzero edge itself still has only \(L\) marks. A prime with an oversized step contributes just its diagonal, already included. Thus neither the choice of centers nor the variable perfect-power factor costs an additional term. If the extra strides have \(J\) possible power-free parts after factoring out the common \(a\), the graph's integer coefficient list has size \(O(J(1+W))\); the \(n^3(1+W)\) term increases by \(J\), not the \(n^2P\) term, when using one such progression per prime.

In particular, even when the original lag has **exact valuation one**, a proposed active digit \(u_p\ne0\bmod p\) together with any short window of its higher integer lifts specifies a packet
\[
             t=p u_p+p^2(k_p+[-W,W]).
\]
Its contribution is power-small on the same original first signed budget for \(W\le n^{\delta-\epsilon}\) and fixed \(\beta<\delta\), uniformly in the prime-dependent choices of both \(u_p,k_p\). The same is true for predictions of the first two active digits using a \(p^3\) step, or at arbitrary higher actual valuation. A common or prime-dependent extra \(b\)-th-power stride is allowed as above. This does **not** price an entire predicted low digit when its unrestricted high lifts range over too many packets, nor a late, different forecast for each individual underlying row when not divided into a priced menu. The remaining general adaptive upper is precisely of that harder kind.

[Independent higher-power norm/count audit](https://github.com/Su-long-ai/math/blob/6a90c73d5c4caeee8c5944e878f079f44383d63a/notes/support-higher-prime-power-raw-pair-norm-and-critical-restoration.md); [actual signed-cube and orbital Parseval GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48544549103), support revision **3d5931216f9f7f48b302647b66ed2260e2a04b7f**. The latter tests 192 signed cubic roots, mixed and equal real prime marks, and both the orbit average and deep-vs-first frequency split on an independently enumerated finite cyclic group. Its explicit nonpure example rejects treating a nonpure cubic as a permutation at an inert prime; the general proof uses simple-root Hensel transfer instead.

## Stronger unshifted all-depth upper by a genuine integer fourth-norm sieve

For \(b\ge2\), let \({\cal H}\) be any collection of nonzero physical integer labels of the form \(t=k p^b\) at bank primes. Suppose their *pooled vocabulary of signed quotients* \(k\) has cardinality \(A\). As before every nonzero physical label has at most \(L\) bank prime names. For \(\Delta\ne0\) the number of ordered pairs of marked labels with difference \(\Delta\) is at most \(LA^2\), by the same integer norm argument for each specific \(k,l\). This applies to genuine members of the vocabulary and does not require filling a quotient interval. Grouping the fourth moment by \(\Delta\), applying Cauchy only to the nonzero differences and handling the zero difference by bounded mark multiplicity, gives
\[
              \Big\|\sum_{t} b_t e(t\theta)\Big\|_4
                   \le L A^{1/2}\Big(\sum_t|b_t|^2\Big)^{1/2}
\]
for arbitrary complex coefficients on the marked names. In particular take the original band readings on these names and apply Hölder on the original \(\Omega\) to their common Fourier inner product. If \(D=\sum_{p,t\in{\cal H}_p}|c_t|^2\), then \(\mu D\le L\mu^{3/4}A^{1/2}\sqrt{D}\), i.e.
\[
                 \boxed{\qquad \mu D\le L\, A\sqrt\mu.\qquad}            \tag{7}
\]
This is an actual upper for *all* original readings on such a marked population, with arbitrary signs, independent of any calibration. The trivial upper \(\mu D\le L\mu PA\) is available too; (7) is the stronger comparison in the lower-amplitude corner \(\mu P^2\gg1\). It improves the previous full-depth thresholds even at the worst dominant-band amplitude. It is **not** interchangeable with the arbitrary different shifted windows of (6), whose centers could destroy the pooled nonzero-difference codegree.

With the common true magnitude bound \(|t|\le Z\) one may take \(A\le 2Z/P^b\) up to fixed factors, so removing every \(p^b\)-divisible lag is affordable in the original first Gram whenever \(Z/P^b\ll\mu^{-1/2}\) by a fixed power. A zero quotient is excluded, as the exact zero Gram term was already dealt with. At \(M\le n^{2+o(1)}\), \(Z\ll n^{6+o(1)}\), \(\mu\ll n^{-1-\delta+o(1)}\), and \(P=n^{1+\beta}\) with \(\beta\) close below \(\delta\), the sufficient condition is \((b+1/2)(1+\delta)>6\). Thus the stronger critical-shell full-depth thresholds are
\[
 \begin{array}{c|ccc} \text{exclude all }e\ge b & b=3&b=4&b=5\\\hline
       \delta\text{ strictly greater than}&5/7&1/3&1/11 .
 \end{array}
\]
This improves \(3/4,2/5,1/6\), respectively. It discards the deep contribution by (4) *before* selecting adaptive modes, not by unsigned deletion from an already small post-mode signal.

[Independent proof and primary-source comparison](https://github.com/Su-long-ai/math/blob/7f8b595a29fcc3f1e36874133c6c0124ca730aef/notes/support-native-deep-lag-lambda4.md), [GitHub regression on the actual signed Fourier coefficients and 2,366 labelled proper cubic lag occurrences](https://github.com/Su-long-ai/math/actions/runs/48547984653). [Independent short-window Cauchy and Weyl comparisons](https://github.com/Su-long-ai/math/blob/2bb33359d8728c089e5940cacd0f8c135b711d6e/notes/support-original-local-fejer-cauchy-weyl-prime-depth.md) further price explicit short-lag subbranches using full-interval Weyl estimates only after a nonnegative upper replacement, not on an arbitrary sparse root sum.
