# Single-step squared norm improves the amplitude cost of the true heavy-mass inverse

Let \(A\subset[1,M]\), \(|A|=n\), \(M\asymp n^2\), and \(P\) be a fixed integral cubic. Let \(|u_x|\le1\), \(F(\alpha)=\sum_{x\in A}u_xe(\alpha P(x))\), and \(E=\{|F|\ge\lambda n\}\). Let
\[
 c_t=\#\{(x,y,z,w)\in A^4\text{ all distinct}:P(x)-P(y)-P(z)+P(w)=t\},
 \quad H(L)=\sum_{t\ne0:\,c_t>L}c_t .
\]
Write \(D\ll_{P,\epsilon} M^\epsilon\) for an upper bound on all nonzero **binary** exact score lift multiplicities. The two conditioning steps in the preceding heavy-mass inverse are valid, but the second is unnecessary once a light first atom has been supplied: direct Parseval uses it more efficiently.

Fix \(0\le \sigma<1/5\), assume \(n^{-\sigma}\le\lambda\le1\), and \(L\ge1\). For sufficiently large \(n\), the following bound holds uniformly:
\[
 H(L)\le c_{P,\sigma}\frac{\lambda^8n^4}{D\log(2n)}
 \quad\Longrightarrow\quad
 |E|\ll_{P,\sigma} \frac{D L\,\lambda^{-12}\log(2n)}{n^4}.       \tag{1}
\]
And for the true dyadic band,
\[
 \int_{\{\lambda n\le |F|<2\lambda n\}}|F|^8
       \ll_{P,\sigma}D L\,\lambda^{-4} n^4\log(2n).              \tag{2}
\]
The hypotheses can count only heavy actual records having at least one first prime \(p\asymp \lambda^4 n^2/D\) with \(p\mid t\) and with all six original pair score contrasts nonzero modulo \(p\).

## Preparing a true four-distinct first walk without cubic-root trimming loss

Randomly color each root independent into two roles \(A_1,A_2\). For any fixed \(\alpha\in E\), the expected value of \(F_{A_1}(\alpha)\) is \(F(\alpha)/2\) and its squared deviation has expectation at most \(n/4\). If \(|F_{A_1}-F/2|<\lambda n/4\), both \(F_{A_i}\) have modulus at least \(\lambda n/4\). Chebyshev followed by Fubini yields a **fixed** split for which both inequalities hold on the same measurable \(E'\subseteq E\) with \(|E'|\ge |E|/2\), since \(\lambda^2 n\to\infty\). Deleting a fixed \(O_P(1)\) initial group of roots permits assuming \(P\) injective on the remaining \(A\), with only a harmless constant loss.

Choose the first primes \(p\) in a fixed-ratio interval about a sufficiently small fixed multiple of \(\lambda^4 n^2/D\); its population \(N_p\) is \(\gg \lambda^4 n^2/(D\log n)\). These primes have polynomial size in \(n\); every true nonzero score difference of height \(O_P(M^3)\) has only \(O_{P,\sigma}(1)\) such prime divisors. For each \(p\), delete all roots involved in a collision \(P(x)\equiv P(y)\pmod p\), \(x\ne y\). The total number of lost roots, summed over first primes, is \(O_{P,\sigma}(n^2)\). Thus a typical loss is \(O(D\lambda^{-4}\log n)=o(\lambda n)\), by \(\sigma<1/5\) and the arbitrary subpower bound on \(D\). Remove a negligible fraction of first primes with a loss greater than \(\lambda n/16\). For each retained \(p\), both restricted roles therefore still have \(|F_{A_{i,p}}|\gg\lambda n\) on **the same** \(E'\), and \(P(A_{1,p}\cup A_{2,p})\bmod p\) is injective.

Start with the actual two-role records \((x,y)\in A_{1,p}\times A_{2,p}\), score \(\omega=P(x)-P(y)\), coefficient \(u_x\overline{u_y}\), base weight \(1/n^2\). Their polynomial \(U_p=F_{A_{1,p}}\overline{F_{A_{2,p}}}/n^2\) has modulus \(\gg\lambda^2\) on \(E'\). Every score is nonzero by injectivity, and its positive atom weight is at most \(D/n^2\). Condition by residue of \(\omega\) modulo \(p\): use all ordered record pairs in each class, with product of base weights divided by the class's total base weight, and remove all identical exact score pairs. The weighted Cauchy lower bound is \(|U_p|^2-pD/n^2\gg\lambda^4\) on \(E'\), by the small constant in the prime range. Its total base weight is at most one, and each new base weight at most \(1/n^2\).

Each kept output before heavy deletion has **four distinct roots**. A root shared across opposite roles is impossible by construction. A root shared in the same role makes the score equality modulo \(p\) force that of the two other original roots, hence those two roots coincide by the selected injectivity; the two records would then agree exactly and have been deleted. Also all six true pair-score contrasts are nonzero modulo \(p\), automatically. No \(O(n^3)\) repeated-root global discard is needed, which is why the amplitude can extend to \(\lambda\gg n^{-1/5}\).

## One Parseval average, rather than another residue conditioning

Discard the \(\omega-\omega'=t\) records with \(c_t>L\). The total discarded base weight summed over first primes is \(O(H(L)/n^2)\): sum over true quadruples, not newly chosen fake labels, and use that \(t\ne0\) has only boundedly many first prime divisors. This also proves the assertion with only the simultaneously marked \(p\) and six-contrast heavy records. By (1)'s hypothesis and Markov, retain \(\gg N_p\) primes whose discarded weight is smaller than half the pointwise \(\lambda^4\) lower. The remaining real test \(V_p\) is bounded below by \(\gg\lambda^4\) on the same \(E'\), with spectrum in \(p\mathbb Z\setminus\{0\}\).

Every actual scalar coefficient is absolutely bounded by its positive base atom weight, at most \(L/n^2\). Because total positive weight is at most one,
\[
                     \|V_p\|_2^2\le L/n^2.
\]
This is the extra variance saving: do not square the signal in order to impose another modulus. Average over the good primes. Each nonzero frequency meets only \(O(1)\) supports by true divisibility, so Parseval and Cauchy give squared norm \(\ll L/(n^2 N_p)\) for the average. On \(E'\) it is pointwise \(\gg\lambda^4\). Thus
\[
 \lambda^8 |E'|\ll L/(n^2N_p)
        \ll D L\lambda^{-4}\log(2n)/n^4 ,
\]
proving (1) and (2).

For example if an actual upper band contributes \(\ge n^{5+\delta}\) and \(\lambda\ge n^{-\delta/16}\), one can take \(L=\lambda^4 n^{1+\delta/2}\ge n^{1+\delta/4}\). Its genuine four-distinct heavy mass is then \(\gg\lambda^8 n^4/(D\log n)\), including the same large prime and six nonvanishing contrasts. For a fixed \(\lambda\) this is the earlier \(n^{4-o(1)}\) inverse with the same critical threshold. For polynomially decaying \(\lambda\) the bound is useful only at the stated scales: it does not assume an arbitrary total-eighth excess sits in these upper bands, and it does not assert the resulting dense heavy strata impossible.
