# Inverse-transversal native primes and high-distance character probes

**Unrestricted scalar eighth moment OPEN.** This quantitatively extends the [two-recut adaptive tree](https://github.com/Su-long-ai/math/blob/685f24df62cea7e4706b11115a03e0e37d50b18e/notes/original-fixed-growing-native-crt-mixed-port.md). It selects almost logarithmically many primes genuinely dividing one old level on one original positive population, and proves simultaneous character dispersion in a high-distance projection. Neither the Gauss scale nor the number of exact integer codes is contradicted.

Use the original tree's setup \(f(X)=X^3+\kappa X\), \(M\le n^{C_0}\), \(L=M^{o(1)}\), \(T=\sum_Cm_C^2\ge n^{5+\delta}\) on identical genuine crossed rosters with \(\sum_Cm_C\le n^4\). Allow the same identical slot-product weights as there. The two orientations are the two actual negative-slot pairings at fixed exact crossed score \(C\). After fixing one common orientation write \(R=r/j,\ R'=s/k\) for the two ratios, \(G,h\) for the first score in each crossed row, \(t=G-h\) for the old level, and \(N=jk-rs\), \(H=CN/[(j-r)(k-s)]\) on these physical octets.

## 1. Select the inverse transversal before duplicating the crossed shores

Fix \(0<b<\min(1/4,\delta/4)\), \(P=n^{o(1)}\) with \(\log P\to\infty\), and a bank \(\mathcal P\) of primes in \([P,2P]\). Let \(q_0=\lfloor b\log n/\log(2P)\rfloor\to\infty\). For \(1\ll B\ll P\) assume
\[
 q_0=o(|\mathcal P|),\qquad
 D_0=O(P\sqrt{\log P/B})=n^{o(1)},\qquad
 \frac{(D_0+1)\log M}{|\mathcal P|\log P}=o(1),
 \tag{1}
\]
with a sufficiently large degree constant. No condition \(P\gg\exp(O(q_0\log B))\) is needed below.

Use the known paid exact deletions and the bounded exceptional scores. Discard whole scores with \(m_C<n^{1+3\delta/4}\), at cost \(n^{5+3\delta/4}\). Keep the original \(m_C\) as outer weights. In each actual mother of weight \(m\) and for each orientation, sample \(O(P^2\log P/B)\) true weighted rows. This suffices to hit every \((G_i,R_i)\bmod p\) cell of mass \(>Bm/p^2\) simultaneously over the bank (there are \(O(P^3)\) cells). The original tree's monomial kernel gives one nonzero integer polynomial of degree \(D_0\) and log-height \(O(D_0\log M)\) through these samples. Each nonzero integer evaluation, after clearing the unit row denominators, has at most \(O(D_0\log M/\log P)\) prime divisors in the bank. Hence (1) pays its average heavy-cell loss. Actual exact nonzero unit flags have the same easier bound. This uses one polynomial per mother per orientation, not one per prime.

By the two-recut theorem the two exact zero sets intersect in \(O(n(D_0^2+L))\) actual rows. Thus at mothers of size \(m>Y=n^{1+\delta/16}P^2\), the average mass cold and unit in at least one orientation is \((1-o(1))m\). The total in small mothers with weights \(m_C\) is at most
\[
       T(2P)^{2q_0}Y/n^{1+3\delta/4}\le T n^{2b-11\delta/16+o(1)}
\]
at any stage, negligible even after fixed-factor loss at each stage. Previously used primes are negligible.

Average cold mass over a **single prime and a single orientation for the entire current level**, summing all mothers with weights \(m_C\). The sum over the two orientations contains the good union, so one global choice retains a fixed fraction. In this chosen orientation, after the cold cut, delete \(R_i=-1\) modulo \(p\): it costs at most \(p(Bm/p^2)\) per mother. The state \(R_i=1\) was already excluded. The \(R_i=-1\) step does not use an exact-nonzero test.

For **each exact score \(C\), pooling all its active mothers at this level**, choose a transversal from \(\{a,a^{-1}\}\subset\mathbf F_p^\times\setminus\{1,-1\}\), keeping the larger total row weight of each inverse pair. This keeps at least half, uses only a unary row flag, and prevents \(R_iR'_i=1\) for every surviving pair. Independently selecting the larger side separately in each mother is invalid: later two different mothers at the same \(C\) can be co-binned. Split the retained mothers by their true \((G_i,R_i)\bmod p\), each with the same absolute child cap \(Bm/p^2\). Iterate, losing only a fixed factor in weighted mass per step. There is no terminal bit-string loss, since each level's orientation is already global.

Keep the \(K\ge q_0/2\) primes \(I\) at which the majority orientation was used, and set \(Q=\prod_{i\in I} p_i\). Follow that one physical pairing globally. The unary roster retains its history at every stage, including forgotten coordinates. A fixed retained code \((G,R)\bmod Q\) has absolute row mass at most \(m_CB^K/Q^2\) by multiplying the single-child caps at kept levels and summing at forgotten levels without multiplicity loss. The selected transversals still hold at all the kept primes. Duplicate this exact roster and co-bin by \(G\bmod Q\) to obtain \(Q\mid t\). Cauchy first across bins and then against \(m_C\) gives positive mass \(\mathsf W\gg \exp(-O(q_0))T/Q\). Exact \(t=0\) and true shared integer roots cost \(Ln^5=o(\exp(-O(q_0))T/Q)\) as before. There is **no final coupled inverse-event deletion**.

## 2. Signed size and the full-conductor distinction

The original local kernel is a product of allowed crossed-unary gauges and \(\chi_p(1-RR')\), of norm \(\sqrt p\) for nonprincipal \(\chi_p\) and at most \(p\) for principal \(\chi_p\). Tensor at the same selected primes and sum the two input square masses over \((C,G\bmod Q)\) using the absolute cap. For a signed mode with nonprincipal character components precisely at primes of \(q_*\mid Q\), this gives
\[
          |\text{signed sum}|\ll TB^K/(Q\sqrt{q_*})+Ln^5 . \tag{2}
\]
The \(\ell^2\) sum before the operator norm is bounded by \(TB^K/Q^2\). This is the literal mixed function \(e_Q(\xi H)\chi(Hks)\), uniformly in the same allowed unit gauges as the source. In particular it also bounds every multiplicative character of \(\mathcal A=Cks(j-r)(k-s)N\) or of the smaller actual integer \(N\): their quotients from the literal multiplicative argument \(Hks\) are products of true crossed-unary units. It does not replace the additive argument \(H\).

For full-conductor quadratic \(\chi_2\), keep the larger single lower-shore class \(\chi_2(ks)=\pm1\). The same primitive Gauss identity then supplies \(\gg\mathsf W/\sqrt Q\) for one actual primitive \(\xi\bmod Q\). This is the universal Gauss size, not an excess. Whether (2) matches it up to subpower losses depends on \(B^K\).

## 3. High-distance character tests and two effective scales

Let a prime \(\ell\) divide all selected \(p-1\) (for \(\ell=2\), only odd primes are needed). Fix one primitive root \(g_p\) for each selected prime and form the vector \(v\in\mathbf F_\ell^K\) of logs \(\log_{g_p}(N)\bmod\ell\); one may use \(\mathcal A\) instead. Any prescribed unit gauge separately on the two crossed shores is permitted. If a \(d\times K\) matrix \(A\) over \(\mathbf F_\ell\) is full row rank with every nonzero row-space word of Hamming weight \(\ge\eta K\), every nontrivial Fourier test of the syndrome \(Av\) is an actual product character with conductor \(q_*\ge P^{\eta K}=Q^{\eta-o(1)}\). From (2) and finite Fourier inversion,
\[
 \text{weight}(Av=w)=\frac{\mathsf W}{\ell^d}
 \left(1+O\left(\frac{\ell^dB^K\exp(O(q_0))}{Q^{\eta/2-o(1)}}
               +\frac{\ell^d Ln^5}{\mathsf W}\right)\right)
 \qquad(w\in\mathbf F_\ell^d). \tag{3}
\]
The principal term uses precisely the actual mass after the paid exact deletions. Nothing here implies independence of all the single-prime logs or signs. A test can have a large proper subproduct conductor; the full mode in §2 is a different statement.

* **Near-logarithmic prime count and sharp full-conductor scale.** Take all primes in \([P,2P]\), \(P=\exp((\log\log n)^2)\), \(B=(\log n)^{12}\). By the prime number theorem (1) holds. Then \(K\asymp\log n/(\log\log n)^2\), \(B^K=Q^{o(1)}\), and the full-conductor upper and actual Gauss lower meet at the \(TQ^{-3/2\pm o(1)}\) scale. For \(\ell=2\) choose \(d=\lfloor K/8\rfloor,\eta=1/4\): a random binary \(d\times K\) matrix has for each nonzero message independent fair output bits, and the probability of weight \(<K/4\) is at most \(2^{-K(1-h_2(1/4))}\). The union over all nonzero messages is \(o(1)\), since \(1-h_2(1/4)>1/8\). Thus all \(2^d\) parity syndromes have the asymptotic weights in (3).

* **Logarithmic prime count up to the log-log factor, and polynomially many syndromes.** Take \(P=(\log n)^{1000}\), \(\theta=1/50\). Choose one global prime \(\ell\in[P^\theta,2P^\theta]\) with \(\gg P/(\ell\log P)\) primes in the bank \(\mathcal P=\{p\in[P,2P]:p\equiv1\bmod\ell\}\). This follows from [Bombieri–Vinogradov](https://doi.org/10.1112/s0025579300005313) at \(P\) and \(2P\) in its prime-counting form: the total main term over these prime moduli is \(\gg P/(\log P)^2\) by the prime number theorem, while the summed absolute error is \(O(P/(\log P)^4)\). Every modulus in question is well below its critical range. With \(B=P^{2\theta}(\log n)^{12}\), \(D_0\ell\log M/P=o(1)\), so (1) holds in this restricted bank. Here \(K\asymp\log n/\log\log n\) and \(\ell>K\). Take \(A\) to be the evaluation matrix (in row convention) of degree-\(<d=\lfloor K/4\rfloor\) polynomials at \(K\) distinct field points. Each nonzero word has at least \(K-d+1\) nonzero coordinates, so \(\eta=3/4\) works. Now \(\ell^d=Q^{1/200+o(1)}\), \(B^K=Q^{0.052+o(1)}\), and both errors in (3) tend to zero by a power (for the second use \(Q^{1+1/200+o(1)}\ll n^\delta\)). There are polynomially many actual syndromes at their natural relative weights. The full-conductor upper here has the genuine fixed-power loss \(O(TQ^{-3/2+0.052+o(1)}+Ln^5)\); it is **not** a subpower match to the Gauss lower for this bank.

[Standalone regression](../experiments/check_growing_inverse_transversal_syndromes.js) checks the shared-transversal requirement, forgotten-layer majority marginals and live-word identities on true integer rows, and exact finite Fourier reconstruction with the high-distance evaluation row space. It does not infer any asymptotic uniformity from small data.

**Scope.** Both constructions keep one global \(Q\), one genuine old level per octet, and the same positive scalar weights. The second is a lower on the diversity of actual integer codes, not a proof of a global upper on their names. An excess-only arithmetic restriction on this same stock is still missing.
